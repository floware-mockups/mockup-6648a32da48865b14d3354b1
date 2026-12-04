// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("StatoFlussi");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("StatoFlussi");
import { type CellProps } from "../floware";

export default function StatoFlussi({ value }: CellProps) {__mk();
  const colori = new Map([
    ["Da richiedere", "var(--mk-c-blue)"],
    ["Da inviare", "var(--mk-c-purple)"],
    ["In attesa", "var(--mk-c-orange)"],
    ["Da controllare", "var(--mk-c-yellow)"],
    ["Da preparare", "var(--mk-c-green)"],
    ["Da pianificare", "var(--mk-c-gray)"],
    ["Non assegnato", "var(--mk-c-red)"]
  ]);
  return <span className="font-semibold" style={{ color: colori.get(value) || "var(--mk-text)" }}>{value}</span>;
}
