import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.join(process.cwd(), "public", "demo", "selector");
const jsPath = path.join(root, "selector.js");
const cssPath = path.join(root, "selector.css");
let js = await readFile(jsPath, "utf8");

if (!js.includes("renderArchitectureAssets")) {
  js = js.replace(
    "  const D = window.VG_DATA;",
    `  const D = window.VG_DATA;
  let vgArchitectureAssets = [];
  let vgArchitectureAssetsLoaded = false;
  fetch('/api/masterplan/assets', { cache: 'no-store' })
    .then(response => response.ok ? response.json() : { assets: [] })
    .then(data => {
      vgArchitectureAssets = Array.isArray(data.assets) ? data.assets : [];
      vgArchitectureAssetsLoaded = true;
      if (cur) renderDrawer(false);
    })
    .catch(() => { vgArchitectureAssetsLoaded = true; });`
  );

  js = js.replace(
    "    renderPlan(b, u, apt);",
    "    renderPlan(b, u, apt);\n    renderArchitectureAssets(b, u);"
  );

  const renderer = `  function renderArchitectureAssets(b, u) {
    const plan = $('#dPlan');
    if (!plan) return;
    let section = $('#dArchitecture');
    if (!section) {
      section = document.createElement('section');
      section.id = 'dArchitecture';
      section.className = 'vg-architecture';
      plan.after(section);
    }
    if (!vgArchitectureAssetsLoaded) { section.hidden = true; return; }
    const files = vgArchitectureAssets.filter(asset => asset.unitId === u.id);
    section.replaceChildren();
    if (!files.length) { section.hidden = true; return; }
    section.hidden = false;
    const heading = document.createElement('h3');
    heading.textContent = 'Apartment files';
    section.appendChild(heading);
    files.forEach(asset => {
      const link = document.createElement('a');
      link.href = asset.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'vg-architecture-link';
      link.textContent = (asset.kind === '3d' ? '3D model · ' : '2D plan · ') + asset.filename;
      section.appendChild(link);
    });
  }
  function renderPlan(b, u, apt) {`;
  js = js.replace("  function renderPlan(b, u, apt) {", renderer);
  if (!js.includes("renderArchitectureAssets(b, u);")) throw new Error("Could not hook architecture assets into the unit drawer.");
  await writeFile(jsPath, js);
}

let css = await readFile(cssPath, "utf8");
if (!css.includes(".vg-architecture{")) {
  css += `
.vg-architecture{display:grid;gap:10px;margin:18px 0;padding:14px;border:1px solid var(--line,#d6d5cd);background:var(--paper,#f7f6f1)}
.vg-architecture h3{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--muted,#667067)}
.vg-architecture-link{display:block;padding:10px 12px;border:1px solid var(--line,#d6d5cd);font-size:13px;font-weight:600;color:var(--ink,#1d2c23);text-decoration:underline;text-underline-offset:3px}
.vg-architecture-link:hover{background:rgba(39,76,57,.08)}
`;
  await writeFile(cssPath, css);
}
console.log("Vista Garden selector patched with unit-specific 2D/3D architecture links.");
