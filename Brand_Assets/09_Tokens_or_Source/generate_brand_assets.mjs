import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const packageRoot = path.join(root, "Brand_Assets");
const publicBrand = path.join(root, "public", "assets", "brand");
const publicRoot = path.join(root, "public");

const dirs = [
  "00_Overview",
  "01_Logos/SVG",
  "01_Logos/PNG",
  "02_Icons/SVG",
  "02_Icons/PNG",
  "02_Icons/Favicons",
  "03_Colors_Typography",
  "04_Social",
  "05_Podcast",
  "06_Web",
  "07_Mockups",
  "08_Guidelines",
  "09_Tokens_or_Source",
];

for (const dir of dirs) {
  fs.mkdirSync(path.join(packageRoot, dir), { recursive: true });
}

const sourceFiles = {
  iconSvg: path.join(publicBrand, "purposeintel_icon.svg"),
  wordmarkWhiteSvg: path.join(publicBrand, "purposeintel_wordmark_white_orange.svg"),
  wordmarkBlackSvg: path.join(publicBrand, "purposeintel_wordmark_black_orange.svg"),
  wordmarkWhitePng: path.join(publicBrand, "purposeintel_wordmark_white_orange_transparent.png"),
  wordmarkBlackPng: path.join(publicBrand, "purposeintel_wordmark_black_orange_transparent.png"),
  appIconPng: path.join(publicBrand, "purposeintel_app_icon.png"),
  favicon: path.join(publicRoot, "favicon.ico"),
  icon192: path.join(publicRoot, "icon-192.png"),
  icon512: path.join(publicRoot, "icon-512.png"),
  appleTouchIcon: path.join(publicRoot, "apple-touch-icon.png"),
};

for (const [label, filePath] of Object.entries(sourceFiles)) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing approved source asset for ${label}: ${filePath}`);
  }
}

const colors = {
  purposeBlack: "#0A0A0A",
  obsidian: "#121212",
  softBlack: "#1A1A1A",
  graphite: "#2A2A2A",
  mutedGraphite: "#56524F",
  intelOrange: "#F16E4A",
  ember: "#FF8A63",
  apricot: "#FDB894",
  parchment: "#F7F1EA",
  bone: "#FFF7F1",
  white: "#FFFFFF",
};

const fonts = {
  display: "Sora",
  body: "Inter",
  accent: "IBM Plex Mono",
};

const brand = {
  name: "Purpose Intel",
  byline: "Purpose Intel by Moses Iduru",
  positioning: "Intelligence for a purposeful life",
  tone: "Bold, modern, premium, faith-rooted, intentional, sharp, practical.",
};

function write(relPath, contents) {
  const target = path.join(packageRoot, relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents, "utf8");
}

function copy(source, relPath) {
  const target = path.join(packageRoot, relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
}

function dataUri(filePath, mime) {
  return `data:${mime};base64,${fs.readFileSync(filePath).toString("base64")}`;
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const master = {
  iconSvg: dataUri(sourceFiles.iconSvg, "image/svg+xml"),
  wordmarkWhiteSvg: dataUri(sourceFiles.wordmarkWhiteSvg, "image/svg+xml"),
  wordmarkBlackSvg: dataUri(sourceFiles.wordmarkBlackSvg, "image/svg+xml"),
  wordmarkWhitePng: dataUri(sourceFiles.wordmarkWhitePng, "image/png"),
  wordmarkBlackPng: dataUri(sourceFiles.wordmarkBlackPng, "image/png"),
  appIconPng: dataUri(sourceFiles.appIconPng, "image/png"),
};

function baseCss() {
  return `
    .display { font-family: ${fonts.display}, Inter, Arial, sans-serif; font-weight: 800; letter-spacing: 0; }
    .body { font-family: ${fonts.body}, Arial, sans-serif; font-weight: 500; letter-spacing: 0; }
    .mono { font-family: "${fonts.accent}", ui-monospace, SFMono-Regular, Menlo, monospace; font-weight: 700; letter-spacing: 0.08em; }
    .small { font-size: 24px; fill: ${colors.parchment}; opacity: 0.76; }
    .label { font-size: 22px; fill: ${colors.intelOrange}; }
    .shadow { filter: drop-shadow(0 28px 52px rgba(0,0,0,0.28)); }
  `;
}

function svg(width, height, title, body, extraDefs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <defs>
    <linearGradient id="bgDeep" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.purposeBlack}"/>
      <stop offset="0.58" stop-color="${colors.obsidian}"/>
      <stop offset="1" stop-color="${colors.graphite}"/>
    </linearGradient>
    <linearGradient id="emberGlow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.intelOrange}"/>
      <stop offset="1" stop-color="${colors.apricot}"/>
    </linearGradient>
    <radialGradient id="orangeAura" cx="0.72" cy="0.22" r="0.75">
      <stop offset="0" stop-color="${colors.ember}" stop-opacity="0.46"/>
      <stop offset="0.42" stop-color="${colors.intelOrange}" stop-opacity="0.14"/>
      <stop offset="1" stop-color="${colors.purposeBlack}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="intelGrid" width="72" height="72" patternUnits="userSpaceOnUse">
      <path d="M72 0H0V72" fill="none" stroke="${colors.white}" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
    <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="28"/>
    </filter>
    <style>${baseCss()}</style>
    ${extraDefs}
  </defs>
  ${body}
</svg>
`;
}

function darkBackground(width, height) {
  return `
    <rect width="${width}" height="${height}" fill="url(#bgDeep)"/>
    <rect width="${width}" height="${height}" fill="url(#intelGrid)"/>
    <circle cx="${width * 0.82}" cy="${height * 0.16}" r="${Math.max(width, height) * 0.36}" fill="url(#orangeAura)"/>
    <path d="M${width * 0.08} ${height * 0.82} C ${width * 0.31} ${height * 0.67}, ${width * 0.45} ${height * 0.93}, ${width * 0.71} ${height * 0.72}" fill="none" stroke="${colors.intelOrange}" stroke-width="${Math.max(3, width * 0.006)}" stroke-opacity="0.3"/>
  `;
}

function logoWhite(x, y, width, height) {
  return `<image href="${master.wordmarkWhiteSvg}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"/>`;
}

function logoBlack(x, y, width, height) {
  return `<image href="${master.wordmarkBlackSvg}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet"/>`;
}

function icon(x, y, size) {
  return `<image href="${master.iconSvg}" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet"/>`;
}

function pill(x, y, width, textValue, fill = "rgba(241,110,74,0.16)", stroke = colors.intelOrange) {
  return `<rect x="${x}" y="${y}" width="${width}" height="46" rx="23" fill="${fill}" stroke="${stroke}" stroke-opacity="0.34"/>
  <text x="${x + 24}" y="${y + 30}" class="mono" font-size="16" fill="${colors.parchment}">${esc(textValue)}</text>`;
}

function heading(lines, x, y, size, color = colors.white, gap = size * 1.05) {
  return lines
    .map((line, index) => `<text x="${x}" y="${y + index * gap}" class="display" font-size="${size}" fill="${color}">${esc(line)}</text>`)
    .join("\n");
}

