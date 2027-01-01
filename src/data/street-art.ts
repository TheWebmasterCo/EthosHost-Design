/**
 * The buildings on Main Street. Each business gets the one it would really have, with its website in the window.
 * To add a door: add a line to street.ts, then a building here under the same id. The pavement is at y=440.
 * Three layers, back to front: walls, glass and what is behind it, then frames, doors and signs.
 */
const G = 440;
const PANE = 'var(--town-pane)', ROOM = 'var(--town-room)';
let back = '', glass = '', front = '';
type Box = [number, number, number, number];
const r = (x: number, y: number, w: number, h: number, fill: string, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const p = (d: string, fill: string, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
const shade = (x: number, y: number, w: number, h: number, o = .16) => r(x, y, w, h, 'var(--town-night)', `opacity="${o}"`);

/** Trees behind a low roof. */
function behind(x: number, y: number, k = 1) { back += `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-52 60c-8-22 0-40 14-44c0-22 22-34 38-26c10-16 38-12 42 6c20 0 30 22 22 40c6 8 6 18 2 24z" fill="var(--town-leaf-far)"/><path d="M-42 34c2-12 10-16 16-16c0-18 18-26 30-20c-10 4-16 12-18 22c-12 0-22 4-28 14z" fill="var(--town-leaf-pale)"/></g>`; }
/** The body: plain colour, its material, a soft edge of shadow on the right so neighbours separate. */
function wall(W: number, top: number, fill: string, skin: 'brick' | 'ashlar' | 'boards' | 'plain') {
  back += r(0, top, W, G - top, fill);
  if (skin !== 'plain') back += r(0, top, W, G - top, `url(#${skin})`);
  back += r(W - 7, top, 7, G - top, 'var(--town-night)', 'opacity=".13"') + r(0, top, 2, G - top, 'var(--town-white)', 'opacity=".14"');
}
/** A cornice with brackets under it. */
function cornice(W: number, y: number, fill: string, n: number, h = 10) {
  for (let i = 0; i < n; i++) back += r(8 + i * (W - 22) / (n - 1), y + h, 6, 9, fill) + shade(12 + i * (W - 22) / (n - 1), y + h, 2, 9);
  back += r(-3, y, W + 6, h, fill) + r(-3, y, W + 6, 2.5, 'var(--town-white)', 'opacity=".28"') + shade(0, y + h, W, 4, .2);
}
/** An upstairs sash window. */
function sash([x, y, w, h]: Box, frame: string, trim: string, o: { arch?: boolean; bars?: number; blind?: number; hood?: boolean } = {}) {
  const arch = o.arch ? w / 2 : 0, shape = (i: number) => arch
    ? `M${x + i} ${y + h - i}V${y + arch}a${arch - i} ${arch - i} 0 0 1 ${w - 2 * i} 0V${y + h - i}z` : `M${x + i} ${y + i}h${w - 2 * i}v${h - 2 * i}h${2 * i - w}z`;
  back += arch ? p(`M${x - 5} ${y + arch}a${arch + 5} ${arch + 5} 0 0 1 ${w + 10} 0h-5a${arch} ${arch} 0 0 0 ${-w} 0z`, trim)
    : o.hood ? r(x - 7, y - 11, w + 14, 5, trim) + r(x - 4, y - 6, w + 8, 6, trim) + shade(x - 4, y - 6, w + 8, 2) : p(`M${x - 5} ${y - 9}h${w + 10}l-3 9h${-w - 4}z`, trim);
  back += r(x - 5, y + h, w + 10, 5, trim) + shade(x - 3, y + h + 5, w + 6, 3, .2);
  glass += p(shape(0), PANE);
  if (o.blind) glass += r(x + 2, y + (arch || 2), w - 4, h * o.blind, 'var(--town-linen)', 'opacity=".75"');
  glass += `${p(`M${x + 3} ${y + h * .62}V${y + arch + 3}h${w * .55}z`, 'var(--town-white)', 'opacity=".2"')}`;
  front += `<path d="${shape(1.5)}" fill="none" stroke="${frame}" stroke-width="3"/>` + r(x, y + h * .5 - 1.5, w, 3, frame);
  for (let i = 1; i <= (o.bars ?? 1); i++) front += r(x + i * w / ((o.bars ?? 1) + 1) - .75, y + (arch ? 2 : 0), 1.5, h, frame);
  front += shade(x + 1, y + (arch || 1), w - 2, 3, .22);
}
/** A panelled door that swings when pointed at, with the lit hall behind it. */
function door([x, y, w, h]: Box, fill: string, o: { glazed?: boolean; brass?: boolean; light?: 'fan' | 'bar' } = {}) {
  if (o.light === 'fan') {
    glass += p(`M${x} ${y}a${w / 2} ${w / 2} 0 0 1 ${w} 0z`, PANE);
    front += `<path d="M${x} ${y}a${w / 2} ${w / 2} 0 0 1 ${w} 0zM${x + w / 2} ${y}v${-w / 2}M${x + w / 2} ${y}l${-w * .36} ${-w * .35}M${x + w / 2} ${y}l${w * .36} ${-w * .35}" fill="none" stroke="var(--town-cream)" stroke-width="2"/>`;
  }
  if (o.light === 'bar') { glass += r(x, y - 20, w, 18, PANE); front += `<path d="M${x + 1} ${y - 20}h${w - 2}v18h${2 - w}z" fill="none" stroke="${fill}" stroke-width="2"/>`; }
  glass += r(x, y, w, h, 'var(--town-lamplight)') + p(`M${x} ${y + h}h${w}l-8-14h${16 - w}z`, 'var(--town-brass)');
  const half = w / 2 - 9;
  front += `<g class="door">${r(x, y, w, h, fill)}${o.glazed
    ? r(x + 7, y + 8, w - 14, h * .58, PANE) + p(`M${x + 7} ${y + 8}h${(w - 14) * .6}l${-(w - 14) * .6} ${h * .4}z`, 'var(--town-white)', 'opacity=".16"') + r(x + 7, y + h * .7, w - 14, h * .22, 'var(--town-black)', 'opacity=".16"')
    : [[.06, .3], [.4, .2], [.66, .26]].map(([a, b]) => r(x + 6, y + h * a, half, h * b, 'var(--town-black)', 'opacity=".2"') + r(x + w - 6 - half, y + h * a, half, h * b, 'var(--town-black)', 'opacity=".2"') + r(x + 6, y + h * a + h * b, half, 1, 'var(--town-white)', 'opacity=".25"') + r(x + w - 6 - half, y + h * a + h * b, half, 1, 'var(--town-white)', 'opacity=".25"')).join('')}
    <circle cx="${x + w - 6}" cy="${y + h * .6}" r="2.6" fill="${o.brass === false ? 'var(--town-silver)' : 'var(--town-brass)'}"/></g>`;
  front += `<path d="M${x - 1.5} ${y + h}V${y - (o.light === 'fan' ? 0 : 1.5)}h${w + 3}V${y + h}" fill="none" stroke="var(--town-night)" stroke-opacity=".35" stroke-width="1.5"/>`;
}
/** A shop window, and in it the website we'd make: the same size and care for everyone. */
function display([x, y, w, h]: Box, frame: string, s: Site, panes = 0) {
  glass += r(x, y, w, h, ROOM) + p(`M${x} ${y + h}v-9h${w}v9z`, 'var(--town-night)', 'opacity=".3"');
  for (const lx of [.25, .75]) glass += `<path d="M${x + w * lx - 5} ${y + 7}q5-6 10 0z" fill="var(--town-ink)"/><path d="M${x + w * lx} ${y}v4" stroke="var(--town-ink)"/>`;
  const sw = Math.min(w - 20, (h - 22) * 1.42), sh = sw / 1.42; glass += page(x + (w - sw) / 2, y + h - sh - 7, sw, sh, s);
  glass += `${p(`M${x + w * .62} ${y}h${w * .16}l${-w * .42} ${h}h${-w * .16}z`, 'var(--town-white)', 'opacity=".09"')}`;
  front += `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="none" stroke="${frame}" stroke-width="5"/>` + shade(x + 2, y + 2, w - 4, 3, .3);
  for (let i = 1; i <= panes; i++) front += r(x + i * w / (panes + 1) - 1, y, 2, h * .15, frame);
  if (panes) front += r(x, y + h * .15, w, 2.5, frame);
}
interface Site { bg: string; fg: string; btn: string; lines: [string, string]; art: string; name: string; serif?: boolean }
/** A small, believable website. Pictures are drawn in a 50 x 60 box. */
function page(x: number, y: number, w: number, h: number, s: Site) {
  const k = w / 140, font = s.serif ? 'Hepta Slab Variable' : 'Figtree Variable';
  return `<g transform="translate(${x} ${y}) scale(${k})">${r(-2, -2, 144, 102.6, 'var(--town-ink)', 'rx="3"')}${r(0, 0, 140, 98.6, 'var(--town-white)', 'rx="1.5"')}
  <text x="7" y="10.500" font-family="${font}" font-weight="700" font-size="6" fill="var(--town-charcoal)">${s.name}</text>${[86, 99, 112].map((a) => r(a, 7, 9, 1.6, 'var(--town-grey)')).join('')}${r(124, 5, 11, 5.6, s.btn, 'rx="1.2"')}
  ${r(0, 15, 140, 62, s.bg)}<text x="7" y="34" font-family="${font}" font-weight="${s.serif ? 550 : 700}" font-size="10.200" letter-spacing="-.2" fill="${s.fg}"><tspan>${s.lines[0]}</tspan><tspan x="7" dy="11.500">${s.lines[1]}</tspan></text>
  ${r(7, 52, 48, 1.8, s.fg, 'opacity=".45"')}${r(7, 56.5, 36, 1.8, s.fg, 'opacity=".45"')}${r(7, 63, 27, 8, s.btn, 'rx="1.5"')}${r(12, 66.300, 17, 1.6, 'var(--town-white)')}
  <svg x="82" y="15" width="58" height="62" viewBox="0 0 50 60" preserveAspectRatio="xMidYMid slice">${s.art}</svg>
  ${[7, 51, 95].map((a) => r(a, 82, 38, 3, 'var(--town-silver)') + r(a, 88, 30, 1.8, 'var(--town-line)') + r(a, 92, 34, 1.8, 'var(--town-line)')).join('')}</g>`;
}
/** A painted sign board. */
function fascia(x: number, y: number, w: number, h: number, fill: string, text: string, ink: string, o: { size?: number; sans?: boolean; space?: number; weight?: number } = {}) {
  front += r(x, y, w, h, fill) + r(x, y, w, 2, 'var(--town-white)', 'opacity=".22"') + shade(x, y + h - 2, w, 2, .25) + letters(x + w / 2, y + h / 2, text, ink, o);
}
const letters = (x: number, y: number, t: string, ink: string, o: { size?: number; sans?: boolean; space?: number; weight?: number } = {}) =>
  `<text x="${x + (o.space ?? 2) / 2}" y="${y + (o.size ?? 17) * .36}" text-anchor="middle" font-family="${o.sans ? 'Figtree Variable' : 'Hepta Slab Variable'}" font-weight="${o.weight ?? 600}" font-size="${o.size ?? 17}" letter-spacing="${o.space ?? 2}" fill="${ink}">${t}</text>`;
/** A pulled-out canvas awning, seen from the front. */
function awning(x: number, y: number, w: number, a: string, b: string, n: number) {
  const s = w / n; let t = '';
  for (let i = 0; i < n; i++) t += p(`M${x + i * s} ${y}h${s}v30h${-s}z`, i % 2 ? b : a) + p(`M${x + i * s} ${y + 30}h${s}v5a${s / 2} 5 0 0 1 ${-s} 0z`, i % 2 ? b : a);
  front += t + p(`M${x} ${y}h${w}v30h${-w}z`, 'url(#fold)') + shade(x, y + 29, w, 1.5, .25) + shade(x + 4, y + 40, w - 8, 9, .22);
}
const pier = (x: number, y: number, w: number, fill: string) => { front += r(x, y, w, G - y, fill) + r(x + 2.5, y + 12, w - 5, G - y - 34, 'var(--town-black)', 'opacity=".1"') + r(x - 1.5, G - 14, w + 3, 14, fill) + shade(x + w - 1.5, y, 1.5, G - y, .25); };
const kick = (x: number, w: number, y: number, fill: string, n: number) => { front += r(x, y, w, G - y, fill); for (let i = 0; i < n; i++) front += `<path d="M${x + 7 + i * w / n} ${y + 7}h${w / n - 14}v${G - y - 15}h${14 - w / n}z" fill="var(--town-black)" fill-opacity=".1" stroke="var(--town-black)" stroke-opacity=".16"/>`; };
const lamp = (x: number, y: number) => { front += `<path d="M${x} ${y}v-9h8" stroke="var(--town-ink)" stroke-width="2" fill="none"/>`; front += p(`M${x - 4} ${y}h9l2 11h-13z`, 'var(--town-charcoal)') + r(x - 2, y + 3, 5, 7, 'var(--town-lamplight)'); };
const box = (x: number, y: number, w: number) => { let t = ''; for (let i = 0; i < w / 5; i++) t += `<circle cx="${x + 2 + i * 5}" cy="${y - 2 - (i * 7 % 4)}" r="${4 + i % 2}" fill="${['var(--town-leaf)', 'var(--town-leaf-light)', 'var(--town-leaf)'][i % 3]}"/>` + (i % 3 === 1 ? `<circle cx="${x + 3 + i * 5}" cy="${y - 6}" r="1.800" fill="var(--town-limestone)"/>` : ''); front += t + r(x - 2, y, w + 4, 8, 'var(--town-slate)'); };
/** A clipped bay tree in a pot. */
const bay = (x: number) => { front += r(x - 1.5, G - 50, 3, 32, 'var(--town-bark)') + `<circle cx="${x}" cy="${G - 62}" r="17" fill="var(--town-leaf)"/><path d="M${x - 15} ${G - 68}a17 17 0 0 1 24-9a22 22 0 0 0-24 9z" fill="var(--town-leaf-light)"/>` + p(`M${x - 11} ${G - 20}h22l-3 20h-16z`, 'var(--town-slate)') + r(x - 12.5, G - 22, 25, 4, 'var(--town-storm)'); };

const art = {
  bread: `${r(0, 0, 50, 60, 'var(--town-crust)')}${r(0, 40, 50, 20, 'var(--town-wood)')}<path d="M7 41c-3-14 7-20 19-20s21 6 18 20z" fill="var(--town-loaf)"/><path d="M14 27l5 9M23 24l4 11M33 25l3 9" stroke="var(--town-copper)" stroke-width="2.500" stroke-linecap="round"/>${r(3, 41, 44, 4, 'var(--town-hair)')}`,
  law: `${r(0, 0, 50, 60, 'var(--town-navy)')}${[[5, 24, 'var(--town-wood)'], [12, 30, 'var(--town-fog)'], [18, 27, 'var(--town-oxblood)'], [26, 32, 'var(--town-ochre)'], [32, 26, 'var(--town-petrol)'], [40, 30, 'var(--town-wood)']].map(([x, h, f]) => r(+x, 52 - +h, 6, +h, String(f)) + r(+x, 52 - +h + 4, 6, 1.5, 'var(--town-white)', 'opacity=".4"')).join('')}${r(0, 52, 50, 3, 'var(--town-night)')}`,
  house: `${r(0, 0, 50, 60, 'var(--town-sky)')}${p('M6 32L25 15l19 17z', 'var(--town-brick)')}${r(10, 32, 30, 22, 'var(--town-oat)')}${r(14, 37, 8, 8, 'var(--town-steel-dark)')}${r(28, 37, 7, 17, 'var(--town-bottle)')}${r(0, 54, 50, 6, 'var(--town-leaf-light)')}<circle cx="25" cy="35" r="9" fill="var(--town-white)" opacity=".92"/><path d="M22.500 30.500l7 4.500-7 4.500z" fill="var(--town-charcoal)"/>`,
  hair: `${r(0, 0, 50, 60, 'var(--town-blush)')}<path d="M12 60c0-10 4-13 9-15v-6h9v6c6 2 11 6 11 15z" fill="var(--town-room)"/><ellipse cx="25.500" cy="30" rx="8.500" ry="11" fill="var(--town-skin)"/><path d="M15 42c-4-18 1-27 11-27s15 8 11 25c-3-4-1-13-7-16c-4 3-9 4-12 4c-1 6 0 9-3 14z" fill="var(--town-hair)"/>`,
  tap: `${r(0, 0, 50, 60, 'var(--town-mist)')}<path d="M8 27h17c9 0 14 5 14 13h-8c0-4-2-5-6-5H8z" fill="var(--town-steel)"/>${r(4, 23, 5, 16, 'var(--town-steel-dark)')}${r(18, 17, 4, 11, 'var(--town-steel)')}${r(12, 14, 16, 4, 'var(--town-steel-dark)')}<path d="M35 43c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8z" fill="var(--town-water)"/>`,
  ledger: `${r(0, 0, 50, 60, 'var(--town-line)')}${r(9, 10, 32, 42, 'var(--town-white)')}${r(9, 10, 32, 7, 'var(--town-bottle)')}${[0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => r(13 + j * 7, 21 + i * 7, 4, 4, i === 2 && j === 1 ? 'var(--town-copper)' : 'var(--town-silver)')).join('')).join('')}`,
  hills: `${r(0, 0, 50, 60, 'var(--town-dusk)')}<circle cx="34" cy="20" r="6" fill="var(--town-oat)"/>${p('M0 40l15-14 12 12 9-7 14 12v17H0z', 'var(--town-mauve)')}${p('M0 48l20-8 30 9v11H0z', 'var(--town-storm)')}<path d="M21 46c0-3 1-4 2-4s2 1 2 4v6h-4zM26 47c0-3 1-4 2-4s2 1 3 9h-6z" fill="var(--town-indigo)"/>`,
  dog: `${r(0, 0, 50, 60, 'var(--town-sky)')}<path d="M10 60c0-14 4-20 8-23h14c5 3 9 9 9 23z" fill="var(--town-tan)"/><path d="M16 22c0-8 5-11 10-11s10 3 10 11v9c0 7-5 11-10 11s-10-4-10-11z" fill="var(--town-crust)"/><path d="M17 13c-7 0-9 9-7 18c4 1 7-2 8-6zM35 13c7 0 9 9 7 18c-4 1-7-2-8-6z" fill="var(--town-wood)"/><path d="M21 30c0-4 2-6 5-6s5 2 5 6c0 5-2 8-5 8s-5-3-5-8z" fill="var(--town-cream)"/><circle cx="21.500" cy="22" r="1.500" fill="var(--town-ink)"/><circle cx="30.500" cy="22" r="1.500" fill="var(--town-ink)"/><path d="M23.500 27h5l-2.500 3z" fill="var(--town-ink)"/><path d="M17 45c6 3 12 3 18 0" stroke="var(--town-rust)" stroke-width="3" fill="none"/>`,
  bulb: `${r(0, 0, 50, 60, 'var(--town-slate)')}<circle cx="25" cy="28" r="20" fill="var(--town-gilt)" opacity=".18"/><path d="M19 38c0-5-6-7-6-14a12 12 0 0 1 24 0c0 7-6 9-6 14z" fill="var(--town-lamplight)"/><path d="M21 38l-2-12 6 4 6-4-2 12" stroke="var(--town-amber)" stroke-width="1.300" fill="none"/>${r(19, 39, 12, 3, 'var(--town-grey)')}${r(19, 43, 12, 3, 'var(--town-steel)')}${r(21.500, 47, 7, 3, 'var(--town-steel-dark)')}<path d="M25 0v11" stroke="var(--town-grey)"/>`,
  weight: `${r(0, 0, 50, 60, 'var(--town-petrol)')}${r(0, 47, 50, 13, 'var(--town-teal)')}<path d="M6 32h38" stroke="var(--town-silver)" stroke-width="4"/>${[[8, 20, 24], [13, 15, 34], [32, 15, 34], [38, 20, 24]].map(([a, b, h]) => r(a, b, 5, h, 'var(--town-ink)', 'rx="1.5"')).join('')}${r(3, 28, 4, 8, 'var(--town-amber)', 'rx="1"')}${r(44, 28, 4, 8, 'var(--town-amber)', 'rx="1"')}`,
  chart: `${r(0, 0, 50, 60, 'var(--town-mist)')}<circle cx="17" cy="23" r="6" fill="var(--town-wood)"/><path d="M6 46c0-10 4-15 11-15s11 5 11 15z" fill="var(--town-petrol)"/><circle cx="34" cy="25" r="6" fill="var(--town-skin)"/><path d="M28 22c0-8 12-8 12 1c-4 0-7-2-9-3z" fill="var(--town-hair)"/><path d="M23 46c0-9 4-13 11-13s11 4 11 13z" fill="var(--town-rust)"/>${r(0, 46, 50, 14, 'var(--town-tan)')}${r(14, 41, 15, 8, 'var(--town-cream)', 'rx="1"')}`,
  basket: `${r(0, 0, 50, 60, 'var(--town-sand)')}<circle cx="17" cy="28" r="8" fill="var(--town-rust)"/><circle cx="31" cy="27" r="7" fill="var(--town-brass)"/><path d="M22 30L16 8l5 2 2-6 3 6 4-3-2 9-2 14z" fill="var(--town-leaf)"/><path d="M34 31l6-17 4 2-4 16z" fill="var(--town-copper)"/><path d="M6 33h38l-5 21H11z" fill="var(--town-wood)"/><path d="M8 40h34M10 47h30M17 33l2 21M25 33v21M33 33l-2 21" stroke="var(--town-crust)" stroke-width="1.800"/>${r(4, 31, 42, 4, 'var(--town-bark)')}`,
  yours: `<path d="M4 4h42v52H4z" fill="none" stroke="var(--town-steel)" stroke-width="1.500" stroke-dasharray="4 3"/><path d="M25 22v16M17 30h16" stroke="var(--town-steel)" stroke-width="2"/>`,
};

const draw: Record<string, [number, () => void]> = {
  bakery: [268, () => {
    const W = 268, t = 'var(--town-oat)'; behind(70, 84, 1.1); behind(190, 92, .9); wall(W, 128, 'var(--town-brick)', 'brick'); cornice(W, 118, 'var(--town-sand)', 15);
    [34, 110, 186].forEach((x, i) => sash([x, 160, 46, 74], 'var(--town-cream)', t, { arch: true, blind: i === 1 ? .3 : 0 })); box(108, 232, 50);
    pier(0, 266, 14, 'var(--town-pine)'); pier(W - 14, 266, 14, 'var(--town-pine)'); pier(172, 300, 10, 'var(--town-pine)');
    display([14, 300, 158, 108], 'var(--town-pine)', { bg: 'var(--town-oat)', fg: 'var(--town-hair)', btn: 'var(--town-rust)', lines: ['Fresh bread,', 'every day'], art: art.bread, name: 'Juniper Street', serif: true }); kick(14, 158, 408, 'var(--town-pine)', 3);
    door([190, 318, 54, 122], 'var(--town-pine)', { glazed: true }); fascia(0, 258, W, 30, 'var(--town-pine)', 'BAKERY', 'var(--town-gilt)', { space: 5 }); awning(10, 288, 164, 'var(--town-rust)', 'var(--town-linen)', 11);
  }],
  lawyer: [276, () => {
    const W = 276, s = 'var(--town-limestone)', d = 'var(--town-putty)'; wall(W, 52, s, 'ashlar'); cornice(W, 42, 'var(--town-stucco)', 17, 11); back += r(6, 28, W - 12, 14, s) + r(2, 25, W - 4, 4, d) + r(0, 256, W, 7, d) + shade(0, 263, W, 3);
    [30, 115, 200].forEach((x, i) => { sash([x, 92, 46, 62], 'var(--town-cream)', d, { hood: true, bars: 2 }); sash([x, 180, 46, 70], 'var(--town-cream)', d, { hood: true, bars: 2 }); });
    display([24, 292, 138, 104], 'var(--town-cream)', { bg: 'var(--town-line)', fg: 'var(--town-navy)', btn: 'var(--town-navy)', lines: ['Clear advice', 'for families'], art: art.law, name: 'Hale &amp; Moreno', serif: true }); front += r(18, 396, 150, 7, d) + shade(18, 403, 150, 3) + r(18, 282, 150, 9, d);
    door([202, 320, 46, 106], 'var(--town-navy)', { light: 'fan' }); front += r(188, 284, 8, 142, 'var(--town-linen)') + r(254, 284, 8, 142, 'var(--town-linen)') + r(185, 420, 14, 6, 'var(--town-linen)') + r(251, 420, 14, 6, 'var(--town-linen)') + p('M180 284h90l-45-17z', 'var(--town-linen)') + `<path d="M180 284h90l-45-17z" fill="none" stroke="var(--town-night)" stroke-opacity=".18"/>` + r(182, 426, 86, 7, 'var(--town-taupe)') + r(174, 433, 102, 7, 'var(--town-taupe)');
    front += r(168, 338, 17, 0, d) + r(165, 330, 20, 26, 'var(--town-brass)', 'rx="1"') + [336, 341, 346, 351].map((y, i) => r(168, y, i ? 14 : 14, 1.4, 'var(--town-bark)')).join('');
    front += letters(93, 273, 'LAW OFFICE', 'var(--town-slate)', { size: 12.5, space: 4, weight: 600 }); lamp(176, 312);
  }],
  creator: [262, () => {
    const W = 262, f = 'var(--town-ink)'; wall(W, 96, 'var(--town-iron)', 'brick'); back += r(-2, 90, W + 4, 8, 'var(--town-slate)') + r(-2, 90, W + 4, 2, 'var(--town-white)', 'opacity=".2"');
    for (const x of [24, 139]) { glass += r(x, 124, 99, 104, PANE) + `${p(`M${x} 200V124h62z`, 'var(--town-white)', 'opacity=".14"')}`; for (const i of [0, 1, 2, 3]) front += r(x + i * 33 - 1.5, 124, 3, 104, f); for (const i of [0, 1, 2, 3]) front += r(x, 124 + i * 34.6 - 1.5, 99, 3, f); back += r(x - 5, 229, 109, 6, 'var(--town-slate)') + r(x - 4, 114, 107, 9, 'var(--town-storm)'); }
    glass += `<circle cx="188.500" cy="176" r="10" fill="none" stroke="var(--town-cream)" stroke-width="4"/><path d="M188.500 188v40M178 228l10.500-14 10.500 14" stroke="var(--town-ink)" stroke-width="2.500" fill="none"/>`;
    display([16, 288, 160, 120], f, { bg: 'var(--town-charcoal)', fg: 'var(--town-cream)', btn: 'var(--town-amber)', lines: ['Old houses,', 'made right'], art: art.house, name: 'Studio Wren' }); kick(16, 160, 408, 'var(--town-charcoal)', 1);
    door([194, 312, 52, 128], 'var(--town-copper)', { glazed: true, brass: false, light: 'bar' }); front += r(0, 246, W, 28, 'var(--town-charcoal)') + shade(0, 274, W, 4) + letters(W / 2, 260, 'CREATOR', 'var(--town-cream)', { sans: true, size: 16, space: 8, weight: 600 }); lamp(30, 250);
  }],
  salon: [236, () => {
    const W = 236, c = 'var(--town-blush)', t = 'var(--town-cream)'; behind(205, 100, .8); wall(W, 146, c, 'plain'); back += r(0, 146, W, 4, t) + p(`M30 146c30 0 40-26 88-26s58 26 88 26z`, c) + `<path d="M28 146c30 0 42-27 90-27s60 27 90 27" fill="none" stroke="${t}" stroke-width="5"/><circle cx="118" cy="138" r="6" fill="${t}"/>` + r(0, 254, W, 5, t);
    [40, 146].forEach((x, i) => { sash([x, 176, 50, 68], 'var(--town-moss)', t, { blind: .22 }); front += r(x - 17, 176, 13, 68, 'var(--town-sage)') + r(x + 54, 176, 13, 68, 'var(--town-sage)'); for (let y = 181; y < 240; y += 5) front += shade(x - 15, y, 9, 1, .25) + shade(x + 56, y, 9, 1, .25); });
    display([16, 300, 134, 106], 'var(--town-moss)', { bg: 'var(--town-linen)', fg: 'var(--town-hair)', btn: 'var(--town-moss)', lines: ['Good hair,', 'no fuss'], art: art.hair, name: 'Marlow', serif: false }); kick(16, 134, 406, 'var(--town-sage)', 2);
    door([168, 314, 50, 126], 'var(--town-moss)', { glazed: true }); fascia(8, 264, W - 16, 27, 'var(--town-slate)', 'SALON', 'var(--town-oat)', { sans: true, space: 9, weight: 500, size: 16 }); bay(159);
  }],
  plumber: [290, () => {
    const W = 290, d = 'var(--town-petrol)'; wall(W, 178, 'var(--town-tan)', 'brick'); back += p('M-3 180L145 104l148 76z', 'var(--town-storm)') + `<path d="M-3 180L145 104l148 76" fill="none" stroke="var(--town-linen)" stroke-width="6"/>` + p('M24 178L145 116l121 62z', 'var(--town-tan)') + p('M24 178L145 116l121 62z', 'url(#brick)');
    glass += `<circle cx="145" cy="158" r="15" fill="${PANE}"/>`; front += `<circle cx="145" cy="158" r="15" fill="none" stroke="var(--town-linen)" stroke-width="4"/><path d="M130 158h30M145 143v30" stroke="var(--town-linen)" stroke-width="2"/>`;
    [26, 218].forEach((x, i) => sash([x, 200, 46, 46], 'var(--town-cream)', 'var(--town-sand)')); front += letters(145, 218, 'PLUMBER', 'var(--town-cream)', { size: 18, space: 2.5, weight: 700 }) + letters(145, 236, 'WATER HEATERS &amp; LEAKS', 'var(--town-cream)', { sans: true, size: 7.6, space: 1, weight: 600 });
    display([22, 290, 152, 112], d, { bg: 'var(--town-teal)', fg: 'var(--town-white)', btn: 'var(--town-amber)', lines: ['No hot water?', 'Call us now'], art: art.tap, name: 'Ridgeway Plumbing' }); kick(22, 152, 402, d, 2); back += r(14, 272, 168, 10, 'var(--town-sand)');
    door([202, 312, 56, 128], d, { glazed: true, light: 'bar' }); back += r(194, 278, 72, 9, 'var(--town-sand)'); lamp(188, 318);
  }],
  other: [244, () => {
    const W = 244, d = 'var(--town-shale)'; behind(120, 104, 1.1); behind(205, 110, .8); wall(W, 150, 'var(--town-stucco)', 'plain'); cornice(W, 140, 'var(--town-taupe)', 11);
    [34, 99, 164].forEach((x, i) => sash([x, 180, 44, 62], 'var(--town-cream)', 'var(--town-limestone)'));
    display([16, 300, 140, 108], d, { bg: 'var(--town-cream)', fg: 'var(--town-iron)', btn: 'var(--town-rust)', lines: ['Your name,', 'your words'], art: art.yours, name: 'Your business' }); kick(16, 140, 408, d, 2);
    door([174, 314, 52, 126], 'var(--town-rust)', { glazed: true }); fascia(8, 262, W - 16, 30, 'var(--town-cream)', 'YOUR PLACE', 'var(--town-rust)', { space: 3, size: 16 });
    front += `<path d="M190 334l10-8 10 8" stroke="var(--town-slate)" fill="none"/>` + r(184, 334, 32, 16, 'var(--town-white)') + letters(200, 342, 'OPEN', 'var(--town-rust)', { sans: true, size: 8.5, space: 1, weight: 700 });
  }],
  photo: [232, () => {
    const W = 232; wall(W, 76, 'var(--town-shale)', 'plain'); cornice(W, 66, 'var(--town-fog)', 9);
    [32, 140].forEach((x, i) => { sash([x, 108, 60, 56], 'var(--town-cream)', 'var(--town-fog)', { bars: 2 }); sash([x, 190, 60, 56], 'var(--town-cream)', 'var(--town-fog)', { bars: 2 }); });
    display([16, 296, 134, 110], 'var(--town-linen)', { bg: 'var(--town-cream)', fg: 'var(--town-indigo)', btn: 'var(--town-indigo)', lines: ['The day, as', 'it felt'], art: art.hills, name: 'Ana Reyes', serif: true }); kick(16, 134, 406, 'var(--town-grey)', 1);
    door([168, 314, 48, 126], 'var(--town-charcoal)', { glazed: true }); front += r(8, 262, W - 16, 24, 'var(--town-cream)') + shade(8, 286, W - 16, 3) + letters(W / 2, 274, 'PHOTOGRAPHER', 'var(--town-charcoal)', { sans: true, size: 12.5, space: 5, weight: 600 });
  }],
  cpa: [266, () => {
    const W = 266, t = 'var(--town-sand)', g = 'var(--town-bottle)'; wall(W, 90, 'var(--town-umber)', 'brick'); cornice(W, 80, t, 13); back += r(0, 168, W, 5, t) + r(0, 254, W, 6, t);
    [28, 110, 192].forEach((x, i) => { sash([x, 112, 46, 50], 'var(--town-linen)', t); sash([x, 190, 46, 58], 'var(--town-linen)', t); });
    display([18, 298, 144, 108], g, { bg: 'var(--town-cream)', fg: 'var(--town-pine)', btn: 'var(--town-bottle)', lines: ['Taxes done.', 'Sleep well.'], art: art.ledger, name: 'Okafor CPA' }); kick(18, 144, 406, g, 2);
    door([186, 322, 52, 118], g, { light: 'bar' }); fascia(10, 266, 160, 26, g, 'CPA', 'var(--town-gilt)', { space: 6, size: 16 }); front += r(176, 290, 72, 8, t); bay(174);
  }],
  vet: [254, () => {
    const W = 254, t = 'var(--town-cream)', d = 'var(--town-petrol)'; behind(50, 130, .9); wall(W, 186, 'var(--town-leaf-pale)', 'boards'); back += p('M-4 188L127 92l131 96z', t) + p('M12 184L127 101l115 83z', 'var(--town-leaf-pale)') + p('M12 184L127 101l115 83z', 'url(#boards)') + shade(0, 188, W, 4);
    sash([101, 142, 52, 62], t, t, { bars: 2 });
    display([18, 298, 142, 108], t, { bg: 'var(--town-mist)', fg: 'var(--town-navy)', btn: 'var(--town-copper)', lines: ['New patients', 'welcome'], art: art.dog, name: 'Mill Lane Vets' }); kick(18, 142, 406, t, 2);
    door([182, 318, 52, 122], d, { glazed: true }); fascia(10, 236, W - 20, 30, d, 'VET', t, { space: 9, size: 18 }); back += p(`M4 272h${W - 8}l6 14h${4 - W}z`, 'var(--town-storm)'); 
  }],
  electrician: [248, () => {
    const W = 248, d = 'var(--town-charcoal)', t = 'var(--town-sand)'; wall(W, 164, 'var(--town-ochre)', 'brick'); back += r(68, 142, 112, 24, 'var(--town-ochre)') + r(68, 142, 112, 24, 'url(#brick)') + r(64, 136, 120, 7, t) + r(-3, 160, 70, 7, t) + r(181, 160, 70, 7, t);
    for (const x of [22, 136]) { glass += r(x, 190, 90, 52, PANE) + p(`M${x} 232v-42h40z`, 'var(--town-white)', 'opacity=".2"'); for (const i of [0, 1, 2, 3]) front += r(x + i * 30 - 1.5, 190, 3, 52, d); front += r(x, 188.5, 90, 3, d) + r(x, 215, 90, 2, d); back += r(x - 4, 242, 98, 6, t); }
    display([16, 300, 148, 106], d, { bg: 'var(--town-indigo)', fg: 'var(--town-cream)', btn: 'var(--town-brass)', lines: ['Panel upgrades,', 'done to code'], art: art.bulb, name: 'Brightwell Electric' }); kick(16, 148, 406, d, 2);
    door([182, 316, 50, 124], d, { glazed: true }); fascia(0, 260, W, 30, d, 'ELECTRICIAN', 'var(--town-gilt)', { sans: true, size: 15, space: 5, weight: 600 }); lamp(174, 318);
  }],
  gym: [282, () => {
    const W = 282, d = 'var(--town-navy)', t = 'var(--town-taupe)'; wall(W, 110, 'var(--town-shale)', 'brick'); cornice(W, 100, t, 12);
    for (const x of [26, 108, 190]) { const a = `M${x} 238v-66a33 33 0 0 1 66 0v66z`; glass += p(a, PANE) + p(`M${x + 2} 220v-46a31 31 0 0 1 24-30z`, 'var(--town-white)', 'opacity=".2"'); front += `<path d="${a}M${x + 22} 238v-96M${x + 44} 238v-96M${x} 172h66M${x} 205h66" fill="none" stroke="${d}" stroke-width="3"/>`; back += p(`M${x - 6} 172a39 39 0 0 1 78 0h-6a33 33 0 0 0-66 0z`, t) + r(x - 5, 238, 76, 6, t); }
    display([18, 296, 156, 112], d, { bg: 'var(--town-navy)', fg: 'var(--town-white)', btn: 'var(--town-amber)', lines: ['First visit', 'is on us'], art: art.weight, name: 'Northside Gym' }); kick(18, 156, 408, d, 2);
    door([202, 312, 60, 128], d, { glazed: true, brass: false }); fascia(0, 254, W, 32, d, 'GYM', 'var(--town-cream)', { sans: true, size: 19, space: 12, weight: 700 });
  }],
  consultant: [240, () => {
    const W = 240, t = 'var(--town-linen)', d = 'var(--town-oxblood)'; wall(W, 150, 'var(--town-umber)', 'brick'); back += p('M-4 152l20-46h208l20 46z', 'var(--town-storm)') + r(196, 82, 22, 42, 'var(--town-umber)') + r(193, 78, 28, 6, t) + r(-3, 150, W + 6, 6, t);
    [30, 92].forEach((x) => sash([x, 184, 42, 66], t, t)); sash([178, 184, 38, 66], t, t);
    back += p('M10 284l12-14h128l12 14z', 'var(--town-storm)'); display([18, 290, 136, 102], t, { bg: 'var(--town-cream)', fg: 'var(--town-charcoal)', btn: 'var(--town-petrol)', lines: ['Hire better,', 'sooner'], art: art.chart, name: 'Priya Nair', serif: true }); front += r(12, 392, 148, 7, t) + r(18, 399, 136, 41, 'var(--town-umber)') + r(18, 399, 136, 41, 'url(#brick)');
    for (let x = 16; x < 158; x += 13) front += `<circle cx="${x}" cy="${430 - x % 3}" r="10" fill="${x % 2 ? 'var(--town-leaf)' : 'var(--town-leaf-light)'}"/>`;
    door([178, 318, 44, 114], d, { light: 'fan' }); front += r(172, 432, 56, 8, 'var(--town-putty)'); fascia(46, 258, 146, 20, 'var(--town-charcoal)', 'CONSULTANT', 'var(--town-cream)', { sans: true, size: 11, space: 3, weight: 600 });
  }],
  charity: [286, () => {
    const W = 286, t = 'var(--town-linen)', g = 'var(--town-bottle)'; wall(W, 176, 'var(--town-limestone)', 'ashlar'); back += p('M-4 178L143 96l147 82z', 'var(--town-storm)') + p('M16 176L143 105l127 71z', 'var(--town-sand)') + r(-3, 174, W + 6, 8, t) + shade(0, 182, W, 4, .2);
    glass += `<circle cx="143" cy="148" r="16" fill="${PANE}"/>`; front += `<circle cx="143" cy="148" r="16" fill="none" stroke="${t}" stroke-width="4"/><path d="M127 148h32M143 132v32" stroke="${t}" stroke-width="2"/>`;
    [26, 84, 158, 216].forEach((x) => sash([x, 198, 42, 52], t, 'var(--town-putty)'));
    display([18, 298, 152, 108], g, { bg: 'var(--town-oat)', fg: 'var(--town-bottle)', btn: 'var(--town-rust)', lines: ['Food for', 'every table'], art: art.basket, name: 'Hill Street Pantry', serif: true }); kick(18, 152, 406, g, 2);
    door([198, 308, 64, 126], g); front += `<path d="M230 308v126" stroke="var(--town-night)" stroke-opacity=".5" stroke-width="2"/>` + r(190, 434, 80, 6, 'var(--town-taupe)'); fascia(14, 262, W - 28, 27, g, 'CHARITY', 'var(--town-gilt)', { space: 6, size: 16 });
  }],
};
/** Draws one building, or nothing if it isn't on the street. */
export function building(id: string) {
  const [width, paint] = draw[id] ?? [0, () => {}];
  back = glass = front = '';
  paint();
  return { width, svg: back + glass + front };
}

/** A street lamp on the line between two buildings. */
export const lampPost = (x: number) => `<g transform="translate(${x} 0)"><path d="M0 440V296" stroke="var(--town-charcoal)" stroke-width="4"/>${p('M-6 440h12l-2-14h-8z', 'var(--town-charcoal)')}${p('M-8 296h16l3-22h-22z', 'var(--town-oat)')}${p('M-13 274h26l-9-9h-8z', 'var(--town-charcoal)')}</g>`;
