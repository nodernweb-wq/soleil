import crypto from "node:crypto";

// weighted random index (server-side, cryptographically random). weight 0 = never; all 0 => equal chances.
export function pickIndex(prizes, rnd = (n) => crypto.randomInt(0, n)) {
  const w = prizes.map((p) => Math.max(0, Number(p.weight) || 0));
  const total = w.reduce((a, b) => a + b, 0);
  if (!total) return rnd(prizes.length);
  let r = rnd(total * 1000) / 1000;
  for (let i = 0; i < w.length; i++) { if (r < w[i]) return i; r -= w[i]; }
  return w.length - 1;
}

// Can this device play now? prev = stored { prizeIndex, at } or null
export function decide({ prev, mode, hours, now }) {
  if (!prev) return { play: true };
  if (mode === "once") return { play: false };
  const next = prev.at + hours * 3600e3;
  return now >= next ? { play: true } : { play: false, nextAt: next };
}
