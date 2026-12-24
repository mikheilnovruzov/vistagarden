import { createHmac, createHash, timingSafeEqual } from "node:crypto";

export const ADMIN_COOKIE = "vg-admin-session";
const SESSION_SECONDS = 60 * 60 * 12;

function signature(expires: string, secret: string): string {
  return createHmac("sha256", secret).update(expires).digest("base64url");
}

export function isAdminRequest(request: Request): boolean {
  const secret = process.env.VISTA_ADMIN_SESSION_SECRET;
  if (!secret) return false;
  const cookieHeader = request.headers.get("cookie") ?? "";
  const cookie = cookieHeader.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${ADMIN_COOKIE}=`));
  if (!cookie) return false;
  const token = decodeURIComponent(cookie.slice(ADMIN_COOKIE.length + 1));
  const [expires, supplied] = token.split(".");
  if (!expires || !supplied || !/^\d+$/.test(expires) || Number(expires) < Math.floor(Date.now() / 1000)) return false;
  const expected = Buffer.from(signature(expires, secret));
  const actual = Buffer.from(supplied);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function passwordMatches(candidate: string): boolean {
  const expectedPassword = process.env.VISTA_ADMIN_PASSWORD;
  if (!expectedPassword || !candidate) return false;
  const expected = createHash("sha256").update(expectedPassword).digest();
  const actual = createHash("sha256").update(candidate).digest();
  return timingSafeEqual(expected, actual);
}

export function makeAdminSessionToken(): string {
  const secret = process.env.VISTA_ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("Admin session signing secret is not configured.");
  const expires = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  return `${expires}.${signature(expires, secret)}`;
}

export const ADMIN_SESSION_MAX_AGE = SESSION_SECONDS;
