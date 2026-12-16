# Portfolio

Static profile site built with Vite, React and TypeScript.

```
npm install
npm run dev      # local development
npm run build    # static output in dist/
npm run preview  # serve the build locally
```

## Adding portfolio items

Drop a screenshot or video into `portfolios/<company>/` named `<Section> - <Screen>.png`
(`.jpg`, `.webp`, `.gif`, `.mp4`, `.webm` and `.mov` also work; `.mp4` with H.264 plays everywhere).

The section is everything before the first `-`. Each section gets its own page, linked from
the home page. No code changes needed.

Write the text in `portfolios/descriptions.json`:

| Key | Describes |
| --- | --- |
| `paper.id` | the company |
| `paper.id/Horizon` | the section |
| `paper.id/Horizon - Approval System` | one screenshot or video (filename without extension) |

Empty descriptions show a reminder in development and are hidden in the built site.

Resume content (experience, skills, contact) lives in `src/data/profile.ts`.
