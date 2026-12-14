// ============================================================================
// SINGLE SOURCE OF CONTENT — every text (FR / EN / AR), price, link, image path
// and section order lives in this file. Texts are written with T(fr, en, ar).
// French is the default language; if a translation is missing, French is used.
// Accent markup inside titles:  *word* = pale-blue italic,  ~word~ = gold italic,  \n = line break.
// Components receive the already-resolved content (see src/lib/content.js), so a
// dashboard can be added later by only changing getContent() to read from a database.
// ============================================================================
const T = (fr, en, ar) => ({ fr, en, ar });

export const LANGS = {
  fr: { label: "FR", name: "Français", path: "/", locale: "fr_FR", dir: "ltr" },
  en: { label: "EN", name: "English", path: "/en", locale: "en_US", dir: "ltr" },
  ar: { label: "AR", name: "العربية", path: "/ar", locale: "ar_AR", dir: "rtl" },
};

export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  name: "SOLEIL",
  sub: "CREATIVE DESIGN",
  themeColor: "#04111f",
  ogImage: "/og.jpg",
  since: 2019,
  role: T("Designer graphique, photographe & créatrice vidéo IA", "Graphic designer, photographer & AI video creator", "مصممة جرافيك ومصوّرة ومبدعة فيديو بالذكاء الاصطناعي"),
  title: T(
    "SOLEIL Creative Design — Logo, identité visuelle, réseaux sociaux, photo & vidéo IA",
    "SOLEIL Creative Design — Logo, visual identity, social media, photo & AI video",
    "سوليل للتصميم الإبداعي — شعارات وهوية بصرية وسوشيال ميديا وتصوير وفيديو بالذكاء الاصطناعي"
  ),
  description: T(
    "Depuis 2019, SOLEIL accompagne les marques et créateurs ambitieux : logo, identité visuelle, design réseaux sociaux, photographie produit et vidéos boostées par l'IA. Commandez en quelques clics.",
    "Since 2019, SOLEIL helps ambitious brands and creators with logo design, visual identity, social media design, product photography and AI-boosted videos. Order in a few clicks.",
    "منذ 2019 ترافق سوليل العلامات والمبدعين الطموحين: تصميم شعار وهوية بصرية وتصاميم سوشيال ميديا وتصوير منتجات وفيديوهات مدعومة بالذكاء الاصطناعي. اطلب خدمتك بنقرات قليلة."
  ),
  keywords: T(
    ["Soleil", "Soleil designer", "Soleil graphic designer", "soleil-designer", "سوليل ديزاينر", "Shams", "Shams Soleil", "شمس", "شمس سوليل", "مصممة شمس", "SOLEIL Creative Design", "Soleil design", "سوليل", "سوليل للتصميم", "سوليل كرييتف ديزاين", "Soleil Creative Design Egypt", "création de logo", "identité visuelle", "design réseaux sociaux", "photographie produit", "vidéo IA", "montage vidéo", "graphiste"],
    ["Soleil", "Soleil designer", "Soleil graphic designer", "soleil-designer", "سوليل ديزاينر", "Shams", "Shams Soleil", "شمس", "شمس سوليل", "مصممة شمس", "SOLEIL Creative Design", "Soleil design", "سوليل", "سوليل للتصميم", "سوليل كرييتف ديزاين", "Soleil Creative Design Egypt", "logo design", "visual identity", "social media design", "product photography", "AI video", "video editing", "graphic designer"],
    ["Soleil", "Soleil designer", "Soleil graphic designer", "soleil-designer", "سوليل ديزاينر", "Shams", "Shams Soleil", "شمس", "شمس سوليل", "مصممة شمس", "SOLEIL Creative Design", "Soleil design", "سوليل", "سوليل للتصميم", "سوليل كرييتف ديزاين", "Soleil Creative Design Egypt", "تصميم شعار", "هوية بصرية", "تصميم سوشيال ميديا", "تصوير منتجات", "فيديو ذكاء اصطناعي", "مونتاج فيديو", "مصمم جرافيك"]
  ),
  copyright: T("© 2026 SOLEIL — Creative Design", "© 2026 SOLEIL — Creative Design", "© 2026 SOLEIL — Creative Design"),
};

// whatsapp = number with country code, digits only (used for the order message and the floating button)
export const CONTACT = {
  whatsapp: "33600000000", // TODO
  email: "contact@example.com", // TODO
};

