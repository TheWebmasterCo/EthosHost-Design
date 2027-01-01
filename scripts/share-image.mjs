// Redraws public/share.png (the picture shown when someone shares the link) from the real page.
// Run `npm run build && npx astro preview`, then: node scripts/share-image.mjs
// Needs Playwright, which is not a dependency of the site: npm i --no-save playwright
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto('http://localhost:4321/');
await page.addStyleTag({ content: `
  .start form, .start .flip, .start .free, .invite, nav, .sign, .stop { display: none !important; }
  .site-header { padding-top: 18px !important; } .site-header .wrap { justify-content: center; } .name { margin: 0 !important; }
  .start { padding: 0 24px 14px !important; }
  .road { height: 110px !important; } .van { width: 230px !important; bottom: 12px !important; }
` });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL('../public/share.png', import.meta.url).pathname });
await browser.close();
