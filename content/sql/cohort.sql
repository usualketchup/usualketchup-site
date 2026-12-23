WITH cohort_users AS (
    SELECT user_id,
           created_at,
           DATE_TRUNC('week', created_at)::date AS cohort_week
    FROM users
    WHERE created_at >= NOW() - INTERVAL '26 weeks'
),

-- 1. Backtest behavior in each user's first 14 days, plus week-5 return
usage AS (
    SELECT u.user_id,
           MIN(b.created_at) FILTER (WHERE b.status = 'completed')                AS first_backtest_at,
           COUNT(*) FILTER (WHERE b.status = 'completed'
                            AND b.created_at < u.created_at + INTERVAL '14 days') AS backtests_14d,
           COUNT(DISTINCT b.strategy_id) FILTER (
                            WHERE b.status = 'completed'
                            AND b.created_at < u.created_at + INTERVAL '14 days') AS strategies_14d,
           BOOL_OR(b.status = 'completed'
                   AND b.created_at >= u.created_at + INTERVAL '28 days'
                   AND b.created_at <  u.created_at + INTERVAL '35 days')         AS retained_wk5
    FROM cohort_users u
    LEFT JOIN backtests b ON b.user_id = u.user_id
    GROUP BY u.user_id, u.created_at
),

-- 2. First paid subscription per user
first_paid AS (
    SELECT s.user_id, MIN(s.started_at) AS first_paid_at
    FROM subscriptions s
    WHERE s.plan <> 'free'
    GROUP BY s.user_id
),

-- 3. One row per user with funnel flags
user_funnel AS (
    SELECT u.cohort_week,
           u.user_id,
           (u.created_at + INTERVAL '35 days' <= NOW())                       AS is_mature,
           (us.first_backtest_at IS NOT NULL
            AND us.first_backtest_at < u.created_at + INTERVAL '7 days')      AS activated,
           (us.backtests_14d >= 3 AND us.strategies_14d >= 2)                 AS engaged,
           (fp.first_paid_at IS NOT NULL
            AND fp.first_paid_at < u.created_at + INTERVAL '30 days')         AS paid_30d,
           COALESCE(us.retained_wk5, FALSE)                                   AS retained_wk5,
           EXTRACT(EPOCH FROM (us.first_backtest_at - u.created_at)) / 3600   AS hours_to_first_backtest
    FROM cohort_users u
    JOIN usage us ON us.user_id = u.user_id
    LEFT JOIN first_paid fp ON fp.user_id = u.user_id
),

-- 4. Aggregate per cohort week (conversion and retention only count mature users)
weekly AS (
    SELECT cohort_week,
           COUNT(*)                                                          AS signups,
           ROUND(100.0 * COUNT(*) FILTER (WHERE activated) / COUNT(*), 1)    AS activation_pct,
           ROUND(100.0 * COUNT(*) FILTER (WHERE engaged)   / COUNT(*), 1)    AS engaged_pct,
           ROUND(PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY hours_to_first_backtest)::numeric, 1)
                                                                             AS median_hrs_to_first_backtest,
           ROUND(100.0 * COUNT(*) FILTER (WHERE is_mature AND paid_30d)
                 / NULLIF(COUNT(*) FILTER (WHERE is_mature), 0), 1)          AS paid_30d_pct,
           ROUND(100.0 * COUNT(*) FILTER (WHERE is_mature AND activated AND paid_30d)
                 / NULLIF(COUNT(*) FILTER (WHERE is_mature AND activated), 0), 1)
                                                                             AS paid_pct_activated,
           ROUND(100.0 * COUNT(*) FILTER (WHERE is_mature AND NOT activated AND paid_30d)
                 / NULLIF(COUNT(*) FILTER (WHERE is_mature AND NOT activated), 0), 1)
                                                                             AS paid_pct_not_activated,
           ROUND(100.0 * COUNT(*) FILTER (WHERE is_mature AND retained_wk5)
                 / NULLIF(COUNT(*) FILTER (WHERE is_mature), 0), 1)          AS retained_wk5_pct
    FROM user_funnel
    GROUP BY cohort_week
)

-- 5. Trend smoothing and activation lift
SELECT w.*,
       ROUND(AVG(paid_30d_pct) OVER (ORDER BY cohort_week
                                     ROWS BETWEEN 3 PRECEDING AND CURRENT ROW), 1) AS paid_30d_4wk_avg,
       ROUND(paid_pct_activated / NULLIF(paid_pct_not_activated, 0), 1)            AS activation_lift_x,
       paid_30d_pct - LAG(paid_30d_pct) OVER (ORDER BY cohort_week)                AS paid_wow_change
FROM weekly w
ORDER BY cohort_week;
