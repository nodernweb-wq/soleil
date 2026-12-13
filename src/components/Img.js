import Image from "next/image";
import { exists } from "@/lib/assets";

// Missing file => renders nothing (the parent shows its own gradient placeholder).
export default function Img({ src, alt = "", sizes, priority = false, quality = 72, className = "" }) {
  if (!exists(src)) return null;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className={className} />;
}
