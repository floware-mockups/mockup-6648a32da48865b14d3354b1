// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("SincronizzazioneAdempimenti");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("SincronizzazioneAdempimenti");
import { useEffect } from "react";
import { useTable } from "../floware";

export default function SincronizzazioneAdempimenti() {__mk();
  const attivita = useTable("scadenze-e-adempimenti");
  const quadro = useTable("quadro-finanziamenti");
  useEffect(() => {__mk();
    if (!attivita || !quadro) return;
    const iCupAtt = attivita.column("CUP");
    const iFlag = attivita.column("Adempimento completato");
    const iCup = quadro.column("CUP");
    const iStato = quadro.column("Stato");
    const iBase = quadro.column("Stato di riferimento");
    if (iCupAtt < 0 || iFlag < 0 || iCup < 0 || iStato < 0 || iBase < 0) return;
    quadro.rows.forEach((riga, indice) => {__mk();
      const cup = riga[iCup].trim();
      const stato = riga[iStato];
      const riferimento = riga[iBase];
      if (!cup) return;
      const finanziato = stato === "Finanziato" || stato === "Rendicontazione";
      if (stato === "Da partecipare" || stato === "In attesa") {
        if (riferimento !== stato) quadro.setCell(indice, iBase, stato);
        return;
      }
      const base = finanziato ? stato : riferimento;
      if (base !== "Finanziato" && base !== "Rendicontazione") return;
      if (!finanziato && stato !== "Concluso") return;
      if (finanziato && riferimento !== stato) quadro.setCell(indice, iBase, stato);
      const associate = attivita.rows.filter((r) => (__mk(), r[iCupAtt].trim() === cup));
      const tutte = associate.length > 0 && associate.every((r) => (__mk(), r[iFlag] === "Sì"));
      const nuovo = tutte ? "Concluso" : base;
      if (nuovo !== stato) quadro.setCell(indice, iStato, nuovo);
    });
  }, [attivita, quadro]);
  if (!attivita || !quadro) return null;
  return <div className="rounded-lg border border-(--mk-border) bg-(--mk-subtle) p-3 text-sm text-(--mk-muted)"><strong>Avanzamento automatico per CUP.</strong> Tutti i flag completati portano i finanziamenti già assegnati a «Concluso». Riaprendo un adempimento viene ripristinato «Finanziato» o «Rendicontazione». Le fasi «Da partecipare» e «In attesa» non cambiano automaticamente. Senza adempimenti associati lo stato resta invariato.</div>;
}
