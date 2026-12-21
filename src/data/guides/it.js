// Pagine guida in italiano, scritte dall’intento di ricerca in italiano
// (non è una traduzione letterale di en.js). Stessa struttura e percorsi della versione inglese.
module.exports = {
  convert: {
    title: 'Convertire PNG in SVG senza un tracciamento confuso',
    desc: 'Vettorializza un PNG passo dopo passo: colori, morbidezza e dettaglio giusti per loghi, icone e disegni, evitando gli errori che rovinano il tracciato.',
    h1: 'Come vettorializzare un PNG ottenendo un SVG pulito',
    lead: 'Un PNG è una griglia di pixel; un SVG è un insieme di forme. Convertire significa tracciare quei pixel come tracciati vettoriali, e sono le impostazioni a decidere se il risultato è un logo impeccabile o mille macchie tremolanti. Ecco le scelte da fare, in ordine.',
    crumb: 'Convertire PNG in SVG',
    cta: { label: 'Apri il convertitore gratuito da PNG a SVG', path: '/' },
    sections: [
      { h: 'Prima di iniziare: il tuo PNG si può vettorializzare?', p: [
        'La grafica piatta si vettorializza benissimo: loghi, icone, disegni, firme e schemi con pochi colori pieni. Foto e sfumature morbide, invece, vengono male, perché un vettoriale conserva solo zone di colore piatto: la sfumatura di un cielo diventa bande visibili. Se la tua immagine è una foto e deve restare fotografica, tieni il PNG.',
        'Parti sempre dalla versione più grande che hai. Un logo da 2000 px offre al tracciatore bordi netti da seguire; lo stesso logo a 200 px lo costringe a indovinare dove passavano le curve, e quell’ipotesi si vede sotto forma di rigonfiamenti. Se il PNG ha un riquadro bianco intorno al disegno ed esiste una versione trasparente, usa quella: altrimenti anche lo sfondo verrà tracciato come una forma in più.',
      ] },
      { h: 'I cinque passaggi', list: [
        'Trascina il PNG nel convertitore (o incollalo con Ctrl+V). Non viene caricato nulla: il tracciamento avviene nel tuo browser.',
        'Scegli il preset adatto alla grafica: Logo per marchi piatti, Illustrazione per i cartoni, Linea per schizzi e firme, Foto per arte fotografica posterizzata.',
        'Imposta il numero di colori che l’immagine ha davvero. Un logo a due colori tracciato con 24 guadagna livelli di rumore; un cartone tracciato con 4 perde le ombreggiature.',
        'Regola la morbidezza finché gli angoli tornano: bassa mantiene gli angoli netti, alta arrotonda i gradini dei pixel. Muovi un cursore alla volta guardando l’anteprima in tempo reale.',
        'Confronta con zoom 200–400% usando la maniglia, controlla numero di nodi e peso del file, poi scarica l’SVG o copiane il codice.',
      ] },
      { h: 'Impostazioni per tipo di immagine', p: [
        'Questi valori vengono dai preset del convertitore. Usali come punto di partenza e rifinisci guardando l’anteprima: il numero giusto è quello in cui i bordi smettono di tremare e i piccoli dettagli sopravvivono.',
      ], table: { cap: 'Impostazioni iniziali consigliate per tipo di PNG', cols: ['Tipo di PNG', 'Preset', 'Colori', 'Dettaglio', 'Morbidezza', 'Rimuovi macchie'], rows: [
        ['Logo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Icona', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Illustrazione piatta', 'Illustrazione', '12–20', '75%', '45%', '8 px²'],
        ['Linea / schizzo', 'Linea (Mono)', '2 (inchiostro)', '85%', '35%', '4 px²'],
        ['Firma', 'Mono, soglia 160', '2 (inchiostro)', '85%', '55%', '3 px²'],
        ['Documento scansionato', 'Mono + Denoise 1.5', '2 (inchiostro)', '85%', '40%', '40 px²'],
        ['Fotografia', 'Foto', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'I quattro errori che rovinano un tracciato', list: [
        'Troppi colori. I bordi con antialiasing nascondono tonalità intermedie; chiedere 64 colori li trasforma in aloni intorno a ogni forma. Allinea il numero alla palette reale.',
        'Ammorbidire tutto. Una morbidezza alta scioglie gli angoli netti del logo e i tratti sottili delle lettere. Un logo di solito vuole 20–30%, non 80%.',
        'Ignorare le macchie. Polvere, rumore stile JPEG e grana della carta diventano centinaia di tracciati minuscoli che gonfiano il file e bloccano le macchine da taglio. Alza «Rimuovi macchie» finché spariscono, poi fermati: oltre, spariscono anche i puntini sulle i e i punti finali.',
        'Tracciare da un originale minuscolo. Ingrandire una favicon da 64 px non inventa dettaglio. Aspettati un risultato morbido, oppure ridisegna il marchio più grande prima di tracciare.',
      ] },
      { h: 'Controlla il risultato prima di scaricare', p: [
        'Ingrandisci e guarda tre punti: gli angoli (netti dove l’originale è netto), le curve (morbide, non sfaccettate) e i vuoti (l’interno di lettere come O, A ed e deve restare vuoto, non riempito). Poi dai un’occhiata ai numeri: un logo che richiede solo poche centinaia di nodi ma ne mostra diverse migliaia è sovra-tracciato — riduci dettaglio o colori e traccia di nuovo.',
        'Infine apri una volta l’SVG scaricato nello strumento che userai davvero — Figma, Illustrator, Inkscape, Cricut Design Space o il tuo sito. È lì che salta fuori una dimensione sbagliata o un rettangolo di sfondo nascosto, non nell’anteprima.',
      ] },
      { h: 'Quando non conviene convertire', p: [
        'Tieni il PNG per fotografie, screenshot con testo piccolo e immagini in cui le sfumature sono il soggetto. Converti quando la grafica è piatta e ti serve più grande, più nitida, modificabile per colore o tagliata da una macchina. Se non sai quale formato richiede il tuo progetto, il confronto PNG vs SVG qui sotto risolve il dubbio.',
      ] },
    ],
    faq: [
      ['Convertire un PNG in SVG migliora la qualità?', 'Non aggiunge dettaglio che non c’è mai stato, ma elimina la pixelizzazione: le forme tracciate scalano a qualsiasi dimensione senza sfocarsi. Un PNG grande e pulito dà un SVG pulito; uno piccolo e sfocato ne dà uno morbido ma semplificato.'],
      ['Perché il mio SVG pesa più del PNG?', 'Foto e sfumature richiedono molte forme, che possono superare un PNG ben compresso. Riduci i colori, abbassa il dettaglio, alza «Rimuovi macchie» o accetta che questa immagine resti un PNG.'],
      ['Il testo nel mio PNG resterà modificabile?', 'No. Le lettere vengono tracciate come contorni: scalano alla perfezione ma non sono più testo vivo. Riscrivi il testo importante nel tuo strumento di design se dovrai modificarlo in seguito.'],
      ['Posso convertire un PNG con sfondo trasparente?', 'Sì. I pixel trasparenti non diventano mai forme, quindi l’SVG conserva lo sfondo trasparente. Per uno sfondo bianco, attiva «Rimuovi sfondo» nel convertitore.'],
      ['È gratis? Il mio file viene caricato?', 'Il convertitore è gratuito, senza registrazione e senza filigrana, e il PNG viene tracciato interamente nel browser: il file non raggiunge mai un server.'],
    ],
    related: [
      ['PNG vs SVG: quale formato ti serve?', '/compare/png-vs-svg/'],
      ['Convertitore da logo a SVG', '/logo-to-svg-converter/'],
      ['Convertitore da immagine trasparente a SVG', '/transparent-image-to-svg-converter/'],
      ['Come ridurre i nodi di un SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG o SVG: quale formato scegliere davvero?',
    desc: 'PNG vs SVG a confronto: ridimensionamento, peso, trasparenza, modifica e taglio. Scopri quando vince ciascun formato e quando conviene convertire.',
    h1: 'PNG vs SVG: quale formato dovresti usare davvero?',
    lead: 'Nessuno dei due è «migliore» in assoluto. Il PNG conserva pixel ed è imbattibile per le fotografie; l’SVG conserva forme ed è imbattibile per loghi, icone e tutto ciò che deve cambiare dimensione. La scelta giusta dipende da cos’è l’immagine e da dove vivrà.',
    crumb: 'PNG vs SVG',
    cta: { label: 'Converti un PNG in SVG gratis', path: '/' },
    sections: [
      { h: 'La differenza in una frase', p: [
        'Un PNG è una griglia di pixel colorati a dimensione fissa: ingrandiscilo e i pixel si stirano in una sfocatura. Un SVG è un elenco di forme matematiche — linee, curve e riempimenti — che browser o stampante ridisegnano alla dimensione richiesta: nitido a 16 px come su un cartellone, con lo stesso file.',
      ] },
      { h: 'Fianco a fianco', table: { cap: 'PNG e SVG a confronto su ciò che decide i progetti veri', cols: ['Caratteristica', 'PNG (raster)', 'SVG (vettoriale)'], rows: [
        ['Ridimensionamento', 'Si sfoca o si pixellizza ingrandendo', 'Scala a qualsiasi dimensione senza perdita'],
        ['Peso del file', 'Cresce con pixel e dettaglio', 'Cresce con la complessità; minimo per grafica piatta'],
        ['Fotografie', 'Eccellente — milioni di colori, sfumature morbide', 'Scarso — le sfumature diventano bande piatte'],
        ['Loghi e icone', 'Serve una nuova esportazione per ogni dimensione', 'Un file per tutte le dimensioni, spesso pochi KB'],
        ['Trasparenza', 'Sì, canale alfa', 'Sì, lo spazio vuoto è semplicemente trasparente'],
        ['Modifica', 'Modificare i pixel in un editor raster', 'Modificare forme e colori in Figma, Illustrator, Inkscape'],
        ['Stili con CSS', 'Non possibile', 'Possibile con l’SVG incorporato nella pagina'],
        ['Animazione', 'Solo come APNG o sequenza di fotogrammi', 'Le forme si animano con CSS o JavaScript'],
        ['Macchine da taglio', 'La lama non ha un tracciato da seguire', 'I tracciati chiusi sono esattamente ciò che tagliano Cricut e laser'],
        ['Stampa e insegne', 'Richiede un originale ad alta risoluzione', 'Indipendente dalla risoluzione a qualsiasi dimensione di stampa'],
      ] } },
      { h: 'Quando vince il PNG', list: [
        'Fotografie e grafica dall’aspetto fotografico: sfumature, ombre e texture.',
        'Screenshot e immagini con testo piccolo che deve restare esatto al pixel.',
        'Dove l’SVG non viene accettato: molti social, client e-mail e software datati vogliono ancora PNG o JPG.',
        'Immagini complesse il cui tracciato SVG peserebbe più del PNG di partenza.',
      ] },
      { h: 'Quando vince l’SVG', list: [
        'Loghi, icone, illustrazioni e schemi — grafica piatta che compare in più dimensioni.',
        'Siti web: un file piccolo, nitido su schermi retina, ricolorabile con CSS.',
        'Stampa, insegne, merchandising e ricamo, dove la stessa grafica viene prodotta in molte dimensioni.',
        'Taglio e incisione: Cricut, Silhouette, laser e vinile richiedono tracciati vettoriali.',
      ] },
      { h: 'Il mito del peso del file', p: [
        '«L’SVG è sempre più leggero» è vero solo per la grafica piatta. Un logo semplice può pesare 3 KB in SVG e 80 KB come PNG grande. Traccia una fotografia, però, e l’SVG può arrivare a megabyte di tracciati minuscoli mentre il PNG resta a poche centinaia di kilobyte. A decidere è la complessità: le forme costano poco, i pixel anche — vince il formato di cui la tua immagine ha meno.',
      ] },
      { h: 'Decisione rapida', list: [
        'È una foto o è piena di sfumature? Tieni PNG (o JPG/WebP).',
        'È grafica piatta usata in più di una dimensione? Usa SVG.',
        'Una macchina deve tagliarla o inciderla? SVG, senza discussione.',
        'Hai solo un PNG di grafica piatta? Convertilo — il tracciamento ricostruisce le forme e la guida qui sotto mostra le impostazioni per tenerlo pulito.',
      ] },
    ],
    faq: [
      ['L’SVG ha una qualità migliore del PNG?', 'Per la grafica piatta, in pratica sì: non si pixellizza mai. Per le fotografie, il PNG conserva un dettaglio che un tracciato SVG appiattisce in bande. La qualità dipende dall’immagine, non solo dal formato.'],
      ['Posso trasformare un PNG in un vero SVG?', 'Sì, tracciandolo: il convertitore trova ogni zona di colore e la ridisegna come tracciati vettoriali. Rinominare un file .png in .svg non funziona — i pixel restano dentro.'],
      ['Quale pesa meno, PNG o SVG?', 'Loghi e icone piatti di solito pesano molto meno in SVG. Fotografie e illustrazioni dettagliate di solito pesano meno in PNG. Confronta entrambi i pesi prima di decidere.'],
      ['Browser e telefoni supportano l’SVG?', 'Ogni browser moderno mostra l’SVG, standard per icone e loghi web. Alcuni social e client e-mail lo rifiutano ancora: per quelli esporta un PNG.'],
      ['Il mio logo dovrebbe essere PNG o SVG?', 'Conserva l’originale in SVG per scalare dalla favicon all’insegna ed esporta copie PNG nelle dimensioni richieste dalle singole piattaforme.'],
    ],
    related: [
      ['Come convertire PNG in SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Convertitore da raster a vettoriale', '/raster-to-vector-converter/'],
      ['Convertitore da SVG a PNG', '/svg-to-png-converter/'],
      ['Come ridurre i nodi di un SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Ridurre i nodi di un SVG senza deformare il disegno',
    desc: 'Troppi nodi rendono l’SVG pesante, lento e rifiutato dalle macchine da taglio. Cinque modi per ridurli senza rovinare curve, angoli e dettagli fini.',
    h1: 'Come ridurre i nodi di un SVG senza rompere la forma',
    lead: 'Ogni punto di un tracciato è un nodo. Un logo pulito ne richiede poche centinaia; un tracciamento trascurato può produrne decine di migliaia, e il file diventa lento da renderizzare, faticoso da modificare e rifiutato dal software di taglio. Ecco come abbassare il conteggio in sicurezza.',
    crumb: 'Come ridurre i nodi di un SVG',
    cta: { label: 'Apri l’ottimizzatore SVG', path: '/svg-optimizer/' },
    sections: [
      { h: 'Perché il numero di nodi conta', p: [
        'I nodi sono i punti di ancoraggio di cui è fatto un tracciato. Il browser deve calcolarli tutti a ogni rendering, gli editor rallentano selezionandoli e Cricut Design Space rifiuta SVG con più di circa 5.000 tracciati. Il peso segue la stessa curva: ogni nodo sono numeri nel file, quindi dimezzare i nodi dimezza più o meno i dati dei tracciati.',
        'L’obiettivo non è il numero più piccolo possibile. Togline troppi e le curve diventano sfaccettate, gli angoli si arrotondano e i dettagli fini collassano. L’obiettivo è il minimo di nodi che resta identico alla dimensione in cui la grafica verrà usata.',
      ] },
      { h: 'Prima scopri dove sono i nodi', p: [
        'Apri il file in un visualizzatore o editor SVG e guarda i totali: tracciati, nodi e peso. Un singolo tracciato con 20.000 nodi indica un tracciamento troppo dettagliato. Centinaia di tracciati minuscoli indicano rumore da macchie. Decimali lunghissimi ovunque indicano precisione eccessiva. Ogni causa ha una cura diversa: fai la diagnosi prima di ottimizzare.',
      ] },
      { h: 'Cinque modi per ridurre i nodi, in ordine', list: [
        'Traccia di nuovo con meno colori e meno dettaglio. È la leva più grande per la grafica tracciata: ogni livello di colore e ogni gradino di dettaglio aggiunge tracciati. Un logo tracciato con 8 colori invece di 32 spesso perde la maggior parte dei nodi senza cambiamenti visibili.',
        'Alza «Rimuovi macchie» e morbidezza durante il tracciamento. Polvere e frange di antialiasing diventano tracciati minuscoli; eliminarli in fase di tracciamento è più pulito che cancellarli dopo.',
        'Semplifica i tracciati esistenti. La semplificazione (in Inkscape, Illustrator o un ottimizzatore) rimuove i nodi che cambiano appena la curva. Lavora su una copia e confronta con zoom 200%.',
        'Arrotonda la precisione dei numeri. Coordinate come 123.456789 non hanno significato visibile; due decimali bastano per lo schermo e quasi tutta la stampa. Il file si alleggerisce senza rimuovere un solo nodo.',
        'Elimina ciò che nessuno vede: livelli nascosti, gruppi vuoti, metadati dell’editor e forme completamente coperte da altre. Unire tracciati con lo stesso riempimento riduce anche il superfluo.',
      ] },
      { h: 'Ottimizzatore, compressore o minificatore?', table: { cap: 'Cosa fa ogni strumento di pulizia al tuo SVG', cols: ['Strumento', 'Rimuove nodi?', 'Arrotonda i numeri?', 'Ideale per'], rows: [
        ['Ottimizzatore SVG', 'Indirettamente, con la pulizia', 'Sì, in sicurezza', 'Pulizia quotidiana che lascia la grafica identica'],
        ['Compressore SVG', 'In modo aggressivo, perdendo precisione', 'Sì, a fondo', 'Il file più piccolo possibile per il web'],
        ['Minificatore SVG', 'No', 'Facoltativo', 'Rimozione senza perdita di spazi e commenti'],
        ['Tracciare di nuovo l’immagine sorgente', 'Sì, all’origine', 'Non applicabile', 'Tracciamenti troppo dettagliati fin dall’inizio'],
      ] } },
      { h: 'Verifica di non aver rotto nulla', p: [
        'Confronta prima e dopo fianco a fianco alla dimensione più grande in cui la grafica verrà usata, poi ancora ingrandendo sulla curva più stretta e sulla linea più sottile. Controlla i vuoti delle lettere, gli angoli netti e ogni punto in cui due forme si incontrano. Se verrà tagliata, conferma che i tracciati restino chiusi e che il conteggio rientri nel limite del software della macchina prima di sprecare materiale.',
      ] },
    ],
    faq: [
      ['Quanti nodi dovrebbe avere un SVG?', 'Un logo semplice: poche centinaia. Un’illustrazione dettagliata: poche migliaia. Decine di migliaia di solito significa che le impostazioni di tracciamento erano troppo dettagliate per la grafica.'],
      ['Ridurre i nodi riduce la qualità?', 'Solo oltre il punto in cui i nodi rimossi modellavano la curva. Fatto con cura, la grafica resta identica alle dimensioni normali — confronta sempre ingrandendo prima di sovrascrivere l’originale.'],
      ['Perché Cricut rifiuta il mio SVG?', 'Design Space ha un limite di tracciati (circa 5.000) e fatica con file molto complessi. Traccia di nuovo con meno colori e più rimozione macchie, o semplifica i tracciati, poi caricalo di nuovo.'],
      ['Meno nodi significa sempre un file più leggero?', 'Quasi sempre, perché ogni nodo è testo di coordinate nel file. Arrotondare la precisione alleggerisce ancora senza toccare la forma.'],
      ['Posso ridurre i nodi senza l’immagine originale?', 'Sì. Semplificazione dei tracciati e arrotondamento della precisione lavorano sull’SVG stesso. Tracciare di nuovo richiede l’immagine sorgente, ma di solito dà il risultato più pulito.'],
    ],
    related: [
      ['Ottimizzatore SVG', '/svg-optimizer/'],
      ['Compressore SVG', '/svg-compressor/'],
      ['Come convertire PNG in SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG vs SVG', '/compare/png-vs-svg/'],
    ],
  },
};
