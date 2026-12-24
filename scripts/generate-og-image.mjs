// Builds the link preview image (src/app/opengraph-image.png) shown when the site is shared
// on LinkedIn, Slack, iMessage, etc. Re-run after changing the text or artwork:
//   node scripts/generate-og-image.mjs
import sharp from "sharp";

const W = 1200;
const H = 630;
const OUT = "src/app/opengraph-image.png";

const NAME = "Franz Kieviet";
const TITLE = "Full-stack software engineer";
const SUBTITLE = "UC Berkeley EECS · Bay Area";
const URL_TEXT = "franzkieviet.com";

const PHOTO = 250; // headshot diameter
const PHOTO_X = 110;
const PHOTO_Y = 135;
const TEXT_X = 430;
const CITY_H = 150; // skyline height at full width

const background = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#9fd8f0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="${PHOTO_X + PHOTO / 2}" cy="${PHOTO_Y + PHOTO / 2}" r="${PHOTO / 2 + 8}" fill="#ffffff"/>
  <g font-family="Segoe UI, Arial, Helvetica, sans-serif">
    <text x="${TEXT_X}" y="220" font-size="80" font-weight="700" fill="#000000">${NAME}</text>
    <text x="${TEXT_X}" y="285" font-size="40" font-weight="600" fill="#385562">${TITLE}</text>
    <text x="${TEXT_X}" y="335" font-size="30" fill="#00467A">${SUBTITLE}</text>
    <rect x="${TEXT_X}" y="365" width="270" height="52" rx="26" fill="#0099D8"/>
    <text x="${TEXT_X + 135}" y="400" font-size="26" font-weight="700" fill="#ffffff" text-anchor="middle">${URL_TEXT}</text>
  </g>
</svg>`;

// Headshot cropped to a circle
const circleMask = Buffer.from(
    `<svg width="${PHOTO}" height="${PHOTO}"><circle cx="${PHOTO / 2}" cy="${PHOTO / 2}" r="${PHOTO / 2}" fill="#fff"/></svg>`,
);
const headshot = await sharp("public/headshot.jpg")
    .resize(PHOTO, PHOTO)
    .composite([{ input: circleMask, blend: "dest-in" }])
    .png()
    .toBuffer();

const city = await sharp("public/sections-dividers/divider-city.svg", { density: 150 }).resize(W, CITY_H).png().toBuffer();
const cat = await sharp("public/cat-poses/cat-walk.svg", { density: 300 }).resize({ height: 92 }).png().toBuffer();

await sharp(Buffer.from(background))
    .composite([
        { input: headshot, top: PHOTO_Y, left: PHOTO_X },
        { input: city, top: H - CITY_H, left: 0 },
        { input: cat, top: H - 100, left: 980 },
    ])
    .png()
    .toFile(OUT);

console.log(`Wrote ${OUT}`);
