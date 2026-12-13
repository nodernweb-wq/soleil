import Icon from "./Icon";
import Rich from "./Rich";

export default function Process({ c }) {
  const { PROCESS: p } = c;
  return (
    <section id="process" aria-labelledby="proc-h" className="cv border-t border-rule bg-bg1 py-14 md:py-[72px]">
      <div className="wrap">
        <p className="eyebrow">{p.badge}</p>
        <h2 id="proc-h" className="h2"><Rich s={p.title} /></h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((s, i) => (
            <li key={i} className="rv card min-h-[128px] rounded-[20px] p-5">
              <div className="flex items-start justify-between"><span className="text-[13px] font-extrabold text-gold">{String(i + 1).padStart(2, "0")}</span><Icon n={s.icon} className="h-[22px] w-[22px] text-cyan" /></div>
              <h3 className="mt-5 max-w-[200px] text-[15px] font-bold leading-snug">{s.title}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
