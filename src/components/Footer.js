import Image from "next/image";
import Icon from "./Icon";
import SocialIcon from "./SocialIcon";
import { wa } from "@/lib/utils";

export default function Footer({ c }) {
  const { SITE, FOOTER: f, SOCIALS, CONTACT } = c;
  return (
    <footer className="border-t border-rule bg-bg0 pb-8 pt-10">
      <div className="wrap">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
          <div>
            <div className="flex items-center gap-3"><Image src="/images/logo.webp" alt="" width={160} height={160} loading="lazy" className="h-11 w-auto" /><span className="leading-none"><span className="block font-serif text-[16px] font-bold tracking-[.14em]">{SITE.name}</span><span className="mt-1 block text-[9px] font-medium tracking-[.2em] text-white/70">{SITE.sub}</span></span></div>
            <p className="mt-4 max-w-[340px] text-[14px] leading-[1.7] text-mute">{f.text}</p>
          </div>
          <a href={wa(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-gold h-12 w-full min-w-[280px] md:w-[360px]"><Icon n="chat" className="h-[18px] w-[18px]" />{f.whatsapp}</a>
          <ul className="flex gap-3 md:justify-end">
            {SOCIALS.map((s) => <li key={s.icon}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-rule bg-card text-white/80 transition-colors hover:text-gold"><SocialIcon n={s.icon} className="h-[18px] w-[18px]" /></a></li>)}
          </ul>
        </div>
        <p className="mt-8 border-t border-rule pt-6 text-center text-[13px] text-mute">{SITE.copyright}</p>
      </div>
    </footer>
  );
}
