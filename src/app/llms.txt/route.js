import { getContent } from "@/lib/content";
export const dynamic = "force-static";
export async function GET() {
  const c = await getContent("fr");
  const { SITE, SERVICES, PACKS, SOCIALS } = c;
  const t = `# ${SITE.name} ${SITE.sub}\n> ${SITE.role}\n\n${SITE.description}\n\nLanguages: fr (default) ${SITE.url}/ · en ${SITE.url}/en · ar ${SITE.url}/ar\n\n## Services\n${SERVICES.groups.flatMap((g) => g.items.map((i) => `- ${i.title}: ${i.text} — from ${i.price} EUR`)).join("\n")}\n\n## Packs\n${PACKS.items.map((p) => `- ${p.title} — ${p.price} EUR: ${p.features.join("; ")}`).join("\n")}\n\n## Links\n${SOCIALS.map((s) => `- ${s.label}: ${s.url}`).join("\n")}\n`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
