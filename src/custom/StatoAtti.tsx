// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("StatoAtti");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("StatoAtti");
import { type CellProps } from "../floware";

export default function StatoAtti({ value }: CellProps) {__mk();
  const colori = new Map([
    ["Da preparare", "var(--mk-c-gray)"],
    ["Da approvare", "var(--mk-c-orange)"],
    ["In corso", "var(--mk-c-blue)"],
    ["Completato", "var(--mk-c-green)"],
    ["Da adottare", "var(--mk-c-red)"],
    ["Inviata", "var(--mk-c-purple)"],
    ["Da controllare", "var(--mk-c-yellow)"]
  ]);
  return <span className="font-semibold" style={{ color: colori.get(value) || "var(--mk-text)" }}>{value}</span>;
}
