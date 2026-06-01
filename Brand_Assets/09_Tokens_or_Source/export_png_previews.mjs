import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const packageRoot = path.join(root, "Brand_Assets");
const filters = process.argv.slice(2).map((filter) => path.normalize(filter));

const browserCandidates = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
];

const browserPath = browserCandidates.find((candidate) => fs.existsSync(candidate));

if (!browserPath) {
  throw new Error("Could not find Microsoft Edge or Google Chrome for PNG exports.");
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return walk(fullPath);
    }

    return [fullPath];
  });
}

function svgDimensions(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const width = Number(source.match(/\swidth="(\d+)"/)?.[1]);
  const height = Number(source.match(/\sheight="(\d+)"/)?.[1]);

  if (!width || !height) {
    throw new Error(`Could not read SVG dimensions for ${filePath}`);
  }

  return { width, height };
}

const svgFiles = walk(packageRoot)
  .filter((filePath) => filePath.endsWith(".svg"))
  .filter((filePath) => !filePath.includes("locked_master"))
  .filter((filePath) => {
    if (filters.length === 0) {
      return true;
    }

    const relPath = path.relative(packageRoot, filePath);
    return filters.some((filter) => relPath.startsWith(filter));
  })
  .sort();

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "purpose-intel-render-"));

for (const svgPath of svgFiles) {
  const { width, height } = svgDimensions(svgPath);
  const htmlPath = path.join(tempDir, `${path.basename(svgPath, ".svg")}.html`);
  const pngPath = svgPath.replace(/\.svg$/i, ".png");
  const svgUri = pathToFileURL(svgPath).href;

  fs.writeFileSync(
    htmlPath,
    `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;width:${width}px;height:${height}px;overflow:hidden;background:#0A0A0A}img{display:block;width:${width}px;height:${height}px}</style></head><body><img src="${svgUri}" alt=""></body></html>`,
    "utf8"
  );

  const result = spawnSync(
    browserPath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--window-size=${width},${height}`,
      `--screenshot=${pngPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { encoding: "utf8" }
  );

  if (result.status !== 0 || !fs.existsSync(pngPath)) {
    throw new Error(`Failed to export ${pngPath}\n${result.stderr || result.stdout}`);
  }

  console.log(`Exported ${path.relative(packageRoot, pngPath)}`);
}
