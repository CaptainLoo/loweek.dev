import sharp from 'sharp';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0f1014"/>
  <path d="M0 470 Q 300 360 600 440 T 1200 400" fill="none" stroke="#262932" stroke-width="3"/>
  <text x="80" y="270" font-family="Helvetica, Arial, sans-serif" font-size="88" font-weight="700" fill="#edeef0">Loïc Dumont</text>
  <text x="82" y="350" font-family="Helvetica, Arial, sans-serif" font-size="44" fill="#c6f24e">Développeur full-stack · Full-stack developer</text>
  <text x="82" y="560" font-family="Courier, monospace" font-size="30" fill="#7c8290">loweek.dev</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og-default.png');
console.log('og-default.png written');
