"use client";
import { useCallback, useEffect, useState } from "react";
import { api, mb } from "@/lib/media-client";

const gb = (b) => (b / 1073741824).toFixed(2);
const card = "rounded-2xl border border-a-line bg-white p-4";

export default function UsagePanel({ token, r2 }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => { setErr(""); api(token, "/api/admin/storage").then(setD).catch((e) => setErr(e.message)); }, [token]);
  useEffect(() => { if (r2) load(); }, [r2, load]);
  const act = async (body, ask) => { if (ask && !confirm(ask)) return; setBusy(true); try { await api(token, "/api/admin/storage", { method: "POST", body: JSON.stringify(body) }); load(); } catch (e) { setErr(e.message); } setBusy(false); };

  if (!r2) return <p className={`${card} text-[13.5px]`}>Cloudflare R2 غير مُعد. ضيف متغيرات R2 في Vercel.</p>;
  if (err) return <p className={`${card} text-a-bad text-[13.5px]`}>{err}</p>;
  if (!d) return <p className="text-a-mute">جاري التحميل...</p>;

  const pct = Math.min(100, (d.bytes / d.quotaBytes) * 100);
  const level = pct >= 90 ? "bg-a-bad" : pct >= 80 ? "bg-amber-500" : "bg-a-accent";
  const unused = d.files.filter((f) => !f.used);
  const b = d.breakdown;
  return (
    <div className="grid gap-4">
      <section className={card}>
        <div className="flex items-end justify-between gap-3"><h2 className="text-[15px] font-extrabold">مساحة الملفات (Cloudflare R2)</h2><span className="text-[13px] font-bold" dir="ltr">{gb(d.bytes)} / {gb(d.quotaBytes)} GB</span></div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-a-line" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}><div className={`h-full ${level} transition-all`} style={{ width: `${Math.max(pct, 1)}%` }} /></div>
        <p className="mt-2 text-[12.5px] text-a-mute">المستهلك {pct.toFixed(1)}% — المتبقي {gb(Math.max(0, d.quotaBytes - d.bytes))} GB. الرفع بيتوقف تلقائيا عند الحد.</p>
        {pct >= 80 && <p className="mt-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-[12.5px] text-amber-800">المساحة قربت تخلص. امسح الملفات غير المستخدمة أو الفيديوهات الكبيرة.</p>}
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[["الفيديوهات", `${b.videos} · ${mb(b.videoBytes)}MB`], ["الصور", `${b.images} · ${mb(b.imageBytes)}MB`], ["غير مستخدم", `${unused.length} · ${mb(b.unusedBytes)}MB`], ["الرسائل", d.firestore.messages]].map(([k, v]) => <div key={k} className={card}><p className="text-[11.5px] font-bold text-a-mute">{k}</p><p className="mt-1 text-[16px] font-extrabold" dir="ltr">{v}</p></div>)}
      </section>

      <section className={card}>
        <h2 className="text-[15px] font-extrabold">Firebase (Firestore)</h2>
        <p className="mt-1 text-[12.5px] leading-relaxed text-a-mute">سجلات العجلة: {d.firestore.wheelRecords} · حجم المحتوى: {(d.firestore.contentBytes / 1024).toFixed(0)}KB · الرسائل: {d.firestore.messages}. الاستهلاك صغير جدا، والخطة المجانية (1GB تخزين) تكفي سنين.</p>
      </section>

      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-[15px] font-extrabold">ملفات غير مستخدمة ({unused.length})</h2>
          {unused.length > 0 && <button type="button" disabled={busy} onClick={() => act({ action: "cleanup" }, `مسح ${unused.length} ملف نهائيا؟`)} className="rounded-lg bg-a-bad px-3.5 py-2 text-[12.5px] font-bold text-white disabled:opacity-50">مسح الكل</button>}</div>
        {unused.length === 0 ? <p className="mt-2 text-[12.5px] text-a-mute">مفيش ملفات زيادة 👌</p> : <ul className="mt-3 grid gap-2">{unused.slice(0, 40).map((f) => <li key={f.key} className="flex items-center gap-3 rounded-xl border border-a-line p-2"><span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-a-bg text-[11px]">{f.video ? "فيديو" : <img src={f.url} alt="" loading="lazy" className="h-full w-full object-cover" />}</span><span className="min-w-0 flex-1 truncate text-[12px]" dir="ltr">{f.key.split("/").pop()}</span><span className="text-[12px] text-a-mute" dir="ltr">{mb(f.size)}MB</span><button type="button" disabled={busy} onClick={() => act({ action: "delete", keys: [f.key] })} className="text-[12px] font-bold text-a-bad disabled:opacity-50">مسح</button></li>)}</ul>}
      </section>

      <section className={card}>
        <h2 className="mb-3 text-[15px] font-extrabold">أكبر الملفات</h2>
        <ul className="grid gap-2">{d.files.slice(0, 10).map((f) => <li key={f.key} className="flex items-center gap-3 text-[12px]"><span className="min-w-0 flex-1 truncate" dir="ltr">{f.key.split("/").pop()}</span><span className={f.used ? "text-a-ok" : "text-a-mute"}>{f.used ? "مستخدم" : "غير مستخدم"}</span><span className="text-a-mute" dir="ltr">{mb(f.size)}MB</span></li>)}</ul>
      </section>
    </div>
  );
}
