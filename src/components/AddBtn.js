"use client";
import { toggle, useSelection } from "@/lib/selection";
import Icon from "./Icon";

// variant: circle (+) | pill | feat (gradient pill)
export default function AddBtn({ id, add, added, variant = "circle" }) {
  const on = useSelection().includes(id);
  const aria = on ? added : add;
  if (variant === "circle")
    return <button type="button" onClick={() => toggle(id)} aria-pressed={on} aria-label={aria} title={aria} className="plus"><Icon n={on ? "check" : "plus"} className="h-4 w-4" /></button>;
  const bg = variant === "feat" ? "bg-gradient-to-r from-cyan via-[#cfeeff] to-gold" : "bg-gold";
  return <button type="button" onClick={() => toggle(id)} aria-pressed={on} className={`btn ${bg} w-full text-bg0`}><Icon n={on ? "check" : "plus"} className="h-4 w-4" />{on ? added : add}</button>;
}
