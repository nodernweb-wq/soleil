"use client";
import { useState } from "react";
import { blank, SECTION_LABELS, LANG_KEYS } from "@/lib/schema";
import MediaField from "./MediaField";
import BulkUpload from "./BulkUpload";

export const inp = "w-full rounded-xl border border-a-line bg-white px-3.5 py-2.5 text-[14px] text-a-ink outline-none transition focus:border-a-accent";
const lbl = "mb-1.5 block text-[12px] font-bold text-a-mute";
const btn = "grid h-8 w-8 place-items-center rounded-lg border border-a-line text-[13px] text-a-mute transition hover:border-a-accent hover:text-a-accent disabled:opacity-30";
const RTL = { ar: "rtl" };

export function Fields({ fields, value, path, ctx }) {
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-4">{fields.filter((f) => f.t !== "id").map((f) => <Field key={f.k} f={f} value={value?.[f.k]} path={[...path, f.k]} ctx={ctx} />)}</div>;
}

// translated text: the dashboard language switch decides which language is edited; empty = falls back to French on the site
function Tx({ f, value, set, ctx, area }) {
  const v = value && typeof value === "object" ? value : { fr: String(value ?? "") };
  const l = ctx.lang;
  const props = { value: v[l] ?? "", placeholder: l !== "fr" ? v.fr || "" : "", dir: RTL[l] || "ltr", onChange: (e) => set({ ...v, [l]: e.target.value }), className: inp, lang: l };
  return (
    <label className="block">
      <span className={lbl}>{f.l} <b className="rounded bg-a-bg px-1.5 py-0.5 text-[10px] text-a-accent">{l.toUpperCase()}</b>{l !== "fr" && !(v[l] || "").trim() && <span className="ms-2 text-[10.5px] font-normal text-amber-700">فاضي — هيظهر بالفرنسي</span>}</span>
      {area ? <textarea rows={3} {...props} /> : <input type="text" {...props} />}
    </label>
  );
}

