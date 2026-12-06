# usualketchup-site

Personal brand site for Ujwal (@usualketchup). Next.js (App Router), deployed on Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit content without touching code

Everything you write lives in `content/`:

| File | What it controls |
|---|---|
| `content/site.json` | Headline, intro, email, social links, latest build log entry |
| `content/projects.json` | Projects. `featured: true` puts it in "Selected work" and gives it a case study page at `/work/<slug>`. `finance: true` adds the not-financial-advice note. |
| `content/timeline.json` | The "Path" experience timeline |
| `content/media-kit.json` | Everything on `/media-kit`: stats, audience, packages, prices |

Anything in `[brackets]` is a placeholder for a real number, image or link.

Images: put files in `public/` (e.g. `public/projects/maelstrom.png`) and set `"image": "/projects/maelstrom.png"` on the project.

## Pages

- `/`: hero, selected work, timeline, media kit and contact blocks
- `/work/[slug]`: case study for each featured project
- `/media-kit`: for sponsors
