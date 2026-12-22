import sharp from "sharp";
import fs from "node:fs";
const src = "E:/DesktopNew/kio-assets/";
const out = "E:/DesktopNew/kio-site/public/images/";
const jobs = [
  ["hero-bg.png", "hero.jpg", { width: 2400, quality: 84 }],
  ["paper-texture.png", "paper.jpg", { width: 1248, quality: 78 }],
  ["plum-branch.png", "plum.jpg", { width: 900, quality: 86 }],
  ["mist-band.jpg", "mist.jpg", { width: 2000, quality: 82 }],
];
for (const [s, d, o] of jobs) {
  const img = sharp(src + s).resize({ width: o.width, withoutEnlargement: true }).jpeg({ quality: o.quality, mozjpeg: true });
  await img.toFile(out + d);
  console.log(d, fs.statSync(out + d).size);
}
await sharp("E:/DesktopNew/kio-site/src/assets/images/kio-avatar.jpg").resize({ width: 900 }).webp({ quality: 88 }).toFile(out + "kio-avatar.webp");
console.log("kio-avatar.webp", fs.statSync(out + "kio-avatar.webp").size);
