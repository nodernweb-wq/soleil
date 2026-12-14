// Shared (client + server): describes every editable field. Texts marked tx / ta / tt / tarr are translated {fr, en, ar}.
const f_ = (t) => (k, l, o = {}) => ({ k, l, t, ...o });
const X = f_("tx"), A = f_("ta"), TT = f_("tt"), TA = f_("tarr"), N = f_("number"), B = f_("bool"), C = f_("color"), P = f_("text"), U = f_("url"), L = f_("link");
const M = (k, l, kind = "image", o = {}) => ({ k, l, t: "media", kind, ...o });
const S = (k, l, options, o = {}) => ({ k, l, t: "select", options, ...o });
const G = (k, l, fields) => ({ k, l, t: "group", fields });
const R = (k, l, fields, o = {}) => ({ k, l, t: "array", fields, ...o });
const ID = () => ({ k: "id", t: "id" });
export const LANG_KEYS = ["fr", "en", "ar"];

export const SECTION_LABELS = { hero: "الهيرو", clients: "البراندات (ثقة العملاء)", about: "من نحن", work: "الأعمال", services: "الخدمات", offers: "العجلة والعروض", process: "كيف نعمل", express: "الطلب السريع" };
export const SECTION_IDS = Object.keys(SECTION_LABELS);

const H = "*كلمة* = مائل أزرق، ~كلمة~ = مائل ذهبي";
const BTN = (k, l) => G(k, l, [X("label", "النص", { max: 40 }), L("href", "الرابط (مثال #work)", { max: 80 })]);

