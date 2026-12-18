# VerifyAI web frontend

Accessible web interface for VerifyAI (Role 3). React + TypeScript, built with Vite, styled with Tailwind CSS v4.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```powershell
cd web
npm install
npm run dev      # start the dev server at http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run lint` | ESLint checks |
| `npm run build` | Type check (`tsc`) + production build into `dist/` |
| `npm run preview` | Serve the production build locally |

## Styling rules

1. **Global rules** (design tokens, base element styles, focus outlines, reduced motion) go in `src/index.css` as custom CSS.
2. **Component styling** uses Tailwind classes in the component.
3. **Anything reused** becomes its own React component in `src/components/`, with Tailwind inside. We reuse components, not CSS classes.

Design tokens are defined in the `@theme` block in `src/index.css` and are available as Tailwind classes (e.g. `bg-navy`, `text-muted`) and CSS variables (e.g. `var(--color-navy)`). `--color-border` is for decorative lines only; it does not have enough contrast for form controls.

## Accessibility checks before every pull request

Automated checks do not prove a page is accessible. Before opening a PR that changes the interface:

- [ ] Every action works with the keyboard only (Tab, Shift+Tab, Enter, Space)
- [ ] Focus is always visible and moves somewhere sensible after each action
- [ ] Tested with NVDA: headings, landmarks and status messages are announced correctly
- [ ] Information is not conveyed by colour alone
- [ ] Page works at 200% browser zoom

## How the code is organised

```
src/
  App.tsx            Holds shared state (file, preview, result) and picks the screen
  screens/           The five screens: Upload, Processing, Summary, Comparison, Responses
  components/        Reusable pieces (Button, PageHeading, StatusRegion, FormError,
                     Notice, Disclosure, DataTable, StatusLabel, BackLink,
                     FindingCard, FindingSection, CountSummary, ImagePreview)
  types/results.ts   PROPOSED results format (draft for the backend, Role 1)
  mocks/             Example and placeholder results, used until the backend exists
  api/verify.ts      The only file that talks to the backend (mock for now)
  utils/             Small helpers (image validation, model names)
```

## Testing without a backend

- Any PNG, JPG, WebP or GIF under 10 MB works. Your image is shown on the upload and responses screens.
- No AI is connected yet, so results are never about your image. What they show is set by `RESULT_SOURCE` in `src/api/verify.ts`:
  - `'example'` (current): a realistic made-up result about a different chart, to show how real results will look
  - `'placeholder'`: "…will appear here" text
  - `'none'`: use once the backend is connected (the notice on the results screens disappears)
- The mock takes about 4 seconds.
- To see the error screen, add `?demo=error` to the address: `http://localhost:5173/?demo=error`

## Status

All five screens work, with example results. The results format in `src/types/results.ts` is a proposal and still needs agreement from the backend. To connect the real backend, replace the body of `analyseImage` in `src/api/verify.ts` with a `fetch()` call.