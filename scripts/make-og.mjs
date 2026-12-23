import sharp from "sharp";

const bg = await sharp("public/images/hero.jpg")
	.resize(1200, 630, { fit: "cover", position: "bottom" })
	.toBuffer();

const overlay = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="veil" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f8f5ee" stop-opacity="0.97"/>
      <stop offset="0.42" stop-color="#f8f5ee" stop-opacity="0.88"/>
      <stop offset="0.72" stop-color="#f8f5ee" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#f8f5ee" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="bottom" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.6" stop-color="#f5f1e7" stop-opacity="0"/>
      <stop offset="1" stop-color="#f5f1e7" stop-opacity="0.75"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#veil)"/>
  <rect width="1200" height="630" fill="url(#bottom)"/>
  <rect x="92" y="104" width="68" height="68" rx="12" fill="#b5462f"/>
  <rect x="96" y="108" width="60" height="60" rx="9" fill="none" stroke="#fdf3df" stroke-opacity="0.55" stroke-width="1.5"/>
  <text x="126" y="152" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="600" font-size="42" fill="#fdf3df">K</text>
  <text x="88" y="320" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="500" font-size="190" fill="#24332d" letter-spacing="-2">Kio</text>
  <text x="96" y="378" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="28" fill="#5b5548" letter-spacing="3">Builder · Writer</text>
  <line x1="96" y1="418" x2="520" y2="418" stroke="#b39456" stroke-opacity="0.65" stroke-width="1.5"/>
  <text x="96" y="468" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="34" fill="#33564a">Building small software</text>
  <text x="96" y="510" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="34" fill="#33564a">for global users.</text>
  <text x="96" y="574" font-family="Georgia, 'Times New Roman', serif" font-size="14" fill="#7f7666" letter-spacing="1.5">FRESHMAN AT ZJU · I WRITE DOWN WHAT BREAKS · SHIPPING IN PUBLIC</text>
  <text x="1100" y="574" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-size="16" fill="#6f7a70">xuejiashuai0629.github.io</text>
</svg>
`);

await sharp(bg)
	.composite([{ input: overlay }])
	.jpeg({ quality: 88, mozjpeg: true })
	.toFile("public/images/og.jpg");

console.log("og.jpg written");
