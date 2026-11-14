# EthosHost-Design — Claude Context

Marketing site for **ethoshost.com** + the visual design system for EthosHost /
Ethos Builder. Astro, static output. Product brief: `docs/future/ethoshost-kickoff.md`
in `TheWebmasterCo/EthosHost`.

- Follow the section rules in `README.md` (self-contained sections, typed props as
  settings, design tokens only) — these sections are the seed of Ethos Builder's
  section library.
- Audience is **business owners, not designers**: plain words, no hosting jargon.
- Brand: company **EthosHost**, builder product **Ethos Builder**.
- **Homepage hero = the prompt builder** ("describe your business" box). Behind it,
  anonymous visitors get rules + pooled industry drafts only, never Claude — see
  "AI engine — DECIDED" in the brief.
- **Look: Evergreen is PROVISIONAL** — a working base, not the final brand. Keep the
  brand swappable: colours live only in `src/styles/look.css` (`npm run check`
  enforces it and runs before every build); fonts, spacing and radii also come from
  tokens. A brand change must stay a one-file edit.
- Homepage tells two equal halves: **Build** (AI) and **Run** (the platform: pages,
  content fields, data, leads, add-ons, domains) — plus the hosting promise.
- Pin exact dependency versions. Keep every page `noindex` until launch.
- Hosting: **not Cloudflare Pages.** Developed at its final address, **`www.ethoshost.com`**,
  on the EthosHost dev box via GitHub Actions (push → build → release folder → switch). Until
  launch the public sees a one-page "coming soon"; the real site is behind a password
  (`/__preview`). Later it becomes site #1 on EthosHost's own hosting — same address.
- **Plan and order of work:** `docs/future/ethoshost-roadmap.md` in `TheWebmasterCo/EthosHost`
  (start there), with decisions in `docs/future/ethoshost-ideation-2026-11-14.md`.
