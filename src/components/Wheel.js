"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import Rich from "./Rich";
import { toggle, useSelection, usePrize, setPrize } from "@/lib/selection";

const r3 = (n) => Math.round(n * 1000) / 1000; // rounded so server and browser print identical SVG numbers
const pt = (a, r) => [r3(200 + r * Math.sin((a * Math.PI) / 180)), r3(200 - r * Math.cos((a * Math.PI) / 180))];
const rotFor = (k, step) => 360 - (step * k + step / 2); // puts prize k's centre under the pin

export default function Wheel({ w, lang }) {
  const N = w.prizes.length, STEP = 360 / N;
  const stored = usePrize();
  const prizeId = stored && !(stored.nextAt && stored.nextAt < Date.now()) ? stored.id : ""; // after the cooldown a new spin is offered (the server decides)
  const sel = useSelection();
  const [rot, setRot] = useState(0);
  const [anim, setAnim] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [msg, setMsg] = useState("");
  const t = useRef(null);
  const idx = w.prizes.findIndex((p) => p.id === prizeId);
  const won = idx >= 0 ? w.prizes[idx] : null;

  useEffect(() => { if (idx >= 0 && !busy && !fresh) setRot(rotFor(idx, STEP)); }, [idx, busy, fresh, STEP]);
  useEffect(() => () => clearTimeout(t.current), []);

  const spin = async () => {
    if (busy) return;
    setMsg(""); setBusy(true);
    let d;
    try {
      const r = await fetch("/api/wheel", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lang }) });
      d = await r.json().catch(() => ({}));
      if (!r.ok) { setBusy(false); setMsg(r.status === 429 ? w.blocked : w.error); return; }
    } catch { setBusy(false); setMsg(w.error); return; }
    const k = w.prizes.findIndex((p) => p.id === d.prize?.id);
    if (k < 0) { setBusy(false); setMsg(w.error); return; }
    if (!d.fresh) { // the server says this device already played: show the old prize, no animation
      setPrize(d.prize.id, d.token, d.nextAt); setBusy(false); setFresh(false);
      setMsg(d.nextAt ? w.again.replace("{h}", Math.max(1, Math.ceil((d.nextAt - Date.now()) / 36e5))) : "");
      return;
    }
    setAnim(true);
    setRot(360 * 6 + rotFor(k, STEP) + (Math.random() * (STEP * 0.5) - STEP * 0.25));
    t.current = setTimeout(() => { setPrize(d.prize.id, d.token, d.nextAt); setBusy(false); setFresh(true); }, 5400);
  };
  const inSel = won && sel.includes(`prize:${won.id}`);

  return (
    <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-12">
      <div className="rv">
        <p className="eyebrow">{w.badge}</p>
        <h2 className="h2"><Rich s={w.title} /></h2>
        <p className="mt-3 text-[14px] text-mute">{w.text}</p>
        {msg && <p role="alert" className="mt-4 text-[13px] text-gold">{msg}</p>}
        {!won && <button type="button" onClick={spin} disabled={busy} className="btn btn-gold mt-6 h-14 px-8 text-[15px] disabled:opacity-70"><Icon n="sun" className={`h-5 w-5 ${busy ? "animate-spin" : ""}`} />{busy ? w.spinning : w.spin}</button>}
        {won && !busy && (
          <div className="mt-6 max-w-[420px] rounded-2xl border border-gold/40 bg-gold/10 p-5" role="status">
            <p className="text-[12px] font-semibold text-gold">{fresh ? w.won : w.already}</p>
            <p className="mt-1.5 font-serif text-[20px] font-bold leading-snug">{won.text}</p>
            <button type="button" onClick={() => toggle(`prize:${won.id}`)} className={`btn mt-4 h-11 ${inSel ? "btn-cyan" : "btn-gold"}`}>{inSel ? w.prizeAdded : w.addPrize}</button>
          </div>
        )}
      </div>

      <div className="rv relative mx-auto w-full max-w-[400px]">
        <svg viewBox="0 0 400 400" className="block w-full drop-shadow-[0_0_40px_rgba(245,197,66,.25)]" role="img" aria-label={w.badge}>
          <defs>
            <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset=".5" stopColor="#e4a92c" /><stop offset="1" stopColor="#b97a12" /></linearGradient>
          </defs>
          <g className={anim ? "wheel-spin" : ""} style={{ transform: `rotate(${rot}deg)`, transformOrigin: "200px 200px" }}>
            <circle cx="200" cy="200" r="192" fill="url(#rim)" />
            <circle cx="200" cy="200" r="166" fill="#a8700f" />
            {w.prizes.map((p, i) => {
              const a0 = i * STEP, a1 = a0 + STEP, [x0, y0] = pt(a0, 160), [x1, y1] = pt(a1, 160), mid = a0 + STEP / 2;
              return (
                <g key={p.id}>
                  <path d={`M200 200L${x0} ${y0}A160 160 0 0 1 ${x1} ${y1}Z`} fill={p.color} stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" />
                  <g transform={`rotate(${mid - 90} 200 200)`}><text x="296" y="204.500" textAnchor="middle" fontSize={p.label.length > 13 ? 11.5 : 13} fontWeight="800" fill={p.dark ? "#10202f" : "#fff"} style={{ fontFamily: "inherit" }}>{p.label}</text></g>
                </g>
              );
            })}
            {Array.from({ length: 12 }, (_, i) => { const [x, y] = pt(i * 30, 179); return <circle key={i} cx={x} cy={y} r="5" fill="#fff" stroke="#c78a1a" strokeWidth="2" />; })}
          </g>
          <circle cx="200" cy="200" r="34" fill="url(#rim)" stroke="#fff" strokeOpacity=".7" strokeWidth="3" />
          <circle cx="200" cy="200" r="25" fill="#fff3cf" />
          <g transform="translate(188 188)" stroke="#a8700f" fill="none" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="3.800" /><path d="M12 3v2.500M12 19v2.500M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800" /></g>
        </svg>
        <svg viewBox="0 0 40 52" className="absolute start-1/2 top-[-14px] h-[13%] w-auto -translate-x-1/2 drop-shadow-lg rtl:translate-x-1/2" aria-hidden="true"><path d="M20 50C8 34 3 27 3 19a17 17 0 0 1 34 0c0 8-5 15-17 31z" fill="#ff5a5f" stroke="#fff" strokeWidth="3" /><circle cx="20" cy="19" r="6" fill="#fff" /></svg>
      </div>
    </div>
  );
}
