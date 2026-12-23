# usualketchup-site

Personal brand site for Ujwal (@usualketchup). Next.js (App Router), deployed on Vercel.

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
| `content/freight.json` | Simulated shipment totals behind the interactive freight report. Synthetic data only. |
| `content/sql/cohort.sql` | The SQL shown in the Maelstrom case study. |
| `content/projects.json` | Other projects. `featured: true` lists it under "Also building" and gives it a page at `/work/<slug>`. `finance: true` adds the not-financial-advice note. |
| `content/timeline.json` | The "Experience" timeline |
| `content/media-kit.json` | Everything on `/media-kit`: stats, audience, packages, prices |

Anything in `[brackets]` is a placeholder for a real number, image or link.

Images: put files in `public/` (e.g. `public/projects/maelstrom.png`) and set `"image": "/projects/maelstrom.png"` on the project.

## Pages

- `/`: hero, selected work, timeline, media kit and contact blocks
- `/work`: case study index with a guide by role
- `/work/[slug]`: one page per case study or featured project
- `/media-kit`: for sponsors
