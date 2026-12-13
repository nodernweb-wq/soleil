import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { db } from "@/lib/firebase-admin";
import { getContent, LANGS } from "@/lib/content";
import { ApiError, clientIp, fail, guardPublic, json, rateLimit, readJson, sha, sign, verify } from "@/lib/security";
import { decide, pickIndex } from "@/lib/wheel";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const IP_MAX = Math.max(1, Number(process.env.WHEEL_IP_MAX || 3)); // tries allowed per IP inside one replay window (shared Wi-Fi friendly)
const cookieOf = (req, n) => (req.headers.get("cookie") || "").split(/;\s*/).map((c) => c.split("=")).find(([k]) => k === n)?.[1];

// The spin is decided HERE (never in the browser): random prize, one try per device (signed cookie) per window, capped per IP.
export async function POST(req) {
  try {
    guardPublic(req);
    const body = await readJson(req, 1000);
    const lang = LANGS[body.lang] ? body.lang : "fr";
    const c = await getContent(lang);
    const W = c.WHEEL;
    if (!W.enabled || W.prizes.length < 2) throw new ApiError(403, "disabled");

    const ipH = sha(clientIp(req));
    if (!(await rateLimit(`wf_${ipH}`, 30, 3600))) throw new ApiError(429, "blocked");

    let dev = verify(cookieOf(req, "sd"))?.d, isNew = false;
    if (!dev) { dev = crypto.randomUUID(); isNew = true; }
    const dRef = db().collection("wheel").doc(`d_${sha(dev)}`), iRef = db().collection("wheel").doc(`i_${ipH}`);
    const winMs = W.mode === "once" ? 30 * 864e5 : W.hours * 3600e3;

    const out = await db().runTransaction(async (t) => {
      const [d, i] = await Promise.all([t.get(dRef), t.get(iRef)]);
      const now = Date.now();
      const dd = d.exists ? d.data() : null;
      const idx = dd ? W.prizes.findIndex((p) => p.id === dd.prizeId) : -1;
      const dec = decide({ prev: idx >= 0 ? { at: dd.at } : null, mode: W.mode, hours: W.hours, now });
      if (!dec.play) return { fresh: false, index: idx, at: dd.at, nextAt: dec.nextAt };
      const ii = i.exists ? i.data() : null, inWin = ii && now - ii.start < winMs;
      if (inWin && ii.n >= IP_MAX) return { blocked: true };
      const index = pickIndex(W.prizes);
      t.set(dRef, { prizeId: W.prizes[index].id, at: now, ...(W.mode === "hours" ? { expireAt: new Date(now + winMs + 864e5) } : {}) });
      t.set(iRef, { n: inWin ? ii.n + 1 : 1, start: inWin ? ii.start : now, expireAt: new Date(now + winMs + 864e5) });
      return { fresh: true, index, at: now, nextAt: W.mode === "hours" ? now + winMs : null };
    });
    if (out.blocked) throw new ApiError(429, "blocked");

    const p = W.prizes[out.index];
    const exp = out.nextAt || out.at + 365 * 864e5;
    const res = json({ fresh: out.fresh, index: out.index, nextAt: out.nextAt || null, prize: { id: p.id, label: p.label, text: p.text }, token: sign({ p: p.id, d: sha(dev), e: exp }) });
    if (isNew) res.cookies.set("sd", sign({ d: dev }), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 31536000 });
    return res;
  } catch (e) { return fail(e); }
}