export const SCHEMA = [
  { k: "SITE", l: "بيانات الموقع", t: "group", fields: [
    P("name", "الاسم", { max: 40 }), P("sub", "السطر الصغير تحت الاسم", { max: 40 }), X("role", "الوظيفة"),
    X("title", "عنوان الصفحة (SEO)", { max: 120 }), A("description", "وصف الموقع (SEO)", { max: 300 }), TT("keywords", "كلمات مفتاحية (افصل بفاصلة)"),
    M("ogImage", "صورة المشاركة (OG)", "image", { maxW: 1200 }), X("copyright", "نص الفوتر"),
  ] },
  { k: "CONTACT", l: "واتساب وإيميل", t: "group", fields: [P("whatsapp", "رقم واتساب بالكود الدولي (أرقام فقط، مثال 33612345678)", { digits: true, max: 20 }), P("email", "الإيميل", { max: 120 })] },
  { k: "SOCIALS", l: "السوشيال ميديا", t: "array", max: 10, titleKey: "label", fields: [S("icon", "المنصة", [["facebook", "فيسبوك"], ["instagram", "إنستجرام"], ["tiktok", "تيك توك"], ["youtube", "يوتيوب"], ["x", "X (تويتر)"], ["linkedin", "لينكدإن"], ["snapchat", "سناب شات"], ["link", "لينك عام"]]), P("label", "الاسم", { max: 24 }), U("url", "اللينك")] },
  { k: "SECTIONS", l: "ترتيب الأقسام", t: "sections" },
  { k: "NAV", l: "قائمة التنقل", t: "array", max: 8, titleKey: "label", fields: [X("label", "الاسم", { max: 24 }), L("href", "الرابط (مثال #work)", { max: 60 })] },
  { k: "HERO", l: "الهيرو", t: "group", fields: [
    M("image", "صورة الهيرو", "image", { maxW: 2200 }), X("alt", "وصف الصورة (SEO)"), X("hello", "الجملة الصغيرة", { max: 60 }), X("title", "العنوان الكبير", { max: 60 }),
    A("tag", "الجملة الرئيسية", { max: 160 }), A("text", "النص", { max: 220 }), BTN("primary", "الزر الأساسي"), BTN("secondary", "الزر الثاني"),
    TA("list", "الأربع نقاط أسفل الهيرو", { fixed: true, max: 4 }), X("scroll", "كلمة Scroll", { max: 24 }), X("chip", "الشارة (موبايل)", { max: 50 }), X("proof", "السطر الأخير (موبايل)", { max: 50 }),
  ] },
  { k: "CLIENTS", l: "البراندات", t: "group", fields: [X("label", "العنوان الصغير"), R("items", "البراندات (لوجو أو اسم فقط)", [P("name", "اسم البراند (لو مفيش لوجو)", { max: 30 }), M("logo", "لوجو البراند (اختياري، لو موجود بيظهر بدل الاسم)", "image", { maxW: 400 })], { max: 30, titleKey: "name" })] },
  { k: "ABOUT", l: "من نحن", t: "group", fields: [X("badge", "الشارة"), A("title", `العنوان (${H})`, { max: 120 }), A("text", "النص", { max: 800 }), R("chips", "الأيقونات الثلاثة", [S("icon", "الأيقونة", [["award", "جائزة"], ["layers", "طبقات"], ["bolt", "صاعقة"]]), X("label", "النص", { max: 40 })], { max: 4, titleKey: "icon" })] },
  { k: "WORK", l: "الأعمال", t: "group", fields: [
    X("badge", "الشارة"), X("title", "العنوان"), X("allLabel", "اسم فلتر الكل", { max: 20 }), N("initial", "عدد الأعمال قبل «عرض المزيد»", { min: 3, max: 30 }), X("more", "نص عرض المزيد", { max: 24 }), X("less", "نص عرض أقل", { max: 24 }),
    R("filters", "التصنيفات (أضف / احذف / رتّب)", [ID(), X("label", "اسم التصنيف", { max: 30 })], { max: 10, titleKey: "label" }),
    R("items", "الأعمال (صورة أو فيديو — الكارت بياخد أبعاد الملف تلقائياً)", [
      ID(), M("cover", "الصورة / الغلاف", "image", { maxW: 1600, ratio: "ratio" }), M("video", "الفيديو (اختياري، حتى 100MB)", "video", { cover: "cover", ratio: "ratio" }),
      { k: "cat", l: "التصنيف", t: "cat" }, X("title", "العنوان (اختياري)", { max: 80 }), P("ratio", "الأبعاد (بتتحدد تلقائياً، مثال 3:4)", { max: 16 }),
    ], { max: 300, titleKey: "title", bulk: true }),
  ] },
  { k: "SERVICES", l: "الخدمات", t: "group", fields: [
    X("badge", "الشارة"), A("title", `العنوان (${H})`, { max: 100 }), X("hesitate", "جملة واتساب أسفل الخدمات"),
    B("showPrices", "إظهار أسعار الخدمات (لو مقفول مفيش أي سعر بيظهر في الموقع)"),
    R("groups", "المجموعات والخدمات", [
      ID(), S("icon", "الأيقونة", [["palette", "ألوان"], ["grid", "شبكة"], ["camera", "كاميرا"], ["sparkle", "نجوم"]]), X("title", "اسم المجموعة", { max: 40 }),
      R("items", "الخدمات", [ID(), N("price", "السعر (€)", { min: 0, max: 100000 }), X("unit", "بعد السعر (مثال /mois)", { max: 14 }), X("title", "الاسم", { max: 50 }), X("text", "الوصف", { max: 90 })], { max: 12, titleKey: "title" }),
    ], { max: 8, titleKey: "title" }),
  ] },
  { k: "WHEEL", l: "عجلة الحظ", t: "group", fields: [
    B("enabled", "تفعيل العجلة"),
    S("mode", "قاعدة اللعب (بتتنفذ على السيرفر)", [["hours", "مرة كل عدد ساعات"], ["once", "مرة واحدة بس لكل جهاز"]]),
    N("hours", "عدد الساعات بين كل محاولة (لو اخترت «كل عدد ساعات»)", { min: 1, max: 8760 }),
    X("badge", "الشارة"), A("title", `العنوان (${H})`, { max: 100 }), X("text", "الجملة الصغيرة"), X("spin", "زر التدوير", { max: 30 }), X("spinning", "نص أثناء الدوران", { max: 30 }),
    X("won", "نص «مبروك»", { max: 60 }), X("addPrize", "زر إضافة الجائزة", { max: 40 }), X("prizeAdded", "بعد الإضافة", { max: 40 }), X("already", "لو لعب قبل كده", { max: 80 }),
    X("again", "رسالة الانتظار (استخدم {h} للساعات)", { max: 80 }), X("blocked", "رسالة الحظر المؤقت", { max: 120 }), X("error", "رسالة خطأ", { max: 120 }),
    R("prizes", "الجوايز (من 2 إلى 12 — كل جائزة قطاع في العجلة)", [ID(), C("color", "لون القطاع"), B("dark", "كتابة داكنة (للألوان الفاتحة)"), N("weight", "فرصة الفوز (رقم أكبر = احتمال أكبر)", { min: 0, max: 100 }), X("label", "النص القصير داخل العجلة", { max: 22 }), X("text", "وصف الجائزة", { max: 100 })], { max: 12, min: 2, titleKey: "label" }),
  ] },
  { k: "PACKS", l: "العروض (Packs)", t: "group", fields: [
    X("badge", "الشارة"), A("title", `العنوان (${H})`, { max: 100 }), X("tag", "كلمة OFFRE", { max: 14 }), X("popular", "شارة الأكثر طلباً", { max: 30 }), X("button", "نص الزر", { max: 30 }),
    R("items", "العروض", [ID(), N("price", "السعر (€)", { min: 0, max: 100000 }), B("featured", "عرض مميز (الأكثر طلباً)"), X("title", "الاسم", { max: 40 }), TA("features", "المميزات", { max: 8 })], { max: 6, titleKey: "title" }),
  ] },
  { k: "PROCESS", l: "كيف نعمل", t: "group", fields: [X("badge", "الشارة"), A("title", `العنوان (${H})`, { max: 100 }), R("steps", "الخطوات", [S("icon", "الأيقونة", [["cart", "سلة"], ["user", "شخص"], ["copy", "نسخ"], ["chat", "رسالة"]]), X("title", "العنوان", { max: 50 })], { max: 6, titleKey: "title" })] },
  { k: "EXPRESS", l: "الطلب السريع (الفورم)", t: "group", fields: [
    X("badge", "الشارة"), A("title", `العنوان (${H})`, { max: 100 }), A("text", "النص", { max: 300 }), X("step", "كلمة «الخطوة»", { max: 14 }), TA("steps", "عناوين الخطوات الأربع", { fixed: true, max: 4 }),
    A("empty", "نص عدم وجود اختيارات", { max: 200 }), X("total", "نص الإجمالي", { max: 60 }), X("next", "زر التالي", { max: 20 }), X("prev", "زر الرجوع", { max: 20 }),
    G("fields", "أسماء الحقول", [X("name", "الاسم", { max: 40 }), X("phone", "الهاتف", { max: 40 }), X("email", "الإيميل", { max: 40 }), X("company", "الشركة", { max: 60 }), X("brief", "وصف المشروع", { max: 60 }), X("budget", "الميزانية", { max: 40 }), X("deadline", "المدة", { max: 40 })]),
    TA("budgets", "اختيارات الميزانية", { max: 8 }), TA("deadlines", "اختيارات المدة", { max: 8 }),
    X("required", "رسالة الحقول الناقصة", { max: 120 }), X("summary", "كلمة الملخص", { max: 30 }), X("send", "زر الإرسال", { max: 40 }), X("sending", "أثناء الإرسال", { max: 30 }), X("sentTitle", "رسالة النجاح", { max: 80 }), X("sentText", "تفاصيل النجاح", { max: 120 }),
    X("sendError", "رسالة فشل الإرسال", { max: 140 }), X("tooMany", "رسالة كثرة الطلبات", { max: 120 }), X("waAfter", "زر واتساب بعد الإرسال", { max: 40 }), X("sendWa", "زر واتساب", { max: 40 }), X("sendMail", "زر الإيميل", { max: 40 }),
    A("msgHello", "أول سطر في الرسالة", { max: 120 }), X("msgSelection", "كلمة «اختياراتي»", { max: 40 }), X("mailSubject", "عنوان الإيميل", { max: 100 }),
  ] },
  { k: "UI", l: "نصوص الواجهة", t: "group", fields: ["selection", "menu", "language", "add", "added", "remove", "from", "top", "chat", "close", "play", "noVideo"].map((k) => X(k, k, { max: 60 })) },
  { k: "FOOTER", l: "الفوتر", t: "group", fields: [A("text", "النص", { max: 220 }), X("whatsapp", "نص زر واتساب", { max: 30 })] },
];

