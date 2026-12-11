// Generates the 1200×630 social preview images (public/og/{de,en}.png).
// Run after changing name, role or avatar:  node scripts/og-image.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const W = 1200, H = 630, A = 300; // avatar size
const text = {
  de: { role: 'AI Engineer & Full-Stack Developer', line: 'KI-Anwendungen, denen Unternehmen', line2: 'ihre Daten anvertrauen können.', foot: 'RAG · Chatbots · Agenten · Web-Apps · Essen' },
  en: { role: 'AI Engineer & Full-Stack Developer', line: 'AI applications companies can', line2: 'trust with their data.', foot: 'RAG · Chatbots · Agents · Web apps · Essen, Germany' },
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

mkdirSync('public/og', { recursive: true });
const circle = Buffer.from(`<svg width="${A}" height="${A}"><circle cx="${A / 2}" cy="${A / 2}" r="${A / 2}"/></svg>`);
const avatar = await sharp('src/assets/avatar.jpg').resize(A, A).composite([{ input: circle, blend: 'dest-in' }]).png().toBuffer();

for (const [lang, t] of Object.entries(text)) {
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#fafaf9"/>
  <rect x="0" y="${H - 12}" width="${W}" height="12" fill="#0a0a0a"/>
  <g font-family="Inter, Segoe UI, Helvetica, Arial, sans-serif" fill="#0a0a0a">
    <text x="80" y="150" font-size="26" font-family="Consolas, monospace" letter-spacing="3" fill="#737373">${esc(t.role.toUpperCase())}</text>
    <text x="80" y="245" font-size="76" font-weight="700" letter-spacing="-2">Omar Trabulsi</text>
    <text x="80" y="330" font-size="38" fill="#404040">${esc(t.line)}</text>
    <text x="80" y="380" font-size="38" fill="#404040">${esc(t.line2)}</text>
    <text x="80" y="520" font-size="24" font-family="Consolas, monospace" fill="#737373">${esc(t.foot)}</text>
  </g></svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: avatar, left: W - A - 90, top: (H - A) / 2 - 10 }])
    .png({ compressionLevel: 9 })
    .toFile(`public/og/${lang}.png`);
  console.log(`public/og/${lang}.png`);
}
