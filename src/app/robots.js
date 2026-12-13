import { DEFAULTS } from "@/data/site";
export default function robots() { return { rules: { userAgent: "*", allow: "/" }, sitemap: `${DEFAULTS.SITE.url}/sitemap.xml` }; }
