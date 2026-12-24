# usualketchup-site

Professional portfolio for Ujwal Kashyap (@usualketchup). Next.js (App Router), deployed on Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # type check
npm test        # freight figures and case study completeness
```

## Edit content without touching code

Everything you write lives in `content/`:

| File | What it controls |
|---|---|
| `content/site.json` | Headline, intro, email, phone, social links, whether the media kit is shown (`showMediaKit`), latest build log entry |
| `content/case-studies.json` | The four professional case studies: summary, metrics, sections, skills and the status of each claim. `extendsProject: true` builds on the matching entry in `projects.json` and shows its text, screenshots and links. Shown on the homepage, `/work` and `/work/<slug>`. |
| `content/timeline.json` | The one place for job titles, dates and descriptions. Other files refer to an entry by `id` |
| `content/competencies.json` | Each skill claim once, with the experience and case studies behind it. The "On the job" and "Own product" labels are worked out from those |
| `content/audiences.json` | The `/implementation`, `/operations` and `/startups` pages: intro, which competencies to show and in what order, case studies, résumés |
| `content/templates/implementation-case-study.json` | Empty ten-stage structure for a future simulated rollout. See below |
| `content/freight.json` | Simulated shipment totals behind the interactive freight report. Synthetic data only. |
| `content/sql/cohort.sql` | The SQL shown in the Maelstrom case study. |
| `content/projects.json` | Other projects. `featured: true` lists it under "Also building" and gives it a page at `/work/<slug>`. `finance: true` adds the not-financial-advice note. |
| `content/media-kit.json` | Everything on `/media-kit`: stats, audience, packages, prices |

Anything in `[brackets]` is a placeholder for a real number, image or link.

Images: put files in `public/` (e.g. `public/projects/maelstrom.png`) and set `"image": "/projects/maelstrom.png"` on the project.

In a case study, `method` fills "Who did what" (including where AI tools were used) and `work` fills the implementation work table.

## Add an implementation case study

1. Run `npm run dev` and open `/work/implementation-template` to see the structure. It returns a 404 in production.
2. Copy the template into `content/case-studies.json`, give it its own `slug`, and replace every `[placeholder]`.
3. Keep the "Simulated implementation" disclosure unless a real customer has agreed to be named.
4. Keep `"draft": true` until it is finished, then remove it. `npm test` fails if a placeholder is left.

This repository is public, so anything committed can be read on GitHub even while it is a draft.

## Pages

- `/`: hero, team links, selected work, background, résumés, experience and contact
- `/implementation`, `/operations`, `/startups`: the same evidence, ordered for each kind of team
- `/work`: case study index with a guide by role
- `/work/[slug]`: one page per case study or featured project
- `/media-kit`: for sponsors
