export const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
export const wa = (num, text = "") => `https://wa.me/${String(num).replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
// "w:h" -> CSS aspect-ratio (clamped so a very tall/wide file can't break the grid). Default 6/5.
export const ratioOf = (r) => { const m = /^(\d{1,5}):(\d{1,5})$/.exec(r || ""); if (!m || !+m[1] || !+m[2]) return "6 / 5"; const v = Math.min(2.2, Math.max(0.55, +m[1] / +m[2])); return `${v.toFixed(3)} / 1`; };
export const ratioNum = (r) => { const m = /^(\d{1,5}):(\d{1,5})$/.exec(r || ""); if (!m || !+m[1] || !+m[2]) return 1.2; return Math.min(2.2, Math.max(0.55, +m[1] / +m[2])); };
