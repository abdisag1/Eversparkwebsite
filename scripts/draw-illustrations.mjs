// Draws the energy illustrations in public/images from code, in the brand colours.
// Run with: node scripts/draw-illustrations.mjs
import sharp from 'sharp'
const leaf = '#134e4a', deep = '#0d3a37', teal = '#109589', gold = '#bfab30', light = '#d6eae0', paper = '#fffefc', earth = '#522a28', mist = '#e4e9e6', ink = '#1b211f'
const line = (d, c = light, w = 6, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`
const rect = (x, y, w, h, f, r = 0, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`
const rings = (cx, cy, r0, n, step, c, o) => Array.from({ length: n }, (_, i) => `<circle cx="${cx}" cy="${cy}" r="${r0 + i * step}" fill="none" stroke="${c}" stroke-width="2" opacity="${o * (1 - i / n)}"/>`).join('')
const sun = (x, y, r) => rings(x, y, r + 18, 12, 18, gold, 0.8) + `<circle cx="${x}" cy="${y}" r="${r}" fill="${gold}"/>`
// Panel seen at an angle: four corners plus a grid.
const panel = (p, cols, rows) => {
  const at = (u, v) => [0, 1].map((k) => (p[0][k] * (1 - u) + p[1][k] * u) * (1 - v) + (p[3][k] * (1 - u) + p[2][k] * u) * v)
  let s = `<polygon points="${p.map((q) => q.join(',')).join(' ')}" fill="${teal}" stroke="${paper}" stroke-width="7" stroke-linejoin="round"/>`
  for (let i = 1; i < cols; i++) s += line(`M${at(i / cols, 0)} L${at(i / cols, 1)}`, light, 3)
  for (let i = 1; i < rows; i++) s += line(`M${at(0, i / rows)} L${at(1, i / rows)}`, light, 3)
  return s
}
const drop = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-22C10-8 15 0 15 8a15 15 0 0 1-30 0C-15 0-10-8 0-22Z" fill="${c}"/>`
const svg = (w, h, bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${rect(0, 0, w, h, bg)}${body}</svg>`

const pumping = svg(1200, 1200, leaf, [
  sun(210, 220, 62),
  // ground and water table
  rect(0, 640, 1200, 560, earth), rect(0, 640, 1200, 12, gold), `<path d="M0 960 Q150 940 300 960 T600 960 T900 960 T1200 960 V1200 H0Z" fill="${teal}"/>`,
  // panel
  line('M270 640 V545 M470 640 V500', paper, 12), panel([[190, 420], [500, 360], [560, 500], [250, 575]], 4, 3),
  // controller and cable
  line('M530 510 H600 V560', gold, 6), rect(570, 540, 74, 96, paper, 8), rect(586, 558, 42, 24, teal, 4), `<circle cx="607" cy="608" r="9" fill="${gold}"/>`,
  // borehole
  rect(672, 600, 76, 420, deep), rect(660, 590, 100, 24, paper, 4), line('M644 600 H690 V880', gold, 5),
  line('M710 900 V440 H860', paper, 16), rect(688, 860, 44, 140, light, 12), rect(688, 900, 44, 12, teal), rect(688, 960, 44, 12, teal),
  // tank and tap
  line('M850 640 V480 M1070 640 V480 M850 640 L1070 480 M1070 640 L850 480', paper, 9), rect(830, 462, 260, 20, paper, 4), rect(850, 270, 220, 192, light, 18), rect(850, 350, 220, 112, teal, 0), rect(850, 440, 220, 22, teal, 12), rect(910, 250, 100, 24, paper, 6),
  line('M850 300 H1070 M850 330 H1070', leaf, 3), line('M1070 440 H1128 V540', paper, 12), drop(1128, 585, 1, light), drop(1128, 625, 0.7, light),
].join(''))

const electrics = svg(1200, 1200, leaf, [
  sun(1010, 200, 56), rect(0, 900, 1200, 300, deep), rect(0, 900, 1200, 10, gold),
  // house in section
  rect(200, 470, 760, 430, paper), `<polygon points="150,480 580,230 1010,480" fill="${gold}"/>`, rect(222, 492, 716, 386, light),
  `<g transform="translate(600 226) rotate(30.2)">${rect(0, -14, 340, 26, teal, 0, `stroke="${paper}" stroke-width="6"`)}${[1, 2, 3].map((i) => line(`M${i * 85} -14 V12`, paper, 4)).join('')}</g>`,
  // floor between rooms
  rect(570, 492, 14, 386, paper),
  // cable from roof to inverter, battery and board
  line('M760 330 V560', earth, 8), rect(690, 560, 140, 100, paper, 10), rect(712, 582, 96, 30, teal, 4), `<circle cx="722" cy="636" r="7" fill="${gold}"/><circle cx="746" cy="636" r="7" fill="${teal}"/>`,
  line('M760 660 V730', earth, 8), rect(670, 730, 180, 120, leaf, 10), rect(690, 750, 36, 80, gold, 4), rect(742, 750, 36, 80, gold, 4), rect(794, 750, 36, 80, teal, 4),
  line('M690 610 H500', earth, 8), rect(410, 545, 110, 150, paper, 8), [0, 1].map((r) => [0, 1, 2].map((c) => rect(424 + c * 30, 562 + r * 62, 22, 46, r ? teal : leaf, 3)).join('')).join(''),
  // lamp and socket
  line('M465 545 V515 H320 V570', earth, 6), `<path d="M280 612 a40 40 0 0 1 80 0 Z" fill="${leaf}"/><circle cx="320" cy="618" r="16" fill="${gold}"/>`, rings(320, 618, 34, 4, 16, gold, 1),
  line('M465 695 V790 H350', earth, 6), rect(282, 756, 68, 68, paper, 8), `<circle cx="304" cy="790" r="6" fill="${ink}"/><circle cx="328" cy="790" r="6" fill="${ink}"/>`,
].join(''))

const power = svg(1200, 1200, leaf, [
  sun(230, 210, 62), rect(0, 900, 1200, 300, deep), rect(0, 900, 1200, 10, gold),
  // two rows of panels
  line('M170 900 V700 M400 900 V650', paper, 12), panel([[70, 620], [430, 540], [500, 700], [140, 790]], 4, 2),
  line('M330 640 V560', paper, 12), panel([[230, 420], [560, 350], [625, 500], [295, 575]], 4, 2),
  // cable to inverter and battery
  line('M600 460 H690 V600', gold, 7), rect(630, 590, 130, 150, paper, 12), rect(652, 614, 86, 36, teal, 5), `<circle cx="664" cy="700" r="9" fill="${gold}"/><circle cx="696" cy="700" r="9" fill="${teal}"/>`,
  line('M695 740 V800', gold, 7), rect(610, 800, 170, 100, light, 10), rect(630, 820, 32, 60, gold, 4), rect(679, 820, 32, 60, gold, 4), rect(728, 820, 32, 60, teal, 4),
  line('M760 665 H850', gold, 7),
  // health centre with lit windows
  rect(850, 520, 270, 380, paper), rect(826, 490, 318, 36, gold, 4), rect(962, 556, 46, 14, teal), rect(978, 540, 14, 46, teal),
  [0, 1, 2].map((i) => rect(880 + i * 76, 620, 56, 70, gold, 4)).join(''), rect(880, 730, 56, 70, gold, 4), rect(1032, 730, 56, 70, gold, 4), rect(956, 760, 56, 140, leaf, 4),
].join(''))

const pump = svg(900, 675, '#ffffff', [
  rings(450, 337, 200, 10, 14, teal, 0.35),
  line('M450 40 V150', teal, 26), line('M480 40 V150 Q500 170 488 210', gold, 7),
  rect(410, 140, 80, 34, ink, 6), rect(400, 170, 100, 210, mist, 8), [0, 1, 2, 3, 4].map((i) => rect(400, 200 + i * 32, 100, 6, '#b6c3bd')).join(''), rect(488, 180, 12, 200, gold),
  rect(406, 380, 88, 50, leaf), [0, 1, 2, 3, 4, 5].map((i) => rect(414 + i * 13, 388, 6, 34, light)).join(''), rect(400, 430, 100, 180, '#c6d0cb', 10), rect(400, 470, 100, 60, leaf), drop(450, 502, 1, gold), rect(416, 604, 68, 22, ink, 8),
].join(''))
const inverter = svg(900, 675, '#ffffff', [
  rings(450, 337, 270, 6, 14, teal, 0.35),
  rect(280, 110, 340, 400, mist, 24), rect(280, 110, 340, 90, leaf, 24), rect(280, 160, 340, 44, leaf), rect(330, 240, 240, 120, ink, 10),
  line('M350 325 Q385 260 420 305 T490 285 T550 270', gold, 7), [0, 1, 2].map((i) => `<circle cx="${400 + i * 50}" cy="410" r="13" fill="${[teal, gold, '#b6c3bd'][i]}"/>`).join(''),
  `<path d="M462 130 L436 162 H454 L444 188 L472 152 H453 Z" fill="${gold}"/>`, [0, 1, 2, 3].map((i) => rect(322 + i * 70, 506, 46, 26, ink, 5) + line(`M${345 + i * 70} 532 V600`, [earth, ink, gold, teal][i], 9)).join(''),
].join(''))
const battery = svg(900, 675, '#ffffff', [
  rings(450, 337, 270, 6, 14, teal, 0.35),
  [0, 1].map((k) => { const x = 210 + k * 250; return rect(x + 36, 176, 44, 30, earth, 4) + rect(x + 150, 176, 44, 30, ink, 4) + rect(x, 200, 230, 300, leaf, 14) + rect(x, 240, 230, 14, teal) + rect(x + 40, 300, 150, 60, paper, 8) + [0, 1, 2, 3].map((i) => rect(x + 50 + i * 34, 310, 26, 40, i < 3 ? gold : mist, 3)).join('') + line(`M${x + 58} 410 h30 M${x + 73} 395 v30 M${x + 142} 410 h30`, light, 7) }).join(''),
  line('M382 180 V130 H518 V180', gold, 9),
].join(''))

const out = { 'energy-power': power, 'energy-pumping': pumping, 'energy-electrics': electrics, 'solar-pump': pump, 'solar-inverter': inverter, 'solar-battery': battery }
await Promise.all(Object.entries(out).map(([n, s]) => sharp(Buffer.from(s)).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile(`public/images/${n}.jpg`)))
