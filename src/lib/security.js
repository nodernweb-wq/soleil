import "server-only";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { db, firebaseConfigured } from "@/lib/firebase-admin";

const SECRET = process.env.APP_SECRET || "";
export const secretOk = SECRET.length >= 32;
export const sha = (s) => crypto.createHash("sha256").update(`${SECRET}|${s}`).digest("hex").slice(0, 32);
const b64 = (b) => Buffer.from(b).toString("base64url");
const mac = (s) => crypto.createHmac("sha256", SECRET).update(s).digest("base64url");

// signed tokens (prize proof, device cookie): payload.signature
export function sign(obj) { const p = b64(JSON.stringify(obj)); return `${p}.${mac(p)}`; }
export function verify(tok) {
  if (!secretOk || typeof tok !== "string" || tok.length > 600) return null;
  const [p, s] = tok.split(".");
  if (!p || !s) return null;
  const a = Buffer.from(mac(p)), b = Buffer.from(s);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try { const o = JSON.parse(Buffer.from(p, "base64url").toString()); return o && (!o.e || o.e > Date.now()) ? o : null; } catch { return null; }
}

export const clientIp = (req) => (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "0.0.0.0";

// Only requests coming from our own pages (blocks cross-site form posts and simple scripts).
export function sameOrigin(req) {
  const host = req.headers.get("host");
  const o = req.headers.get("origin");
  if (o) { try { const h = new URL(o).host; return h === host || h === new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://x").host; } catch { return false; } }
  return req.headers.get("sec-fetch-site") === "same-origin";
}

export async function readJson(req, maxBytes = 20000) {
  const t = await req.text();
  if (t.length > maxBytes) throw new ApiError(413, "too_large");
  try { const j = JSON.parse(t); return j && typeof j === "object" ? j : {}; } catch { throw new ApiError(400, "bad_json"); }
}

// Fixed-window counter in Firestore (add a TTL policy on `expireAt` so old counters disappear by themselves).
export async function rateLimit(key, max, windowSec) {
  const ref = db().collection("rl").doc(key);
  return db().runTransaction(async (t) => {
    const s = await t.get(ref); const now = Date.now(); const d = s.exists ? s.data() : null;
    if (d && now - d.start < windowSec * 1000) { if (d.n >= max) return false; t.update(ref, { n: d.n + 1 }); return true; }
    t.set(ref, { n: 1, start: now, expireAt: new Date(now + windowSec * 1000 + 3600e3) });
    return true;
  });
}

export class ApiError extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
export const json = (data, status = 200, extra = {}) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store", ...extra } });
export function guardPublic(req) {
  if (!firebaseConfigured || !secretOk) throw new ApiError(503, "unavailable");
  if (!sameOrigin(req)) throw new ApiError(403, "forbidden");
}
export const fail = (e) => { if (!(e instanceof ApiError)) console.error("api error:", e); return json({ error: e instanceof ApiError ? e.code : "server" }, e instanceof ApiError ? e.status : 500); };
