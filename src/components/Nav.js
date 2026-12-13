"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Icon from "./Icon";
import { useSelection } from "@/lib/selection";

export default function Nav({ c, langs }) {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(true); // desktop only: transparent over the hero until the page scrolls
  useEffect(() => { const f = () => setTop(window.scrollY < 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  const n = useSelection().length;
  const { SITE, NAV, UI, lang } = c;
  const home = langs.find((l) => l.code === lang)?.path || "/";
  const pill = (
    <a href="#express" onClick={() => setOpen(false)} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[.04] px-4 text-[14px] font-medium transition-colors hover:bg-white/10">
      <Icon n="bag" className="h-[18px] w-[18px]" /><span className="hidden sm:inline">{UI.selection}</span>
      <span className="grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1.5 text-[12px] font-extrabold text-bg0" aria-live="polite">{n}</span>
    </a>
  );
  const Lang = ({ cls = "" }) => (
    <div className={`flex items-center gap-1 text-[12px] font-bold ${cls}`} role="group" aria-label={UI.language}>
      {langs.map((l) => <a key={l.code} href={l.path} hrefLang={l.code} lang={l.code} aria-current={l.code === lang ? "true" : undefined} title={l.name} className={`rounded-full px-2.5 py-1.5 transition-colors ${l.code === lang ? "bg-white/15 text-white" : "text-white/60 hover:text-white"}`}>{l.label}</a>)}
    </div>
  );
  return (
    <header className={`fade-d fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${top ? "border-rule bg-bg0/85 backdrop-blur-md lg:border-transparent lg:bg-transparent lg:backdrop-blur-none" : "border-rule bg-bg0/85 backdrop-blur-md"}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href={home} className="flex items-center gap-3" aria-label={`${SITE.name} ${SITE.sub}`}>
          <Image src="/images/logo.webp" alt="" width={160} height={160} priority className="h-11 w-auto lg:h-12" />
          <span className="leading-none"><span className="block font-serif text-[16px] font-bold tracking-[.14em]">{SITE.name}</span><span className="mt-1 block text-[9px] font-medium tracking-[.2em] text-white/70">{SITE.sub}</span></span>
        </a>
        <nav aria-label="Main" className="hidden lg:block"><ul className="flex items-center gap-9 text-[14px] font-medium text-white/90">{NAV.map((x) => <li key={x.href}><a href={x.href} className="transition-colors hover:text-gold">{x.label}</a></li>)}</ul></nav>
        <div className="flex items-center gap-2 lg:gap-3">
          <Lang cls="hidden md:flex" />
          {pill}
          <button type="button" aria-label={UI.menu} aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 lg:hidden"><Icon n={open ? "close" : "menu"} className="h-5 w-5" /></button>
        </div>
      </div>
      {open && (
        <div className="border-t border-rule bg-bg0 lg:hidden">
          <ul className="wrap py-3">{NAV.map((x) => <li key={x.href}><a href={x.href} onClick={() => setOpen(false)} className="block border-b border-rule py-3.5 text-[16px] font-medium">{x.label}</a></li>)}</ul>
          <div className="wrap pb-4"><Lang /></div>
        </div>
      )}
    </header>
  );
}
