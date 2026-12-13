import Img from "./Img";

export default function Clients({ c }) {
  const { CLIENTS: k } = c;
  const items = k.items.filter((b) => b.logo || b.name); // logo image OR brand name only, no icons
  if (!items.length) return null;
  const row = [...items, ...items, ...items, ...items];
  return (
    <section id="clients" aria-label={k.label} className="cv overflow-hidden border-y border-rule bg-bg0 py-9">
      <p className="text-center text-[11px] font-semibold uppercase tracking-[.22em] text-sky">{k.label}</p>
      <div className="mq-wrap mt-5 overflow-hidden" dir="ltr">
        <ul className="mq gap-4 pe-4">
          {row.map((b, i) => (
            <li key={i} aria-hidden={i >= items.length || undefined} className="flex h-14 min-w-28 shrink-0 items-center justify-center gap-2.5 rounded-full border border-rule bg-card/70 px-7 text-white/85">
              {b.logo ? <span className="relative block h-7 w-24"><Img src={b.logo} alt={b.name || ""} sizes="96px" className="object-contain" /></span> : <span className="text-[14px] font-bold tracking-wide">{b.name}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