const ctrl = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const str = (v, max, d = "") => (typeof v === "string" ? v.replace(ctrl, "").slice(0, max) : d);
const rid = () => "i" + Math.random().toString(36).slice(2, 9);
const safeLink = (v) => v === "" || (/^(\/|#|https:\/\/|http:\/\/|mailto:)/.test(v) && !v.startsWith("//") && !/\s/.test(v));

// translated text node
function node(v, d, max) {
  const o = {};
  for (const l of LANG_KEYS) {
    if (v && typeof v === "object" && !Array.isArray(v)) o[l] = str(v[l], max, "").trim();
    else if (typeof v === "string") o[l] = l === "fr" ? str(v, max, "").trim() : "";
    else o[l] = typeof d === "string" ? str(d, max) : str(d?.[l], max, "");
  }
  return o;
}

export function clean(f, v, d, ctx = {}) {
  switch (f.t) {
    case "text": { const s = str(v, f.max || 200, d).trim(); return f.digits ? s.replace(/\D/g, "") : s; }
    case "tx": return node(v, d, f.max || 200);
    case "ta": return node(v, d, f.max || 1000);
    case "tt": { const o = {}; for (const l of LANG_KEYS) o[l] = Array.isArray(v?.[l]) ? v[l].map((x) => str(x, 60).trim()).filter(Boolean).slice(0, 20) : v === undefined ? d?.[l] || [] : []; return o; }
    case "tarr": {
      if (!Array.isArray(v)) return d || [];
      if (f.fixed && d) return d.map((base, i) => node(v[i], base, 160));
      return v.slice(0, f.max || 12).map((it) => node(it, undefined, 160));
    }
    case "id": return typeof v === "string" && /^[A-Za-z0-9_-]{1,24}$/.test(v) ? v : d || rid();
    case "link": { const s = str(v, f.max || 200, d).trim(); return safeLink(s) ? s : d || ""; }
    case "url": { let s = str(v, 500, d).trim(); if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(s)) s = "https://" + s; return safeLink(s) ? s : d || ""; }
    case "media": {
      const s = str(v, 600, d).trim();
      const ok = s === "" || (s.startsWith("/") && !s.startsWith("//") && !/\s/.test(s) && !s.includes("..")) || (ctx.mediaBase && s.startsWith(ctx.mediaBase + "/") && !/\s/.test(s));
      return ok ? s : d || "";
    }
    case "select": return f.options.some(([o]) => o === v) ? v : d ?? f.options[0][0];
    case "number": { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(f.max ?? 1e6, Math.max(f.min ?? 0, n)) : d ?? f.min ?? 0; }
    case "color": return typeof v === "string" && /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : d || "#00bfff";
    case "cat": return typeof v === "string" && /^[A-Za-z0-9_-]{1,24}$/.test(v) ? v : d || "";
    case "bool": return v === undefined ? !!d : !!v;
    case "group": { const o = { ...(d || {}) }; for (const s of f.fields) o[s.k] = clean(s, v?.[s.k], d?.[s.k], ctx); return o; }
    case "array": {
      if (!Array.isArray(v)) return d || [];
      const out = v.slice(0, f.max || 1000).map((it) => { const o = {}; for (const s of f.fields) o[s.k] = clean(s, it?.[s.k], undefined, ctx); return o; });
      return f.min && out.length < f.min ? d || out : out;
    }
    case "sections": {
      const seen = new Set(); const out = [];
      for (const s of Array.isArray(v) ? v : []) if (SECTION_IDS.includes(s?.id) && !seen.has(s.id)) { seen.add(s.id); out.push({ id: s.id, on: !!s.on }); }
      for (const id of SECTION_IDS) if (!seen.has(id)) out.push({ id, on: true });
      return out;
    }
    default: return d;
  }
}

// Whitelist-only: unknown keys are dropped, every value is validated/clamped. `defaults` fill anything missing.
export function sanitizeContent(input, defaults, mediaBase = "") {
  const out = { ...defaults };
  for (const f of SCHEMA) out[f.k] = clean(f, input && typeof input === "object" && f.k in input ? input[f.k] : undefined, defaults[f.k], { mediaBase });
  out.SITE = { ...out.SITE, url: defaults.SITE.url, since: defaults.SITE.since, themeColor: defaults.SITE.themeColor };
  return out;
}

export function blank(fields) {
  const o = {};
  for (const f of fields) {
    o[f.k] = f.t === "select" ? f.options[0][0] : f.t === "group" ? blank(f.fields) : f.t === "array" || f.t === "tarr" ? [] : f.t === "tx" || f.t === "ta" ? { fr: "", en: "", ar: "" } : f.t === "tt" ? { fr: [], en: [], ar: [] } : f.t === "number" ? f.min ?? 0 : f.t === "id" ? rid() : f.t === "color" ? "#00bfff" : f.t === "bool" ? false : "";
  }
  return o;
}
