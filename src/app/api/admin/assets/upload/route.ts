import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";

const PREFIX = "vista-garden/architecture/";
const TWO_D_EXT = new Set([".pdf", ".png", ".jpg", ".jpeg", ".webp", ".dwg", ".dxf"]);
const THREE_D_EXT = new Set([".glb"]);
const CONTENT_TYPES = ["application/pdf", "image/png", "image/jpeg", "image/webp", "model/gltf-binary", "application/octet-stream"];

function extension(pathname: string): string {
  const name = pathname.split("/").pop() ?? "";
  const index = name.lastIndexOf(".");
  return index >= 0 ? name.slice(index).toLowerCase() : "";
}

export async function POST(request: Request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: "Vercel Blob is not connected to this deployment." }, { status: 503 });
  }
  let body: HandleUploadBody;
  try { body = await request.json() as HandleUploadBody; }
  catch { return NextResponse.json({ error: "Invalid upload request." }, { status: 400 }); }

  try {
    const result = await handleUpload({
      request,
      body,
      onBeforeGenerateToken: async (pathname) => {
        if (!isAdminRequest(request)) throw new Error("Admin session expired. Sign in again.");
        if (!pathname.startsWith(PREFIX)) throw new Error("Invalid asset path.");
        const parts = pathname.slice(PREFIX.length).split("/");
        if (parts.length !== 4) throw new Error("Asset path must include building, apartment, type and filename.");
        const [buildingId, unitId, kind] = parts;
        const ext = extension(pathname);
        const validPath = /^b\d+$/.test(buildingId) && unitId.startsWith(`${buildingId}-`) && /^b\d+-[a-z0-9]+$/.test(unitId);
        const validKind = kind === "2d" || kind === "3d";
        const validExtension = kind === "2d" ? TWO_D_EXT.has(ext) : kind === "3d" ? THREE_D_EXT.has(ext) : false;
        if (!validPath || !validKind || !validExtension) throw new Error("File type or apartment reference is not allowed.");
        return {
          allowedContentTypes: CONTENT_TYPES,
          maximumSizeInBytes: kind === "3d" ? 1024 * 1024 * 1024 : 250 * 1024 * 1024,
          addRandomSuffix: true,
          allowOverwrite: false,
          cacheControlMaxAge: 60 * 60 * 24 * 365,
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload authorization failed.";
    return NextResponse.json({ error: message }, { status: message.includes("Admin session") ? 401 : 400 });
  }
}
