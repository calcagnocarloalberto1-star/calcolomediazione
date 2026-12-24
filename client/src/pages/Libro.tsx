import { SeoHead } from "@/components/SeoHead";

const libri = [
  { lang: "it", nome: "Italiano", titolo: "La mediazione senza confini", sottotitolo: "Sistemi, numeri, leggi e riforme · Edizione 2026", file: "la-mediazione-senza-confini-2026", pagine: 324, mb: "6,8", pulsante: "Scarica il PDF" },
  { lang: "fr", nome: "Français", titolo: "La médiation sans frontières", sottotitolo: "Systèmes, chiffres, lois et réformes · Édition 2026", file: "la-mediation-sans-frontieres-2026", pagine: 295, mb: "4,6", pulsante: "Télécharger le PDF" },
  { lang: "en", nome: "English", titolo: "Mediation without borders", sottotitolo: "Systems, figures, laws and reforms · 2026 Edition", file: "mediation-without-borders-2026", pagine: 284, mb: "4,5", pulsante: "Download PDF" },
  { lang: "de", nome: "Deutsch", titolo: "Die Mediation ohne Grenzen", sottotitolo: "Systeme, Zahlen, Gesetze und Reformen · Ausgabe 2026", file: "mediation-ohne-grenzen-2026", pagine: 306, mb: "4,6", pulsante: "PDF herunterladen" },
  { lang: "es", nome: "Español", titolo: "La mediación sin fronteras", sottotitolo: "Sistemas, cifras, leyes y reformas · Edición 2026", file: "la-mediacion-sin-fronteras-2026", pagine: 293, mb: "4,5", pulsante: "Descargar PDF" },
];

export default function Libro() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <SeoHead
        title="La mediazione senza confini: scarica il libro in PDF"
        description="Il libro di Carlo Alberto Calcagno sulla mediazione nel mondo, gratis in PDF in italiano, francese, inglese, tedesco e spagnolo."
        canonical="https://calcolomediazione.it/libro"
      />
      <h1 className="text-3xl font-bold mb-3">La mediazione senza confini</h1>
      <p className="text-muted-foreground max-w-3xl mb-8">
        Il volume di Carlo Alberto Calcagno sui sistemi di composizione dei conflitti nel mondo, sui numeri, sulle leggi in vigore e sulle riforme. Si scarica gratuitamente in PDF, senza registrazione, in italiano, francese, inglese, tedesco e spagnolo.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {libri.map((l) => (
          <article key={l.lang} lang={l.lang} className="border-2 border-foreground bg-card p-5 flex flex-col text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">{l.nome}</div>
            <a href={`/download-libro/${l.file}.pdf`} target="_blank" rel="noopener">
              <img src={`/download-libro/${l.file}.jpg`} alt={l.titolo} loading="lazy" className="w-full max-w-[200px] mx-auto mb-4 border border-foreground" />
            </a>
            <h2 className="text-lg font-bold mb-1">{l.titolo}</h2>
            <p className="text-sm text-muted-foreground mb-4 flex-1">
              {l.sottotitolo}
              <br />
              PDF, {l.pagine} pagine, {l.mb} MB
            </p>
            <a href={`/download-libro/${l.file}.pdf`} download className="block bg-primary text-primary-foreground border-2 border-foreground px-4 py-2 text-sm font-semibold">
              {l.pulsante}
            </a>
          </article>
        ))}
      </div>
      <p className="text-sm text-muted-foreground mt-8 border-l-4 border-muted pl-4">
        Le versioni in francese, inglese, tedesco e spagnolo sono traduzioni dell’edizione italiana: in caso di dubbio fa fede il testo italiano.
      </p>
    </div>
  );
}
