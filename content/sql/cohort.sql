WITH user_flags AS (          -- one row per user, so joins can't inflate counts
  SELECT
    u.id,
    date_trunc('week', u.signed_up_at)::date AS cohort_week,
    now() - u.signed_up_at AS age,
    COUNT(b.id) FILTER (
      WHERE b.completed_at < u.signed_up_at + interval '7 days') > 0 AS activated,
    COUNT(b.id) FILTER (
      WHERE b.completed_at < u.signed_up_at + interval '14 days') >= 3
    AND COUNT(DISTINCT b.strategy_id) FILTER (
      WHERE b.completed_at < u.signed_up_at + interval '14 days') >= 2 AS engaged,
    COUNT(b.id) FILTER (
      WHERE b.completed_at >= u.signed_up_at + interval '35 days'
        AND b.completed_at <  u.signed_up_at + interval '42 days') > 0 AS retained_w5,
    EXISTS (
      SELECT 1 FROM subscriptions s
      WHERE s.user_id = u.id
        AND s.started_at >= u.signed_up_at
        AND s.started_at <  u.signed_up_at + interval '30 days') AS paid_30d
  FROM users u
  LEFT JOIN backtests b ON b.user_id = u.id
    AND b.completed_at >= u.signed_up_at
  GROUP BY u.id, u.signed_up_at
),
weekly AS (                   -- each rate only counts users old enough to qualify
  SELECT
    cohort_week,
    COUNT(*) AS signups,
    1.0 * COUNT(*) FILTER (WHERE activated AND age >= interval '7 days')
      / NULLIF(COUNT(*) FILTER (WHERE age >= interval '7 days'), 0) AS activation,
    1.0 * COUNT(*) FILTER (WHERE engaged AND age >= interval '14 days')
      / NULLIF(COUNT(*) FILTER (WHERE age >= interval '14 days'), 0) AS engagement,
    1.0 * COUNT(*) FILTER (WHERE paid_30d AND age >= interval '30 days')
      / NULLIF(COUNT(*) FILTER (WHERE age >= interval '30 days'), 0) AS paid_conversion,
    1.0 * COUNT(*) FILTER (WHERE retained_w5 AND age >= interval '42 days')
      / NULLIF(COUNT(*) FILTER (WHERE age >= interval '42 days'), 0) AS week5_retention
  FROM user_flags
  GROUP BY cohort_week
)
SELECT
  *,
  AVG(activation) OVER (
    ORDER BY cohort_week ROWS BETWEEN 3 PRECEDING AND CURRENT ROW) AS activation_4wk_avg,
  activation - LAG(activation) OVER (ORDER BY cohort_week) AS activation_wow_change
FROM weekly
ORDER BY cohort_week;
