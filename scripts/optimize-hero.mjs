import sharp from "sharp";

// Regenerates the responsive hero portrait variants used by
// src/components/sections/Hero.tsx. Run with: npm run optimize:hero
const widths = [360, 480, 640, 720];
const source = "public/images/ExtractedmyPhoto.webp";

for (const width of widths) {
  await sharp(source)
    .resize({ width })
    .avif({ quality: 50, effort: 9 })
    .toFile(`public/images/hero-${width}.avif`);

  await sharp(source)
    .resize({ width })
    .webp({ quality: 72, effort: 6 })
    .toFile(`public/images/hero-${width}.webp`);
}

console.log(`Generated ${widths.length * 2} hero image variants.`);
