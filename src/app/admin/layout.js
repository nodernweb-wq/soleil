import "../globals.css";
import { sans } from "@/lib/fonts";

export const metadata = { title: "لوحة التحكم — SOLEIL", robots: { index: false, follow: false, nocache: true } };
export const viewport = { width: "device-width", initialScale: 1 };

export default function AdminLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={sans.variable}>
      <body className="font-sans antialiased" style={{ background: "#f1f4f8", color: "#0f1b2b" }}>{children}</body>
    </html>
  );
}
