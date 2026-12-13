import localFont from "next/font/local";

export const sans = localFont({ src: "../fonts/sans.woff2", weight: "100 900", variable: "--f-sans", display: "swap", adjustFontFallback: false });
export const serif = localFont({ src: [{ path: "../fonts/serif.woff2", weight: "400 900", style: "normal" }, { path: "../fonts/serif-italic.woff2", weight: "400 900", style: "italic" }], variable: "--f-serif", display: "swap", adjustFontFallback: false });
