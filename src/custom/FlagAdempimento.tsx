// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("FlagAdempimento");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("FlagAdempimento");
import { Checkbox, useTable, type CellProps } from "../floware";

export default function FlagAdempimento({ pageId, rowIndex, value }: CellProps) {__mk();
  const table = useTable(pageId);
  if (!table) return <span>{value}</span>;
  const iFlag = table.column("Adempimento completato");
  const iStato = table.column("Stato");
  if (iFlag < 0) return <span>{value}</span>;
  const cambia = (completato: boolean) => {__mk();
    table.setCell(rowIndex, iFlag, completato ? "Sì" : "No");
    if (iStato >= 0) table.setCell(rowIndex, iStato, completato ? "Completata" : "Da fare");
  };
  return <Checkbox label={value || "No"} checked={value === "Sì"} onChange={cambia} />;
}
