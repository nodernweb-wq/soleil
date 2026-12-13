import { DEFAULTS } from "@/data/site";
const S = DEFAULTS.SITE;
export default function manifest() { return { name: `${S.name} ${S.sub}`, short_name: S.name, description: S.description.fr, start_url: "/", display: "standalone", background_color: S.themeColor, theme_color: S.themeColor, icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] }; }
