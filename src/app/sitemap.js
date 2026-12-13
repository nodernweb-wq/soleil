import { DEFAULTS, LANGS } from "@/data/site";
const base = DEFAULTS.SITE.url;
const languages = Object.fromEntries(Object.entries(LANGS).map(([k, v]) => [k, base + v.path]));
export default function sitemap() { return Object.values(LANGS).map((l) => ({ url: base + l.path, lastModified: new Date(), changeFrequency: "monthly", priority: l.path === "/" ? 1 : 0.8, alternates: { languages } })); }
