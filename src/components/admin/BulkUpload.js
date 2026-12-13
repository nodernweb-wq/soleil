"use client";
import { useRef, useState } from "react";
import { blank } from "@/lib/schema";
import { compressImage, captureFrame, uploadBlob, mb, dims } from "@/lib/media-client";

const VIDEO_OK = ["video/mp4", "video/webm", "video/quicktime"];

// Upload many images AND videos at once; each file becomes a work item (cover + dimensions are detected automatically).
export default function BulkUpload({ f, value, path, ctx }) {
  const input = useRef(null);
  const [cat, setCat] = useState("");
  const [st, setSt] = useState({ busy: false, msg: "", err: [] });
  const [pr, setPr] = useState(0);
  const left = (f.max || 1000) - value.length;
  const cats = ctx.content?.WORK?.filters || [];

  async function run(fileList) {
    const files = [...fileList].slice(0, Math.max(0, left));
    if (!files.length) return;
    if (!ctx.r2) { setSt({ busy: false, msg: "", err: ["Cloudflare R2 غير مُعد في Environment Variables"] }); return; }
    const acc = [...value], errs = []; let ok = 0;
    setPr(0);
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const part = (p) => setPr(Math.round(((i + (p || 0) / 100) / files.length) * 100));
      setSt({ busy: true, msg: `جاري رفع ${i + 1} / ${files.length}: ${file.name}`, err: errs });
      try {
        const it = blank(f.fields); it.cat = cat;
        if (file.type.startsWith("video/")) {
          if (!VIDEO_OK.includes(file.type)) throw new Error("الفيديو لازم يكون mp4 أو webm أو mov");
          if (file.size > ctx.limits.videoMB * 1048576) throw new Error(`حجمه ${mb(file.size)}MB والحد ${ctx.limits.videoMB}MB`);
          it.video = await uploadBlob(ctx.token, "video", file, part);
          const fr = await captureFrame(file); it.cover = await uploadBlob(ctx.token, "image", fr);
          const d = await dims(fr); if (d) it.ratio = `${d.w}:${d.h}`;
        } else if (file.type.startsWith("image/")) {
          const blob = await compressImage(file, 1600);
          if (blob.size > ctx.limits.imageMB * 1048576) throw new Error(`بعد الضغط ${mb(blob.size)}MB والحد ${ctx.limits.imageMB}MB`);
          it.cover = await uploadBlob(ctx.token, "image", blob, part);
          const d = await dims(blob); if (d) it.ratio = `${d.w}:${d.h}`;
        } else throw new Error("نوع ملف غير مدعوم");
        acc.push(it); ok++; ctx.set(path, acc.slice());
      } catch (e) { errs.push(`${file.name}: ${e.message}`); }
      setPr(Math.round(((i + 1) / files.length) * 100));
    }
    setSt({ busy: false, msg: `تم رفع ${ok} من ${files.length} — راجع العناصر واضغط حفظ للنشر`, err: errs });
    if (input.current) input.current.value = "";
  }

  return (
    <div className="mt-3 rounded-xl border border-a-accent/30 bg-a-accent/10 p-3.5">
      <label className="mb-2 block text-[12px] font-bold text-a-mute">التصنيف للملفات اللي هترفعها (اختياري)
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="mt-1 w-full rounded-lg border border-a-line bg-white px-3 py-2 text-[13px]"><option value="">— بدون تصنيف —</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.label?.fr || c.label?.en || c.id}</option>)}</select>
      </label>
      <button type="button" disabled={st.busy || left <= 0} onClick={() => input.current?.click()} className="w-full rounded-lg bg-a-ink px-4 py-2.5 text-[13px] font-bold text-white disabled:opacity-50">رفع عدة صور وفيديوهات دفعة واحدة</button>
      <input ref={input} type="file" multiple hidden accept="image/*,video/mp4,video/webm,video/quicktime" onChange={(e) => run(e.target.files || [])} />
      <p className="mt-2 text-[11px] text-a-mute">كل ملف بيتحول لعمل جديد، والكارت بياخد أبعاد الملف تلقائيا. متاح {Math.max(0, left)} مكان.</p>
      {st.busy && (
        <div className="mt-2.5">
          <div className="h-2 overflow-hidden rounded-full bg-a-line" role="progressbar" aria-valuenow={pr} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-a-accent transition-all" style={{ width: `${Math.max(pr, 3)}%` }} /></div>
          <p className="mt-1 flex justify-between gap-3 text-[12px] font-bold text-a-accent"><span className="truncate">{st.msg}</span><span dir="ltr">{pr}%</span></p>
        </div>
      )}
      {!st.busy && st.msg && <p className="mt-2 text-[12px] text-a-ok">{st.msg}</p>}
      {st.err.map((e, i) => <p key={i} className="mt-1 text-[12px] text-a-bad">{e}</p>)}
    </div>
  );
}