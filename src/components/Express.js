"use client";
import { useState } from "react";
import Icon from "./Icon";
import { useRef, useEffect } from "react";
import { useSelection, toggle, usePrize, clearSel } from "@/lib/selection";

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const inp = "w-full rounded-xl border border-white/15 bg-bg0/70 px-4 py-3 text-[14px] text-white placeholder:text-white/35 focus:border-cyan focus:outline-none";

export default function Express({ e, catalog, wa, email, remove, lang }) {
  const prize = usePrize();
  const t0 = useRef(0);
  const [send, setSend] = useState({ st: "idle", err: "" });
  const [hp, setHp] = useState("");
  useEffect(() => { t0.current = Date.now(); }, []);
  const all = useSelection();
  const sel = all.filter((id) => catalog[id]);
  const [step, setStep] = useState(1);
  const [err, setErr] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", email: "", company: "", brief: "", budget: "", deadline: "" });
  const set = (k) => (ev) => setF((p) => ({ ...p, [k]: ev.target.value }));
  const total = sel.reduce((s, id) => s + (catalog[id].price || 0), 0);
  const lines = sel.map((id) => `• ${catalog[id].name}${catalog[id].price ? ` (${fmt(catalog[id].price)} €${catalog[id].unit || ""})` : ""}`);
  const msg = [e.msgHello, "", sel.length ? e.msgSelection : "", ...lines, "", `${e.fields.name}: ${f.name}`, f.phone && `${e.fields.phone}: ${f.phone}`, f.email && `${e.fields.email}: ${f.email}`, f.company && `${e.fields.company.replace(/ \(.*\)/, "")}: ${f.company}`, f.brief && `${e.fields.brief}: ${f.brief}`, f.budget && `${e.fields.budget}: ${f.budget}`, f.deadline && `${e.fields.deadline}: ${f.deadline}`].filter((x) => x !== "" && x !== false && x !== undefined).join("\n");
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`;
  const mailHref = `mailto:${email}?subject=${encodeURIComponent(e.mailSubject)}&body=${encodeURIComponent(msg)}`;

  const submit = async () => {
    if (send.st === "sending") return;
    setSend({ st: "sending", err: "" });
    try {
      const withPrize = prize && all.includes(`prize:${prize.id}`);
      const r = await fetch("/api/order", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, ids: sel.filter((id) => !id.startsWith("prize:")), lang, prizeToken: withPrize ? prize.token : "", website: hp, t: Date.now() - t0.current }) });
      if (!r.ok) throw new Error(r.status === 429 ? e.tooMany : e.sendError);
      setSend({ st: "done", err: "" }); clearSel();
    } catch (x) { setSend({ st: "idle", err: x.message || e.sendError }); }
  };
  const next = () => {
    if (step === 2 && (!f.name.trim() || !(f.phone.trim() || f.email.trim()))) return setErr(true);
    setErr(false); setStep((s) => Math.min(4, s + 1));
  };
  return (
    <div className="rounded-[26px] border border-rule bg-panel p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] sm:p-8">
      <div className="flex items-center justify-between text-[14px]">
        <b className="font-bold">{e.step} {step} / 4</b><span className="text-mute">{e.steps[step - 1]}</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-bg0" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step}>
        <div className="h-full rounded-full bg-gradient-to-r from-cyan to-gold transition-[width] duration-500" style={{ width: `${step * 25}%` }} />
      </div>
      <h3 className="mt-7 font-serif text-[24px] font-bold">{e.steps[step - 1]}</h3>

      <div className="mt-4 min-h-[110px]">
        {step === 1 && (sel.length === 0
          ? <p className="rounded-2xl border border-rule bg-bg0/60 p-4 text-[14px] leading-[1.6] text-mute">{e.empty}</p>
          : <>
              <ul className="grid gap-2">
                {sel.map((id) => (
                  <li key={id} className="flex items-center justify-between gap-3 rounded-xl border border-rule bg-bg0/60 px-4 py-3 text-[14px]">
                    <span className="font-semibold">{catalog[id].name}</span>
                    <span className="flex items-center gap-3"><span className="font-bold text-gold">{catalog[id].price ? `${fmt(catalog[id].price)} €${catalog[id].unit || ""}` : id.startsWith("prize:") ? "🎁" : ""}</span><button type="button" onClick={() => toggle(id)} aria-label={`${remove} ${catalog[id].name}`} className="text-white/50 hover:text-white"><Icon n="close" className="h-4 w-4" /></button></span>
                  </li>
                ))}
              </ul>
              {total > 0 && <p className="mt-3 flex justify-between text-[13px] text-mute"><span>{e.total}</span><b className="text-[15px] text-white">{fmt(total)} €</b></p>}
            </>)}

        {step === 2 && (
          <div className="grid gap-3 sm:grid-cols-2">
            <input className={inp} placeholder={e.fields.name} value={f.name} onChange={set("name")} autoComplete="name" aria-label={e.fields.name} />
            <input className={inp} placeholder={e.fields.phone} value={f.phone} onChange={set("phone")} autoComplete="tel" inputMode="tel" aria-label={e.fields.phone} />
            <input className={inp} placeholder={e.fields.email} value={f.email} onChange={set("email")} autoComplete="email" inputMode="email" aria-label={e.fields.email} />
            <input className={inp} placeholder={e.fields.company} value={f.company} onChange={set("company")} autoComplete="organization" aria-label={e.fields.company} />
            {err && <p className="text-[13px] text-[#ff8a8e] sm:col-span-2" role="alert">{e.required}</p>}
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-3 sm:grid-cols-2">
            <textarea className={`${inp} min-h-[110px] resize-y sm:col-span-2`} placeholder={e.fields.brief} value={f.brief} onChange={set("brief")} aria-label={e.fields.brief} />
            <select className={inp} value={f.budget} onChange={set("budget")} aria-label={e.fields.budget}><option value="">{e.fields.budget}</option>{e.budgets.map((b) => <option key={b} value={b}>{b}</option>)}</select>
            <select className={inp} value={f.deadline} onChange={set("deadline")} aria-label={e.fields.deadline}><option value="">{e.fields.deadline}</option>{e.deadlines.map((b) => <option key={b} value={b}>{b}</option>)}</select>
          </div>
        )}

        {step === 4 && (send.st === "done" ? (
          <div role="status" className="rounded-2xl border border-gold/40 bg-gold/10 p-5">
            <p className="font-serif text-[20px] font-bold">{e.sentTitle}</p>
            <p className="mt-2 text-[14px] leading-[1.6] text-mute">{e.sentText}</p>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-4"><Icon n="chat" className="h-[18px] w-[18px]" />{e.waAfter}</a>
          </div>
        ) : (
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-sky">{e.summary}</p>
            <pre className="mt-2 max-h-52 overflow-auto whitespace-pre-wrap rounded-2xl border border-rule bg-bg0/60 p-4 font-sans text-[13px] leading-[1.7] text-white/85">{msg}</pre>
            <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden"><input tabIndex={-1} autoComplete="off" name="website" value={hp} onChange={(ev) => setHp(ev.target.value)} /></div>
            {send.err && <p role="alert" className="mt-3 text-[13px] text-[#ff8a8e]">{send.err}</p>}
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={submit} disabled={send.st === "sending"} className="btn btn-gold disabled:opacity-70"><Icon n="arrow" className="h-[18px] w-[18px] rtl:-scale-x-100" />{send.st === "sending" ? e.sending : e.send}</button>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Icon n="chat" className="h-[18px] w-[18px]" />{e.sendWa}</a>
              <a href={mailHref} className="btn btn-ghost"><Icon n="mail" className="h-[18px] w-[18px]" />{e.sendMail}</a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-rule pt-5">
        {step > 1 ? <button type="button" onClick={() => setStep(step - 1)} className="text-[14px] font-semibold text-white/70 hover:text-white">{e.prev}</button> : <span />}
        {step < 4 && <button type="button" onClick={next} className="btn btn-white h-11 gap-3 pe-1.5 ps-5">{e.next}<span className="grid h-8 w-8 place-items-center rounded-full bg-gold"><Icon n="arrow" className="h-4 w-4 rtl:-scale-x-100" /></span></button>}
      </div>
    </div>
  );
}