function paragraph(lines, x, y, size, color = colors.parchment, gap = size * 1.45, opacity = 0.82) {
  return lines
    .map((line, index) => `<text x="${x}" y="${y + index * gap}" class="body" font-size="${size}" fill="${color}" opacity="${opacity}">${esc(line)}</text>`)
    .join("\n");
}

function strokeCard(x, y, width, height, radius = 28, fill = "rgba(255,255,255,0.07)") {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${colors.white}" stroke-opacity="0.12"/>`;
}

function swatch(x, y, width, height, color, name, usage) {
  const textColor = color === colors.white || color === colors.parchment || color === colors.bone || color === colors.apricot ? colors.purposeBlack : colors.white;
  return `<g>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="18" fill="${color}" stroke="${colors.white}" stroke-opacity="0.14"/>
    <text x="${x + 24}" y="${y + 42}" class="display" font-size="22" fill="${textColor}">${esc(name)}</text>
    <text x="${x + 24}" y="${y + 75}" class="mono" font-size="18" fill="${textColor}" opacity="0.75">${color}</text>
    <text x="${x + 24}" y="${y + height - 26}" class="body" font-size="16" fill="${textColor}" opacity="0.68">${esc(usage)}</text>
  </g>`;
}

function miniWaveform(x, y, bars, height, color = colors.intelOrange) {
  let output = "";
  for (let i = 0; i < bars; i += 1) {
    const h = 18 + ((i * 37) % height);
    output += `<rect x="${x + i * 16}" y="${y + (height - h) / 2}" width="7" height="${h}" rx="3.5" fill="${color}" opacity="${0.34 + ((i % 5) * 0.12)}"/>\n`;
  }
  return output;
}

function drawApplicationPreview(x, y, title, bodyText) {
  return `<g transform="translate(${x} ${y})">
    ${strokeCard(0, 0, 330, 220, 24, "rgba(10,10,10,0.82)")}
    ${icon(24, 26, 56)}
    <text x="96" y="48" class="mono" font-size="14" fill="${colors.intelOrange}">PURPOSE INTEL</text>
    <text x="96" y="92" class="display" font-size="24" fill="${colors.white}">${esc(title)}</text>
    <text x="24" y="145" class="body" font-size="17" fill="${colors.parchment}" opacity="0.76">${esc(bodyText)}</text>
    <rect x="24" y="172" width="112" height="34" rx="17" fill="${colors.intelOrange}"/>
    <text x="48" y="195" class="body" font-size="14" fill="${colors.purposeBlack}">Listen</text>
  </g>`;
}

copy(sourceFiles.wordmarkWhiteSvg, "01_Logos/SVG/purposeintel_wordmark_white_orange_locked_master.svg");
copy(sourceFiles.wordmarkBlackSvg, "01_Logos/SVG/purposeintel_wordmark_black_orange_locked_master.svg");
copy(sourceFiles.iconSvg, "01_Logos/SVG/purposeintel_icon_locked_master.svg");
copy(sourceFiles.wordmarkWhitePng, "01_Logos/PNG/purposeintel_wordmark_white_orange_transparent_locked_master.png");
copy(sourceFiles.wordmarkBlackPng, "01_Logos/PNG/purposeintel_wordmark_black_orange_transparent_locked_master.png");
copy(sourceFiles.iconSvg, "02_Icons/SVG/purposeintel_icon_locked_master.svg");
copy(sourceFiles.appIconPng, "02_Icons/PNG/purposeintel_app_icon_locked_master.png");
copy(sourceFiles.favicon, "02_Icons/Favicons/favicon.ico");
copy(sourceFiles.icon192, "02_Icons/Favicons/icon-192.png");
copy(sourceFiles.icon512, "02_Icons/Favicons/icon-512.png");
copy(sourceFiles.appleTouchIcon, "02_Icons/Favicons/apple-touch-icon.png");

write(
  "00_Overview/brand_board.svg",
  svg(
    2400,
    1600,
    "Purpose Intel brand board",
    `${darkBackground(2400, 1600)}
    ${logoWhite(120, 104, 560, 124)}
    <text x="120" y="300" class="display" font-size="88" fill="${colors.white}">${esc(brand.positioning)}</text>
    ${paragraph(["Faith-rooted clarity, alignment, discipline, and impact.", "A high-contrast system for podcast, web, social, and merchandise."], 120, 370, 34)}
    ${pill(120, 470, 220, "LOCKED LOGO")}
    ${pill(362, 470, 235, "NEW SUPPORT SYSTEM")}
    ${swatch(120, 590, 310, 180, colors.purposeBlack, "Purpose Black", "Primary background")}
    ${swatch(460, 590, 310, 180, colors.intelOrange, "Intel Orange", "Calls to action")}
    ${swatch(800, 590, 310, 180, colors.parchment, "Warm Parchment", "Light surfaces")}
    ${swatch(1140, 590, 310, 180, colors.graphite, "Muted Graphite", "Secondary fields")}
    <rect x="1510" y="132" width="720" height="420" rx="28" fill="${colors.bone}" stroke="${colors.purposeBlack}" stroke-opacity="0.08"/>
    ${logoBlack(1580, 192, 420, 105)}
    <text x="1580" y="324" class="mono" font-size="18" fill="${colors.intelOrange}">TYPOGRAPHY</text>
    <text x="1580" y="378" class="display" font-size="46" fill="${colors.purposeBlack}">${fonts.display} headlines</text>
    <text x="1580" y="428" class="body" font-size="28" fill="${colors.graphite}">${fonts.body} body text for clarity.</text>
    <text x="1580" y="478" class="mono" font-size="20" fill="${colors.graphite}">${fonts.accent} for labels</text>
    ${drawApplicationPreview(120, 930, "New Year Alignment", "Alignment before results.")}
    ${drawApplicationPreview(500, 930, "Intel Notes", "Reflection in your inbox.")}
    ${drawApplicationPreview(880, 930, "Membership", "Premium field notes.")}
    <g transform="translate(1290 890)">
      <rect x="0" y="0" width="940" height="430" rx="34" fill="rgba(255,255,255,0.08)" stroke="${colors.white}" stroke-opacity="0.12"/>
      <text x="54" y="74" class="mono" font-size="20" fill="${colors.intelOrange}">BRAND RHYTHM</text>
      <text x="54" y="140" class="display" font-size="54" fill="${colors.white}">Bold claims. Clear frameworks.</text>
      <text x="54" y="202" class="body" font-size="30" fill="${colors.parchment}" opacity="0.78">Editorial spacing, grounded contrast, and restrained orange accents.</text>
      ${miniWaveform(56, 280, 44, 96)}
      <text x="54" y="388" class="mono" font-size="18" fill="${colors.parchment}" opacity="0.66">PURPOSE / CLARITY / ALIGNMENT / FAITH / IMPACT</text>
    </g>`
  )
);

