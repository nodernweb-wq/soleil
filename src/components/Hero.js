import Img from "./Img";
import Icon from "./Icon";

const d = (s) => ({ "--d": s });

export default function Hero({ c }) {
  const { HERO: h } = c;
  return (
    <section id="top" aria-label={h.title} className="relative pt-16 lg:pt-0">
      <div className="relative isolate h-[calc(100svh-4rem)] min-h-[600px] overflow-hidden bg-bg0 lg:h-svh lg:min-h-0">
        <div className="photo-up absolute inset-0 z-0">
          <Img src={h.image} alt={h.alt} priority sizes="(min-width:1024px) 100vw, 1440px" quality={80} className="object-cover object-[54%_30%] lg:object-center" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 z-0 bg-gradient-to-t from-bg0 via-bg0/55 to-bg0/10 lg:from-bg0/90 lg:via-transparent lg:to-bg0/25" />

        <div aria-hidden="true" className="absolute inset-x-0 top-0 z-0 hidden h-36 bg-gradient-to-b from-bg0/70 to-transparent lg:block" />

        {/* desktop */}
        <div className="absolute inset-0 z-10 hidden flex-col pt-20 lg:flex">
          <div className="wrap grid flex-1 grid-cols-[1fr_minmax(0,500px)] items-center gap-10">
            <div className="from-l max-w-[360px]" style={d(".5s")}>
              <p className="text-[17px] font-medium text-white/90">{h.hello}</p>
              <h1 className="mt-6 font-serif text-[clamp(2rem,3vw,2.5rem)] font-bold uppercase leading-[1.05]">{h.title}</h1>
            </div>
            <div className="from-r" style={d(".65s")}>
              <p className="font-serif text-[clamp(1.35rem,1.9vw,1.7rem)] font-bold leading-[1.3]">{h.tag}</p>
              <p className="mt-4 text-[15px] leading-[1.65] text-white/70">{h.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={h.primary.href} className="btn btn-cyan">{h.primary.label}</a>
                <a href={h.secondary.href} className="btn btn-ghost">{h.secondary.label}</a>
              </div>
            </div>
          </div>
          <div className="wrap">
            <ol className="grid grid-cols-4 gap-6 border-t border-white/20 pt-5">
              {h.list.map((x, i) => (
                <li key={x} className="fade-u" style={d(`${1 + i * 0.08}s`)}>
                  <b className={`block text-[12px] font-extrabold ${i % 2 ? "text-cyan" : "text-gold"}`}>#{String(i + 1).padStart(2, "0")}</b>
                  <span className="mt-1.5 block text-[15px]">{x}</span>
                </li>
              ))}
            </ol>
            <a href="#clients" aria-label={h.scroll} className="fade-u mx-auto my-5 flex w-fit flex-col items-center gap-2 text-[10px] font-semibold tracking-[.22em] text-white/70" style={d("1.5s")}>
              {h.scroll}
              <span className="flex h-9 w-5 justify-center rounded-full border border-white/50"><i className="wheel-dot mt-2 h-2 w-0.5 rounded bg-white" /></span>
            </a>
          </div>
        </div>

        {/* mobile */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end px-5 pb-5 pt-6 lg:hidden">
          <span className="from-l mb-auto inline-flex w-fit items-center gap-2 rounded-full bg-black/40 px-3 py-2 text-[10px] font-bold tracking-widest backdrop-blur" style={d(".6s")}><i className="h-3.5 w-0.5 bg-gold" />{h.chip}</span>
          <p className="from-l text-[14px] font-medium text-white/85" style={d(".7s")}>{h.hello}</p>
          <h1 className="from-l mt-2 font-serif text-[2.1rem] font-bold uppercase leading-[1.08]" style={d(".8s")}>{h.title}</h1>
          <p className="from-r mt-3 font-serif text-[1.15rem] font-bold leading-[1.3]" style={d(".9s")}>{h.tag}</p>
          <p className="from-r mt-2 text-[13.5px] leading-[1.6] text-white/75" style={d("1s")}>{h.text}</p>
          <div className="from-r mt-4 grid grid-cols-2 gap-3" style={d("1.1s")}>
            <a href={h.primary.href} className="btn btn-cyan px-3 text-[13px]">{h.primary.label}</a>
            <a href={h.secondary.href} className="btn btn-ghost px-3 text-[13px]">{h.secondary.label}</a>
          </div>
          <div className="fade-u mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-[11px] text-white/80" style={d("1.4s")}>
            <span>{h.proof}</span>
            <a href="#clients" aria-label={h.scroll} className="bob grid h-8 w-8 place-items-center"><Icon n="chevD" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
