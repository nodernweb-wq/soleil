"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Icon from "./Icon";

// Lightbox (native <dialog>) sized to the media's own ratio. The video element only exists once opened
// (cover/poster first, the file itself starts loading on click => no wasted bandwidth); a loader shows until it is ready.
export default function Preview({ item, ui, onClose }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(false); if (item && ref.current && !ref.current.open) ref.current.showModal(); }, [item]);
  if (!item) return null;
  const r = item.r || 1.2;
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-label={item.title || "Preview"} className="dlg m-auto max-w-none" style={{ width: `min(94vw, 960px, calc(76svh * ${r}))` }}>
      <div className="relative overflow-hidden rounded-3xl border border-rule bg-bg0">
        <div className="relative w-full bg-black" style={{ aspectRatio: `${r} / 1` }}>
          {!ready && <span className="absolute inset-0 z-10 grid place-items-center" role="status" aria-label="Loading"><span className="h-10 w-10 animate-spin rounded-full border-[3px] border-white/20 border-t-gold" /></span>}
          {item.video
            ? <video src={item.video} poster={item.cover || undefined} controls autoPlay playsInline preload="auto" onLoadedData={() => setReady(true)} onPlaying={() => setReady(true)} className="absolute inset-0 h-full w-full object-contain" />
            : item.cover && <Image src={item.cover} alt={item.title || ""} fill sizes="(min-width:768px) 900px, 94vw" quality={85} onLoad={() => setReady(true)} className="object-contain" />}
        </div>
        <button type="button" onClick={() => ref.current?.close()} aria-label={ui.close} className="absolute end-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-black/60 backdrop-blur"><Icon n="close" className="h-4 w-4" /></button>
        {item.title && <p className="border-t border-rule px-5 py-4 text-[16px] font-bold">{item.title}</p>}
      </div>
    </dialog>
  );
}
