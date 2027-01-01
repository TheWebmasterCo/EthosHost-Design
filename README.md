# EthosHost — marketing site & design system

The website for **ethoshost.com**, and the place where EthosHost's visual design
is worked out. Built with [Astro](https://astro.build), the same stack Ethos
Builder will output.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

The start box opens Ethos Builder once the site is built with its address:

```bash
PUBLIC_BUILDER_URL=https://builder.example.com npm run build
```

Without it, the page says it isn't open yet and sends nothing. What gets handed over is
written down in `src/lib/start.ts`.

## How this repo is organised

| Path | What it is |
|---|---|
| `src/styles/look.css` | The **look**: design tokens (colour, type, spacing). Sections only use these variables. |
| `src/sections/` | One file per **section** (hero, pricing, FAQ, …). Each section's `Props` are its settings. |
| `src/data/street.ts` | The doors on Main Street, in order, and what picking each one writes in the box. |
| `src/data/street-art.ts` | The building drawn for each door, with its sample website in the window. |
| `src/lib/start.ts` | The hand-over to Ethos Builder. |
| `src/layouts/` | Page shell (head, meta). |
| `src/pages/` | Pages, composed from sections. Pages contain no styling of their own. |

## The rule that matters

This site is coded by hand. Every section still follows the same rules as an Ethos Builder
section, so either can borrow from the other:

- **Self-contained:** a section never depends on another section or a page.
- **Settings, not overrides:** anything that varies is a typed prop
  (`align: 'left' | 'center'`), never ad-hoc CSS passed in.
- **Tokens only:** no hard-coded colours, fonts or spacing in a section — use the
  variables from the look.

Until launch, every page is `noindex`.