write(
  "00_Overview/contact_sheet.svg",
  svg(
    2600,
    1800,
    "Purpose Intel asset contact sheet",
    `${darkBackground(2600, 1800)}
    ${logoWhite(120, 100, 560, 124)}
    <text x="120" y="278" class="display" font-size="82" fill="${colors.white}">New supporting brand assets</text>
    <text x="120" y="344" class="body" font-size="30" fill="${colors.parchment}" opacity="0.78">All examples reuse the approved master logo and icon unchanged.</text>
    ${["Logos", "Colors", "Social", "Podcast", "Web", "Mockups", "Guidelines"].map((item, index) => {
      const x = 120 + (index % 4) * 600;
      const y = 470 + Math.floor(index / 4) * 520;
      return `<g transform="translate(${x} ${y})">
        <rect x="0" y="0" width="520" height="390" rx="34" fill="${index % 2 === 0 ? "rgba(255,255,255,0.08)" : colors.bone}" stroke="${colors.white}" stroke-opacity="0.12"/>
        ${index % 2 === 0 ? logoWhite(40, 44, 280, 70) : logoBlack(40, 44, 280, 70)}
        ${icon(380, 40, 92)}
        <text x="40" y="178" class="mono" font-size="18" fill="${colors.intelOrange}">${esc(item.toUpperCase())}</text>
        <text x="40" y="240" class="display" font-size="44" fill="${index % 2 === 0 ? colors.white : colors.purposeBlack}">${esc(item)}</text>
        <text x="40" y="296" class="body" font-size="24" fill="${index % 2 === 0 ? colors.parchment : colors.graphite}" opacity="0.8">Ready-to-use files in this folder.</text>
      </g>`;
    }).join("\n")}`
  )
);

write(
  "01_Logos/SVG/logo_usage_light_dark.svg",
  svg(
    1800,
    1100,
    "Purpose Intel logo usage light and dark",
    `<rect width="1800" height="1100" fill="${colors.parchment}"/>
    <rect x="80" y="80" width="780" height="410" rx="34" fill="${colors.purposeBlack}"/>
    <rect x="940" y="80" width="780" height="410" rx="34" fill="${colors.white}" stroke="${colors.purposeBlack}" stroke-opacity="0.08"/>
    ${logoWhite(170, 230, 600, 132)}
    ${logoBlack(1030, 230, 600, 132)}
    <text x="80" y="610" class="display" font-size="54" fill="${colors.purposeBlack}">Logo usage</text>
    ${paragraph(["Use the white/orange wordmark on black or deep photographic surfaces.", "Use the black/orange wordmark on white, cream, or high-key editorial layouts.", "Keep the logo unchanged. Do not stretch, recolor, outline, or add effects."], 80, 680, 30, colors.graphite, 52, 0.9)}
    <rect x="80" y="890" width="1640" height="120" rx="30" fill="${colors.white}" stroke="${colors.purposeBlack}" stroke-opacity="0.08"/>
    <text x="130" y="965" class="mono" font-size="22" fill="${colors.intelOrange}">CLEAR SPACE</text>
    <text x="350" y="965" class="body" font-size="30" fill="${colors.purposeBlack}">Leave at least the icon-dot diameter around the wordmark in every direction.</text>`
  )
);

write(
  "02_Icons/SVG/icon_clear_space_and_app_usage.svg",
  svg(
    1600,
    1000,
    "Purpose Intel icon clear space and app usage",
    `${darkBackground(1600, 1000)}
    <rect x="90" y="90" width="610" height="610" rx="42" fill="${colors.white}"/>
    ${icon(245, 245, 300)}
    <rect x="215" y="215" width="360" height="360" fill="none" stroke="${colors.intelOrange}" stroke-width="3" stroke-dasharray="12 14"/>
    <text x="90" y="795" class="display" font-size="54" fill="${colors.white}">Icon system</text>
    <text x="90" y="852" class="body" font-size="28" fill="${colors.parchment}" opacity="0.78">Use the approved icon for favicons, app icons, avatars, and compact social marks.</text>
    <g transform="translate(880 130)">
      <rect width="520" height="520" rx="110" fill="${colors.intelOrange}"/>
      ${icon(110, 110, 300)}
      <text x="0" y="640" class="mono" font-size="20" fill="${colors.intelOrange}">APP ICON EXPORTS</text>
      <text x="0" y="696" class="display" font-size="44" fill="${colors.white}">Sharp at small sizes</text>
      <text x="0" y="748" class="body" font-size="26" fill="${colors.parchment}" opacity="0.78">Keep backgrounds simple so the P mark remains readable.</text>
    </g>`
  )
);

write(
  "03_Colors_Typography/color_system.svg",
  svg(
    2000,
    1300,
    "Purpose Intel color system",
    `${darkBackground(2000, 1300)}
    ${logoWhite(96, 86, 470, 104)}
    <text x="96" y="280" class="display" font-size="76" fill="${colors.white}">Color system</text>
    <text x="96" y="344" class="body" font-size="30" fill="${colors.parchment}" opacity="0.78">Black and white carry authority. Orange carries signal, emphasis, and momentum.</text>
    ${swatch(96, 460, 330, 210, colors.purposeBlack, "Purpose Black", "Primary depth")}
    ${swatch(456, 460, 330, 210, colors.intelOrange, "Intel Orange", "Signal and CTA")}
    ${swatch(816, 460, 330, 210, colors.white, "Pure White", "Clean contrast")}
    ${swatch(1176, 460, 330, 210, colors.parchment, "Warm Parchment", "Editorial warmth")}
    ${swatch(1536, 460, 330, 210, colors.graphite, "Muted Graphite", "Panels and strokes")}
    ${swatch(96, 750, 330, 210, colors.obsidian, "Obsidian", "Alt dark bands")}
    ${swatch(456, 750, 330, 210, colors.ember, "Ember", "Hover and glow")}
    ${swatch(816, 750, 330, 210, colors.apricot, "Apricot", "Soft highlights")}
    ${swatch(1176, 750, 330, 210, colors.bone, "Bone", "Cards and forms")}
    ${swatch(1536, 750, 330, 210, colors.mutedGraphite, "Quiet Graphite", "Body copy")}
    <text x="96" y="1125" class="mono" font-size="22" fill="${colors.intelOrange}">USAGE NOTE</text>
    <text x="96" y="1176" class="body" font-size="30" fill="${colors.parchment}" opacity="0.8">Recommended balance: 70% black/white, 20% warm neutrals, 10% orange signal.</text>`
  )
);

