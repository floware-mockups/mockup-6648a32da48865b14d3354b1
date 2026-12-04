// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("StatoQuadro");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("StatoQuadro");
import { useEffect } from "react";
import { useTable, type CellProps } from "../floware";

export default function StatoQuadro({ pageId, rowIndex, value }: CellProps) {__mk();
  const quadro = useTable(pageId);
  const attivita = useTable("scadenze-e-adempimenti");
  useEffect(() => {__mk();
    if (!quadro || !attivita) return;
    const iCup = quadro.column("CUP");
    const iStato = quadro.column("Stato");
    const iBase = quadro.column("Stato di riferimento");
    const iCupAtt = attivita.column("CUP");
    const iFlag = attivita.column("Adempimento completato");
    const riga = quadro.rows[rowIndex];
    if (!riga || iCup < 0 || iStato < 0 || iBase < 0 || iCupAtt < 0 || iFlag < 0) return;
    const cup = riga[iCup].trim();
    const stato = riga[iStato];
    const riferimento = riga[iBase];
    if (!cup) return;
    if (stato === "Da partecipare" || stato === "In attesa") {
      if (riferimento !== stato) quadro.setCell(rowIndex, iBase, stato);
      return;
    }
    const finanziato = stato === "Finanziato" || stato === "Rendicontazione";
    const base = finanziato ? stato : riferimento;
    if (base !== "Finanziato" && base !== "Rendicontazione") return;
    if (!finanziato && stato !== "Concluso") return;
    if (finanziato && riferimento !== stato) quadro.setCell(rowIndex, iBase, stato);
    const associate = attivita.rows.filter((r) => (__mk(), r[iCupAtt].trim() === cup));
    const tutte = associate.length > 0 && associate.every((r) => (__mk(), r[iFlag] === "Sì"));
    const nuovo = tutte ? "Concluso" : base;
    if (nuovo !== stato) quadro.setCell(rowIndex, iStato, nuovo);
  }, [quadro, attivita, rowIndex]);
  const colori = new Map([
    ["Da partecipare", "var(--mk-c-blue)"],
    ["In attesa", "var(--mk-c-orange)"],
    ["Finanziato", "var(--mk-c-green)"],
    ["Rendicontazione", "var(--mk-c-purple)"],
    ["Concluso", "var(--mk-c-gray)"]
  ]);
  return <span className="font-semibold" style={{ color: colori.get(value) || "var(--mk-text)" }}>{value}</span>;
}
