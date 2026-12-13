import Reveal from "./Reveal";
import { getContent, LANGS } from "@/lib/content";
import Nav from "./Nav";
import Hero from "./Hero";
import Clients from "./Clients";
import About from "./About";
import Work from "./Work";
import Services from "./Services";
import Offers from "./Offers";
import Process from "./Process";
import ExpressSection from "./ExpressSection";
import Footer from "./Footer";
import Fabs from "./Fabs";

const MAP = { hero: Hero, clients: Clients, about: About, work: Work, services: Services, offers: Offers, process: Process, express: ExpressSection };

export default async function Home({ lang }) {
  const c = await getContent(lang);
  const langs = Object.entries(LANGS).map(([code, l]) => ({ code, label: l.label, name: l.name, path: l.path }));
  return (
    <>
      <Nav c={{ SITE: c.SITE, NAV: c.NAV, UI: c.UI, lang: c.lang }} langs={langs} />
      <main>{c.SECTIONS.filter((s) => s.on && MAP[s.id]).map((s) => { const S = MAP[s.id]; return <S key={s.id} c={c} />; })}</main>
      <Footer c={c} />
      <Fabs c={c} />
      <Reveal />
    </>
  );
}
