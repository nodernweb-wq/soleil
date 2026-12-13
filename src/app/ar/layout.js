import "../globals.css";
import { Shell } from "@/lib/shell";
import { meta, viewport } from "@/lib/seo";

export const generateMetadata = () => meta("ar");
export { viewport };
export default function Layout({ children }) { return <Shell lang="ar">{children}</Shell>; }