write(
  "03_Colors_Typography/typography_system.svg",
  svg(
    1900,
    1300,
    "Purpose Intel typography system",
    `<rect width="1900" height="1300" fill="${colors.bone}"/>
    <rect x="70" y="70" width="1760" height="1160" rx="42" fill="${colors.white}" stroke="${colors.purposeBlack}" stroke-opacity="0.08"/>
    ${logoBlack(130, 125, 420, 96)}
    <text x="130" y="310" class="mono" font-size="22" fill="${colors.intelOrange}">TYPE SYSTEM</text>
    <text x="130" y="410" class="display" font-size="82" fill="${colors.purposeBlack}">Sora for conviction</text>
    <text x="130" y="500" class="display" font-size="58" fill="${colors.purposeBlack}">H2: Clarity before momentum</text>
    <text x="130" y="585" class="display" font-size="40" fill="${colors.purposeBlack}">H3: Frameworks that make purpose practical</text>
    <text x="130" y="680" class="body" font-size="30" fill="${colors.graphite}">Inter keeps long-form reflections, transcripts, and episode notes readable across screens.</text>
    <text x="130" y="745" class="body" font-size="24" fill="${colors.graphite}" opacity="0.74">Caption: Use tighter, quieter copy for metadata, dates, and platform notes.</text>
    <rect x="130" y="850" width="1020" height="220" rx="30" fill="${colors.purposeBlack}"/>
    <text x="180" y="930" class="display" font-size="48" fill="${colors.white}">"This is not motivational noise."</text>
    <text x="180" y="995" class="body" font-size="28" fill="${colors.parchment}" opacity="0.78">Quote and highlight styling uses contrast, restraint, and one orange anchor.</text>
    <rect x="180" y="1024" width="190" height="7" rx="3.5" fill="${colors.intelOrange}"/>
    <g transform="translate(1260 310)">
      <text x="0" y="0" class="mono" font-size="22" fill="${colors.intelOrange}">PAIRING</text>
      <text x="0" y="78" class="display" font-size="56" fill="${colors.purposeBlack}">${fonts.display}</text>
      <text x="0" y="140" class="body" font-size="30" fill="${colors.graphite}">Display / headlines</text>
      <text x="0" y="245" class="display" font-size="56" fill="${colors.purposeBlack}">${fonts.body}</text>
      <text x="0" y="307" class="body" font-size="30" fill="${colors.graphite}">Body / interface</text>
      <text x="0" y="412" class="display" font-size="56" fill="${colors.purposeBlack}">${fonts.accent}</text>
      <text x="0" y="474" class="body" font-size="30" fill="${colors.graphite}">Labels / metadata</text>
    </g>`
  )
);

function socialTemplate({ width, height, title, eyebrow, bodyText, footer, variant = "dark" }) {
  const isLight = variant === "light";
  const bg = isLight ? `<rect width="${width}" height="${height}" fill="${colors.bone}"/>` : darkBackground(width, height);
  const primary = isLight ? colors.purposeBlack : colors.white;
  const secondary = isLight ? colors.graphite : colors.parchment;
  const logo = isLight ? logoBlack(64, 64, 330, 82) : logoWhite(64, 64, 330, 82);
  return svg(
    width,
    height,
    title,
    `${bg}
    ${logo}
    ${icon(width - 154, 58, 90)}
    <rect x="64" y="${height * 0.24}" width="${width - 128}" height="${height * 0.54}" rx="42" fill="${isLight ? colors.white : "rgba(255,255,255,0.075)"}" stroke="${isLight ? colors.purposeBlack : colors.white}" stroke-opacity="0.1"/>
    <text x="112" y="${height * 0.24 + 82}" class="mono" font-size="${width > 1200 ? 28 : 24}" fill="${colors.intelOrange}">${esc(eyebrow)}</text>
    ${heading(title.split("|"), 112, height * 0.24 + 180, width > 1200 ? 72 : 66, primary, width > 1200 ? 78 : 72)}
    ${paragraph(bodyText.split("|"), 112, height * 0.24 + (title.includes("|") ? 366 : 300), width > 1200 ? 32 : 30, secondary, width > 1200 ? 47 : 44)}
    <rect x="112" y="${height - 198}" width="210" height="8" rx="4" fill="${colors.intelOrange}"/>
    <text x="112" y="${height - 120}" class="mono" font-size="${width > 1200 ? 22 : 20}" fill="${secondary}" opacity="0.8">${esc(footer)}</text>`
  );
}

write(
  "04_Social/square_post_template_1080x1080.svg",
  socialTemplate({
    width: 1080,
    height: 1080,
    title: "Purpose Before|Pressure",
    eyebrow: "INTEL NOTE",
    bodyText: "A practical framework for choosing alignment over noise.",
    footer: "PURPOSEINTEL.COM",
  })
);

write(
  "04_Social/instagram_story_template_1080x1920.svg",
  socialTemplate({
    width: 1080,
    height: 1920,
    title: "What needs|alignment before|you expect results?",
    eyebrow: "REFLECTION",
    bodyText: "Save this prompt and return to it before your next decision.",
    footer: "PURPOSE INTEL BY MOSES IDURU",
  })
);

write(
  "04_Social/quote_post_template_1080x1080.svg",
  socialTemplate({
    width: 1080,
    height: 1080,
    title: '"Clarity is cultivated|in alignment."',
    eyebrow: "QUOTE",
    bodyText: "Purpose Intel / Intelligence for a purposeful life.",
    footer: "FAITH / CLARITY / IMPACT",
    variant: "light",
  })
);

write(
  "04_Social/did_you_know_post_1080x1080.svg",
  socialTemplate({
    width: 1080,
    height: 1080,
    title: "A new year does not|change direction.|Alignment does.",
    eyebrow: "DID YOU KNOW?",
    bodyText: "Romans 12:2",
    footer: "#PURPOSEINTEL",
  })
);

write(
  "04_Social/episode_announcement_post_1080x1080.svg",
  socialTemplate({
    width: 1080,
    height: 1080,
    title: "New Year|Alignment",
    eyebrow: "EPISODE 001",
    bodyText: "Launching soon / Purpose Intel by Moses Iduru.",
    footer: "LISTEN WHEN THE EPISODE GOES LIVE",
  })
);

write(
  "04_Social/carousel_cover_1080x1080.svg",
  socialTemplate({
    width: 1080,
    height: 1080,
    title: "5 Questions|For Better|Alignment",
    eyebrow: "CAROUSEL",
    bodyText: "A practical check-in for purposeful decisions.",
    footer: "SWIPE FOR THE FRAMEWORK",
    variant: "light",
  })
);

write(
  "04_Social/youtube_community_thumbnail_1280x720.svg",
  socialTemplate({
    width: 1280,
    height: 720,
    title: "Alignment|Before Ambition",
    eyebrow: "YOUTUBE COMMUNITY",
    bodyText: "What are you realigning this week?",
    footer: "PURPOSE INTEL",
  })
);

write(
  "05_Podcast/podcast_cover_art_3000x3000.svg",
  svg(
    3000,
    3000,
    "Purpose Intel podcast cover art",
    `${darkBackground(3000, 3000)}
    <rect x="210" y="210" width="2580" height="2580" rx="180" fill="rgba(255,255,255,0.045)" stroke="${colors.white}" stroke-opacity="0.12"/>
    ${icon(1110, 550, 780)}
    ${logoWhite(610, 1510, 1780, 390)}
    <text x="1500" y="2090" class="display" font-size="118" fill="${colors.white}" text-anchor="middle">${esc(brand.positioning)}</text>
    <text x="1500" y="2280" class="mono" font-size="58" fill="${colors.intelOrange}" text-anchor="middle">BY MOSES IDURU</text>
    <rect x="980" y="2430" width="1040" height="14" rx="7" fill="${colors.intelOrange}"/>`
  )
);

