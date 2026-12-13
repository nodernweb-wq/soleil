import "server-only";
import { unstable_cache } from "next/cache";
import { DEFAULTS, LANGS } from "@/data/site";
import { sanitizeContent } from "@/lib/schema";
import { firebaseConfigured, db } from "@/lib/firebase-admin";

export { LANGS };
export const CONTENT_DOC = process.env.CONTENT_DOC || "soleil"; // one document per website on the same Firebase project
export const mediaBase = () => (process.env.R2_PUBLIC_URL || "").replace(/\/$/, "");

// {fr,en,ar} node -> text of the requested language (French when empty)
const isT = (v) => v && typeof v === "object" && !Array.isArray(v) && "fr" in v && Object.keys(v).every((k) => k === "fr" || k === "en" || k === "ar");
const empty = (x) => x === undefined || x === null || x === "" || (Array.isArray(x) && !x.length);
const res = (v, l) => (isT(v) ? (empty(v[l]) ? v.fr : v[l]) : Array.isArray(v) ? v.map((x) => res(x, l)) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, res(x, l)])) : v);

// Firestore is read once and cached until the dashboard saves (revalidateTag) => the public site costs ~0 reads.
const load = unstable_cache(
  async () => { const s = await db().collection("site").doc(CONTENT_DOC).get(); return s.exists ? s.data().content ?? null : null; },
  ["soleil-content", CONTENT_DOC],
  { tags: ["content"], revalidate: 86400 },
);

async function merged() {
  let saved = null;
  if (firebaseConfigured) { try { saved = await load(); } catch (e) { console.error("content load failed, using defaults:", e?.message); } }
  return sanitizeContent(saved, DEFAULTS, mediaBase());
}

export async function getContent(lang = "fr") {
  const l = LANGS[lang] ? lang : "fr";
  return { ...res(await merged(), l), lang: l, dir: LANGS[l].dir };
}

// Fresh, untranslated ({fr,en,ar}) content for the dashboard.
export async function getContentFresh() {
  if (!firebaseConfigured) return { content: sanitizeContent(null, DEFAULTS, mediaBase()), source: "defaults" };
  const s = await db().collection("site").doc(CONTENT_DOC).get();
  const saved = s.exists ? s.data().content : null;
  return { content: sanitizeContent(saved, DEFAULTS, mediaBase()), source: saved ? "firestore" : "defaults" };
}

// every R2 key referenced by a content object
export function mediaKeys(content) {
  const base = mediaBase(); const out = new Set();
  if (!base) return out;
  const walk = (v) => { if (typeof v === "string") { if (v.startsWith(base + "/")) out.add(v.slice(base.length + 1)); } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") Object.values(v).forEach(walk); };
  walk(content);
  return out;
}
