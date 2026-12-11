# omartrabulsi.de — personal website

Astro + Tailwind, static, German (`/de/`) and English (`/en/`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Where to edit

| What | File |
|---|---|
| Email, LinkedIn, Impressum address | `src/i18n/site.ts` |
| All UI text (DE + EN) | `src/i18n/ui.ts` |
| Case studies | `src/content/case-studies/{de,en}/*.md` |
| Open-source cards | `src/components/Collab.astro` |
| "Now at Black on White" | `src/components/Now.astro` |
| Photos | `src/assets/` |
| Domain | `astro.config.mjs` (`site`) and `public/robots.txt` |

Plan and open items: `PLAN.md`.
