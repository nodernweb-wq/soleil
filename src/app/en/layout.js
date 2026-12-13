import "../globals.css";
import { Shell } from "@/lib/shell";
import { meta, viewport } from "@/lib/seo";

export const generateMetadata = () => meta("en");
export { viewport };
export default function Layout({ children }) { return <Shell lang="en">{children}</Shell>; }