export function Field({ f, value, path, ctx }) {
  const set = (v) => ctx.set(path, v);
  if (f.t === "group") return <fieldset className="min-w-0 rounded-2xl border border-a-line p-4"><legend className="px-2 text-[13px] font-extrabold text-a-accent">{f.l}</legend><Fields fields={f.fields} value={value} path={path} ctx={ctx} /></fieldset>;
  if (f.t === "array") return <ArrayField f={f} value={value || []} path={path} ctx={ctx} />;
  if (f.t === "sections") return <SectionsField value={value || []} set={set} />;
  if (f.t === "tx") return <Tx f={f} value={value} set={set} ctx={ctx} />;
  if (f.t === "ta") return <Tx f={f} value={value} set={set} ctx={ctx} area />;
  if (f.t === "tarr") return <TArr f={f} value={value || []} set={set} ctx={ctx} />;
  if (f.t === "tt") {
    const v = value || { fr: [], en: [], ar: [] }, l = ctx.lang;
    return <label className="block"><span className={lbl}>{f.l} <b className="rounded bg-a-bg px-1.5 py-0.5 text-[10px] text-a-accent">{l.toUpperCase()}</b></span><input key={l + (v[l] || []).join()} defaultValue={(v[l] || []).join(", ")} dir={RTL[l] || "ltr"} onBlur={(e) => set({ ...v, [l]: e.target.value.split(/[,،]/).map((x) => x.trim()).filter(Boolean) })} className={inp} /></label>;
  }
  if (f.t === "cat") f = { ...f, t: "select", options: [["", "— بدون تصنيف —"], ...(ctx.content?.WORK?.filters || []).map((x) => [x.id, x.label?.fr || x.label?.en || "(بدون اسم)"])] };
  if (f.t === "media") return <MediaField f={f} value={value || ""} path={path} ctx={ctx} />;
  if (f.t === "bool") return <label className="flex items-center gap-3 rounded-xl border border-a-line bg-white px-3.5 py-3"><input type="checkbox" checked={!!value} onChange={(e) => set(e.target.checked)} className="h-5 w-5 accent-[#0b84b5]" /><span className="text-[13.5px] font-bold">{f.l}</span></label>;
  if (f.t === "color") return <label className="block"><span className={lbl}>{f.l}</span><span className="flex items-center gap-3"><input type="color" value={value || "#00bfff"} onChange={(e) => set(e.target.value)} className="h-11 w-16 cursor-pointer rounded-lg border border-a-line bg-white p-1" /><span className="text-[13px] text-a-mute" dir="ltr">{value}</span></span></label>;
  let control;
  if (f.t === "select") control = <select value={value} onChange={(e) => set(e.target.value)} className={inp}>{f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>;
  else if (f.t === "number") control = <input type="number" min={f.min} max={f.max} value={value ?? 0} onChange={(e) => set(Number(e.target.value))} className={inp} dir="ltr" />;
  else control = <input type="text" value={value ?? ""} onChange={(e) => set(e.target.value)} dir={f.t === "url" || f.t === "link" || f.digits ? "ltr" : "auto"} inputMode={f.digits ? "numeric" : undefined} className={inp} />;
  return <label className="block"><span className={lbl}>{f.l}</span>{control}</label>;
}

// list of translated strings (hero points, features, budgets...)
function TArr({ f, value, set, ctx }) {
  const l = ctx.lang;
  const upd = (i, v) => set(value.map((x, j) => (j === i ? v : x)));
  return (
    <div>
      <p className={lbl}>{f.l} <b className="rounded bg-a-bg px-1.5 py-0.5 text-[10px] text-a-accent">{l.toUpperCase()}</b></p>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
        {value.map((x, i) => (
          <div key={i} className="flex items-center gap-2">
            <input type="text" dir={RTL[l] || "ltr"} value={x?.[l] ?? ""} placeholder={l !== "fr" ? x?.fr || "" : ""} onChange={(e) => upd(i, { ...x, [l]: e.target.value })} className={inp} />
            {!f.fixed && <button type="button" className={`${btn} hover:!border-a-bad hover:!text-a-bad`} onClick={() => set(value.filter((_, j) => j !== i))} aria-label="حذف">✕</button>}
          </div>
        ))}
      </div>
      {!f.fixed && value.length < (f.max || 12) && <button type="button" onClick={() => set([...value, { fr: "", en: "", ar: "" }])} className="mt-2 w-full rounded-xl border border-dashed border-a-accent/50 py-2 text-[13px] font-bold text-a-accent hover:bg-a-accent/10">+ إضافة</button>}
    </div>
  );
}

const titleOf = (it, k) => { const v = it?.[k]; return typeof v === "string" ? v : v?.fr || v?.en || v?.ar || ""; };

function ArrayField({ f, value, path, ctx }) {
  const [open, setOpen] = useState(-1);
  const move = (i, d) => { const a = [...value], j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; ctx.set(path, a); setOpen(j); };
  const del = (i) => { if (f.min && value.length <= f.min) return alert(`الحد الأدنى ${f.min}`); if (confirm("حذف العنصر ده؟")) { ctx.set(path, value.filter((_, x) => x !== i)); setOpen(-1); } };
  const add = () => { ctx.set(path, [...value, blank(f.fields)]); setOpen(value.length); };
  return (
    <div>
      <p className={lbl}>{f.l} <span className="text-a-accent">({value.length})</span></p>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5">
        {value.map((it, i) => (
          <div key={it.id || i} className="rounded-2xl border border-a-line bg-white">
            <div className="flex items-center gap-2 p-2.5">
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex-1 truncate rounded-lg px-2 py-1.5 text-start text-[13.5px] font-bold">{i + 1}. {titleOf(it, f.titleKey).slice(0, 60) || "—"}</button>
              <button type="button" className={btn} disabled={i === 0} onClick={() => move(i, -1)} aria-label="فوق">↑</button>
              <button type="button" className={btn} disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="تحت">↓</button>
              <button type="button" className={`${btn} hover:!border-a-bad hover:!text-a-bad`} onClick={() => del(i)} aria-label="حذف">✕</button>
              <button type="button" className={btn} onClick={() => setOpen(open === i ? -1 : i)} aria-label="فتح">{open === i ? "−" : "+"}</button>
            </div>
            {open === i && <div className="border-t border-a-line p-3.5"><Fields fields={f.fields} value={it} path={[...path, i]} ctx={ctx} /></div>}
          </div>
        ))}
      </div>
      {f.bulk && <BulkUpload f={f} value={value} path={path} ctx={ctx} />}
      {value.length < (f.max || 1000) && <button type="button" onClick={add} className="mt-3 w-full rounded-xl border border-dashed border-a-accent/50 py-2.5 text-[13px] font-bold text-a-accent transition hover:bg-a-accent/10">+ إضافة</button>}
    </div>
  );
}

function SectionsField({ value, set }) {
  const move = (i, d) => { const a = [...value], j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; set(a); };
  const toggle = (i) => set(value.map((s, x) => (x === i ? { ...s, on: !s.on } : s)));
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
      {value.map((s, i) => (
        <div key={s.id} className="flex items-center gap-2 rounded-xl border border-a-line bg-white p-2.5">
          <span className={`flex-1 px-2 text-[14px] font-bold ${s.on ? "" : "text-a-mute line-through"}`}>{SECTION_LABELS[s.id]}</span>
          <button type="button" className={btn} disabled={i === 0} onClick={() => move(i, -1)} aria-label="فوق">↑</button>
          <button type="button" className={btn} disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="تحت">↓</button>
          <button type="button" onClick={() => toggle(i)} className={`h-8 rounded-lg px-3 text-[12px] font-bold ${s.on ? "bg-a-ink text-white" : "border border-a-line text-a-mute"}`}>{s.on ? "ظاهر" : "مخفي"}</button>
        </div>
      ))}
      <p className="text-[11.5px] text-a-mute">الهيدر والفوتر ثابتين. الأقسام المخفية متتحمّلش في الموقع.</p>
    </div>
  );
}
