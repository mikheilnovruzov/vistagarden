import { list } from "@vercel/blob";
import { connection, NextResponse } from "next/server";


export async function GET() {
  await connection();
  if (!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({ assets: [] });
  try {
    const result = await list({ prefix: "vista-garden/architecture/", limit: 1000 });
    return NextResponse.json({
      assets: result.blobs.map((blob) => ({
        pathname: blob.pathname, url: blob.url,
        filename: blob.pathname.split("/").pop() ?? blob.pathname,
        buildingId: blob.pathname.split("/")[2], unitId: blob.pathname.split("/")[3], kind: blob.pathname.split("/")[4],
      })),
    }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
  } catch {
    return NextResponse.json({ assets: [] }, { status: 200 });
  }
}