write(
  "05_Podcast/episode_cover_template_3000x3000.svg",
  svg(
    3000,
    3000,
    "Purpose Intel episode cover template",
    `${darkBackground(3000, 3000)}
    ${logoWhite(230, 220, 900, 200)}
    ${icon(2420, 220, 340)}
    <text x="230" y="780" class="mono" font-size="70" fill="${colors.intelOrange}">EPISODE 001</text>
    ${heading(["A New Year", "Does Not Change", "Direction"], 230, 1050, 230, colors.white, 250)}
    <text x="230" y="1920" class="display" font-size="170" fill="${colors.intelOrange}">Alignment Does</text>
    <text x="230" y="2140" class="body" font-size="76" fill="${colors.parchment}" opacity="0.78">Purpose Intel by Moses Iduru</text>
    ${miniWaveform(230, 2440, 102, 170, colors.intelOrange)}`
  )
);

write(
  "05_Podcast/youtube_thumbnail_template_1920x1080.svg",
  svg(
    1920,
    1080,
    "Purpose Intel YouTube thumbnail template",
    `${darkBackground(1920, 1080)}
    ${logoWhite(80, 70, 430, 96)}
    ${icon(1490, 120, 280)}
    <text x="80" y="300" class="mono" font-size="38" fill="${colors.intelOrange}">EPISODE 001</text>
    ${heading(["A New Year", "Does Not Change", "Direction"], 80, 430, 106, colors.white, 116)}
    <rect x="80" y="842" width="660" height="100" rx="50" fill="${colors.intelOrange}"/>
    <text x="136" y="908" class="display" font-size="50" fill="${colors.purposeBlack}">Alignment Does</text>`
  )
);

write(
  "05_Podcast/audio_episode_card_1600x900.svg",
  svg(
    1600,
    900,
    "Purpose Intel audio episode card",
    `${darkBackground(1600, 900)}
    ${logoWhite(80, 70, 360, 82)}
    <text x="80" y="250" class="mono" font-size="24" fill="${colors.intelOrange}">NOW PLAYING / LAUNCHING SOON</text>
    <text x="80" y="342" class="display" font-size="64" fill="${colors.white}">A New Year Does Not</text>
    <text x="80" y="418" class="display" font-size="64" fill="${colors.white}">Change Direction</text>
    <text x="80" y="498" class="body" font-size="32" fill="${colors.parchment}" opacity="0.78">Purpose Intel by Moses Iduru</text>
    ${miniWaveform(80, 620, 70, 120)}
    <circle cx="1340" cy="456" r="150" fill="${colors.intelOrange}"/>
    <path d="M1302 382L1430 456L1302 530Z" fill="${colors.purposeBlack}"/>`
  )
);

write(
  "05_Podcast/audiogram_post_template_1080x1080.svg",
  svg(
    1080,
    1080,
    "Purpose Intel audiogram post template",
    `${darkBackground(1080, 1080)}
    ${logoWhite(64, 64, 330, 82)}
    <text x="64" y="270" class="mono" font-size="24" fill="${colors.intelOrange}">AUDIO CLIP</text>
    <text x="64" y="368" class="display" font-size="70" fill="${colors.white}">Alignment</text>
    <text x="64" y="448" class="display" font-size="70" fill="${colors.white}">Before Results</text>
    <rect x="64" y="560" width="952" height="260" rx="34" fill="rgba(255,255,255,0.08)" stroke="${colors.white}" stroke-opacity="0.12"/>
    ${miniWaveform(110, 625, 55, 128)}
    <text x="64" y="922" class="body" font-size="30" fill="${colors.parchment}" opacity="0.8">Purpose Intel by Moses Iduru</text>`
  )
);

write(
  "06_Web/website_hero_banner_1920x1080.svg",
  svg(
    1920,
    1080,
    "Purpose Intel website hero banner concept",
    `${darkBackground(1920, 1080)}
    ${logoWhite(100, 82, 420, 95)}
    <text x="100" y="360" class="display" font-size="112" fill="${colors.white}">Intelligence for a</text>
    <text x="100" y="486" class="display" font-size="112" fill="${colors.white}">purposeful life</text>
    <text x="100" y="590" class="body" font-size="38" fill="${colors.parchment}" opacity="0.78">Faith-rooted insight for clarity, alignment, discipline, and impact.</text>
    <rect x="100" y="705" width="265" height="78" rx="39" fill="${colors.intelOrange}"/>
    <text x="148" y="756" class="body" font-size="28" fill="${colors.purposeBlack}">Explore Episodes</text>
    <rect x="395" y="705" width="248" height="78" rx="39" fill="rgba(255,255,255,0.08)" stroke="${colors.white}" stroke-opacity="0.18"/>
    <text x="445" y="756" class="body" font-size="28" fill="${colors.white}">Intel Notes</text>
    ${icon(1320, 260, 390)}
    <rect x="1255" y="705" width="520" height="150" rx="34" fill="rgba(255,255,255,0.08)" stroke="${colors.white}" stroke-opacity="0.12"/>
    <text x="1305" y="770" class="mono" font-size="22" fill="${colors.intelOrange}">FEATURED</text>
    <text x="1305" y="820" class="display" font-size="36" fill="${colors.white}">New Year Alignment</text>`
  )
);

write(
  "06_Web/newsletter_header_1200x480.svg",
  svg(
    1200,
    480,
    "Purpose Intel newsletter header",
    `${darkBackground(1200, 480)}
    ${logoWhite(70, 58, 360, 82)}
    <text x="70" y="220" class="mono" font-size="22" fill="${colors.intelOrange}">INTEL NOTES</text>
    <text x="70" y="300" class="display" font-size="58" fill="${colors.white}">Purpose Intel in your inbox.</text>
    <text x="70" y="365" class="body" font-size="26" fill="${colors.parchment}" opacity="0.76">Clear thinking, biblical wisdom, and practical insight.</text>`
  )
);

write(
  "06_Web/open_graph_template_1200x630.svg",
  svg(
    1200,
    630,
    "Purpose Intel open graph template",
    `${darkBackground(1200, 630)}
    ${logoWhite(70, 62, 360, 82)}
    ${icon(960, 70, 150)}
    <text x="70" y="300" class="display" font-size="70" fill="${colors.white}">Purpose Intel</text>
    <text x="70" y="385" class="body" font-size="34" fill="${colors.parchment}" opacity="0.8">${esc(brand.positioning)}</text>
    <rect x="70" y="490" width="270" height="8" rx="4" fill="${colors.intelOrange}"/>`
  )
);

