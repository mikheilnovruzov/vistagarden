import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://vista-garden-wip-qihh3swhl5.vercel.app";
const ROUTE = "/demo/selector/";
const ROOT = process.cwd();
const selectorDir = path.join(ROOT, "public", "demo", "selector");

async function fetchBytes(url, attempt = 1) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(45_000) });
    if (!response.ok) throw new Error("HTTP " + response.status + " for " + url);
    return Buffer.from(await response.arrayBuffer());
  } catch (error) {
    if (attempt >= 3) throw error;
    await new Promise((resolve) => setTimeout(resolve, attempt * 1200));
    return fetchBytes(url, attempt + 1);
  }
}

async function save(relativePath, bytes, root = selectorDir) {
  const destination = path.resolve(root, relativePath);
  const base = path.resolve(root) + path.sep;
  if (!destination.startsWith(base)) throw new Error("Unsafe asset path: " + relativePath);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, bytes);
}

const sourceHtml = (await fetchBytes(new URL(ROUTE, ORIGIN))).toString("utf8");
const css = await fetchBytes(new URL(ROUTE + "selector.css", ORIGIN));
const js = await fetchBytes(new URL(ROUTE + "selector.js", ORIGIN));
const data = await fetchBytes(new URL(ROUTE + "data-masterplan.js", ORIGIN));
const dataText = data.toString("utf8");

const dataMatch = dataText.match(/window\.VG_DATA\s*=\s*(\{[\s\S]*\})\s*;?\s*$/);
if (!dataMatch) throw new Error("Could not parse the Vista Garden masterplan data file.");
const projectData = JSON.parse(dataMatch[1]);
const planFiles = [...new Set(Object.values(projectData.plans ?? {}).map((plan) => plan.src).filter(Boolean))];
const unitsById = new Map(projectData.units.map((unit) => [unit.id, unit]));
const inventory = { buildings: projectData.buildings.map((building) => ({
  id: building.id, label: building.label, type: building.type,
  units: building.units.map((id) => unitsById.get(id)).filter(Boolean).map((unit) => ({
    id: unit.id, label: unit.label, floorName: unit.floorName ?? unit.floor ?? "",
  })),
})) };
await save("inventory.json", Buffer.from(JSON.stringify(inventory)));


const day = sourceHtml.match(/day:\s*'([^']+)'/)?.[1];
const night = sourceHtml.match(/night:\s*'([^']+)'/)?.[1];
const widthsText = sourceHtml.match(/widths:\s*\[([^\]]+)\]/)?.[1];
const widths = widthsText ? widthsText.split(",").map((value) => Number(value.trim())).filter(Number.isFinite) : [1280, 1920, 2560];
if (!day || !night) throw new Error("The source page does not define both day and night masterplan images.");

await save("index.html", Buffer.from(sourceHtml));
await save("selector.css", css);
await save("selector.js", js);
await save("data-masterplan.js", data);

const assets = [];
for (const stem of [day, night]) {
  for (const width of widths) {
    for (const extension of ["avif", "webp"]) assets.push(stem + "-" + width + "." + extension);
  }
}
assets.push(...planFiles);

await Promise.all(assets.map(async (asset) => {
  const bytes = await fetchBytes(new URL(ROUTE + asset, ORIGIN));
  await save(asset, bytes);
}));

// The selector's original stylesheet expects these self-hosted Geist font paths.
const fontCss = await fetchBytes(new URL("/css/fonts.css", ORIGIN));
const geistFont = await fetchBytes(new URL("/assets/fonts/Geist-Variable.woff2", ORIGIN));
await save("css/fonts.css", fontCss, path.join(ROOT, "public"));
await save("assets/fonts/Geist-Variable.woff2", geistFont, path.join(ROOT, "public"));

console.log(
  "Vista Garden selector synced: " + projectData.buildings.length +
  " clickable masterplan blocks, " + projectData.units.length +
  " homes, " + planFiles.length + " floor-plan images, day/night masterplan assets."
);