// icon: facebook | instagram | tiktok | youtube | x | linkedin | snapchat | link
export const SOCIALS = [
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/" }, // TODO
  { icon: "tiktok", label: "TikTok", url: "https://www.tiktok.com/" }, // TODO
  { icon: "facebook", label: "Facebook", url: "https://www.facebook.com/" }, // TODO
  { icon: "youtube", label: "YouTube", url: "https://www.youtube.com/" }, // TODO
];

// page order · on = show / hide
export const SECTIONS = [
  { id: "hero", on: true },
  { id: "clients", on: true },
  { id: "about", on: true },
  { id: "work", on: true },
  { id: "services", on: true },
  { id: "offers", on: true },
  { id: "process", on: true },
  { id: "express", on: true },
];

export const NAV = [
  { label: T("À propos", "About", "من نحن"), href: "#about" },
  { label: T("Réalisations", "Work", "أعمالنا"), href: "#work" },
  { label: T("Services", "Services", "الخدمات"), href: "#services" },
  { label: T("Offres spéciales", "Special offers", "عروض خاصة"), href: "#offers" },
];

// shared interface texts
export const UI = {
  selection: T("Ma sélection", "My selection", "اختياراتي"),
  menu: T("Menu", "Menu", "القائمة"),
  language: T("Langue", "Language", "اللغة"),
  add: T("Ajouter", "Add", "إضافة"),
  added: T("Ajouté", "Added", "تمت الإضافة"),
  remove: T("Retirer", "Remove", "إزالة"),
  from: T("dès", "from", "ابتداءً من"),
  top: T("Retour en haut", "Back to top", "العودة للأعلى"),
  chat: T("Écrire sur WhatsApp", "Chat on WhatsApp", "تواصل عبر واتساب"),
  close: T("Fermer", "Close", "إغلاق"),
  play: T("Lire la vidéo", "Play video", "تشغيل الفيديو"),
  noVideo: T("Vidéo bientôt disponible", "Video coming soon", "الفيديو قريباً"),
};

export const HERO = {
  image: "/images/hero.webp",
  alt: T("Soleil, designer créative, en chemise jaune devant un fond de flammes bleues et dorées", "Soleil, creative designer, in a yellow shirt in front of blue and golden flames", "سوليل، المصممة المبدعة، بقميص أصفر أمام خلفية من ألسنة لهب زرقاء وذهبية"),
  hello: T("Bonjour, nous sommes Soleil —", "Hello, we are Soleil —", "مرحباً، نحن سوليل —"),
  title: T("DESIGN QUI VIT", "DESIGN THAT LIVES", "تصميم ينبض بالحياة"),
  tag: T("Je transforme vos idées en identités, images et vidéos qui rayonnent.", "I turn your ideas into identities, images and videos that shine.", "أحوّل أفكارك إلى هويات وصور وفيديوهات مُشعّة."),
  text: T("Logo, identité visuelle, réseaux sociaux, photo et vidéo — avec une touche d'IA.", "Logo, visual identity, social media, photo and video — with a touch of AI.", "شعار، هوية بصرية، سوشيال ميديا، تصوير وفيديو — بلمسة من الذكاء الاصطناعي."),
  primary: { label: T("Voir les services", "View services", "اكتشف الخدمات"), href: "#services" },
  secondary: { label: T("Voir mes réalisations", "View my work", "شاهد أعمالي"), href: "#work" },
  list: [T("Logo", "Logo", "شعار"), T("Identité", "Identity", "هوية"), T("Social Media", "Social Media", "سوشيال ميديا"), T("Photo & Vidéo", "Photo & Video", "تصوير وفيديو")],
  scroll: T("SCROLL DOWN", "SCROLL DOWN", "مرّر للأسفل"),
  chip: T("DESIGN · PHOTO · VIDÉO IA", "DESIGN · PHOTO · AI VIDEO", "تصميم · تصوير · فيديو ذكاء اصطناعي"),
  proof: T("Depuis 2019 · 5 services", "Since 2019 · 5 services", "منذ 2019 · 5 خدمات"),
};

// each brand: a logo image OR just a name
export const CLIENTS = {
  label: T("ILS NOUS FONT CONFIANCE", "THEY TRUST US", "يثقون بنا"),
  items: ["Brand One", "Brand Two", "Brand Three", "Brand Four", "Brand Five"].map((name) => ({ name, logo: "" })),
};

