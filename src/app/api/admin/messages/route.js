import { db } from "@/lib/firebase-admin";
import { requireAdmin, handle } from "@/lib/admin-guard";
import { HttpError } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const col = () => db().collection("messages");

export const GET = handle(async (req) => {
  await requireAdmin(req);
  const u = new URL(req.url);
  const limit = Math.min(50, Math.max(5, Number(u.searchParams.get("limit")) || 30));
  const cursor = Number(u.searchParams.get("cursor")) || 0;
  let q = col().orderBy("createdAt", "desc");
  if (cursor) q = q.startAfter(cursor);
  const [snap, unread, total] = await Promise.all([q.limit(limit + 1).get(), col().where("read", "==", false).count().get(), col().count().get()]);
  const docs = snap.docs.slice(0, limit).map((d) => { const { ip, ...x } = d.data(); return { id: d.id, ...x }; });
  return { messages: docs, next: snap.docs.length > limit ? docs[docs.length - 1].createdAt : null, unread: unread.data().count, total: total.data().count };
});

// {id, read:boolean} · {action:"readAll"}
export const PATCH = handle(async (req) => {
  await requireAdmin(req);
  const b = await req.json().catch(() => ({}));
  if (b.action === "readAll") {
    const s = await col().where("read", "==", false).limit(400).get();
    const batch = db().batch(); s.docs.forEach((d) => batch.update(d.ref, { read: true })); await batch.commit();
    return { ok: true, updated: s.size };
  }
  if (typeof b.id !== "string" || !/^[A-Za-z0-9]{10,40}$/.test(b.id)) throw new HttpError(400, "معرّف غير صالح");
  await col().doc(b.id).update({ read: !!b.read });
  return { ok: true };
});

export const DELETE = handle(async (req) => {
  await requireAdmin(req);
  const b = await req.json().catch(() => ({}));
  if (typeof b.id !== "string" || !/^[A-Za-z0-9]{10,40}$/.test(b.id)) throw new HttpError(400, "معرّف غير صالح");
  await col().doc(b.id).delete();
  return { ok: true };
});
