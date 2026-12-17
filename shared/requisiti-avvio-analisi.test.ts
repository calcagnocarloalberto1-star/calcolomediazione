import assert from "node:assert/strict";
import { requisitiMancanti, type StatoAvvioAnalisi } from "./requisiti-avvio-analisi";

const ok: StatoAvvioAnalisi = {
  minori: "no", familiare: "no", percorsoMinoriConfermato: true, percorsoMinoriAttivo: false,
  titolo: "Prova", descrizione: "x".repeat(50), uso: "fittizio", accordoRegistrato: false, informativaLetta: true,
};
assert.deepEqual(requisitiMancanti(ok), []);
assert.match(requisitiMancanti({ ...ok, familiare: null })[0], /mediazione familiare/);
assert.match(requisitiMancanti({ ...ok, familiare: "yes", percorsoMinoriConfermato: false })[0], /non può essere trattata/);
assert.match(requisitiMancanti({ ...ok, uso: "accordo" })[0], /accettazione/);
assert.match(requisitiMancanti({ ...ok, descrizione: "abc" })[0], /3\/50/);
assert.equal(requisitiMancanti({ ...ok, minori: null, familiare: null }).length, 1);
console.log("requisiti-avvio-analisi: ok");
