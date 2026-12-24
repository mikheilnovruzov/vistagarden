"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { upload } from "@vercel/blob/client";
import { useApp } from "@/components/providers/AppProvider";

type Unit = { id: string; label: string; floorName: string };
type Building = { id: string; label: string; units: Unit[] };
type Asset = { pathname: string; url: string; filename: string; size: number; uploadedAt: string; unitId: string; kind: "2d" | "3d" };

export function AdminArchitectureAssets() {
  const { lang } = useApp();
  const ar = lang === "ar";
  const [ready, setReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [buildingId, setBuildingId] = useState("");
  const [unitId, setUnitId] = useState("");
  const [kind, setKind] = useState<"2d" | "3d">("2d");
  const [file, setFile] = useState<File | null>(null);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const words = ar ? {
    title:"ملفات المخططات", intro:"اربط مخططات الطوابق والنماذج ثلاثية الأبعاد بالوحدة الصحيحة.",
    password:"كلمة مرور الإدارة", login:"دخول", logout:"تسجيل الخروج", building:"المبنى", home:"الشقة / الوحدة",
    kind:"نوع الملف", twoD:"مخطط 2D", threeD:"نموذج 3D", choose:"اختر ملفاً", upload:"رفع الملف", uploading:"جارٍ الرفع",
    attached:"الملفات المرتبطة بهذه الوحدة", none:"لا توجد ملفات لهذه الوحدة بعد.", open:"فتح", remove:"حذف",
    confirm:"حذف هذا الملف نهائياً؟", note:"الملفات عامة عبر رابطها لعرضها على الموقع. لا ترفع مستندات سرية.",
    help2d:"PDF أو PNG أو JPG أو WEBP للعرض؛ يمكن إرفاق DWG / DXF كمصدر.",
    help3d:"ارفع ملف GLB واحداً يتضمن المجسم والخامات.", loading:"جارٍ تحميل بيانات المخطط...",
    auth:"كلمة المرور غير صحيحة.", required:"اختر المبنى والوحدة والملف.", success:"تم رفع الملف وربطه بالوحدة.",
    failed:"فشل رفع الملف.", deleteFailed:"تعذر حذف الملف."
  } : {
    title:"Architecture files", intro:"Attach 2D floor plans and 3D models to the correct apartment or home.",
    password:"Admin password", login:"Sign in", logout:"Sign out", building:"Building", home:"Apartment / home",
    kind:"File type", twoD:"2D floor plan", threeD:"3D model", choose:"Choose file", upload:"Upload file", uploading:"Uploading",
    attached:"Files attached to this home", none:"No files uploaded for this home yet.", open:"Open", remove:"Delete",
    confirm:"Permanently delete this file?", note:"Files are public by URL for the project website. Do not upload confidential documents.",
    help2d:"PDF / PNG / JPG / WEBP for viewing; DWG / DXF can be attached as source files.",
    help3d:"Upload one GLB file containing the model and materials.", loading:"Loading masterplan inventory...",
    auth:"Incorrect password.", required:"Select a building, home and file.", success:"File uploaded and attached to this home.",
    failed:"Upload failed.", deleteFailed:"Could not delete this file."
  };
  const building = useMemo(() => buildings.find(x => x.id === buildingId) ?? buildings[0], [buildings, buildingId]);
  const units = building?.units ?? [];
  const unit = units.find(x => x.id === unitId) ?? units[0];
  const loadAssets = useCallback(async () => {
    const r = await fetch("/api/admin/assets", { cache:"no-store" });
    if (!r.ok) throw new Error("Could not load assets.");
    const data = await r.json() as { assets: Asset[] };
    setAssets(data.assets);
  }, []);
  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/demo/selector/inventory.json", { cache:"no-store" }).then(r => r.json()),
      fetch("/api/admin/session", { cache:"no-store" }).then(r => r.json()),
    ]).then(async ([inventory, session]) => {
      if (!active) return;
      const rows = Array.isArray(inventory.buildings) ? inventory.buildings as Building[] : [];
      setBuildings(rows); setBuildingId(rows[0]?.id ?? ""); setUnitId(rows[0]?.units?.[0]?.id ?? "");
      if (session.authenticated) { setAuthenticated(true); await loadAssets(); }
    }).catch(() => { if (active) setError(words.failed); })
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, [loadAssets, words.failed]);

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault(); setAuthError("");
    const r = await fetch("/api/admin/session", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({password}),
    });
    if (!r.ok) { setAuthError(words.auth); return; }
    setPassword(""); setAuthenticated(true); await loadAssets();
  };
  const signOut = async () => {
    await fetch("/api/admin/session", { method:"DELETE" });
    setAuthenticated(false); setAssets([]);
  };
  const doUpload = async () => {
    if (!building || !unit || !file) { setError(words.required); return; }
    setBusy(true); setProgress(0); setError(""); setMessage("");
    try {
      const safe = file.name.normalize("NFKD").replace(/[^a-zA-Z0-9._-]+/g, "-").slice(-100);
      const path = `vista-garden/architecture/${building.id}/${unit.id}/${kind}/${Date.now()}-${safe || "file"}`;
      const ext = file.name.toLowerCase().split(".").pop() ?? "";
      const mime: Record<string, string> = {
        pdf:"application/pdf", png:"image/png", jpg:"image/jpeg", jpeg:"image/jpeg",
        webp:"image/webp", glb:"model/gltf-binary", dwg:"application/octet-stream", dxf:"application/octet-stream",
      };
      await upload(path, file, {
        access:"public", handleUploadUrl:"/api/admin/assets/upload",
        multipart:file.size > 100 * 1024 * 1024, contentType:mime[ext] ?? "application/octet-stream",
        onUploadProgress:({percentage}) => setProgress(Math.round(percentage)),
      });
      await loadAssets(); setFile(null); if (inputRef.current) inputRef.current.value = "";
      setMessage(words.success);
    } catch (e) { setError(e instanceof Error ? e.message : words.failed); }
    finally { setBusy(false); }
  };
  const removeAsset = async (asset: Asset) => {
    if (!window.confirm(words.confirm)) return;
    const r = await fetch("/api/admin/assets", {
      method:"DELETE", headers:{"Content-Type":"application/json"}, body:JSON.stringify({pathname:asset.pathname}),
    });
    if (!r.ok) { setError(words.deleteFailed); return; }
    await loadAssets();
  };

  if (!ready) return <p role="status" className="annot">{words.loading}</p>;
  if (!authenticated) return (
    <section className="grid max-w-xl gap-4">
      <div><h2 className="display h-md">{words.title}</h2><p className="mt-2 text-sm text-soft">{words.intro}</p></div>
      <form onSubmit={signIn} className="grid gap-3 border border-line bg-paper p-5">
        <label className="label" htmlFor="vg-asset-password">{words.password}</label>
        <input id="vg-asset-password" className="field" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
        {authError && <p role="alert" className="err">{authError}</p>}
        <button className="btn btn-primary justify-center" type="submit">{words.login}</button>
      </form>
    </section>
  );
  const currentAssets = assets.filter(x => x.unitId === unit?.id);
  return (
    <section className="grid max-w-4xl gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h2 className="display h-md">{words.title}</h2><p className="mt-2 text-sm text-soft">{words.intro}</p></div>
        <button className="btn btn-sm" type="button" onClick={signOut}>{words.logout}</button>
      </div>
      <div className="grid gap-4 border border-line bg-paper p-5 sm:grid-cols-2">
        <div><label className="label" htmlFor="vg-building">{words.building}</label>
          <select id="vg-building" className="field" value={building?.id ?? ""} onChange={e => {
            const next = buildings.find(x => x.id === e.target.value);
            setBuildingId(e.target.value); setUnitId(next?.units?.[0]?.id ?? "");
          }}>
            {buildings.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </div>
        <div><label className="label" htmlFor="vg-unit">{words.home}</label>
          <select id="vg-unit" className="field" value={unit?.id ?? ""} onChange={e => setUnitId(e.target.value)}>
            {units.map(x => <option key={x.id} value={x.id}>{x.label}{x.floorName ? ` · ${x.floorName}` : ""}</option>)}
          </select>
        </div>
        <div><label className="label" htmlFor="vg-kind">{words.kind}</label>
          <select id="vg-kind" className="field" value={kind} onChange={e => { setKind(e.target.value as "2d"|"3d"); setFile(null); if (inputRef.current) inputRef.current.value = ""; }}>
            <option value="2d">{words.twoD}</option><option value="3d">{words.threeD}</option>
          </select>
        </div>
        <div><label className="label" htmlFor="vg-file">{words.choose}</label>
          <input ref={inputRef} id="vg-file" className="field" type="file" accept={kind === "2d" ? ".pdf,.png,.jpg,.jpeg,.webp,.dwg,.dxf" : ".glb"} onChange={e => setFile(e.target.files?.[0] ?? null)} />
        </div>
        <p className="text-xs leading-6 text-soft sm:col-span-2">{kind === "2d" ? words.help2d : words.help3d}{kind === "2d" ? " · 250 MB max." : " · 1 GB max."}</p>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
          <button className="btn btn-primary" type="button" disabled={!file || busy || !unit} onClick={doUpload}>{busy ? `${words.uploading} · ${progress}%` : words.upload}</button>
          {file && <span className="annot">{file.name}</span>}
        </div>
        {busy && <div className="sm:col-span-2 h-2 bg-paper2"><div className="h-2 bg-forest" style={{width:`${progress}%`}} /></div>}
        {message && <p role="status" className="text-sm text-forest sm:col-span-2">{message}</p>}
        {error && <p role="alert" className="err sm:col-span-2">{error}</p>}
      </div>
      <div className="grid gap-3">
        <h3 className="display h-sm">{words.attached}</h3>
        {!currentAssets.length && <p className="border border-dashed border-line p-5 text-sm text-mute">{words.none}</p>}
        {currentAssets.map(asset => (
          <div key={asset.pathname} className="flex flex-wrap items-center justify-between gap-3 border border-line bg-paper p-3">
            <div className="min-w-0">
              <p className="break-all text-sm font-semibold">{asset.kind === "3d" ? "3D · " : "2D · "}{asset.filename}</p>
              <p className="annot mt-1">{(asset.size / 1048576).toFixed(1)} MB</p>
            </div>
            <div className="flex items-center gap-2">
              <a className="btn btn-sm" href={asset.url} target="_blank" rel="noopener noreferrer">{words.open}</a>
              <button className="btn btn-sm btn-copper" type="button" onClick={() => removeAsset(asset)}>{words.remove}</button>
            </div>
          </div>
        ))}
      </div>
      <p className="border border-[#c8aa74] bg-[#f7f0e2] p-4 text-xs leading-6 text-[#5d4b2d]">{words.note}</p>
    </section>
  );
}
