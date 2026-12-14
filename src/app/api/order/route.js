import { db } from "@/lib/firebase-admin";
import { getContent, LANGS } from "@/lib/content";
import { ApiError, clientIp, fail, guardPublic, json, rateLimit, readJson, sha, verify } from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ctrl = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const s = (v, max) => (typeof v === "string" ? v.replace(ctrl, "").trim().slice(0, max) : "");

// Public order form -> Firestore "messages" (shown in the dashboard). Prices/names come from OUR content, never from the browser.
export async function POST(req) {
  try {
    guardPublic(req);
    const b = await readJson(req, 12000);
    if (b.website) return json({ ok: true }); // honeypot: bots fill it, humans never see it
    if (!(Number(b.t) > 3000)) throw new ApiError(400, "too_fast");

    const name = s(b.name, 80), phone = s(b.phone, 30), email = s(b.email, 120);
    if (name.length < 2 || (!phone && !email)) throw new ApiError(400, "invalid");
    if (phone && !/^[0-9+()\-.\s]{6,30}$/.test(phone)) throw new ApiError(400, "invalid");
    if (email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email)) throw new ApiError(400, "invalid");

    const ipH = sha(clientIp(req));
    if (!(await rateLimit(`or_${ipH}`, 5, 3600))) throw new ApiError(429, "too_many");

    const c = await getContent("fr");
    const cat = {};
    c.SERVICES.groups.forEach((g) => g.items.forEach((i) => (cat[i.id] = { name: i.title, price: c.SERVICES.showPrices === false ? 0 : i.price, unit: i.unit || "" })));
    c.PACKS.items.forEach((p) => (cat[p.id] = { name: p.title, price: p.price, unit: "" }));
    const ids = [...new Set(Array.isArray(b.ids) ? b.ids.filter((x) => typeof x === "string" && cat[x]) : [])].slice(0, 25);
    const items = ids.map((id) => ({ id, ...cat[id] }));

    let prize = null;
    if (typeof b.prizeToken === "string" && b.prizeToken) {
      const v = verify(b.prizeToken), p = v && c.WHEEL.prizes.find((x) => x.id === v.p);
      prize = p ? { id: p.id, label: p.label, text: p.text, verified: true } : { id: "", label: "—", text: "jeton invalide ou expiré", verified: false };
    }

    const lang = LANGS[b.lang] ? b.lang : "fr";
    const now = Date.now();
    await db().collection("messages").add({
      name, phone, email, company: s(b.company, 80), brief: s(b.brief, 1500), budget: s(b.budget, 60), deadline: s(b.deadline, 60),
      items, total: items.reduce((a, i) => a + i.price, 0), prize, lang, read: false, createdAt: now, ip: ipH,
    });
    return json({ ok: true });
  } catch (e) { return fail(e); }
}
