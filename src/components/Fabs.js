import Icon from "./Icon";
import { wa } from "@/lib/utils";

// Floating WhatsApp + back-to-top. Hidden over the hero (CSS scroll-driven), shown after it.
export default function Fabs({ c }) {
  const { UI, CONTACT } = c;
  return (
    <div className="fabs">
      <a href="#top" aria-label={UI.top} className="fab border border-white/20 bg-bg0 text-white"><Icon n="up" className="h-5 w-5" /></a>
      <a href={wa(CONTACT.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label={UI.chat} className="fab bg-gold text-bg0"><Icon n="chat" className="h-6 w-6" /></a>
    </div>
  );
}
