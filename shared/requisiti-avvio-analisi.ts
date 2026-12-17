/** Elenco, in parole semplici, di ciò che tiene spento «Avvia Analisi AI». */
export interface StatoAvvioAnalisi {
  minori: "no" | "yes" | "unknown" | null;
  familiare: "no" | "yes" | "unknown" | null;
  /** Percorso rafforzato attivo e conferme spuntate (rilevante solo se non «no»/«no»). */
  percorsoMinoriConfermato: boolean;
  percorsoMinoriAttivo: boolean;
  titolo: string;
  descrizione: string;
  uso: "fittizio" | "accordo" | null;
  accordoRegistrato: boolean;
  informativaLetta: boolean;
}

export function requisitiMancanti(s: StatoAvvioAnalisi): string[] {
  const manca: string[] = [];
  if (!s.minori) manca.push("rispondere alla domanda sui minorenni");
  // La seconda domanda compare solo dopo un «No» alla prima.
  if (s.minori === "no" && !s.familiare) {
    manca.push("rispondere alla domanda sulla mediazione familiare o separazione dei genitori");
  }
  const rischio = s.minori === "yes" || s.minori === "unknown"
    || (s.minori === "no" && s.familiare !== null && s.familiare !== "no");
  if (rischio && !s.percorsoMinoriConfermato) {
    manca.push(s.percorsoMinoriAttivo && s.minori !== "no"
      ? "spuntare tutte le conferme sui dati di minori"
      : "nulla da compilare può sbloccarlo: con queste risposte la pratica non può essere trattata con l'AI");
  }
  if (!s.titolo) manca.push("scrivere il titolo del caso");
  if (s.descrizione.length < 50) {
    manca.push(`scrivere la descrizione del caso (${s.descrizione.length}/50 caratteri)`);
  }
  if (!s.uso) manca.push("scegliere «Caso fittizio» o «Accordo in essere»");
  else if (s.uso === "accordo" && !s.accordoRegistrato) {
    manca.push("completare l'accettazione dell'accordo sul trattamento dei dati");
  }
  if (!s.informativaLetta) manca.push("spuntare «Confermo di aver letto l'informativa»");
  return manca;
}
