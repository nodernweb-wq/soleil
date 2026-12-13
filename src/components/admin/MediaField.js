"use client";
import { useRef, useState } from "react";
import { compressImage, captureFrame, uploadBlob, mb, dims } from "@/lib/media-client";

const VIDEO_OK = ["video/mp4", "video/webm", "video/quicktime"];

export default function MediaField({ f, value, path, ctx }) {
  const [st, setSt] = useState({ busy: false, pct: 0, msg: "", err: "" });
  const input = useRef(null);
  const isVideo = f.kind === "video";
  const sib = (k) => [...path.slice(0, -1), k];
  const where = !value ? "" : value.startsWith("/") ? "ملف من الموقع (Vercel)" : "Cloudflare R2";

  async function pick(file) {
    if (!file) return;
    setSt({ busy: true, pct: 0, msg: "", err: "" });
    const progress = (pct) => setSt((s) => ({ ...s, pct }));
    try {
      if (!ctx.r2) throw new Error("Cloudflare R2 غير مُعد في Environment Variables");
      if (isVideo) {
        if (!VIDEO_OK.includes(file.type)) throw new Error("الفيديو لازم يكون mp4 أو webm أو mov");
        if (file.size > ctx.limits.videoMB * 1048576) throw new Error(`حجم الفيديو ${mb(file.size)}MB والحد الأقصى ${ctx.limits.videoMB}MB. اضغطه الأول وارفعه تاني.`);
        const url = await uploadBlob(ctx.token, "video", file, progress);
        ctx.set(path, url);
        let note = "";
        if (f.cover) {
          setSt((s) => ({ ...s, msg: "بيتلقط الغلاف والأبعاد من الفيديو..." }));
          try { const fr = await captureFrame(file); ctx.set(sib(f.cover), await uploadBlob(ctx.token, "image", fr)); const d = await dims(fr); if (d && f.ratio) ctx.set(sib(f.ratio), `${d.w}:${d.h}`); note = " + الغلاف والأبعاد اتحددوا تلقائيا"; }
          catch (e) { note = ` (الغلاف فشل: ${e.message} — ارفعه يدوي)`; }
        }
        setSt({ busy: false, pct: 0, msg: `تم رفع الفيديو${note} — اضغط حفظ للنشر`, err: "" });
      } else {
        if (!file.type.startsWith("image/")) throw new Error("اختار صورة");
        const blob = await compressImage(file, f.maxW || 1200);
        if (blob.size > ctx.limits.imageMB * 1048576) throw new Error(`الصورة بعد الضغط ${mb(blob.size)}MB (الحد ${ctx.limits.imageMB}MB). استخدم صورة أصغر.`);
        ctx.set(path, await uploadBlob(ctx.token, "image", blob, progress));
        const d = await dims(blob);
        if (d && f.ratio) ctx.set(sib(f.ratio), `${d.w}:${d.h}`);
        setSt({ busy: false, pct: 0, msg: `تم الرفع (${mb(blob.size)}MB بعد الضغط${d ? ` · ${d.w}×${d.h}` : ""}) — اضغط حفظ للنشر`, err: "" });
      }
    } catch (e) { setSt({ busy: false, pct: 0, msg: "", err: e.message }); }
    if (input.current) input.current.value = "";
  }

  return (
    <div className="rounded-xl border border-a-line bg-white p-3.5">
      <p className="mb-2 text-[12px] font-bold text-a-mute">{f.l}</p>
      <div className="flex flex-wrap items-center gap-3">
        {!isVideo && value ? <img src={value} alt="" className="h-20 w-20 rounded-xl border border-a-line object-cover" /> : null}
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] text-a-mute" dir="ltr">{value || "— لا يوجد —"}</p>
          {where && <p className="mt-0.5 text-[11px] text-a-accent">{where}</p>}
        </div>
        <div className="flex gap-2">
          <button type="button" disabled={st.busy} onClick={() => input.current?.click()} className="rounded-lg bg-a-ink px-3.5 py-2 text-[12.5px] font-bold text-white disabled:opacity-50">{value ? "استبدال" : "رفع"}</button>
          {value && <button type="button" disabled={st.busy} onClick={() => ctx.set(path, "")} className="rounded-lg border border-a-line px-3 py-2 text-[12.5px] font-bold text-a-mute hover:text-a-bad disabled:opacity-50">إزالة</button>}
        </div>
        <input ref={input} type="file" hidden accept={isVideo ? "video/mp4,video/webm,video/quicktime" : "image/*"} onChange={(e) => pick(e.target.files?.[0])} />
      </div>
      {isVideo && <p className="mt-2 text-[11px] text-a-mute">mp4 / webm / mov — حتى {ctx.limits.videoMB}MB. الغلاف والأبعاد بيتحددوا تلقائيا.</p>}
      {st.busy && <div className="mt-2.5"><div className="h-1.5 overflow-hidden rounded-full bg-a-line"><div className="h-full bg-a-accent transition-all" style={{ width: `${st.pct || 5}%` }} /></div><p className="mt-1 text-[11px] text-a-mute">{st.msg || (st.pct ? `جاري الرفع ${st.pct}%` : "جاري التجهيز...")}</p></div>}
      {st.msg && !st.busy && <p className="mt-2 text-[12px] text-a-ok">{st.msg}</p>}
      {st.err && <p className="mt-2 text-[12px] text-a-bad">{st.err}</p>}
    </div>
  );
}
