"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/media-client";

const fmt = (t) =>
  new Date(t).toLocaleString("ar-EG", {
    dateStyle: "medium",
    timeStyle: "short",
  });
const waLink = (p) =>
  `https://wa.me/${String(p || "")
    .replace(/\D/g, "")
    .replace(/^0+/, "")}`;

export default function MessagesPanel({ token, onUnread }) {
  const [list, setList] = useState([]);
  const [next, setNext] = useState(null);
  const [info, setInfo] = useState({ unread: 0, total: 0 });
  const [open, setOpen] = useState("");
  const [state, setState] = useState({ loading: true, err: "" });

  const load = useCallback(
    async (cursor) => {
      setState({ loading: true, err: "" });
      try {
        const d = await api(
          token,
          `/api/admin/messages${cursor ? `?cursor=${cursor}` : ""}`,
        );
        setList((l) => (cursor ? [...l, ...d.messages] : d.messages));
        setNext(d.next);
        setInfo({ unread: d.unread, total: d.total });
        onUnread?.(d.unread);
        setState({ loading: false, err: "" });
      } catch (e) {
        setState({ loading: false, err: e.message });
      }
    },
    [token, onUnread],
  );
  useEffect(() => {
    load(0);
  }, [load]);
  useEffect(() => {
    onUnread?.(info.unread);
  }, [info.unread, onUnread]);
  const setRead = async (m, read) => {
    await api(token, "/api/admin/messages", {
      method: "PATCH",
      body: JSON.stringify({ id: m.id, read }),
    }).catch(() => {});
    setList((l) => l.map((x) => (x.id === m.id ? { ...x, read } : x)));
    setInfo((i) => ({
      ...i,
      unread: Math.max(0, i.unread + (m.read === read ? 0 : read ? -1 : 1)),
    }));
  };
  const toggle = (m) => {
    setOpen(open === m.id ? "" : m.id);
    if (!m.read) setRead(m, true);
  };
  const del = async (m) => {
    if (!confirm("حذف الرسالة نهائيا؟")) return;
    await api(token, "/api/admin/messages", {
      method: "DELETE",
      body: JSON.stringify({ id: m.id }),
    }).catch((e) => alert(e.message));
    load(0);
  };
  const readAll = async () => {
    await api(token, "/api/admin/messages", {
      method: "PATCH",
      body: JSON.stringify({ action: "readAll" }),
    }).catch(() => {});
    load(0);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-a-mute">
          الإجمالي {info.total} · غير مقروء{" "}
          <b className="text-a-accent">{info.unread}</b>
        </p>
        {info.unread > 0 && (
          <button
            type="button"
            onClick={readAll}
            className="rounded-lg border border-a-line bg-white px-3 py-2 text-[12.5px] font-bold hover:border-a-accent"
          >
            تعليم الكل كمقروء
          </button>
        )}
      </div>
      {state.err && <p className="mb-3 text-[13px] text-a-bad">{state.err}</p>}
      {!state.loading && !list.length && !state.err && (
        <p className="rounded-2xl border border-a-line bg-white p-6 text-center text-[13.5px] text-a-mute">
          لسه مفيش رسائل.
        </p>
      )}
      <ul className="grid gap-2.5">
        {list.map((m) => (
          <li
            key={m.id}
            className={`rounded-2xl border bg-white ${m.read ? "border-a-line" : "border-a-accent/60"}`}
          >
            <button
              type="button"
              onClick={() => toggle(m)}
              className="flex w-full items-center gap-3 p-3.5 text-start"
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${m.read ? "bg-a-line" : "bg-a-accent"}`}
              />
              <span className="min-w-0 flex-1">
                <b className="block truncate text-[14px]">
                  {m.name}
                  {m.company ? ` · ${m.company}` : ""}
                </b>
                <span className="block truncate text-[12px] text-a-mute">
                  {(m.items || []).length} عنصر · {m.total ? `${m.total}` : "—"}
                  {m.prize ? " · 🎁 هدية" : ""}
                </span>
              </span>
              <span className="shrink-0 text-[11px] text-a-mute">
                {fmt(m.createdAt)}
              </span>
            </button>
            {open === m.id && (
              <div className="grid gap-3 border-t border-a-line p-3.5 text-[13.5px]">
                <dl className="grid gap-1.5 sm:grid-cols-2">
                  <Row
                    k="الهاتف"
                    v={
                      <a
                        href={`tel:${m.phone}`}
                        dir="ltr"
                        className="text-a-accent"
                      >
                        {m.phone}
                      </a>
                    }
                  />
                  <Row
                    k="الإيميل"
                    v={
                      <a
                        href={`mailto:${m.email}`}
                        dir="ltr"
                        className="text-a-accent"
                      >
                        {m.email}
                      </a>
                    }
                  />
                  {m.budget ? <Row k="الميزانية" v={m.budget} /> : null}
                  {m.deadline ? <Row k="الموعد" v={m.deadline} /> : null}
                  <Row k="اللغة" v={(m.lang || "").toUpperCase()} />
                </dl>
                {m.brief ? (
                  <p className="whitespace-pre-wrap rounded-xl bg-a-bg p-3 leading-relaxed">
                    {m.brief}
                  </p>
                ) : null}
                {m.items?.length ? (
                  <ul className="grid gap-1">
                    {m.items.map((it, i) => (
                      <li
                        key={i}
                        className="flex justify-between gap-3 rounded-lg bg-a-bg px-3 py-1.5 text-[12.5px]"
                      >
                        <span>{it.name}</span>
                        <span dir="ltr" className="text-a-mute">
                          {it.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {m.prize ? (
                  <p className="rounded-xl border border-a-ok/40 bg-a-ok/10 p-2.5 text-[12.5px] text-a-ok">
                    هدية العجلة (موثّقة من السيرفر):{" "}
                    {m.prize.label || m.prize.id || ""}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  <a
                    href={waLink(m.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-a-ok px-3.5 py-2 text-[12.5px] font-bold text-white"
                  >
                    رد على واتساب
                  </a>
                  <button
                    type="button"
                    onClick={() => setRead(m, false)}
                    className="rounded-lg border border-a-line px-3.5 py-2 text-[12.5px] font-bold"
                  >
                    غير مقروء
                  </button>
                  <button
                    type="button"
                    onClick={() => del(m)}
                    className="rounded-lg border border-a-line px-3.5 py-2 text-[12.5px] font-bold text-a-bad"
                  >
                    حذف
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
      {next && (
        <button
          type="button"
          disabled={state.loading}
          onClick={() => load(next)}
          className="mt-4 w-full rounded-xl border border-a-line bg-white py-2.5 text-[13px] font-bold"
        >
          تحميل المزيد
        </button>
      )}
    </div>
  );
}
const Row = ({ k, v }) => (
  <div className="flex gap-2">
    <dt className="text-a-mute">{k}:</dt>
    <dd className="min-w-0 break-words font-bold">{v}</dd>
  </div>
);
