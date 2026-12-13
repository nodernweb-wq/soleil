import Icon from "./Icon";
import Rich from "./Rich";

export default function About({ c }) {
  const { ABOUT: a } = c;
  return (
    <section id="about" aria-labelledby="about-h" className="cv border-b border-rule bg-band py-14 md:py-[72px]">
      <div className="wrap grid gap-8 md:grid-cols-2 md:gap-14">
        <div className="rv">
          <p className="eyebrow">{a.badge}</p>
          <h2 id="about-h" className="h2"><Rich s={a.title} /></h2>
          <span aria-hidden="true" className="mt-5 block h-[3px] w-20 rounded bg-gradient-to-r from-cyan to-gold" />
        </div>
        <div className="rv">
          <p className="text-[16px] leading-[1.75] text-mute md:text-[17px]">{a.text}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {a.chips.map((x) => <li key={x.icon} className="chip font-medium"><Icon n={x.icon} className={`h-4 w-4 ${x.icon === "award" ? "text-gold" : "text-cyan"}`} />{x.label}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
