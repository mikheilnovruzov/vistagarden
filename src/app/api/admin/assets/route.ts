import { del, list } from "@vercel/blob";
import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";

const PREFIX = "vista-garden/architecture/";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    const result = await list({ prefix: PREFIX, limit: 1000 });
    return NextResponse.json({
      assets: result.blobs.map((blob) => ({
        pathname: blob.pathname, url: blob.url,
        filename: blob.pathname.split("/").pop() ?? blob.pathname,
        size: blob.size, uploadedAt: blob.uploadedAt,
        buildingId: blob.pathname.split("/")[2], unitId: blob.pathname.split("/")[3], kind: blob.pathname.split("/")[4],
      })),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Unable to load uploaded assets." }, { status: 502 });
  }
}

export async function DELETE(request: Request) {
  if (!isAdminRequest(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  let body: { pathname?: unknown };
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (typeof body.pathname !== "string" || !body.pathname.startsWith(PREFIX)) {
    return NextResponse.json({ error: "Invalid asset path." }, { status: 400 });
  }
  try {
    await del(body.pathname);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to delete the asset." }, { status: 502 });
  }
}
