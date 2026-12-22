// it content for bulk PNG to SVG — negozio Etsy e termovinile in serie, cm/mm, virgole decimali.
module.exports={
 "bulk-png-to-svg": {
  "lead": "Carica tutte le immagini di un ordine in una volta e convertile con un'unica impostazione condivisa. Leggi il rapporto di controllo file per file prima di scaricare, poi prendi un solo ZIP con una cartella per grafica: SVG piatto, SVG a livelli, DXF e ogni livello separato.",
  "desc": "PNG in SVG in serie gratis: tante immagini in una volta, impostazione condivisa, rapporto per file e ZIP con una cartella per grafica.",
  "def": "Convertire in serie significa applicare la stessa regola a un intero gruppo: numero di colori, levigatura dei contorni, rimozione dei puntini, livelli sovrapposti o a incastro e una sola larghezza finale per ogni grafica. Per chi vende magliette personalizzate o adesivi su Etsy, aprire ogni file uno alla volta per rimettere gli stessi valori è la parte più lenta della giornata. Qui le immagini arrivano insieme, il rapporto di controllo si legge prima del download e alla fine esce un unico ZIP ordinato.",
  "how": [
   ["Carica tutta la serie","PNG, JPG, WebP, GIF, BMP e AVIF in una sola selezione o trascinando i file. Un SVG finito nel gruppo viene scartato con la ragione scritta nel rapporto, senza fermare gli altri.","PNG · JPG · WebP · GIF · BMP · AVIF","pal"],
   ["Un'impostazione per tutto il gruppo","Colori da 2 a 12, levigatura, rimozione dei puntini, sovrapposto o a incastro, sfondo rimosso e segni di registro: la stessa impostazione vale per ogni grafica.","2–12 colori · sovrapposto · a incastro","compare:Sovrapposto|A incastro"],
   ["Controlla ogni file","Prima del download, una tabella mostra per ogni grafica stato, livelli, tracciati, nodi, elemento più piccolo in mm e avvisi. Anche i file scartati o falliti compaiono, con la loro ragione.","Rapporto di controllo · misure in mm","wire"],
   ["Un ZIP, una cartella per grafica","Nello ZIP ogni grafica ha la sua cartella: SVG piatto, SVG a livelli, DXF e SVG/DXF di ogni livello. I nomi originali restano quelli.","ZIP · SVG · DXF","file:SVG|serie"]
  ],
  "why": ["Perché non aprire più i file uno alla volta",[
   ["Il tempo si risparmia dove si perde","Venti nomi da stampare su maglietta o trenta adesivi del negozio: l'impostazione si decide una volta, i file di taglio escono insieme."],
   ["Gli errori si vedono prima del taglio","La grafica troppo fine o troppo carica salta fuori nel rapporto prima di sprecare termovinile o vinile."],
   ["Le grafiche dei clienti restano da te","Tutto avviene nel browser: nessun caricamento, nessuna registrazione, nessuna filigrana. Il file del cliente non lascia il tuo computer."]
  ]],
  "pdef": "Quattro passi: caricare le immagini, impostare una volta, leggere il rapporto, prendere lo ZIP. Il passo del rapporto è quello che conta di più, perché dice quale grafica taglierà pulita e quale va corretta prima.",
  "steps": [
   ["Seleziona o trascina le immagini","Metti tutto l'ordine in una volta. Per la prima prova, lancia la serie di esempio con tre grafiche e guarda come si presentano rapporto e ZIP.","Raggruppa le grafiche dello stesso tipo: tutti i nomi insieme, tutti i loghi insieme."],
   ["Imposta una volta per il gruppo","Colori, levigatura, puntini, sovrapposto o a incastro, sfondo rimosso, segni di registro, poi una sola larghezza finale in cm, mm o pollici per tutte le grafiche.","Nel termovinile resta basso con i colori: ogni colore in più è una pressata in più su ogni capo."],
   ["Leggi il rapporto di controllo","Stato, livelli, tracciati, nodi ed elemento più piccolo, riga per riga. Correggi a parte il file con l'avviso, oppure toglilo dal gruppo e rilancia.","Sotto 1,6 mm un elemento si spellicola male; sotto 0,8 mm un tratto si rompe quasi sempre."],
   ["Scarica lo ZIP","Una cartella per grafica, con il nome del file originale. Due file con lo stesso nome: il secondo prende -2 e la modifica è annotata in _report.txt dentro lo ZIP.","Tieni nomi originali chiari, per esempio il nome del cliente, per ritrovare ogni pezzo."]
  ],
  "cdef": "Tutto il gruppo condivide una sola larghezza finale, quindi sceglila in base al supporto: un nome sul petto di una maglietta e un adesivo di ringraziamento non hanno la stessa misura. I valori qui sotto sono indicazioni, da confrontare con il tuo tappetino e il tuo materiale.",
  "table": {
   "cap": "Larghezza condivisa e colori per tipo di ordine — indicazioni",
   "cols": ["Ordine","Larghezza condivisa, esempio","Colori","Da tenere d'occhio"],
   "rows": [
    ["Nomi su magliette personalizzate","20–25 cm","1–2","Il nome più lungo risulta il più basso: controllalo per primo"],
    ["Logo sul petto, squadra o negozio","9–11 cm","2–3","Nel termovinile troppi livelli sovrapposti irrigidiscono il tessuto"],
    ["Adesivi di ringraziamento Etsy","4–6 cm","2–4","Le scritte piccole fanno scattare presto l'avviso a 1,6 mm"],
    ["Body neonato con nome","10–13 cm","1–2","Lettere sottili sotto 0,8 mm: ispessiscile prima di rilanciare"],
    ["Etichette per barattoli e confezioni","4–5 cm","1–2","A incastro tiene un solo spessore sul vetro, senza scalini"]
   ]
  },
  "bars": {
   "title": "Quante grafiche in un gruppo, di solito",
   "cap": "Indicazioni, non limiti misurati: non c'è un tetto artificiale, ma un gruppo enorme pesa sulla memoria del browser. Ordini grandi si dividono meglio in due o tre gruppi.",
   "rows": [["Adesivi di ringraziamento",30],["Nomi per magliette",20],["Loghi di squadra",12],["Grafiche maglietta dettagliate",8],["Insegne e scritte grandi",4]],
   "max": 40,
   "unit": "grafiche"
  },
  "sections": [
   {
    "h": "Termovinile in serie: nomi, numeri e loghi che si ripetono",
    "p": [
     "Il termovinile vive di ripetizioni: venti nomi con lo stesso carattere, i numeri di una squadra, lo stesso logo per tre ordini diversi. Una larghezza finale condivisa fa sì che «Alessandro» e «Mia» occupino lo stesso spazio sulla maglietta, con solo l'altezza che cambia in base alla lunghezza della parola. È esattamente ciò che il cliente si aspetta quando mette i capi uno accanto all'altro.",
     "Per il termovinile il sovrapposto resta la scelta abituale, tenendo basso il numero di livelli perché il capo resti morbido. I segni di registro aiutano quando la stessa grafica si pressa venti volte: ogni livello cade nello stesso punto, senza misurare a occhio a ogni pezzo. Se una grafica merita uno sguardo livello per livello, aprila a parte nel <a href='/layered-svg-maker/'>creatore di SVG a livelli</a> e lascia che il resto della serie vada avanti qui."
    ]
   },
   {
    "h": "Negozio Etsy: ordini ripetuti senza riaprire ogni file",
    "p": [
     "Un piccolo negozio vende di rado una grafica sola. Il fine settimana porta quindici adesivi con nomi diversi, gli adesivi di ringraziamento con lo stesso logo e un ordine di shopper per un addio al nubilato. Il lavoro che rende è tagliare, pressare e imballare; quello perso è riaprire ogni immagine per rimettere gli stessi colori, la stessa larghezza e lo stesso modo di livelli.",
     "La serie ribalta la logica: l'impostazione si fa una volta, tutto il gruppo si converte e il rapporto segnala l'unico nome troppo fine prima che il materiale sia sul tappetino. La grafica singola che vuole valori suoi passa dal <a href='/'>convertitore semplice della home page</a>, senza rallentare le altre."
    ]
   },
   {
    "h": "Il rapporto di controllo: quale grafica taglierà pulita",
    "p": [
     "Dopo la conversione e prima dello ZIP, ogni file ha la sua riga: stato, numero di livelli, tracciati, nodi, misura dell'elemento più piccolo in mm ed eventuali avvisi. È lì che i tagli sbagliati si vedono ancora in tempo. Su trenta adesivi, un solo nome troppo fine chiede di correggere quel file, non di rifare la serie.",
     "Anche i file scartati o falliti compaiono nel rapporto, con la ragione scritta: un SVG, per esempio, viene scartato perché questo strumento converte immagini, non SVG già pronti."
    ],
    "table": {
     "cap": "Avvisi del rapporto e cosa fare di solito",
     "cols": ["Avviso","Quando compare","Cosa fare"],
     "rows": [
      ["Elemento troppo piccolo","Elemento più piccolo sotto 1,6 mm","Allarga la larghezza finale o togli quel dettaglio dalla grafica"],
      ["Tratto sottile","Tratto sotto 0,8 mm","Ispessiscilo: in spellicolamento si romperà, specie nel termovinile"],
      ["Troppi tracciati","Più di 5.000 tracciati","Riduci i colori o aumenta la levigatura; alcuni programmi rallentano"],
      ["Tracciato aperto","La forma non è chiusa","Chiudila nell'immagine di partenza e rilancia il gruppo"],
      ["Tracciato doppio","La stessa forma due volte","Pulisci il file sorgente, o la macchina taglierà due volte nello stesso punto"]
     ]
    }
   },
   {
    "h": "Un'impostazione condivisa: cosa significa e dove finisce",
    "p": [
     "Qui l'impostazione appartiene al gruppo, non al singolo file: colori da 2 a 12, levigatura, rimozione dei puntini, sovrapposto o a incastro, sfondo rimosso, segni di registro e larghezza finale valgono per tutte le grafiche allo stesso modo. È una scelta voluta: in una serie da negozio la regolarità è il prodotto, e una sola decisione prepara decine di file.",
     "In pratica, dividi il gruppo per tipo di lavoro. Nomi a un colore e un'illustrazione a otto colori insieme danno o nomi pieni di colori inutili o un'illustrazione appiattita. Due gruppi separati costano due minuti e il rapporto resta leggibile."
    ]
   },
   {
    "h": "Dentro lo ZIP: una cartella per grafica, niente da riordinare",
    "p": ["Lo ZIP si apre su una cartella per grafica, con il nome del file originale: il nome del cliente resta il nome della cartella e il confronto con l'ordine si fa senza aprire ogni file. In ogni cartella trovi:"],
    "list": [
     "SVG piatto, con tutti i colori in un unico file da mandare al programma di taglio.",
     "SVG a livelli, con un gruppo per colore di materiale.",
     "DXF, per i programmi che non aprono l'SVG, come Silhouette Studio Basic.",
     "SVG e DXF di ogni livello preso da solo, per tagliare un colore alla volta.",
     "_report.txt, il riepilogo del gruppo, con i nomi cambiati quando due file si chiamavano uguali: il secondo prende -2."
    ]
   },
   {
    "h": "Formati accettati, file scartati e serie di esempio",
    "p": [
     "PNG, JPG, WebP, GIF, BMP e AVIF passano. I clienti mandano spesso un JPG salvato da un messaggio o da una schermata: si converte, con contorni meno netti di un PNG, ed è per quei gruppi che conviene tenere attiva la rimozione dei puntini. Un SVG finito nel gruppo per errore viene scartato con la ragione nel rapporto e il resto della serie continua.",
     "Per provare senza rischiare un ordine, lancia la serie di esempio con tre grafiche: vedi la forma del rapporto, gli avvisi e l'organizzazione dello ZIP prima di metterci i tuoi file veri. Per i passi verso la macchina guarda <a href='/png-to-svg-for-cricut/'>PNG in SVG per Cricut</a>; se ti serve solo il DXF, il <a href='/png-to-dxf-converter/'>convertitore PNG in DXF</a> va dritto al punto."
    ]
   },
   {
    "h": "Quanto grande può essere il gruppo",
    "p": [
     "Non c'è un tetto artificiale del tipo «massimo tot file», né registrazione, né filigrana. Però tutto il lavoro avviene nel tuo browser: un gruppo enorme, centinaia di immagini grandi in una volta, pesa sulla memoria del browser e può rallentare o chiudere la pagina. Il limite è della macchina, non una regola dello strumento.",
     "Il ritmo che funziona in negozio: gruppi da venti a trenta grafiche, divisi per tipo di ordine, rapporto letto ogni volta, ZIP archiviato, poi il gruppo successivo. I nomi restano puliti e un file difettoso non blocca mai l'intera giornata."
    ]
   }
  ],
  "faq": [
   ["Posso impostare ogni grafica in modo diverso nello stesso gruppo?","No, l'impostazione è condivisa da tutto il gruppo: colori, larghezza e modo di livelli sono uguali per ogni grafica. Separa i tipi di lavoro in gruppi distinti e fai passare la grafica eccezionale dal convertitore semplice."],
   ["Le grafiche dei clienti vengono caricate da qualche parte?","No. La conversione avviene interamente nel tuo browser, senza caricamento, registrazione o filigrana. I file dei clienti non lasciano il tuo computer."],
   ["Cosa succede se nel gruppo finisce un SVG?","Viene scartato con la ragione scritta nel rapporto e gli altri file si convertono normalmente. Questo strumento trasforma immagini in SVG; per separare un SVG esistente in livelli usa il creatore di SVG a livelli."],
   ["Due file hanno lo stesso nome: che fine fa il secondo?","Prende -2 in fondo al nome per non sovrascrivere il primo, e la rinomina è annotata in _report.txt dentro lo ZIP."],
   ["L'avviso a 1,6 mm cosa vuol dire in pratica?","L'elemento più piccolo della grafica misura meno di 1,6 mm alla larghezza finale. In spellicolamento un pezzo così piccolo si strappa o si perde: allarga la grafica o togli quel dettaglio, poi rilancia."],
   ["Sovrapposto o a incastro per il termovinile?","Sovrapposto per il termovinile, con pochi livelli perché il capo resti morbido. L'a incastro serve più per il vinile su vetro o carrozzeria, dove deve restare un solo spessore piatto."],
   ["Quanti file posso caricare in una volta?","Nessun tetto artificiale, ma il lavoro avviene nella memoria del browser. Un gruppo gigantesco può rallentare la pagina; gruppi da venti a trenta grafiche restano il ritmo sicuro."]
  ]
 }
};
