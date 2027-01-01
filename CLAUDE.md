# EthosHost-Design — Claude Context

Marketing site for **ethoshost.com** + the visual design system for EthosHost /
Ethos Builder. Astro, static output. Product brief: `docs/future/ethoshost-kickoff.md`
in `TheWebmasterCo/EthosHost`.

- Follow the section rules in `README.md` (self-contained sections, typed props as
  settings, design tokens only) — these sections are the seed of Ethos Builder's
  section library.
- Audience is **business owners, not designers**: plain words, no hosting jargon, no loud
  AI talk. Trades are some of the doors on the street, not all of them.
- Brand: company **Ethos Host** (two words on the page), builder product **Ethos Builder**.
- This site is **hand-coded here**, not made in the builder.
- **One way in above the fold:** the box in `StartBox`. Everything else that starts a site
  (doors, "Bring it") fills that box through `putInBox()` in `src/lib/start.ts`.
- `src/lib/start.ts` is the only file that knows about the builder. With no
  `PUBLIC_BUILDER_URL` the page says it isn't open yet and sends nothing. Never fake a result.
- **Look: Main Street, in daylight.** Real buildings for each business, fine lines, quiet colours;
  serious enough for a law office, never cartoonish. Keep the brand swappable: colours live only in
  `src/styles/look.css` (`npm run check` enforces it and runs before every build); fonts,
  spacing and radii also come from tokens.
- Promise Buy buttons, never a "store", "shop" or "cart". We take no cut of sales.
- Samples on the page are labelled as samples. No invented reviews, numbers or customers.
- This repository is public: nothing private goes in it.
- Pin exact dependency versions. Keep every page `noindex` until launch.
- Interim hosting: Cloudflare Pages (static `dist/`).
