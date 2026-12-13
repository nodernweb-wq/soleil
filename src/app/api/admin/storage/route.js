import { requireAdmin, handle } from "@/lib/admin-guard";
import { LIMITS, listAll, publicUrl, remove, r2Configured, HttpError } from "@/lib/r2";
import { getContentFresh, mediaKeys } from "@/lib/content";
import { db } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function snapshot() {
  const [{ files, bytes }, { content }] = await Promise.all([listAll(), getContentFresh()]);
  const used = mediaKeys(content);
  const list = files.map((f) => ({ ...f, url: publicUrl(f.key), used: used.has(f.key), video: f.key.includes("/videos/") })).sort((a, b) => b.size - a.size);
  return { bytes, quotaBytes: LIMITS.quotaBytes, maxVideoBytes: LIMITS.videoBytes, maxImageBytes: LIMITS.imageBytes, files: list, used };
}

// Usage page: Cloudflare R2 (5GB share) + Firestore counters
export const GET = handle(async (req) => {
  await requireAdmin(req);
  if (!r2Configured) throw new HttpError(503, "Cloudflare R2 غير مُعد");
  const { used, ...s } = await snapshot();
  const [msgs, spins, content] = await Promise.all([db().collection("messages").count().get(), db().collection("wheel").count().get(), getContentFresh()]);
  const sum = (a) => a.reduce((x, f) => x + f.size, 0);
  return { ...s, breakdown: { videoBytes: sum(s.files.filter((f) => f.video)), imageBytes: sum(s.files.filter((f) => !f.video)), videos: s.files.filter((f) => f.video).length, images: s.files.filter((f) => !f.video).length, unusedBytes: sum(s.files.filter((f) => !f.used)) }, firestore: { messages: msgs.data().count, wheelRecords: spins.data().count, contentBytes: JSON.stringify(content.content).length } };
});

// POST {action:"cleanup"} deletes every unused file · {action:"delete", keys:[...]} deletes chosen unused files
export const POST = handle(async (req) => {
  await requireAdmin(req);
  if (!r2Configured) throw new HttpError(503, "Cloudflare R2 غير مُعد");
  const b = await req.json().catch(() => ({}));
  const s = await snapshot();
  let keys = [];
  if (b.action === "cleanup") keys = s.files.filter((f) => !f.used).map((f) => f.key);
  else if (b.action === "delete" && Array.isArray(b.keys)) keys = b.keys.filter((k) => !s.used.has(k)); // never delete a file the site is using
  else throw new HttpError(400, "عملية غير صالحة");
  return { deleted: await remove(keys) };
});