export const ABOUT = {
  badge: T("À PROPOS", "ABOUT", "من نحن"),
  title: T("7 ans de *création*,\nune seule énergie.", "7 years of *creation*,\none single energy.", "7 سنوات من *الإبداع*،\nوطاقة واحدة."),
  text: T(
    "Depuis 2019, j'accompagne les marques et créateurs ambitieux avec des visuels qui captent l'attention dès la première seconde — du logo fondateur aux vidéos boostées par l'IA.",
    "Since 2019, I have been helping ambitious brands and creators with visuals that grab attention from the very first second — from the founding logo to AI-boosted videos.",
    "منذ 2019 أرافق العلامات والمبدعين الطموحين بتصاميم تخطف الانتباه من الثانية الأولى — من الشعار المؤسس إلى الفيديوهات المدعومة بالذكاء الاصطناعي."
  ),
  chips: [
    { icon: "award", label: T("7 ans d'expérience", "7 years of experience", "7 سنوات خبرة") },
    { icon: "layers", label: T("5 services", "5 services", "5 خدمات") },
    { icon: "bolt", label: T("Réponse rapide", "Fast reply", "رد سريع") },
  ],
};

// cat = filter id · video = mp4 path (optional) · cover = image (optional → gradient placeholder)
export const WORK = {
  badge: T("PORTFOLIO", "PORTFOLIO", "معرض الأعمال"),
  title: T("Mes *réalisations*", "My *work*", "أعمالي *المميزة*"),
  allLabel: T("Tout", "All", "الكل"),
  initial: 6,
  more: T("Voir plus", "Show more", "عرض المزيد"),
  less: T("Voir moins", "Show less", "عرض أقل"),
  filters: [
    { id: "logo", label: T("Logo", "Logo", "شعارات") },
    { id: "identity", label: T("Identité visuelle", "Visual identity", "هوية بصرية") },
    { id: "social", label: T("Réseaux sociaux", "Social media", "سوشيال ميديا") },
    { id: "photo", label: T("Photographie", "Photography", "تصوير") },
    { id: "video", label: T("Vidéos", "Videos", "فيديو") },
  ],
  items: [
    { id: "w1", cat: "identity", title: "Maison Lumière", cover: "/images/work/1.webp", video: "", ratio: "" },
    { id: "w2", cat: "social", title: "Campagne Nova Studio", cover: "/images/work/2.webp", video: "", ratio: "" },
    { id: "w3", cat: "video", title: "Spot Horlogerie IA", cover: "/images/work/3.webp", video: "/videos/3.mp4", ratio: "" },
    { id: "w4", cat: "logo", title: "Emblème Atelier Azur", cover: "/images/work/4.webp", video: "", ratio: "" },
    { id: "w5", cat: "photo", title: "Éclat Doré Joaillerie", cover: "/images/work/5.webp", video: "", ratio: "" },
    { id: "w6", cat: "video", title: "Teaser Studio IA", cover: "/images/work/6.webp", video: "/videos/6.mp4", ratio: "" },
  ],
};

// icon: palette | grid | camera | sparkle · price in € · unit shown after the price (optional)
export const SERVICES = {
  showPrices: true, // false = no prices anywhere in the services / order summary
  badge: T("NOS SERVICES", "OUR SERVICES", "خدماتنا"),
  title: T("Choisissez vos *services*", "Choose your *services*", "اختر *خدماتك*"),
  hesitate: T("Vous hésitez ? Écrivez-nous sur WhatsApp", "Not sure? Write to us on WhatsApp", "لست متأكداً؟ راسلنا على واتساب"),
  groups: [
    {
      id: "identity", icon: "palette", title: T("Logo & Identité", "Logo & Identity", "الشعار والهوية"),
      items: [
        { id: "logo", price: 250, title: T("Logo", "Logo", "شعار"), text: T("Un symbole unique et mémorable", "A unique and memorable symbol", "رمز فريد لا يُنسى") },
        { id: "identity", price: 650, title: T("Identité visuelle complète", "Complete visual identity", "هوية بصرية كاملة"), text: T("Charte, couleurs et typographies", "Guidelines, colors and typography", "دليل الهوية والألوان والخطوط") },
      ],
    },
    {
      id: "social", icon: "grid", title: T("Réseaux sociaux", "Social media", "سوشيال ميديا"),
      items: [
        { id: "social-pack", price: 320, title: T("Pack design", "Design pack", "باقة تصميم"), text: T("Posts, carrousels et stories", "Posts, carousels and stories", "منشورات وكاروسيل وستوري") },
        { id: "social-mgmt", price: 450, unit: T("/mois", "/month", "/شهر"), title: T("Gestion de pages", "Page management", "إدارة الصفحات"), text: T("Calendrier, publication et suivi", "Calendar, publishing and follow-up", "جدول المحتوى والنشر والمتابعة") },
      ],
    },
    {
      id: "photo", icon: "camera", title: T("Photographie", "Photography", "التصوير"),
      items: [
        { id: "photo-product", price: 380, title: T("Séance photo produit", "Product photo shoot", "جلسة تصوير منتجات"), text: T("Shooting studio et retouches", "Studio shoot and retouching", "تصوير استوديو مع تعديل الصور") },
      ],
    },
    {
      id: "video", icon: "sparkle", title: T("Vidéo & IA", "Video & AI", "الفيديو والذكاء الاصطناعي"),
      items: [
        { id: "video-edit", price: 290, title: T("Vidéo montage", "Video editing", "مونتاج فيديو"), text: T("Reels, TikTok et publicités", "Reels, TikTok and ads", "ريلز وتيك توك وإعلانات") },
        { id: "video-ai", price: 350, title: T("Vidéo générée par IA", "AI-generated video", "فيديو بالذكاء الاصطناعي"), text: T("Séquences créatives sur mesure", "Custom creative sequences", "مشاهد إبداعية مخصصة") },
        { id: "video-shoot", price: 590, title: T("Tournage + montage", "Filming + editing", "تصوير + مونتاج"), text: T("Production clé en main", "Turnkey production", "إنتاج متكامل جاهز") },
      ],
    },
  ],
};

