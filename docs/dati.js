/* =========================================================
   VINTAGE N°18.08 — FILE DATI
   Questo è l'UNICO file da modificare per aggiornare il sito.
   Ogni borsa si scrive una volta sola, con il testo in
   italiano (it) e in albanese (sq) uno accanto all'altro.
   ========================================================= */

window.CONFIG = {
  // Decorazioni di Natale (cappello sulla V e palline): metti false per toglierle
  natale: true,
  // Drop in corso: prima di "inizio" il sito mostra il conto alla rovescia,
  // da "fine" in poi mostra l'avviso "Torneremo presto" e gli acquisti si chiudono.
  drop: { nome: "Christmas Drop", inizio: "2026-12-15T19:00", fine: "2027-01-15T23:59" },  // orari in ora italiana
  // Sezioni del menu: metti true per riattivarle (le pagine e i moduli sono già pronti)
  sezioni: { vendi: false, autentica: false },
  // Versione italiana: false = il pubblico vede solo l'avviso "in arrivo" (tu in anteprima/admin vedi tutto)
  italianoAttivo: false,
  // Dal 10 gennaio 2027 gli addobbi spariscono da soli e il sito torna normale.
  fineNatale: "2027-01-16",   // gli addobbi restano fino al 15 gennaio compreso

  // Foto di sfondo sfocata della pagina di benvenuto (lascia "" per nessuna)
  sfondoBenvenuto: "",
  // Foto grande della pagina principale (lascia "" per nessuna)
  fotoHome: "",

  // Link al profilo Instagram delle borse
  instagram: "https://www.instagram.com/vintage_n1808/",

  // Email a cui arrivano i messaggi del modulo contatti
  email: "ermelindamaka@hotmail.com",

  // Pagina admin (admin.html): repository GitHub dove vive il sito
  github: { repo: "makaermelinda-lgtm/vintagen1808", branch: "main", cartella: "docs" },

  // I moduli usano FormSubmit (gratis): al primo messaggio arriva
  // un'email di attivazione a questo indirizzo da confermare una volta.
};

window.TESTI = {
  chiSono: {
    foto: "foto/chi-sono.jpg",
    it: "Ciao, sono Ermelinda: una giovane donna di origini albanesi, trasferitasi in Italia più di dieci anni fa. Nella vita professionale mi sono sempre occupata di contabilità, fino al 18 agosto 2025, quando è nato mio figlio Ethan.\n\nVintage N°18.08 porta quella data nel nome: il giorno in cui è cominciata la mia storia più bella.",
    sq: "Përshëndetje, jam Ermelinda: një vajzë me origjinë shqiptare, që u transferua në Itali rreth dhjetë vjet më parë. Në jetën profesionale jam marrë gjithmonë me kontabilitet, deri më 18 gusht 2025, kur lindi djali im, Ethan.\n\nVintage N°18.08 mban këtë datë në emër: dita kur filloi historia ime më e bukur.",
    en: "Hi, I'm Ermelinda: a young woman of Albanian origin who moved to Italy more than ten years ago. Professionally, I always worked in accounting, until 18 August 2025, when my son Ethan was born.\n\nVintage N°18.08 carries that date in its name: the day my most beautiful story began.",
  },
  termini: {
    it: "# Autenticità garantita\n\nOgni articolo è originale e viene verificato con cura prima della vendita: materiali, cuciture, hardware, numeri seriali e marchiature, da parte del nostro fornitore e partner The Brand Collector. Per alcuni brand ci affidiamo anche a enti di certificazione indipendenti come Entrupy e Legitgrails.\n\nNon vendiamo repliche né articoli contraffatti. Se un articolo acquistato da noi dovesse risultare non autentico, garantiamo il rimborso totale, senza eccezioni.\n\n# Garanzia sulle condizioni\n\nDescriviamo ogni borsa con la massima trasparenza: segni d'uso e piccole imperfezioni sono sempre indicati nella scheda e ben visibili nelle foto. Se, una volta ricevuta, la borsa dovesse presentare difetti o segni di usura non segnalati, oppure semplicemente non ti piace, puoi restituirla gratuitamente entro 14 giorni dalla consegna.\n\nIl reso è accettato SOLO se il cartellino di garanzia Vintage N°18.08 applicato sulla borsa è integro e non è stato rimosso: è la garanzia che la borsa non è stata utilizzata.\n\n# Hai domande?\n\nScrivici dalla pagina Contattaci o sui nostri social: saremo felici di aiutarti a scegliere il tuo prossimo pezzo pre-loved in tutta tranquillità.",
    sq: "# Origjinalitet i garantuar\n\nÇdo artikull është origjinal dhe verifikohet me kujdes para shitjes: materialet, qepjet, pjesët metalike, numrat serialë dhe shenjat e markës, nga furnizuesi dhe partneri ynë The Brand Collector. Për disa marka mbështetemi edhe te ente të pavarura certifikimi si Entrupy dhe Legitgrails.\n\nNuk shesim kopje as artikuj të falsifikuar. Nëse një artikull i blerë nga ne rezulton jo origjinal, garantojmë rimbursimin e plotë, pa përjashtime.\n\n# Garancia për gjendjen\n\nÇdo çantë përshkruhet me transparencë: shenjat e përdorimit dhe papërsosmëritë e vogla tregohen gjithmonë në përshkrim dhe duken qartë në foto. Nëse, pasi e merr, çanta ka defekte ose shenja konsumimi që nuk janë përmendur, ose thjesht nuk të pëlqen, mund ta kthesh falas brenda 14 ditëve nga dorëzimi.\n\nKthimi pranohet VETËM nëse etiketa e garancisë Vintage N°18.08 e vendosur në çantë është e paprekur dhe nuk është hequr, pasi kjo garanton që çanta nuk është përdorur.\n\n# Ke pyetje?\n\nNa shkruaj te “Kontakt” ose në rrjetet tona sociale: do të jemi të lumtur të të ndihmojmë të zgjedhësh çantën tënde të ëndrrave pre-loved me komoditet të plotë.",
    en: "# Guaranteed authenticity\n\nEvery item is genuine and carefully checked before sale: materials, stitching, hardware, serial numbers and stamps, by our supplier and partner The Brand Collector. For some brands we also rely on independent certification bodies such as Entrupy and Legitgrails.\n\nWe never sell replicas or counterfeit items. If an item bought from us ever turns out not to be authentic, we guarantee a full refund, no exceptions.\n\n# Condition guarantee\n\nWe describe every bag with complete transparency: signs of wear and small imperfections are always stated in the listing and clearly visible in the photos. If, once received, the bag shows defects or signs of wear that were not mentioned, or you simply don't like it, you can return it free of charge within 14 days of delivery.\n\nReturns are accepted ONLY if the Vintage N°18.08 guarantee tag attached to the bag is intact and has not been removed: it is the proof that the bag has not been used.\n\n# Any questions?\n\nWrite to us from the Contact us page or on our social media: we'll be happy to help you choose your next preloved piece with complete peace of mind.",
  },



};

/* ---------------------------------------------------------
   BORSE
   stato:       "disponibile" | "prenotata" | "venduta"
   condizione:  "nuovo" | "eccellente" | "molto-buono" | "medio" | "discreto"
   prezzo:      es. "350 €"  — lascia "" per non mostrarlo
   foto:        elenco di file nella cartella foto/
                es. ["foto/gucci-1.jpg", "foto/gucci-2.jpg"]
   slug:        nome breve senza spazi, usato nel link della borsa
   --------------------------------------------------------- */

// Il catalogo delle borse ora è nel file borse.js (gestito dalla pagina admin).
