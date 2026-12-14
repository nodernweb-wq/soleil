import Rich from "./Rich";
import Express from "./Express";

export default function ExpressSection({ c }) {
  const { EXPRESS: e, SERVICES, PACKS, WHEEL, UI, CONTACT } = c;
  const catalog = {};
  SERVICES.groups.forEach((g) => g.items.forEach((i) => (catalog[i.id] = { name: i.title, price: SERVICES.showPrices === false ? 0 : i.price, unit: i.unit || "" })));
  PACKS.items.forEach((p) => (catalog[p.id] = { name: p.title, price: p.price }));
  WHEEL.prizes.forEach((p) => (catalog[`prize:${p.id}`] = { name: `🎁 ${p.label}`, price: 0 }));
  return (
    <section id="express" aria-labelledby="exp-h" className="cv border-t border-rule bg-bg0 py-14 md:py-[72px]">
      <div className="wrap grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="rv">
          <p className="eyebrow">{e.badge}</p>
          <h2 id="exp-h" className="h2"><Rich s={e.title} /></h2>
          <p className="mt-4 max-w-[480px] text-[16px] leading-[1.7] text-mute">{e.text}</p>
        </div>
        <div className="rv"><Express e={e} catalog={catalog} wa={CONTACT.whatsapp} email={CONTACT.email} remove={UI.remove} lang={c.lang} /></div>
      </div>
    </section>
  );
}
