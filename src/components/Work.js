import Img from "./Img";
import Icon from "./Icon";
import Rich from "./Rich";
import { ratioOf, ratioNum } from "@/lib/utils";
import WorkSection from "./WorkSection";

export default function Work({ c }) {
  const { WORK: w, UI } = c;
  const label = Object.fromEntries(w.filters.map((f) => [f.id, f.label]));
  const cards = w.items.map((it) => ({
    id: it.id, ratio: ratioOf(it.ratio), r: ratioNum(it.ratio), cover: it.cover || "", cat: it.cat, catLabel: label[it.cat] || "", title: it.title || "", video: it.video || "",
    thumb: (
      <div key={`t-${it.id}`} className="absolute inset-0 bg-gradient-to-br from-[#162a40] to-[#0f1e2d]">
        <Img src={it.cover} alt={it.title || ""} sizes="(min-width:1024px) 410px, (min-width:640px) 50vw, 92vw" quality={80} className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
    ),
  }));
  return (
    <section id="work" aria-labelledby="work-h" className="cv bg-bg1 py-14 md:py-[72px]">
      <WorkSection
        head={<><p className="eyebrow">{w.badge}</p><h2 id="work-h" className="h2"><Rich s={w.title} /></h2></>}
        w={{ initial: w.initial, more: w.more, less: w.less, allLabel: w.allLabel, filters: w.filters }}
        ui={{ play: UI.play, close: UI.close, noVideo: UI.noVideo }}
        cards={cards}
      />
    </section>
  );
}