// wheel prizes (100 % winning) — color = segment color, dark = text is dark
export const WHEEL = {
  enabled: true,
  // replay rule (enforced on the server): "once" = one try per device forever · "hours" = one try every N hours
  mode: "hours",
  hours: 24,
  again: T("Vous pourrez rejouer dans {h} h.", "You can play again in {h} h.", "يمكنك اللعب مجدداً بعد {h} ساعة."),
  blocked: T("Trop d'essais depuis cette connexion. Réessayez plus tard.", "Too many tries from this connection. Please try again later.", "محاولات كثيرة من هذا الاتصال. حاول لاحقاً."),
  error: T("Une erreur est survenue, réessayez.", "Something went wrong, please try again.", "حدث خطأ، حاول مرة أخرى."),
  badge: T("LA ROUE DU SOLEIL", "THE SUN WHEEL", "عجلة الشمس"),
  title: T("Tournez le ~soleil~,\ngagnez votre offre", "Spin the ~sun~,\nwin your offer", "أدر ~الشمس~،\nواربح عرضك"),
  text: T("1 essai, 100 % gagnant", "1 try, 100% winner", "محاولة واحدة، فوز مضمون 100%"),
  spin: T("Tourner la roue", "Spin the wheel", "أدر العجلة"),
  spinning: T("La roue tourne…", "Spinning…", "العجلة تدور…"),
  won: T("Félicitations ! Vous gagnez :", "Congratulations! You win:", "مبروك! لقد ربحت:"),
  addPrize: T("Ajouter à ma sélection", "Add to my selection", "أضفه إلى اختياراتي"),
  prizeAdded: T("Ajouté à ma sélection ✓", "Added to my selection ✓", "تمت الإضافة إلى اختياراتي ✓"),
  already: T("Vous avez déjà joué — voici votre cadeau :", "You already played — here is your gift:", "لقد لعبت من قبل — هذه هديتك:"),
  prizes: [
    { id: "p1", color: "#fdc83a", dark: true, weight: 1, label: T("-10 % Lancement", "-10% Launch", "خصم 10% الإطلاق"), text: T("10 % de réduction sur le Pack Lancement", "10% off the Launch Pack", "خصم 10% على باقة الإطلاق") },
    { id: "p2", color: "#00bfff", dark: true, weight: 1, label: T("3 stories", "3 stories", "3 ستوري"), text: T("3 stories offertes avec votre commande", "3 free stories with your order", "3 ستوري مجانية مع طلبك") },
    { id: "p3", color: "#ff5a5f", dark: false, weight: 1, label: T("-10 % Rayonnement", "-10% Radiance", "خصم 10% الإشعاع"), text: T("10 % de réduction sur le Pack Rayonnement", "10% off the Radiance Pack", "خصم 10% على باقة الإشعاع") },
    { id: "p4", color: "#fff0cf", dark: true, weight: 1, label: T("-5 % sélection", "-5% selection", "خصم 5% الطلب"), text: T("5 % de réduction sur toute votre sélection", "5% off your whole selection", "خصم 5% على كل اختياراتك") },
    { id: "p5", color: "#7b5cff", dark: false, weight: 1, label: T("-10 % Contenu Pro", "-10% Content Pro", "خصم 10% المحتوى برو"), text: T("10 % de réduction sur le Pack Contenu Pro", "10% off the Content Pro Pack", "خصم 10% على باقة المحتوى برو") },
    { id: "p6", color: "#ffa11f", dark: true, weight: 1, label: T("3 retouches", "3 retouches", "3 تعديلات"), text: T("3 retouches offertes sur votre projet", "3 free revisions on your project", "3 تعديلات مجانية على مشروعك") },
  ],
};

