// Generates the app icons from the Mubarati mark (same drawing as src/components/brand-mark.tsx).
//   node scripts/brand-icons.cjs
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const pub = path.join(__dirname, "..", "public");
const NAVY = "#172554", AMBER = "#f59e0b";

// rx = corner radius; 0 for full-bleed icons that the OS rounds itself (Android maskable, iOS)
const mark = (rx = 15, pad = 0) => {
  const s = 64 + pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${s} ${s}">
  <rect x="${-pad}" y="${-pad}" width="${s}" height="${s}" rx="${rx}" fill="${NAVY}"/>
  <circle cx="23" cy="38" r="7.5" fill="none" stroke="#fff" stroke-width="5.5"/>
  <path d="M29 43.5L45 21" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/>
  <circle cx="48.5" cy="16" r="4.5" fill="${AMBER}"/>
</svg>`;
};

/**
 * ICO container holding PNG images (supported by every current browser).
 * @param {{ size: number, buf: Buffer }[]} pngs
 */
function ico(pngs) {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = 6 + i * 16;
    head.writeUInt8(size >= 256 ? 0 : size, o); head.writeUInt8(size >= 256 ? 0 : size, o + 1);
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(buf.length, o + 8); head.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.buf)]);
}

/** @param {string} svg @param {number} size */
const png = (svg, size) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toBuffer();

(async () => {
  fs.writeFileSync(path.join(pub, "brand", "mark.svg"), mark());
  const fav = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(mark(), size) })));
  fs.writeFileSync(path.join(pub, "favicon.ico"), ico(fav));
  fs.writeFileSync(path.join(pub, "brand", "apple-touch-icon.png"), await png(mark(0, 6), 180));
  fs.writeFileSync(path.join(pub, "brand", "icon-192.png"), await png(mark(15), 192));
  fs.writeFileSync(path.join(pub, "brand", "icon-512.png"), await png(mark(15), 512));
  fs.writeFileSync(path.join(pub, "brand", "icon-maskable-512.png"), await png(mark(0, 14), 512));
  console.log("Icons written to public/ and public/brand/");
})();
