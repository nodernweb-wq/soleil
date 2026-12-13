import fs from "node:fs";
import path from "node:path";
import { DEFAULTS, LANGS } from "@/data/site";
import { getContent } from "@/lib/content";

const has = (p) => typeof p === "string" && p.startsWith("/") && fs.existsSync(path.join(process.cwd(), "public", p));
const langs = Object.fromEntries([...Object.entries(LANGS).map(([k, v]) => [k, v.path]), ["x-default", "/"]]);

export const viewport = { themeColor: DEFAULTS.SITE.themeColor, width: "device-width", initialScale: 1 };

export async function meta(lang) {
  const { SITE } = await getContent(lang);
  const og = has(SITE.ogImage) ? [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.name }] : undefined;
  return {
    metadataBase: new URL(SITE.url),
    title: SITE.title,
    description: SITE.description,
    keywords: SITE.keywords,
    authors: [{ name: SITE.name }],
    alternates: { canonical: LANGS[lang].path, languages: langs },
    openGraph: { type: "website", url: LANGS[lang].path, siteName: SITE.name, title: SITE.title, description: SITE.description, locale: LANGS[lang].locale, alternateLocale: Object.values(LANGS).map((l) => l.locale).filter((l) => l !== LANGS[lang].locale), images: og },
    twitter: { card: og ? "summary_large_image" : "summary", title: SITE.title, description: SITE.description, images: og?.map((o) => o.url) },
    robots: { index: true, follow: true },
  };
}

export function jsonLd(c) {
  const { SITE, SOCIALS, SERVICES, PACKS } = c;
  const offer = (name, price, desc) => ({ "@type": "Offer", priceCurrency: "EUR", price: String(price), itemOffered: { "@type": "Service", name, description: desc } });
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService", "@id": `${SITE.url}/#org`, name: `${SITE.name} ${SITE.sub}`, alternateName: ["Soleil", "Soleil designer", "Soleil graphic designer", "سوليل ديزاينر", "Soleil Creative Design", "Soleil design", "سوليل", "سوليل للتصميم الإبداعي", "Shams", "شمس", "شمس سوليل"], url: SITE.url, description: SITE.description, image: `${SITE.url}${SITE.ogImage}`, logo: `${SITE.url}/icon-512.png`, foundingDate: String(SITE.since), inLanguage: ["fr", "en", "ar"],
        sameAs: SOCIALS.map((s) => s.url).filter(Boolean),
        hasOfferCatalog: { "@type": "OfferCatalog", name: SERVICES.title.replace(/[*~]/g, ""), itemListElement: [...SERVICES.groups.flatMap((g) => g.items.map((i) => offer(i.title, i.price, i.text))), ...PACKS.items.map((p) => offer(p.title, p.price, p.features.join(", ")))] },
      },
      { "@type": "WebSite", "@id": `${SITE.url}/#site`, url: SITE.url, name: SITE.name, inLanguage: c.lang, publisher: { "@id": `${SITE.url}/#org` } },
    ],
  };
}