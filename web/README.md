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

## Status

Work in progress. Screens currently use mock data; the backend API and results format are not yet agreed.