write(
  "06_Web/ui_cards_buttons_style_direction.svg",
  svg(
    1800,
    1200,
    "Purpose Intel UI cards and buttons style direction",
    `<rect width="1800" height="1200" fill="${colors.bone}"/>
    <rect x="80" y="80" width="1640" height="1040" rx="42" fill="${colors.white}" stroke="${colors.purposeBlack}" stroke-opacity="0.08"/>
    ${logoBlack(140, 125, 420, 96)}
    <text x="140" y="305" class="display" font-size="70" fill="${colors.purposeBlack}">UI style direction</text>
    <g transform="translate(140 420)">
      <rect x="0" y="0" width="430" height="380" rx="24" fill="${colors.purposeBlack}"/>
      <text x="34" y="70" class="mono" font-size="18" fill="${colors.intelOrange}">EPISODE CARD</text>
      <text x="34" y="132" class="display" font-size="38" fill="${colors.white}">Alignment Does</text>
      <text x="34" y="188" class="body" font-size="24" fill="${colors.parchment}" opacity="0.72">Coming soon / Moses Iduru</text>
      <rect x="34" y="282" width="170" height="56" rx="28" fill="${colors.intelOrange}"/>
      <text x="69" y="319" class="body" font-size="20" fill="${colors.purposeBlack}">Details</text>
    </g>
    <g transform="translate(640 420)">
      <rect x="0" y="0" width="430" height="380" rx="24" fill="${colors.bone}" stroke="${colors.purposeBlack}" stroke-opacity="0.08"/>
      <text x="34" y="70" class="mono" font-size="18" fill="${colors.intelOrange}">FORM CARD</text>
      <text x="34" y="132" class="display" font-size="38" fill="${colors.purposeBlack}">Intel Notes</text>
      <rect x="34" y="178" width="350" height="58" rx="14" fill="${colors.white}" stroke="${colors.purposeBlack}" stroke-opacity="0.14"/>
      <rect x="34" y="264" width="220" height="58" rx="29" fill="${colors.purposeBlack}"/>
      <text x="74" y="302" class="body" font-size="20" fill="${colors.white}">Join waitlist</text>
    </g>
    <g transform="translate(1140 420)">
      <rect x="0" y="0" width="430" height="380" rx="24" fill="${colors.purposeBlack}"/>
      ${miniWaveform(34, 104, 22, 88)}
      <text x="34" y="250" class="display" font-size="38" fill="${colors.white}">Audio rhythm</text>
      <text x="34" y="302" class="body" font-size="24" fill="${colors.parchment}" opacity="0.72">Use motion sparingly.</text>
    </g>`
  )
);

function mockupCard(title, subtitle, illustration) {
  return svg(
    1600,
    1100,
    `Purpose Intel ${title} mockup`,
    `${darkBackground(1600, 1100)}
    ${logoWhite(80, 70, 360, 82)}
    <text x="80" y="235" class="mono" font-size="26" fill="${colors.intelOrange}">MOCKUP</text>
    <text x="80" y="315" class="display" font-size="72" fill="${colors.white}">${esc(title)}</text>
    <text x="80" y="375" class="body" font-size="30" fill="${colors.parchment}" opacity="0.78">${esc(subtitle)}</text>
    ${illustration}`
  );
}

write(
  "07_Mockups/business_card_mockup.svg",
  mockupCard(
    "Business card",
    "Creator signature without competing with the main brand.",
    `<g transform="translate(220 505) rotate(-5)">
      <rect width="520" height="310" rx="28" fill="${colors.white}" class="shadow"/>
      ${logoBlack(52, 56, 310, 74)}
      <text x="52" y="178" class="display" font-size="34" fill="${colors.purposeBlack}">Moses Iduru</text>
      <text x="52" y="222" class="body" font-size="22" fill="${colors.graphite}">Creator and Host</text>
    </g>
    <g transform="translate(820 500) rotate(4)">
      <rect width="520" height="310" rx="28" fill="${colors.purposeBlack}" class="shadow"/>
      ${icon(205, 58, 112)}
      <text x="260" y="222" class="mono" text-anchor="middle" font-size="18" fill="${colors.intelOrange}">PURPOSEINTEL.COM</text>
    </g>`
  )
);

write(
  "07_Mockups/notebook_journal_cover_mockup.svg",
  mockupCard(
    "Notebook / journal cover",
    "Minimal editorial cover for frameworks and reflections.",
    `<g transform="translate(690 420)">
      <rect width="470" height="560" rx="34" fill="${colors.bone}" class="shadow"/>
      <rect x="0" y="0" width="470" height="560" rx="34" fill="url(#intelGrid)" opacity="0.55"/>
      ${logoBlack(58, 70, 320, 76)}
      <text x="58" y="280" class="display" font-size="52" fill="${colors.purposeBlack}">Field Notes</text>
      <text x="58" y="342" class="body" font-size="24" fill="${colors.graphite}">Clarity / Alignment / Impact</text>
      <rect x="58" y="438" width="170" height="8" rx="4" fill="${colors.intelOrange}"/>
    </g>`
  )
);

write(
  "07_Mockups/mug_mockup.svg",
  mockupCard(
    "Mug",
    "Simple merch application with high logo readability.",
    `<g transform="translate(600 480)">
      <ellipse cx="300" cy="86" rx="255" ry="78" fill="${colors.white}" opacity="0.95"/>
      <rect x="45" y="82" width="510" height="330" rx="64" fill="${colors.white}" class="shadow"/>
      <ellipse cx="300" cy="412" rx="255" ry="78" fill="${colors.parchment}"/>
      <path d="M560 155 C690 150 700 345 560 340" fill="none" stroke="${colors.white}" stroke-width="58" stroke-linecap="round"/>
      ${logoBlack(145, 205, 300, 72)}
    </g>`
  )
);

write(
  "07_Mockups/hoodie_tshirt_mockup.svg",
  mockupCard(
    "Hoodie / t-shirt",
    "Premium black apparel with a restrained front mark.",
    `<g transform="translate(450 420)">
      <path d="M280 0 C190 20 120 78 96 170 L40 520 L250 550 L268 320 L292 550 L502 520 L446 170 C420 78 350 20 280 0Z" fill="${colors.purposeBlack}" class="shadow"/>
      <path d="M210 48 C210 150 350 150 350 48" fill="none" stroke="${colors.graphite}" stroke-width="22"/>
      ${icon(226, 195, 110)}
    </g>
    <g transform="translate(960 475)">
      <path d="M190 0 L350 42 L450 140 L370 232 L330 198 L330 520 L50 520 L50 198 L10 232 L-70 140 L30 42 Z" fill="${colors.bone}" class="shadow"/>
      ${logoBlack(85, 178, 210, 52)}
    </g>`
  )
);

write(
  "07_Mockups/laptop_sticker_mockup.svg",
  mockupCard(
    "Laptop sticker",
    "Compact mark for creators, builders, and field notes.",
    `<g transform="translate(340 560)">
      <rect width="900" height="430" rx="36" fill="${colors.graphite}" class="shadow"/>
      <rect x="44" y="44" width="812" height="342" rx="24" fill="${colors.softBlack}"/>
      <g transform="translate(365 145)">
        <rect width="170" height="170" rx="38" fill="${colors.intelOrange}"/>
        ${icon(22, 22, 126)}
      </g>
      <rect x="-70" y="430" width="1040" height="50" rx="25" fill="${colors.mutedGraphite}"/>
    </g>`
  )
);