export const PACKS = {
  badge: T("PACKS TOUT-EN-UN", "ALL-IN-ONE PACKS", "باقات متكاملة"),
  title: T("*Offres* spéciales", "Special *offers*", "عروض *خاصة*"),
  tag: T("OFFRE", "OFFER", "عرض"),
  popular: T("Le plus demandé", "Most popular", "الأكثر طلباً"),
  button: T("Ajouter l'offre", "Add the offer", "أضف العرض"),
  items: [
    { id: "pack-launch", price: 790, title: T("Pack Lancement", "Launch Pack", "باقة الإطلاق"), features: [T("Logo sur mesure + déclinaisons", "Custom logo + variations", "شعار مخصص مع نسخ متعددة"), T("Palette & typographies", "Palette & typography", "لوحة ألوان وخطوط"), T("Kit démarrage réseaux sociaux", "Social media starter kit", "حزمة انطلاق للسوشيال ميديا")] },
    { id: "pack-radiance", price: 1290, featured: true, title: T("Pack Rayonnement", "Radiance Pack", "باقة الإشعاع"), features: [T("Identité visuelle complète", "Complete visual identity", "هوية بصرية كاملة"), T("Pack design réseaux sociaux", "Social media design pack", "باقة تصميم السوشيال ميديا"), T("1 vidéo promotionnelle IA", "1 AI promotional video", "فيديو ترويجي بالذكاء الاصطناعي")] },
    { id: "pack-content", price: 950, title: T("Pack Contenu Pro", "Content Pro Pack", "باقة المحتوى برو"), features: [T("Séance photo produit (15 visuels)", "Product photo shoot (15 visuals)", "جلسة تصوير منتجات (15 صورة)"), T("Tournage + montage Reels", "Filming + Reels editing", "تصوير ومونتاج ريلز"), T("1 mois de gestion de page", "1 month of page management", "شهر من إدارة الصفحة")] },
  ],
};

// icon: cart | user | copy | chat
export const PROCESS = {
  badge: T("SIMPLE & FLUIDE", "SIMPLE & SMOOTH", "بسيط وسلس"),
  title: T("Comment ça ~marche~ ?", "How does it ~work~?", "كيف ~نعمل~؟"),
  steps: [
    { icon: "cart", title: T("Je choisis mes services", "I choose my services", "أختار خدماتي") },
    { icon: "user", title: T("Je remplis mes infos", "I fill in my info", "أملأ بياناتي") },
    { icon: "copy", title: T("Je réponds à quelques questions", "I answer a few questions", "أجيب عن بعض الأسئلة") },
    { icon: "chat", title: T("Soleil me contacte", "Soleil contacts me", "سوليل تتواصل معي") },
  ],
};

