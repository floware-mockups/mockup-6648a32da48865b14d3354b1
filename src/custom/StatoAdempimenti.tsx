// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("StatoAdempimenti");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("StatoAdempimenti");
import { Checkbox, useTable, type CellProps } from "../floware";

export default function StatoAdempimenti({ pageId, rowIndex, value }: CellProps) {__mk();
  const table = useTable(pageId);
  const colori = new Map([
    ["Da fare", "var(--mk-c-red)"],
    ["In corso", "var(--mk-c-blue)"],
    ["Completata", "var(--mk-c-green)"],
    ["In attesa", "var(--mk-c-orange)"],
    ["Da preparare", "var(--mk-c-purple)"]
  ]);
  const testo = <span className="font-semibold" style={{ color: colori.get(value) || "var(--mk-text)" }}>{value}</span>;
  if (!table) return testo;
  const iFlag = table.column("Adempimento completato");
  const iStato = table.column("Stato");
  const riga = table.rows[rowIndex];
  if (!riga || iFlag < 0 || iStato < 0) return testo;
  const cambia = (completato: boolean) => {__mk();
    table.setCell(rowIndex, iFlag, completato ? "Sì" : "No");
    table.setCell(rowIndex, iStato, completato ? "Completata" : "Da fare");
  };
  return <div className="grid gap-2">{testo}<Checkbox label="Completato" checked={riga[iFlag] === "Sì"} onChange={cambia} /></div>;
}
