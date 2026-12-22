// it content for text + stencil tools — vinile/stencil-led, cm/mm, decimal commas.
// Only shipped features claimed. No font library, no editable-text export, no stencil
// bridges in the text tool, no multi-tone layers, no AI background removal, no HEIC.
// Sizes/counts are guidance, not measured stats.
module.exports = {
 "text-to-svg-converter": {
  "lead": "Testo in SVG per il tuo plotter da taglio: scrivi la tua scritta, scegli font e curva e scaricala come tracciati puri, senza nessun elemento di testo nel file. La macchina taglia esattamente ciò che vedi, anche su un computer senza il tuo font.",
  "desc": "Testo in SVG per vinile: scrivi la scritta, carica il tuo font, salda le lettere, curva ad arco, SVG, DXF e PNG. Gratis, senza caricamenti.",
  "def": "Una scritta in SVG è pronta da tagliare solo se le lettere sono contorni, non testo: altrimenti il software di taglio sostituisce il font mancante con un altro, a caso. Qui ogni lettera diventa un tracciato, la larghezza finale si imposta in centimetri e un rapporto avvisa se occhielli e tratti fini sopravvivranno allo spellicolamento.",
  "how": [
   ["Scrivi la tua scritta", "Anche su più righe. Scegli uno stile tra i font del tuo dispositivo o carica il tuo font TTF, OTF, WOFF o WOFF2: viene letto in locale, mai caricato.", "Più righe · il tuo font", "pal"],
   ["Forma e allineamento", "Regola dimensione, spaziatura tra lettere, interlinea e allineamento, curva la scritta ad arco se il disegno lo chiede e scegli il colore di riempimento per l'anteprima.", "Arco · spaziatura", "vec"],
   ["Salda o contorna", "Salda le lettere che si sovrappongono in un'unica linea di taglio — gli occhielli di e e a restano — oppure genera la versione vuota, solo contorno. Il rapporto mostra tracciati, nodi, dettaglio minimo e occhielli.", "Saldatura · rapporto preventivo", "bars:Tracciati|Nodi|Occhielli"],
   ["Scarica in misura reale", "Inserisci la larghezza finale in cm, mm o pollici: nel file è esatta. Esporta in SVG, in DXF per Silhouette e laser e in PNG per l'anteprima.", "SVG · DXF · PNG", "file:SVG|Scritta"]
  ],
  "why": ["Perché creare la scritta qui e non nel software di taglio", [
   ["Nessun font sostituito", "Il file contiene solo tracciati, niente testo. Chi lo apre taglia le tue lettere, non il font di riserva del suo computer."],
   ["Spellicolamento verificato prima", "Gli avvisi sotto 1,6 mm di pezzo e 0,8 mm di tratto arrivano prima del download, quando il vinile non è ancora sprecato."],
   ["Il tuo font resta tuo", "Il font caricato viene letto solo nel tuo browser. Nessun caricamento, nessun account, nessuna filigrana sul file di taglio."]
  ]],
  "pdef": "Quattro passi dalla scritta digitata al file di taglio in misura reale. Il passo che quasi sempre manca — controllare occhielli e tratti fini prima di tagliare — è incluso.",
  "steps": [
   ["Scrivi e scegli il font", "Digita il testo, anche su più righe. Prendi uno stile dai font del dispositivo o carica il tuo font come TTF, OTF, WOFF o WOFF2.", "L'elenco dipende dal dispositivo: un font acquistato si carica meglio come file."],
   ["Spazi, arco e colore", "Affina dimensione, spaziatura, interlinea e allineamento. Per tazze e ghirlande curva ad arco; scegli il riempimento secondo il vinile che userai.", "Nei corsivi riduci un po' la spaziatura, così le lettere si toccano e si possono saldare."],
   ["Salda, contorna, leggi il rapporto", "Salda le sovrapposizioni per evitare linee interne, o attiva il contorno vuoto. Poi leggi tracciati, nodi, dettaglio minimo e numero di occhielli.", "Gli avvisi sotto 1,6 mm e 0,8 mm sono indicativi per il vinile comune: tagliare più grande risolve quasi tutto."],
   ["Larghezza e download", "Indica la larghezza finale in cm, mm o pollici e scarica in SVG, DXF o PNG. La larghezza è esatta nel file, senza ritocchi dopo.", "DXF per Silhouette Studio Basic, SVG per Cricut e laser."]
  ],
  "cdef": "Il rapporto giudica la scritta alla larghezza davvero tagliata: un occhiello pulito a 25 cm può chiudersi a 8 cm su una tazza. Le soglie qui sotto sono indicative per vinile da taglio e termoadesivo comuni, non limiti rigidi.",
  "table": {
   "cap": "Avvisi del rapporto e cosa farne (indicativo, in misura finale)",
   "cols": ["Avviso", "Scatta quando", "Soluzione abituale"],
   "rows": [
    ["Pezzi minuscoli", "Un pezzo è sotto 1,6 mm, come il punto sulla i", "Tagliare più grande o scegliere un font più spesso"],
    ["Tratti fini", "Un tratto è sotto 0,8 mm, come un filetto", "Usare un peso più grassetto o aumentare la larghezza"],
    ["Occhielli piccoli", "Gli interni di e, a o o diventano molto stretti", "Tagliare più grande o scegliere occhielli aperti"],
    ["Sovrapposizioni non saldate", "Le lettere si toccano, le linee interne verrebbero tagliate", "Attivare la saldatura per tagliare solo il contorno esterno"],
    ["Licenza da verificare", "Il tuo font forse non consente l'uso commerciale", "Controllare la sua licenza: lo strumento non può concederla"]
   ]
  },
  "bars": {
   "title": "Larghezze finali comuni per una scritta",
   "cap": "Indicativo, secondo la pratica comune, non una norma: decide la superficie da pressare o incollare — misurala e inserisci la larghezza esatta.",
   "rows": [["Tazza o bicchiere", 8], ["Shopper in tela", 20], ["Petto di maglietta", 25], ["Schiena di felpa", 30], ["Striscione o cartello", 60]],
   "max": 60,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Tracciati, non testo: la trappola del font sostituito",
    "p": [
     "A casa il file era perfetto, nel software della cliente compare all'improvviso un altro carattere. La causa è quasi sempre la stessa: l'SVG conteneva ancora testo e, dove il font manca, viene sostituito in silenzio. Su un disegno venduto non è un dettaglio, è un reclamo.",
     "Qui ogni lettera diventa un contorno; non resta nessun elemento di testo, e lo stesso vale per DXF e PNG. Il prezzo, detto chiaro: il testo non si modifica più dentro il file. Cambiare una parola significa rigenerare la scritta qui — un minuto in cambio della certezza di non vedere più un font estraneo nel tuo disegno."
    ]
   },
   {
    "h": "Carica il tuo font senza affidarlo a nessuno",
    "p": [
     "Gli stili proposti vengono dai font del tuo dispositivo: non una biblioteca enorme, semplicemente ciò che è già installato. Per il resto carica il tuo file font — TTF, OTF, WOFF o WOFF2 — letto nel browser e mai caricato altrove. Il corsivo acquistato per il negozio resta sul tuo computer.",
     "Due cose restano tue. La licenza anzitutto: vendere file o magliette pressate dipende da lei, e questo strumento non può né verificarla né concederla. Poi il peso: i filetti fini sono eleganti a schermo e si rompono spellicolando. Il rapporto avvisa sotto 0,8 mm in misura finale; ascoltalo prima di caricare il tappetino."
    ]
   },
   {
    "h": "Saldare le lettere: quando il corsivo si tocca",
    "p": [
     "I font corsivi vivono di lettere incatenate. Senza saldatura il plotter taglia ogni sovrapposizione come linea interna: restano fessure che si aprono in pressa o si impigliano spellicolando. La saldatura fonde le sovrapposizioni in un unico contorno esterno, conservando gli occhielli: l'interno di e, a e o non viene riempito.",
     "Accanto c'è il contorno vuoto: resta solo la fascia del profilo, molto richiesta in parole grandi su felpa, dove una superficie piena sarebbe rigida. Anche quella fascia si spellicola e in piccola larghezza scende presto sotto 0,8 mm; ecco l'avviso. Se hai un'immagine e non una scritta, il suo posto è il <a href='/'>convertitore principale da PNG a SVG</a>."
    ]
   },
   {
    "h": "L'arco per tazze, ghirlande e insegne tonde",
    "p": [
     "Una scritta ad arco — curvata sopra una ghirlanda o sotto un motivo — è mezzo negozio di vinile. Qui un controllo curva la riga, senza ruotare lettera per lettera; spaziatura e interlinea restano regolabili e più righe si curvano insieme.",
     "Limite onesto: è un arco aperto, non un cerchio chiuso; circondare un'insegna tonda richiede un altro strumento. E con scritture legate come arabo o urdu, la riga dritta conserva i collegamenti, ma l'arco può spezzarli: controlla l'anteprima prima di tagliare."
    ]
   },
   {
    "h": "Misura reale in centimetri: misurare, inserire, tagliare",
    "p": [
     "La larghezza finale si inserisce in cm, mm o pollici e resta esatta nel file. Sembra ovvio, non lo è: molte scritte arrivano in pixel e si stirano nel software, dove 25 cm diventano 24,3 senza che nessuno se ne accorga. Qui misuri una volta, inserisci, importi giusto.",
     "La misura decide anche lo spellicolamento, perciò il rapporto calcola in misura finale: tracciati, nodi, dettaglio minimo e occhielli, avvisi sotto 1,6 mm e 0,8 mm. Un punto sulla i da 1,2 mm è una scelta, non un divieto. Le misure per Cricut sono in <a href='/png-to-svg-for-cricut/'>PNG in SVG per Cricut</a>."
    ]
   },
   {
    "h": "Problemi frequenti della scritta",
    "p": ["Quasi tutti i difetti sono un'impostazione, non il font:"],
    "list": [
     "Fessure o linee interne nelle lettere: sono state tagliate le sovrapposizioni. Attiva la saldatura e riscarica; resta solo il contorno esterno.",
     "Occhielli chiusi spellicolando: la scritta è troppo piccola per quel font. Aumenta la larghezza o scegli interni più aperti; il rapporto li conta.",
     "Il font non somiglia a quello atteso: gli stili vengono dal tuo dispositivo. Carica il tuo in TTF, OTF, WOFF o WOFF2; viene letto in locale.",
     "Lettere arabe o urdu separate nell'arco: tieni la riga dritta, dove i collegamenti reggono, e controlla sempre l'anteprima in arco.",
     "Scritta troppo stretta o larga: spaziatura e interlinea hanno i loro controlli. Regola prima le distanze, inserisci poi la larghezza finale.",
     "Manca una versione stencil con ponticelli: qui non esiste. Per uno stencil pronto da spruzzare da un'immagine, vedi il <a href='/image-to-stencil-generator/'>generatore di stencil</a>."
    ]
   },
   {
    "h": "Privato per progettazione, e il posto degli altri strumenti",
    "p": [
     "Tutto avviene nel tuo browser: testo, font ed esportazione non lasciano il computer, senza account né filigrana. Lo strumento è gratuito, con limiti detti chiari: nessuna biblioteca enorme, nessun testo modificabile nel file, nessun ponticello da stencil.",
     "Per più colori, un vinile per livello, vedi lo <a href='/layered-svg-maker/'>strumento dei livelli di colore</a>. Un'immagine si vettorializza nel <a href='/'>convertitore principale</a> e uno stencil per spray o tatuaggio esce dal <a href='/image-to-stencil-generator/'>generatore di stencil</a>. La scritta, qui."
    ]
   }
  ],
  "faq": [
   ["L'SVG conserva un testo modificabile?", "No, ed è voluto. Ogni lettera diventa un tracciato, senza elementi di testo: nessun software può sostituire un font mancante. Cambiare una parola significa rigenerare la scritta qui."],
   ["Posso usare il mio font?", "Sì. Carica un file TTF, OTF, WOFF o WOFF2; viene letto nel browser, mai caricato. Senza file, gli stili vengono dai font del dispositivo: nessuna grande biblioteca."],
   ["Posso usarlo commercialmente?", "Decide la licenza del tuo font, non questo strumento. Prima di vendere file o capi pressati, verifica che lo consenta. Lo strumento non può concedere diritti."],
   ["Cosa fa esattamente la saldatura?", "Fonde le lettere che si sovrappongono in un unico contorno esterno, così il plotter non taglia linee interne. Gli occhielli — l'interno di e, a, o — restano."],
   ["Posso fare testo in cerchio chiuso?", "No. C'è un arco aperto verso l'alto o il basso, come su tazze e ghirlande. Circondare un'insegna tonda richiede un altro strumento."],
   ["Perché gli avvisi a 1,6 mm e 0,8 mm?", "Sono riferimenti indicativi per vinile comune in misura finale: più fine, si rompe o si impiglia spellicolando. Avvisi, non divieti; tagliare più grande risolve quasi tutto."],
   ["Arabo o urdu funzionano?", "In riga dritta la forma legata delle lettere si conserva come la compone il browser. L'arco può spezzare i collegamenti: controlla l'anteprima prima di tagliare."]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Immagine in stencil: trasforma una foto o un motivo in uno stencil monocolore con ponticelli, così le isole — come l'interno di una O — non cadono al taglio. In SVG e DXF per il plotter, o in PDF a fogli da stampare e ritagliare a mano.",
  "desc": "Stencil da un'immagine: isole rilevate, ponticelli automatici, SVG, DXF e PDF stampabile in misura reale. Gratis, senza caricamenti.",
  "def": "Uno stencil fallisce di rado per il motivo; fallisce per le isole: pezzi circondati dalla zona ritagliata che, senza attacco, cadono — l'interno di una O, un occhio, il punto sulla i. Qui le isole vengono rilevate, collegate con ponticelli della larghezza scelta e contate prima e dopo.",
  "how": [
   ["Lascia cadere l'immagine", "Carica foto o motivo e portalo a un bianco e nero netto con soglia, contrasto, inversione, pulizia delle macchie e levigatura. Luce forte e sfondo tranquillo aiutano più di ogni controllo.", "Soglia · contrasto · inversione", "pal"],
   ["Scegli la modalità", "Le preimpostazioni tatuaggio, spray e fai da te partono da valori diversi di dettaglio e larghezza dei ponticelli; poi ogni controllo resta manuale.", "Tatuaggio · spray · fai da te", "vec"],
   ["Controlla isole e ponticelli", "Il rilevamento conta le isole prima e dopo i ponticelli automatici. Regola la larghezza in mm o spegnili; il rapporto avvisa su ponticelli fini e dettagli minuscoli.", "Isole prima/dopo · ponticelli in mm", "bars:Isole|Ponticelli|Dettaglio"],
   ["Scarica in misura reale", "Inserisci la larghezza finale in cm, mm o pollici e scarica in SVG, DXF o PNG, oppure in PDF a fogli A4 o Letter con sovrapposizione, crocini e barra di controllo da 50 mm.", "SVG · DXF · PDF stampabile", "file:SVG|Stencil"]
  ],
  "why": ["Perché fare lo stencil qui e non a occhio", [
   ["Le isole non cadono", "I ponticelli automatici collegano i pezzi chiusi al resto dello stencil, contati prima e dopo, non indovinati."],
   ["Grande formato senza plotter", "Il PDF a fogli distribuisce lo stencil in misura reale su A4 o Letter, con sovrapposizione e crocini per assemblarlo allineato."],
   ["La tua immagine resta tua", "La conversione avviene nel browser: nessun caricamento, nessun account, nessuna filigrana, nemmeno su un progetto di tatuaggio."]
  ]],
  "pdef": "Quattro passi dall'immagine allo stencil pronto da spruzzare o tagliare. Il passo più lungo a mano — trovare ogni isola e collegarla — è incluso.",
  "steps": [
   ["Carica e porta in bianco e nero", "Lascia il motivo, regola soglia e contrasto finché si legge netto. Inverti se lo stencil deve dipingere al contrario; pulisci le macchie e leviga i bordi a scalini.", "Una foto in luce forte su sfondo tranquillo batte ogni controllo."],
   ["La modalità come punto di partenza", "Scegli tatuaggio, spray o fai da te: ognuna parte con dettaglio e larghezza dei ponticelli sensati. Poi affina secondo il materiale.", "Per lo spray, meno dettaglio e ponticelli più larghi che per il tatuaggio."],
   ["Conta le isole, posiziona i ponticelli", "Leggi il contatore: isole prima e dopo. Regola la larghezza in mm secondo materiale e misura, o spegni i ponticelli se non servono. Ascolta gli avvisi sui ponticelli fini.", "Un ponticello che regge nel cartone può rompersi in una pellicola fine: scegli secondo il materiale."],
   ["Larghezza e download", "Indica la larghezza finale in cm, mm o pollici. SVG o DXF per plotter e laser, PNG come anteprima, o il PDF a fogli da stampare, assemblare e ritagliare.", "Sul PDF misura prima la barra da 50 mm: se è 50, tutto è in scala."]
  ],
  "cdef": "Il rapporto giudica lo stencil alla larghezza davvero ritagliata: un ponticello da 2 mm regge nel cartone e può rompersi in pellicola fine, e un dettaglio netto a 40 cm si chiude a 12 cm. Le soglie sono indicative per materiali comuni, non limiti rigidi.",
  "table": {
   "cap": "Avvisi del rapporto e cosa farne (indicativo, in misura finale)",
   "cols": ["Avviso", "Scatta quando", "Soluzione abituale"],
   "rows": [
    ["Isole senza ponticello", "Pezzi chiusi non sono collegati a nulla", "Attivare i ponticelli automatici o allargarli"],
    ["Ponticelli fini", "Un ponticello è molto stretto per materiale e misura", "Aumentare la larghezza in mm o ritagliare più grande"],
    ["Dettagli minuscoli", "Il dettaglio più piccolo è molto fine in misura finale", "Regolare la soglia, levigare di più o lavorare più grande"],
    ["Foto piatta", "Poco contrasto, sfondo affollato, il motivo si sfalda", "Luce più forte, sfondo tranquillo, poi riregolare il contrasto"],
    ["Scala del PDF sbagliata", "La barra di controllo non misura 50 mm", "Stampare al 100 per cento, non Adatta, e ripetere"]
   ]
  },
  "bars": {
   "title": "Larghezze finali comuni per uno stencil",
   "cap": "Indicativo, secondo la pratica comune, non una norma: decide la superficie — braccio, borsa, muro — misurala e inserisci la larghezza esatta.",
   "rows": [["Stencil per tatuaggio", 10], ["Borsa o maglietta", 20], ["Cuscino o cartello", 30], ["Piccolo quadro a muro", 45], ["Grande motivo a muro", 80]],
   "max": 80,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Isole e ponticelli: ciò che manca quando è tardi",
    "p": [
     "Ogni stencil è un foglio forato, e alcuni fori circondano interamente un pezzo di foglio: un'isola, come l'interno di una O o il riflesso di un occhio. Senza attacco cade al taglio e lì si dipinge una macchia invece di una forma. A mano se ne dimentica sempre una.",
     "Qui il rilevamento conta le isole prima e dopo i ponticelli automatici. Un ponticello è una striscia di materiale che collega l'isola al resto; la larghezza si regola in mm secondo cartone o pellicola, e si può spegnere se preferisci posizionarli tu. Il rapporto aggiunge dettaglio minimo e avviso sui ponticelli fini."
    ]
   },
   {
    "h": "Dalla foto allo stencil: la luce batte i controlli",
    "p": [
     "Nessuna IA scontorna la tua foto qui: niente rimozione dello sfondo né livelli di toni, solo un bianco e nero onesto di soglia e contrasto. Funziona molto bene se la foto collabora — luce forte e laterale, sfondo tranquillo, ombre nette — e si sfalda in macchie altrimenti.",
     "L'ordine che funziona: contrasto finché luci e ombre si separano, soglia finché il motivo regge, pulizia contro il rumore JPEG, levigatura contro i bordi a scalini. Invertire cambia cosa si dipinge; su motivo scuro è spesso il clic decisivo. L'HEIC va esportato prima in JPG o PNG."
    ]
   },
   {
    "h": "Tatuaggio, spray, fai da te: tre modalità, tre equilibri",
    "p": [
     "Le modalità sono punti di partenza: tatuaggio parte più fine, ponticelli stretti, perché si trasferisce sulla pelle senza dipingere attraverso; spray parte più grossolano, ponticelli larghi, perché la vernice si infila sotto i bordi fini; fai da te resta in mezzo, per carta e tessuto.",
     "Poi tutto resta manuale; decide il materiale: ponticelli da 2 mm reggono in pellicola da stencil e si ondulano in carta fine. Nel dubbio dipingi una prova in misura finale su uno scarto: cinque minuti che salvano un muro. Per il colore a livelli, lo <a href='/layered-svg-maker/'>strumento dei livelli</a>."
    ]
   },
   {
    "h": "Stencil grande, stampante piccola: il PDF a fogli",
    "p": [
     "Non ogni stencil richiede un plotter. Il PDF distribuisce il motivo in misura finale su fogli A4 o Letter, con sovrapposizione, crocini di registro, etichetta per pagina e barra di controllo da 50 mm. Stampare, assemblare, ritagliare: uno stencil a muro da 80 cm esce da una stampante normale.",
     "Due gesti decidono la scala: stampare al 100 per cento o Misura reale, mai Adatta, e misurare la barra col righello — 50 mm e tutto è giusto. La sovrapposizione dà superficie di incollaggio senza perdere linee: taglia il bordo bianco sul crocino e posa il foglio sul successivo."
    ]
   },
   {
    "h": "Misura reale in centimetri, e i file che escono",
    "p": [
     "La larghezza finale si inserisce in cm, mm o pollici e resta esatta in SVG, DXF e PDF. Per uno stencil conta più che altrove: un tatuaggio uscito 2 cm più grande non è una bozza, è un altro tatuaggio. Misura il posto e inserisci la misura, senza stirare dopo.",
     "L'SVG va a Cricut e laser, il DXF a Silhouette Studio Basic, il PNG fa da anteprima. Per Silhouette da immagini aiuta il <a href='/png-to-dxf-converter/'>convertitore da PNG a DXF</a>. E il rapporto, in misura finale, dice se il dettaglio più piccolo dipinge ancora o già si chiude."
    ]
   },
   {
    "h": "Problemi frequenti dello stencil",
    "p": ["Quasi tutti i difetti sono luce, soglia o larghezza dei ponticelli:"],
    "list": [
     "Pezzi che cadono al taglio: sono isole senza attacco. Attiva i ponticelli automatici e confronta il contatore prima e dopo.",
     "Il motivo si sfalda in macchie: poco contrasto o sfondo affollato. Foto nuova in luce forte su sfondo tranquillo, poi riregola soglia e pulizia.",
     "I ponticelli si rompono nel materiale: allarga in mm o prendi più rigido. L'avviso è indicativo; il materiale ha l'ultima parola.",
     "La vernice si infila sotto i bordi: premi lo stencil piatto, spruzza a velo da lontano invece di inondare, semplifica il dettaglio fine in piccola misura.",
     "Il PDF esce troppo piccolo: era attivo Adatta invece del 100 per cento. Misura la barra, correggi, ristampa.",
     "Mancano colore o grigi: questo stencil è a un solo livello, apposta. I toni vanno allo <a href='/layered-svg-maker/'>strumento dei livelli</a>, una scritta al <a href='/text-to-svg-converter/'>convertitore testo in SVG</a>."
    ]
   },
   {
    "h": "Privato per progettazione, e il posto degli altri strumenti",
    "p": [
     "Tutto avviene nel browser: l'immagine non viene mai caricata, senza account né filigrana su nessun file. Lo strumento è gratuito, limiti detti chiari: un livello invece di più toni, la soglia invece dello scontorno IA, niente HEIC.",
     "Una scritta come stencil comincia meglio come testo, nel <a href='/text-to-svg-converter/'>convertitore testo in SVG</a>. Vettorializzare e basta va al <a href='/'>convertitore principale</a>, il colore a livelli allo <a href='/layered-svg-maker/'>strumento dei livelli</a>. Lo stencil con ponticelli, qui."
    ]
   }
  ],
  "faq": [
   ["Cos'è un'isola e a cosa servono i ponticelli?", "Un'isola è un pezzo di materiale interamente circondato dalla zona ritagliata, come l'interno di una O. Senza un ponticello — una striscia che lo collega al resto — cade. Lo strumento rileva le isole e posiziona i ponticelli in automatico; la larghezza si regola in mm."],
   ["Posso spegnere i ponticelli?", "Sì, del tutto: se il motivo non ha isole, o se preferisci posizionarli nel software di taglio. Il contatore prima e dopo mostra cosa avrebbe fatto l'automatico."],
   ["Funziona senza plotter?", "Sì. Il PDF a fogli distribuisce lo stencil in misura finale su A4 o Letter, con sovrapposizione, crocini ed etichetta per pagina. Stampare, assemblare, ritagliare. La barra da 50 mm conferma la scala."],
   ["Quali immagini funzionano meglio?", "Motivi in luce forte, contrasto netto, sfondo tranquillo. Niente rimozione dello sfondo con IA: soglia e contrasto separano motivo e fondo, quindi una buona foto aiuta più di ogni controllo. L'HEIC non si legge; esportalo in JPG o PNG."],
   ["Che differenza tra tatuaggio, spray e fai da te?", "Punti di partenza di dettaglio e larghezza dei ponticelli: tatuaggio più fine, spray più grossolano con ponticelli larghi, fai da te in mezzo. Poi ogni controllo resta manuale."],
   ["Esistono stencil multicolore o multitono?", "No: questo è a un solo livello e un solo colore, apposta. Per un livello per vinile usa lo strumento dei livelli."],
   ["La mia immagine viene caricata da qualche parte?", "No. La conversione avviene interamente nel browser, senza account né filigrana. SVG, DXF, PNG e PDF nascono sul tuo computer."]
  ]
 }
};
