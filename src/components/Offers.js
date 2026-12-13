import Icon from "./Icon";
import Rich from "./Rich";
import AddBtn from "./AddBtn";
import Wheel from "./Wheel";
import { fmt } from "@/lib/utils";

export default function Offers({ c }) {
  const { WHEEL, PACKS: p, UI } = c;
  return (
    <section id="offers" aria-labelledby="offers-h" className="cv border-t border-rule bg-band py-14 md:py-[72px]">
      {WHEEL.enabled && <Wheel w={WHEEL} lang={c.lang} />}
      <div className="wrap mt-14 md:mt-20">
        <p className="eyebrow">{p.badge}</p>
        <h2 id="offers-h" className="h2"><Rich s={p.title} /></h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {p.items.map((it) => (
            <div key={it.id} className="rv rounded-[22px] bg-gradient-to-br from-cyan/70 via-cyan/15 to-gold/80 p-px">
              <article className={`flex h-full flex-col rounded-[21px] p-6 ${it.featured ? "bg-bg0" : "bg-[#0b2442]"}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-extrabold tracking-wider text-bg0">{p.tag}</span>
                    {it.featured && <span className="rounded-full border border-cyan/50 bg-cyan/10 px-3 py-1 text-[12px] font-medium text-sky">{p.popular}</span>}
                  </div>
                  <span className={`text-[16px] font-bold ${it.featured ? "text-gold" : ""}`}>{fmt(it.price)} €</span>
                </div>
                <h3 className="mt-5 font-serif text-[24px] font-bold">{it.title}</h3>
                <ul className="mb-7 mt-4 grid gap-2.5">
                  {it.features.map((f) => <li key={f} className="flex items-center gap-2.5 text-[13.5px] text-mute"><Icon n="checkc" className={`h-[18px] w-[18px] shrink-0 ${it.featured ? "text-gold" : "text-cyan"}`} />{f}</li>)}
                </ul>
                <div className="mt-auto"><AddBtn id={it.id} add={p.button} added={UI.added} variant={it.featured ? "feat" : "pill"} /></div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
