"use client";
import { useState } from "react";
import Icon from "./Icon";
import Preview from "./Preview";

export default function WorkSection({ head, w, ui, cards }) {
  const [f, setF] = useState("all");
  const [n, setN] = useState(w.initial);
  const [open, setOpen] = useState(null);
  const list = cards.filter((x) => f === "all" || x.cat === f);
  const chips = [{ id: "all", label: w.allLabel }, ...w.filters];
  const more = list.length > n;
  return (
    <div className="wrap">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>{head}</div>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0" role="group">
          {chips.map((x) => (
            <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => { setF(x.id); setN(w.initial); }} className={`chip shrink-0 ${f === x.id ? "!border-cyan !bg-cyan !text-bg0" : ""}`}>{x.label}</button>
          ))}
        </div>
      </div>
      <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
        {list.slice(0, n).map((x) => (
          <li key={x.id} className="mb-4 break-inside-avoid lg:mb-5">
            <button type="button" onClick={() => setOpen(x)} aria-label={x.title || ui.play} style={{ aspectRatio: x.ratio }} className="group relative block w-full overflow-hidden rounded-[22px] border border-rule bg-card text-start">
              {x.thumb}
              {x.video && <span className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-bg0 shadow-lg transition-transform group-hover:scale-110"><Icon n="play" className="h-5 w-5" /></span></span>}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1826] via-[#0b1826]/80 to-transparent px-5 pb-5 pt-12">
                <span className={`block text-[11px] font-medium uppercase tracking-[.1em] ${x.video ? "text-gold" : "text-sky/80"}`}>{x.catLabel}</span>
                <span className="mt-1 block text-[17px] font-bold">{x.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {(more || n > w.initial) && (
        <div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setN(more ? n + w.initial : w.initial)} className="btn btn-gold">{more ? w.more : w.less}<Icon n="chevD" className={`h-4 w-4 ${more ? "" : "rotate-180"}`} /></button>
        </div>
      )}
      <Preview item={open} ui={ui} onClose={() => setOpen(null)} />
    </div>
  );
}
