"use client";
import { useSyncExternalStore } from "react";

// Tiny client store (localStorage): the visitor's selected services/packs/prize + the wheel result (1 try).
const K = "soleil:sel", KP = "soleil:prize";
const EMPTY = [];
let sel = EMPTY, prize = null, loaded = false;
const subs = new Set();
const load = () => {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try { const a = JSON.parse(localStorage.getItem(K) || "[]"); sel = Array.isArray(a) ? a.filter((x) => typeof x === "string").slice(0, 40) : EMPTY; } catch { sel = EMPTY; }
  try { const o = JSON.parse(localStorage.getItem(KP) || "null"); prize = o && typeof o.id === "string" && typeof o.token === "string" ? { id: o.id, token: o.token, nextAt: Number(o.nextAt) || 0 } : null; } catch { prize = null; }
};
const emit = () => { try { localStorage.setItem(K, JSON.stringify(sel)); localStorage.setItem(KP, JSON.stringify(prize)); } catch {} subs.forEach((f) => f()); };
const sub = (f) => { subs.add(f); return () => subs.delete(f); };

export const toggle = (id) => { load(); sel = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]; emit(); };
export const clearSel = () => { load(); sel = EMPTY; emit(); };
export const setPrize = (id, token, nextAt) => { load(); prize = { id, token, nextAt: nextAt || 0 }; emit(); };
export const useSelection = () => useSyncExternalStore(sub, () => { load(); return sel; }, () => EMPTY);
export const usePrize = () => useSyncExternalStore(sub, () => { load(); return prize; }, () => null);
