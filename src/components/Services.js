import Icon from "./Icon";
import Rich from "./Rich";
import AddBtn from "./AddBtn";
import { fmt, wa } from "@/lib/utils";

const TINT = ["text-gold bg-gold/15", "text-cyan bg-cyan/15", "text-sky bg-sky/15", "text-gold bg-gold/15"];

export default function Services({ c }) {
  const { SERVICES: s, UI, CONTACT } = c;
  const Items = ({ g }) => g.items.map((it, i) => (
    <div key={it.id} className={`flex items-start justify-between gap-3 px-5 py-5 ${i ? "border-t border-rule" : ""}`}>
      <div className="min-w-0">
        <h4 className="text-[15px] font-bold leading-snug">{it.title}</h4>
        <p className="mt-1 text-[13px] leading-[1.5] text-mute">{it.text}</p>
        {s.showPrices !== false && it.price > 0 && <p className="mt-2 text-[13px] font-bold text-gold">{UI.from} {fmt(it.price)} €{it.unit || ""}</p>}
      </div>
      <AddBtn id={it.id} add={UI.add} added={UI.added} />
    </div>
  ));
  const Head = ({ g, i }) => (
    <>
      <span className={`grid h-8 w-8 place-items-center rounded-full ${TINT[i % 4]}`}><Icon n={g.icon} className="h-4 w-4" /></span>
      <span className="text-[14px] font-bold">{g.title}</span>
    </>
  );
  return (
    <section id="services" aria-labelledby="svc-h" className="cv bg-band py-14 md:py-[72px]">
      <div className="wrap">
        <p className="eyebrow">{s.badge}</p>
        <h2 id="svc-h" className="h2"><Rich s={s.title} /></h2>

        <div className="mt-8 hidden grid-cols-4 gap-4 lg:grid">
          {s.groups.map((g, i) => (
            <article key={g.id} className="card overflow-hidden">
              <header className="flex items-center gap-3 border-b border-rule bg-white/[.03] px-5 py-4"><Head g={g} i={i} /></header>
              <Items g={g} />
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-3 lg:hidden">
          {s.groups.map((g, i) => (
            <details key={g.id} open={i === 0} className="card group overflow-hidden">
              <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden"><Head g={g} i={i} /><Icon n="chevD" className="ms-auto h-4 w-4 text-white/70 transition-transform group-open:rotate-180" /></summary>
              <div className="border-t border-rule"><Items g={g} /></div>
            </details>
          ))}
        </div>

        <p className="mt-7 text-center text-[13px]"><a href={wa(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sky underline underline-offset-4"><Icon n="chat" className="h-4 w-4" />{s.hesitate}</a></p>
      </div>
    </section>
  );
}
