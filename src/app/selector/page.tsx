"use client";

import { useMemo, useState } from "react";
import "./selector.css";

type Home = { id: string; building: string; type: string; floor: number; beds: number; area: number; price: number; status: "Available" | "Reserved" | "Sold" };
const types = ["Twin villa", "Detached villa", "Apartment", "Aparthotel"];
const homes: Home[] = Array.from({ length: 95 }, (_, i) => {
  const buildingIndex = i < 8 ? Math.floor(i / 4) : 2 + Math.floor((i - 8) / 3);\n  const building = `B${String(buildingIndex + 1).padStart(2, "0")}`;
  const type = types[Math.floor(i / 3) % types.length];
  const status = (["Available", "Available", "Reserved", "Sold", "Available"] as const)[(i * 7 + Math.floor(i / 3)) % 5];
  return { id: `VG-${String(i + 1).padStart(3, "0")}`, building, type, floor: type === "Apartment" || type === "Aparthotel" ? (i % 4) + 1 : 1, beds: type === "Apartment" ? (i % 3) + 1 : type === "Aparthotel" ? 1 : 3 + (i % 2), area: 54 + ((i * 13) % 170), price: 118000 + ((i * 17321) % 260000), status };
});
const buildings = Array.from({ length: 31 }, (_, i) => ({ id: `B${String(i + 1).padStart(2, "0")}`, x: 90 + (i % 7) * 105 + ((Math.floor(i / 7) % 2) * 24), y: 85 + Math.floor(i / 7) * 100, homes: homes.filter(h => h.building === `B${String(i + 1).padStart(2, "0")}`) }));
const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default function SelectorPage() {
  const [light, setLight] = useState<"day" | "night">("day");
  const [view, setView] = useState<"map" | "list">("map");
  const [selectedBuilding, setSelectedBuilding] = useState("B01");
  const [selectedHome, setSelectedHome] = useState<Home | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [bedrooms, setBedrooms] = useState("all");
  const [status, setStatus] = useState("all");
  const [maxPrice, setMaxPrice] = useState("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const filtered = useMemo(() => homes.filter(h => (bedrooms === "all" || h.beds >= Number(bedrooms)) && (status === "all" || h.status.toLowerCase() === status) && (maxPrice === "all" || h.price <= Number(maxPrice)) && (!savedOnly || saved.includes(h.id))), [bedrooms, status, maxPrice, savedOnly, saved]);
  const activeBuilding = buildings.find(b => b.id === selectedBuilding)!;
  const buildingHomes = filtered.filter(h => h.building === selectedBuilding);
  const toggleSaved = (id: string) => setSaved(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);

  return <main className={`vg-selector ${light === "night" ? "night" : "day"}`}>
    <header className="vg-topbar">
      <a className="vg-brand" href="/"><span className="vg-mark">V</span><span>VISTA GARDEN<small>FIND YOUR PLACE</small></span></a>
      <div className="vg-top-actions">
        <div className="vg-switch"><button className={light === "day" ? "active" : ""} onClick={() => setLight("day")}>☀ Day</button><button className={light === "night" ? "active" : ""} onClick={() => setLight("night")}>☾ Night</button></div>
        <div className="vg-switch"><button className={view === "map" ? "active" : ""} onClick={() => setView("map")}>Map</button><button className={view === "list" ? "active" : ""} onClick={() => setView("list")}>List</button></div>
        <button className="vg-saved" onClick={() => setSavedOnly(v => !v)}>♡ Saved <b>{saved.length}</b></button>
      </div>
    </header>

    <section className="vg-heading"><div><p className="vg-kicker">YOUR HOME, YOUR VIEW</p><h1>Explore the village.</h1><p>Choose a building, discover its homes and find the one that feels right.</p></div><a href="/#contact" className="vg-contact">Talk to our team ↗</a></section>

    <section className="vg-filters">
      <label>Bedrooms<select value={bedrooms} onChange={e => setBedrooms(e.target.value)}><option value="all">Any</option><option value="1">1+</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option></select></label>
      <label>Maximum price<select value={maxPrice} onChange={e => setMaxPrice(e.target.value)}><option value="all">Any price</option><option value="200000">Up to $200k</option><option value="300000">Up to $300k</option><option value="400000">Up to $400k</option></select></label>
      <label>Availability<select value={status} onChange={e => setStatus(e.target.value)}><option value="all">All homes</option><option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option></select></label>
      <button className="vg-reset" onClick={() => { setBedrooms("all"); setMaxPrice("all"); setStatus("all"); setSavedOnly(false); }}>Reset filters ↺</button>
      <span className="vg-count">{filtered.length} of 95 homes</span>
    </section>

    <div className={`vg-workspace ${view === "list" ? "list-mode" : ""}`}>
      <section className="vg-main-panel">
        {view === "map" ? <>
          <div className="vg-map-head"><div><strong>Village masterplan</strong><small>Tap a building to explore its homes</small></div><span>31 buildings</span></div>
          <div className="vg-map-canvas">
            <svg viewBox="0 0 820 500" role="img" aria-label="Illustrative interactive Vista Garden masterplan">
              <defs><pattern id="forest" width="54" height="54" patternUnits="userSpaceOnUse"><circle cx="12" cy="13" r="9" fill={light === "night" ? "#274c3b" : "#8ca17a"} opacity=".52"/><circle cx="39" cy="36" r="12" fill={light === "night" ? "#1c3d30" : "#6f8c64"} opacity=".42"/></pattern></defs>
              <rect width="820" height="500" fill={light === "night" ? "#152b23" : "#dce4d1"}/><rect width="820" height="500" fill="url(#forest)"/>
              <path d="M0 420 C180 355 270 470 430 390 S650 300 820 350" stroke={light === "night" ? "#52665a" : "#a8a18b"} strokeWidth="28" fill="none" opacity=".9"/><path d="M40 20 C180 120 280 65 390 160 S620 225 800 150" stroke={light === "night" ? "#52665a" : "#b9b39e"} strokeWidth="18" fill="none" opacity=".85"/>
              {buildings.map((b, i) => <g key={b.id} onClick={() => { setSelectedBuilding(b.id); setSelectedHome(null); }} className="vg-map-building" role="button" tabIndex={0} aria-label={`Select building ${b.id}`} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") setSelectedBuilding(b.id); }}>
                <rect x={b.x - 29} y={b.y - 19} width="58" height="40" rx="5" fill={b.id === selectedBuilding ? "#d5a45d" : light === "night" ? "#a5b49d" : "#f1eee2"} stroke={b.id === selectedBuilding ? "#fff0c8" : "#526d58"} strokeWidth={b.id === selectedBuilding ? 3 : 1.5}/>
                <path d={`M${b.x - 32} ${b.y - 18} l32 -17 32 17`} fill={b.id === selectedBuilding ? "#9a6935" : light === "night" ? "#71856d" : "#b56f4d"}/>
                <text x={b.x} y={b.y + 6} textAnchor="middle" fontSize="10" fontWeight="700" fill="#23382b">{b.id}</text>
                <circle cx={b.x + 24} cy={b.y - 17} r="9" fill="#fff" stroke="#466b4c"/><text x={b.x + 24} y={b.y - 14} textAnchor="middle" fontSize="9" fill="#24432f">{b.homes.filter(h => h.status === "Available").length}</text>
              </g>)}
              <text x="26" y="478" fontSize="10" fill={light === "night" ? "#dce7d9" : "#53684e"} letterSpacing="2">VISTA GARDEN · TABAKHMELA</text>
            </svg>
            <div className="vg-map-legend"><span><i className="available-dot"/> Available</span><span><i className="reserved-dot"/> Reserved</span><span><i className="sold-dot"/> Sold</span></div>
          </div>
        </> : <div className="vg-list-head"><strong>All homes</strong><small>Choose a home to view details</small></div>}
        {view === "map" && <div className="vg-building-title"><div><small>SELECTED BUILDING</small><h2>{activeBuilding.id}</h2><span>{activeBuilding.homes.length} homes · {activeBuilding.homes[0]?.type}</span></div><span className="vg-building-count">{buildingHomes.length} match your filters</span></div>}
        <div className="vg-home-grid">
          {(view === "map" ? buildingHomes : filtered).map(h => <button key={h.id} className={`vg-home-card ${selectedHome?.id === h.id ? "chosen" : ""}`} onClick={() => setSelectedHome(h)}>
            <span className="vg-home-image"><span className="vg-home-type">{h.type}</span><span className={`vg-status ${h.status.toLowerCase()}`}>{h.status}</span></span>
            <span className="vg-home-info"><b>{h.id}</b><span>{h.beds} bedrooms · {h.area} m²</span><strong>{money(h.price)}</strong></span>
            <span className="vg-card-actions"><span>View home ↗</span><span onClick={e => { e.stopPropagation(); toggleSaved(h.id); }} className="vg-heart">{saved.includes(h.id) ? "♥" : "♡"}</span></span>
          </button>)}
          {((view === "map" && buildingHomes.length === 0) || (view === "list" && filtered.length === 0)) && <p className="vg-empty">No homes match these filters. Try resetting your filters.</p>}
        </div>
      </section>

      <aside className="vg-detail-panel">
        {selectedHome ? <><button className="vg-back" onClick={() => setSelectedHome(null)}>← Back to homes</button><div className="vg-detail-image"><span>VISTA GARDEN</span><small>RESIDENCE PREVIEW</small></div><div className="vg-detail-content"><div className="vg-detail-title"><div><small>{selectedHome.building} · {selectedHome.type}</small><h2>{selectedHome.id}</h2></div><button className="vg-heart large" onClick={() => toggleSaved(selectedHome.id)}>{saved.includes(selectedHome.id) ? "♥" : "♡"}</button></div><span className={`vg-status ${selectedHome.status.toLowerCase()}`}>{selectedHome.status}</span><div className="vg-specs"><div><b>{selectedHome.area} m²</b><small>Total area</small></div><div><b>{selectedHome.beds}</b><small>Bedrooms</small></div><div><b>{selectedHome.floor}</b><small>Floor</small></div></div><h3>Floor plan preview</h3><div className="vg-floor-plan"><div className="room living">Living room</div><div className="room kitchen">Kitchen</div><div className="room bed">Bedroom</div><div className="room bath">Bathroom</div><div className="room terrace">Terrace</div></div><p className="vg-sample-note">Illustrative layout only. Final plans, prices and availability must be confirmed by the Vista Garden sales team.</p><div className="vg-price"><small>Indicative sample price</small><strong>{money(selectedHome.price)}</strong></div><a className="vg-book" href={`/#contact?home=${selectedHome.id}`}>Enquire about this home ↗</a></div></> : <div className="vg-detail-empty"><span className="vg-detail-icon">⌂</span><h2>Find your place</h2><p>Select a building and choose a home to see its details, layout and indicative price.</p><div className="vg-mini-stats"><span><b>31</b> buildings</span><span><b>95</b> sample homes</span></div></div>}
      </aside>
    </div>
    <footer className="vg-footer"><span>© Vista Garden</span><span>Sample selector · Prices and availability are illustrative</span><a href="/">Back to website ↗</a></footer>
  </main>;
}