write(
  "07_Mockups/studio_wall_signage_mockup.svg",
  mockupCard(
    "Studio wall signage",
    "Cinematic wall mark for podcast video and interviews.",
    `<g transform="translate(270 470)">
      <rect width="1060" height="420" rx="34" fill="${colors.obsidian}" stroke="${colors.white}" stroke-opacity="0.08" class="shadow"/>
      <circle cx="860" cy="92" r="220" fill="${colors.intelOrange}" opacity="0.16" filter="url(#softBlur)"/>
      ${logoWhite(210, 145, 640, 145)}
      <text x="530" y="342" class="mono" font-size="24" fill="${colors.intelOrange}" text-anchor="middle">INTELLIGENCE FOR A PURPOSEFUL LIFE</text>
    </g>`
  )
);

const tokens = {
  brand,
  colors: {
    primary: {
      purposeBlack: colors.purposeBlack,
      intelOrange: colors.intelOrange,
      pureWhite: colors.white,
    },
    support: {
      obsidian: colors.obsidian,
      softBlack: colors.softBlack,
      graphite: colors.graphite,
      quietGraphite: colors.mutedGraphite,
      ember: colors.ember,
      apricot: colors.apricot,
      parchment: colors.parchment,
      bone: colors.bone,
    },
  },
  typography: {
    display: `${fonts.display}, Inter, system-ui, sans-serif`,
    body: `${fonts.body}, system-ui, sans-serif`,
    accent: `${fonts.accent}, ui-monospace, SFMono-Regular, Menlo, monospace`,
  },
  radius: {
    card: "24px",
    button: "999px",
    media: "32px",
  },
  shadows: {
    premium: "0 28px 52px rgba(0,0,0,0.28)",
    soft: "0 18px 42px rgba(10,10,10,0.14)",
  },
};

write("09_Tokens_or_Source/brand_tokens.json", `${JSON.stringify(tokens, null, 2)}\n`);

write(
  "09_Tokens_or_Source/brand_tokens.css",
  `:root {
  --pi-purpose-black: ${colors.purposeBlack};
  --pi-obsidian: ${colors.obsidian};
  --pi-soft-black: ${colors.softBlack};
  --pi-graphite: ${colors.graphite};
  --pi-quiet-graphite: ${colors.mutedGraphite};
  --pi-intel-orange: ${colors.intelOrange};
  --pi-ember: ${colors.ember};
  --pi-apricot: ${colors.apricot};
  --pi-parchment: ${colors.parchment};
  --pi-bone: ${colors.bone};
  --pi-white: ${colors.white};
  --pi-font-display: ${fonts.display}, Inter, system-ui, sans-serif;
  --pi-font-body: ${fonts.body}, system-ui, sans-serif;
  --pi-font-accent: "${fonts.accent}", ui-monospace, SFMono-Regular, Menlo, monospace;
  --pi-card-radius: 24px;
  --pi-button-radius: 999px;
  --pi-shadow-premium: 0 28px 52px rgba(0,0,0,0.28);
}
`
);

write(
  "09_Tokens_or_Source/tailwind_theme_snippet.js",
  `export const purposeIntelTheme = {
  colors: {
    purposeBlack: "${colors.purposeBlack}",
    obsidian: "${colors.obsidian}",
    softBlack: "${colors.softBlack}",
    graphite: "${colors.graphite}",
    quietGraphite: "${colors.mutedGraphite}",
    intelOrange: "${colors.intelOrange}",
    ember: "${colors.ember}",
    apricot: "${colors.apricot}",
    parchment: "${colors.parchment}",
    bone: "${colors.bone}",
    white: "${colors.white}",
  },
  fontFamily: {
    display: ["${fonts.display}", "Inter", "system-ui", "sans-serif"],
    body: ["${fonts.body}", "system-ui", "sans-serif"],
    accent: ["${fonts.accent}", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
  },
  borderRadius: {
    card: "24px",
    button: "999px",
  },
};
`
);

const readme = `# Purpose Intel Brand Assets

This package is a new supporting brand system for Purpose Intel.

The approved Purpose Intel logo and icon are treated as locked master assets. They were copied from \`public/assets/brand\` into this package for organized export, but they were not redrawn, recolored, distorted, or reinterpreted.

## Folders

- \`00_Overview\`: visual brand board and contact sheet.
- \`01_Logos\`: locked master wordmark/icon copies, transparent PNG exports, and usage examples.
- \`02_Icons\`: approved icon, app icon, and favicon exports.
- \`03_Colors_Typography\`: palette and typography reference boards.
- \`04_Social\`: editable SVG social templates.
- \`05_Podcast\`: podcast cover, episode cover, YouTube thumbnail, audio card, and audiogram templates.
- \`06_Web\`: hero/banner, newsletter header, Open Graph, and UI style assets.
- \`07_Mockups\`: clean vector mockups for print, merch, sticker, and studio use.
- \`08_Guidelines\`: compact brand guide in Markdown and HTML.
- \`09_Tokens_or_Source\`: CSS, JSON, Tailwind snippets, manifest, and this generator.

## Master Asset Rule

Use the files marked \`locked_master\` as source references. Do not edit those files directly. Create new supporting assets around them.

## Recommended Workflow

1. Use SVG templates for editable source.
2. Export PNG/JPG/PDF from SVG when a platform needs raster output.
3. Keep orange as a high-signal accent, not a full-surface default.
4. Use \`Purpose Intel\` as the primary brand and \`Purpose Intel by Moses Iduru\` only when creator attribution is needed.

## Current Positioning

${brand.positioning}.
`;

write("README.md", readme);

write(
  "00_Overview/contact_sheet_preview.html",
  `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Purpose Intel Contact Sheet Preview</title>
  <style>
    html, body { margin: 0; width: 2600px; height: 1800px; overflow: hidden; background: ${colors.purposeBlack}; }
    img { display: block; width: 2600px; height: 1800px; }
  </style>
</head>
<body>
  <img src="contact_sheet.svg" alt="Purpose Intel contact sheet" />
</body>
</html>
`
);

write(
  "00_Overview/brand_board_preview.html",
  `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Purpose Intel Brand Board Preview</title>
  <style>
    html, body { margin: 0; width: 2400px; height: 1600px; overflow: hidden; background: ${colors.purposeBlack}; }
    img { display: block; width: 2400px; height: 1600px; }
  </style>
</head>
<body>
  <img src="brand_board.svg" alt="Purpose Intel brand board" />
</body>
</html>
`
);

