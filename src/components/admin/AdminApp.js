"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { fbAuth, fbReady } from "@/lib/firebase-client";
import { api } from "@/lib/media-client";
import { SCHEMA } from "@/lib/schema";
import { Field, Fields, inp } from "./Fields";
import UsagePanel from "./UsagePanel";
import MessagesPanel from "./MessagesPanel";

function setIn(obj, path, val) {
  if (!path.length) return val;
  const [k, ...rest] = path;
  const copy = Array.isArray(obj) ? [...obj] : { ...(obj || {}) };
  copy[k] = setIn(obj?.[k], rest, val);
  return copy;
}
const LANGS = [["fr", "Français"], ["en", "English"], ["ar", "العربية"]];

export default function AdminApp() {
  const auth = useMemo(() => (fbReady ? fbAuth() : null), []);
  const [user, setUser] = useState(undefined);
  const [boot, setBoot] = useState({ status: "idle", error: "" });
  const [content, setContent] = useState(null);
  const [meta, setMeta] = useState({ r2: false, limits: { videoMB: 100, imageMB: 10, quotaGB: 5 }, source: "defaults" });
  const [tab, setTab] = useState(0);
  const [lang, setLang] = useState("fr");
  const [unread, setUnread] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState(null);

  const token = useCallback(() => auth.currentUser.getIdToken(), [auth]);
  useEffect(() => (auth ? onAuthStateChanged(auth, (u) => setUser(u || null)) : undefined), [auth]);

  useEffect(() => {
    if (!user) { setContent(null); setBoot({ status: "idle", error: "" }); return; }
    setBoot({ status: "loading", error: "" });
    api(token, "/api/admin/content")
      .then((d) => { setContent(d.content); setMeta({ r2: d.r2, limits: d.limits, source: d.source }); setBoot({ status: "ready", error: "" }); })
      .catch((e) => setBoot({ status: "error", error: e.message }));
    api(token, "/api/admin/messages?limit=5").then((d) => setUnread(d.unread)).catch(() => {});
  }, [user, token]);

  useEffect(() => {
    if (!dirty) return;
    const h = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const ctx = useMemo(() => ({ token, lang, set: (path, v) => { setContent((c) => setIn(c, path, v)); setDirty(true); setNote(null); }, r2: meta.r2, limits: meta.limits, content }), [token, lang, meta, content]);

  async function save() {
    setSaving(true); setNote(null);
    try {
      const r = await api(token, "/api/admin/content", { method: "PUT", body: JSON.stringify({ content }) });
      setDirty(false); setMeta((m) => ({ ...m, source: "firestore" }));
      setNote({ ok: true, text: `تم الحفظ ✓ الموقع بيتحدث خلال ثواني${r.deleted ? ` · اتمسح ${r.deleted} ملف غير مستخدم من R2` : ""}` });
    } catch (e) { setNote({ ok: false, text: e.message }); }
    setSaving(false);
  }

  if (!fbReady) return <Center><Box title="Firebase غير مُعد">ضيف متغيرات <b dir="ltr">NEXT_PUBLIC_FIREBASE_*</b> في Environment Variables (راجع README-DASHBOARD) وأعد النشر.</Box></Center>;
  if (user === undefined) return <Center><p className="text-center text-a-mute">جاري التحميل...</p></Center>;
  if (!user) return <Center><Login auth={auth} /></Center>;
  if (boot.status === "error") return <Center><Box title="تعذر فتح لوحة التحكم">{boot.error}<button type="button" onClick={() => signOut(auth)} className="mt-4 block rounded-xl border border-a-line px-4 py-2 text-[13px] font-bold">تسجيل خروج</button></Box></Center>;
  if (boot.status !== "ready" || !content) return <Center><p className="text-center text-a-mute">جاري تحميل المحتوى...</p></Center>;

  const tabs = [...SCHEMA.map((f) => f.l), `الرسائل${unread ? ` (${unread})` : ""}`, "الاستهلاك"];
  const MSG = SCHEMA.length, USE = SCHEMA.length + 1;
  const f = SCHEMA[tab];

  return (
    <div className="min-h-svh pb-24 lg:flex">
      {/* sidebar on large screens, tabs strip on small */}
      <aside className="hidden w-60 shrink-0 border-e border-a-line bg-white lg:block">
        <div className="sticky top-0 flex max-h-svh flex-col">
          <div className="p-5"><p className="text-[17px] font-extrabold text-a-accent">SOLEIL</p><p className="text-[11px] text-a-mute">لوحة التحكم</p></div>
          <nav aria-label="الأقسام" className="grid gap-1 overflow-y-auto px-3 pb-4">
            {tabs.map((t, i) => <button key={i} type="button" onClick={() => setTab(i)} className={`rounded-xl px-3.5 py-2.5 text-start text-[13.5px] font-bold transition ${tab === i ? "bg-a-ink text-white" : "text-a-ink hover:bg-a-bg"}`}>{t}</button>)}
          </nav>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-40 border-b border-a-line bg-white/95 backdrop-blur-xl">
          <div className="mx-auto flex min-h-16 max-w-4xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5">
            <div className="min-w-0"><p className="text-[15px] font-extrabold lg:hidden">لوحة التحكم</p><p className="truncate text-[11px] text-a-mute" dir="ltr">{user.email}</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <div role="group" aria-label="لغة التعديل" className="flex overflow-hidden rounded-xl border border-a-line">
                {LANGS.map(([k, n]) => <button key={k} type="button" onClick={() => setLang(k)} aria-pressed={lang === k} className={`px-3 py-2 text-[12px] font-bold ${lang === k ? "bg-a-accent text-white" : "bg-white text-a-mute"}`}>{n}</button>)}
              </div>
              <a href="/" target="_blank" rel="noopener" className="hidden rounded-lg border border-a-line px-3 py-2 text-[12.5px] font-bold text-a-mute hover:text-a-accent sm:block">عرض الموقع</a>
              <button type="button" onClick={() => (!dirty || confirm("فيه تعديلات لم تُحفظ. خروج؟")) && signOut(auth)} className="rounded-lg border border-a-line px-3 py-2 text-[12.5px] font-bold text-a-mute hover:text-a-bad">خروج</button>
              <button type="button" onClick={save} disabled={!dirty || saving} className="h-10 rounded-xl bg-a-accent px-5 text-[14px] font-bold text-white disabled:opacity-40">{saving ? "جاري الحفظ..." : dirty ? "حفظ التعديلات" : "محفوظ"}</button>
            </div>
          </div>
          <nav aria-label="الأقسام" className="mx-auto flex max-w-4xl gap-2 overflow-x-auto px-4 pb-3 lg:hidden [scrollbar-width:none]">
            {tabs.map((t, i) => <button key={i} type="button" onClick={() => setTab(i)} className={`h-9 shrink-0 rounded-full border px-4 text-[12.5px] font-bold transition ${tab === i ? "border-a-ink bg-a-ink text-white" : "border-a-line bg-white"}`}>{t}</button>)}
          </nav>
        </header>

        <main className="mx-auto mt-5 max-w-4xl px-4">
          {note && <p role="status" className={`mb-4 rounded-xl border p-3 text-[13px] ${note.ok ? "border-a-ok/40 bg-a-ok/10 text-a-ok" : "border-a-bad/40 bg-a-bad/10 text-a-bad"}`}>{note.text}</p>}
          {meta.source === "defaults" && <p className="mb-4 rounded-xl border border-a-accent/30 bg-a-accent/10 p-3 text-[12.5px] text-a-accent">المحتوى الحالي هو الافتراضي من الكود. أول مرة تحفظ، هيتخزن في Firebase ويبقى هو المصدر.</p>}
          <h1 className="mb-4 text-[20px] font-extrabold">{tabs[tab]}</h1>
          {tab === MSG ? <MessagesPanel token={token} onUnread={setUnread} />
            : tab === USE ? <UsagePanel token={token} r2={meta.r2} />
            : f.t === "group" ? <Fields fields={f.fields} value={content[f.k]} path={[f.k]} ctx={ctx} /> : <Field f={f} value={content[f.k]} path={[f.k]} ctx={ctx} />}
        </main>
      </div>
    </div>
  );
}

function Center({ children }) { return <main className="grid min-h-svh place-items-center px-4"><div className="w-full max-w-sm">{children}</div></main>; }
function Box({ title, children }) { return <div className="rounded-3xl border border-a-line bg-white p-6 text-[14px] leading-relaxed"><h1 className="mb-2 text-[18px] font-extrabold text-a-accent">{title}</h1>{children}</div>; }

function Login({ auth }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr("");
    try { await signInWithEmailAndPassword(auth, email.trim(), pass); }
    catch (x) { setErr(/too-many/.test(x.code) ? "محاولات كتير، حاول بعد شوية" : "الإيميل أو الباسورد غير صحيح"); }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="rounded-3xl border border-a-line bg-white p-6">
      <h1 className="text-[22px] font-extrabold text-a-accent">SOLEIL — لوحة التحكم</h1>
      <p className="mt-1 text-[13px] text-a-mute">سجّل دخول بحساب الأدمن</p>
      <label className="mt-5 block"><span className="mb-1.5 block text-[12px] font-bold text-a-mute">الإيميل</span><input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" className={inp} /></label>
      <label className="mt-4 block"><span className="mb-1.5 block text-[12px] font-bold text-a-mute">الباسورد</span><input type="password" required autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} dir="ltr" className={inp} /></label>
      {err && <p role="alert" className="mt-3 text-[13px] text-a-bad">{err}</p>}
      <button type="submit" disabled={busy} className="mt-5 h-11 w-full rounded-xl bg-a-accent text-[14px] font-bold text-white disabled:opacity-60">{busy ? "جاري الدخول..." : "دخول"}</button>
    </form>
  );
}
