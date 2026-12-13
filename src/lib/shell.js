import { sans, serif } from "@/lib/fonts";
import { getContent } from "@/lib/content";
import { jsonLd } from "@/lib/seo";

// Root <html> for a language (lang + dir are set here, so RTL works for Arabic).
export async function Shell({ lang, children }) {
  const c = await getContent(lang);
  return (
    <html lang={lang} dir={c.dir} className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(c)).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