const guideMd = `# Purpose Intel Compact Brand Guide

## Brand

- Brand name: Purpose Intel
- Creator attribution: Purpose Intel by Moses Iduru
- Positioning: ${brand.positioning}
- Tone: ${brand.tone}

## Logo Usage

The existing logo and icon are locked master assets. Use them unchanged.

Use the white/orange wordmark on black, deep graphite, or dark photographic surfaces. Use the black/orange wordmark on white, cream, or light editorial layouts. Keep generous clear space around the logo. A practical rule is to leave at least the icon-dot diameter around the wordmark on every side.

Do not stretch, crop, rotate, recolor, outline, add shadows, add gradients, add containers that crowd the mark, or place the logo on low-contrast backgrounds.

## Minimum Size

- Digital wordmark: 140 px wide minimum.
- Digital icon: 32 px square minimum.
- Print wordmark: 1.25 in wide minimum.
- Print icon: 0.35 in square minimum.

## Color Palette

- Purpose Black: ${colors.purposeBlack} - primary background and authority.
- Intel Orange: ${colors.intelOrange} - calls to action, active states, and emphasis.
- Pure White: ${colors.white} - high-contrast typography and negative space.
- Warm Parchment: ${colors.parchment} - editorial warmth and light surfaces.
- Muted Graphite: ${colors.graphite} - cards, panels, strokes, and secondary fields.
- Ember: ${colors.ember} - hover, glow, and transitional highlights.

Recommended balance: 70 percent black/white, 20 percent warm neutrals, 10 percent orange signal.

## Typography

- Display/headline: ${fonts.display}
- Body/interface: ${fonts.body}
- Accent/metadata: ${fonts.accent}

Hierarchy examples are included in \`03_Colors_Typography/typography_system.svg\`.

## Imagery Direction

Use cinematic lighting, thoughtful negative space, editorial crops, practical objects, notebooks, microphones, clean workspaces, and warm human detail. Avoid generic corporate stock imagery, visual clutter, excessive gradients, and decorative shapes that compete with the logo.

## Voice And Tone

Purpose Intel should sound clear, grounded, and useful. Lead with clarity. Avoid hype. Use conviction without noise. Keep Moses Iduru as the host/creator signature, not a separate competing brand.

## Sample Applications

See \`00_Overview/contact_sheet.svg\`, \`04_Social\`, \`05_Podcast\`, \`06_Web\`, and \`07_Mockups\`.
`;

write("08_Guidelines/purpose_intel_brand_guide.md", guideMd);

const guideHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Purpose Intel Brand Guide</title>
  <style>
    :root {
      --black: ${colors.purposeBlack};
      --orange: ${colors.intelOrange};
      --cream: ${colors.parchment};
      --bone: ${colors.bone};
      --graphite: ${colors.graphite};
      --white: ${colors.white};
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--black);
      color: var(--cream);
      font-family: Inter, Arial, sans-serif;
      line-height: 1.55;
    }
    main { max-width: 1120px; margin: 0 auto; padding: 56px 32px 96px; }
    .hero {
      min-height: 520px;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 32px;
      padding: 56px;
      background: radial-gradient(circle at 82% 10%, rgba(241,110,74,0.32), transparent 38%), #121212;
    }
    img.logo { width: 360px; height: auto; display: block; }
    h1, h2, h3 { font-family: Sora, Inter, Arial, sans-serif; letter-spacing: 0; line-height: 1.05; color: var(--white); }
    h1 { font-size: clamp(52px, 8vw, 96px); max-width: 820px; margin: 88px 0 22px; }
    h2 { font-size: 42px; margin-top: 64px; }
    h3 { font-size: 24px; margin-top: 28px; }
    p, li { font-size: 18px; color: rgba(247,241,234,0.84); }
    .eyebrow { color: var(--orange); font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
    .card {
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 24px;
      padding: 28px;
    }
    .swatches { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .swatch { min-height: 150px; border-radius: 20px; padding: 20px; border: 1px solid rgba(255,255,255,0.14); }
    .dark-text { color: var(--black); }
    .preview { width: 100%; border-radius: 24px; border: 1px solid rgba(255,255,255,0.12); background: #111; }
    code { color: var(--orange); }
    @media (max-width: 760px) {
      .grid, .swatches { grid-template-columns: 1fr; }
      .hero { padding: 32px; }
    }
    @media print {
      body { background: white; color: #111; }
      main { max-width: none; padding: 24px; }
      .hero, .card { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <main>
    <section class="hero">
      <img class="logo" src="../01_Logos/SVG/purposeintel_wordmark_white_orange_locked_master.svg" alt="Purpose Intel logo" />
      <p class="eyebrow">Compact Brand Guide</p>
      <h1>${esc(brand.positioning)}</h1>
      <p>${esc(brand.tone)}</p>
    </section>

    <h2>Logo Usage</h2>
    <div class="grid">
      <div class="card">
        <h3>Locked Masters</h3>
        <p>The approved logo and icon are unchanged. Use files marked <code>locked_master</code> as source references.</p>
      </div>
      <div class="card">
        <h3>Do Not</h3>
        <p>Do not stretch, crop, rotate, recolor, outline, add effects, or place the mark on low-contrast backgrounds.</p>
      </div>
    </div>

    <h2>Color</h2>
    <div class="swatches">
      <div class="swatch" style="background:${colors.purposeBlack}"><strong>Purpose Black</strong><br>${colors.purposeBlack}</div>
      <div class="swatch dark-text" style="background:${colors.intelOrange}"><strong>Intel Orange</strong><br>${colors.intelOrange}</div>
      <div class="swatch dark-text" style="background:${colors.white}"><strong>Pure White</strong><br>${colors.white}</div>
      <div class="swatch dark-text" style="background:${colors.parchment}"><strong>Warm Parchment</strong><br>${colors.parchment}</div>
      <div class="swatch" style="background:${colors.graphite}"><strong>Muted Graphite</strong><br>${colors.graphite}</div>
      <div class="swatch dark-text" style="background:${colors.ember}"><strong>Ember</strong><br>${colors.ember}</div>
    </div>

    <h2>Typography</h2>
    <div class="grid">
      <div class="card"><h3>${fonts.display}</h3><p>Display and headline typography. Use for conviction and editorial authority.</p></div>
      <div class="card"><h3>${fonts.body}</h3><p>Body, transcript, interface, and long-form reading typography.</p></div>
      <div class="card"><h3>${fonts.accent}</h3><p>Metadata, tags, labels, and small technical signals.</p></div>
    </div>

    <h2>Preview Board</h2>
    <img class="preview" src="../00_Overview/contact_sheet.svg" alt="Purpose Intel contact sheet" />
  </main>
</body>
</html>
`;

write("08_Guidelines/purpose_intel_brand_guide.html", guideHtml);

const manifestRows = [
  ["folder", "file", "purpose"],
  ["00_Overview", "brand_board.svg", "Primary visual overview"],
  ["00_Overview", "contact_sheet.svg", "Preview of major asset groups"],
  ["01_Logos", "locked_master files", "Approved logo/icon copies preserved unchanged"],
  ["03_Colors_Typography", "color_system.svg", "Palette and usage notes"],
  ["03_Colors_Typography", "typography_system.svg", "Font pairing and hierarchy"],
  ["04_Social", "*.svg", "Editable social templates"],
  ["05_Podcast", "*.svg", "Podcast and audio templates"],
  ["06_Web", "*.svg", "Web and digital templates"],
  ["07_Mockups", "*.svg", "Merch and environmental mockups"],
  ["08_Guidelines", "purpose_intel_brand_guide.*", "Compact brand guide"],
  ["09_Tokens_or_Source", "brand_tokens.*", "Implementation tokens"],
];

write(
  "09_Tokens_or_Source/asset_manifest.csv",
  manifestRows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n") + "\n"
);

console.log(`Purpose Intel brand asset package generated at ${packageRoot}`);