// order wizard (no backend: the final step opens WhatsApp / e-mail with the full message)
export const EXPRESS = {
  badge: T("COMMANDE EXPRESS", "EXPRESS ORDER", "طلب سريع"),
  title: T("Votre *projet*, étape par étape", "Your *project*, step by step", "*مشروعك* خطوة بخطوة"),
  text: T(
    "Sélectionnez les prestations qui vous inspirent, partagez quelques détails et recevez une réponse personnalisée sous 24h sur WhatsApp ou par email.",
    "Pick the services that inspire you, share a few details and get a personal reply within 24h on WhatsApp or by email.",
    "اختر الخدمات التي تلهمك، شارك بعض التفاصيل واحصل على رد مخصص خلال 24 ساعة عبر واتساب أو البريد الإلكتروني."
  ),
  step: T("Étape", "Step", "الخطوة"),
  steps: [T("Votre sélection", "Your selection", "اختياراتك"), T("Vos infos", "Your info", "بياناتك"), T("Quelques questions", "A few questions", "بعض الأسئلة"), T("Envoi", "Send", "الإرسال")],
  empty: T("Aucun service sélectionné pour le moment. Vous pouvez en ajouter ci-dessus ou continuer pour me décrire votre besoin.", "No service selected yet. You can add some above or continue to describe your need.", "لم يتم اختيار أي خدمة بعد. يمكنك إضافة خدمات من الأعلى أو المتابعة لوصف احتياجك."),
  total: T("Total estimé (à partir de)", "Estimated total (from)", "الإجمالي التقديري (ابتداءً من)"),
  next: T("Suivant", "Next", "التالي"),
  prev: T("Retour", "Back", "رجوع"),
  fields: {
    name: T("Votre nom", "Your name", "اسمك"),
    phone: T("Téléphone / WhatsApp", "Phone / WhatsApp", "الهاتف / واتساب"),
    email: T("Email", "Email", "البريد الإلكتروني"),
    company: T("Marque ou entreprise (optionnel)", "Brand or company (optional)", "العلامة أو الشركة (اختياري)"),
    brief: T("Décrivez votre projet", "Describe your project", "صف مشروعك"),
    budget: T("Budget", "Budget", "الميزانية"),
    deadline: T("Délai souhaité", "Desired deadline", "المدة المطلوبة"),
  },
  budgets: [T("Moins de 500 €", "Under €500", "أقل من 500 €"), T("500 – 1 000 €", "€500 – 1,000", "500 – 1000 €"), T("1 000 – 2 000 €", "€1,000 – 2,000", "1000 – 2000 €"), T("Plus de 2 000 €", "Over €2,000", "أكثر من 2000 €")],
  deadlines: [T("Urgent (< 1 semaine)", "Urgent (< 1 week)", "عاجل (أقل من أسبوع)"), T("2 à 4 semaines", "2 to 4 weeks", "من 2 إلى 4 أسابيع"), T("Flexible", "Flexible", "مرن")],
  required: T("Merci de renseigner votre nom et un moyen de contact.", "Please enter your name and a way to contact you.", "يرجى إدخال اسمك ووسيلة للتواصل."),
  summary: T("Récapitulatif", "Summary", "الملخص"),
  sendWa: T("Envoyer sur WhatsApp", "Send on WhatsApp", "إرسال عبر واتساب"),
  sendMail: T("Envoyer par email", "Send by email", "إرسال عبر البريد"),
  msgHello: T("Bonjour SOLEIL, je souhaite démarrer un projet.", "Hello SOLEIL, I would like to start a project.", "مرحباً سوليل، أرغب في بدء مشروع."),
  msgSelection: T("Ma sélection :", "My selection:", "اختياراتي:"),
  send: T("Envoyer ma demande", "Send my request", "إرسال طلبي"),
  sending: T("Envoi…", "Sending…", "جارٍ الإرسال…"),
  sentTitle: T("Merci ! Votre demande est envoyée.", "Thank you! Your request has been sent.", "شكراً! تم إرسال طلبك."),
  sentText: T("Soleil vous répond sous 24h.", "Soleil will reply within 24h.", "ستردّ عليك سوليل خلال 24 ساعة."),
  sendError: T("Envoi impossible, réessayez ou écrivez-nous sur WhatsApp.", "Could not send, try again or write to us on WhatsApp.", "تعذّر الإرسال، حاول مرة أخرى أو راسلنا على واتساب."),
  tooMany: T("Trop de demandes, réessayez plus tard.", "Too many requests, please try again later.", "طلبات كثيرة، حاول لاحقاً."),
  waAfter: T("Continuer sur WhatsApp", "Continue on WhatsApp", "المتابعة عبر واتساب"),
  mailSubject: T("Nouveau projet — SOLEIL Creative Design", "New project — SOLEIL Creative Design", "مشروع جديد — SOLEIL Creative Design"),
};

export const FOOTER = {
  text: T("Identités visuelles, réseaux sociaux, photographie & vidéo IA qui font rayonner votre marque depuis 2019.", "Visual identities, social media, photography & AI video that make your brand shine since 2019.", "هويات بصرية وسوشيال ميديا وتصوير وفيديو بالذكاء الاصطناعي تجعل علامتك تلمع منذ 2019."),
  whatsapp: T("WhatsApp", "WhatsApp", "واتساب"),
};

export const DEFAULTS = { SITE, CONTACT, SOCIALS, SECTIONS, NAV, UI, HERO, CLIENTS, ABOUT, WORK, SERVICES, WHEEL, PACKS, PROCESS, EXPRESS, FOOTER };
