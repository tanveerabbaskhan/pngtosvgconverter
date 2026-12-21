module.exports={
"layered-svg-maker":{
lead:"Trasforma un'immagine piatta in un SVG a livelli, un livello di taglio per colore, oppure separa un SVG che hai già in livelli puliti. Imposta la larghezza esatta in cm o mm, scegli sovrapposto o a incastro e scarica ogni livello in SVG o DXF.",
desc:"Crea SVG a livelli gratis: separa immagine o SVG per colori, sovrapposto o a incastro, misura esatta in cm, SVG e DXF per livello.",
def:"Un SVG a livelli conserva la grafica come gruppi di tracciati separati, un gruppo per ogni colore di materiale da tagliare. Ogni colore va sul suo foglio di vinile, vinile termoadesivo o cartoncino, partendo dal livello sotto. Qui ci sono due strade: vettorializzare un'immagine piatta per zone di colore o separare i tracciati già dentro un SVG.",
how:[
["Raggruppa l'immagine per colore","L'immagine viene ridotta ai colori del cursore, da 2 a 12, e ogni zona diventa il suo livello. Meno colori, taglio e spellicolamento più puliti.","Riduzione colore · vettorializzazione","pal"],
["Separa un SVG che hai già","In un SVG esistente i tracciati si separano per colore di riempimento e gruppo: un livello per colore, senza rivettorializzare.","Tracciati SVG · per colore/gruppo","wire"],
["Decidi la sovrapposizione","Sovrapposto tiene ogni livello intero, con i colori sopra posati su quello sotto. A incastro ritaglia la forma sopra dal livello inferiore: fianco a fianco, un solo spessore.","Sovrapposto · a incastro","compare:Stacked|Knockout"],
["Misura ed esporta per livello","Larghezza in cm o mm, segni di registro se servono, poi SVG completo, livelli singoli o ZIP per livelli.","cm · mm · ZIP","file:SVG|layered"]],
why:["Perché preparare i livelli qui e non nel programma di taglio",[
["Due punti di partenza","Vettorializza un'immagine o separa un SVG scaricato, nello stesso posto."],
["Un file tuo, senza vincoli","SVG e DXF per livello, senza livelli chiusi in una sola app: Cricut, Silhouette, Brother o laser."],
["I problemi si vedono prima","Conteggio di tracciati e nodi rivela un colore troppo dettagliato prima di sprecare vinile."]]],
pdef:"Quattro passi, dall'immagine piatta o dall'SVG aggrovigliato ai livelli in ordine di taglio. Contano soprattutto numero di colori e sovrapposto o a incastro.",
steps:[
["Aggiungi immagine o SVG","Un'immagine da vettorializzare o un SVG da separare per colore e gruppo. Niente file? Carica l'immagine di esempio.","Grafica piatta e netta dà livelli migliori di una foto dettagliata."],
["Colori e pulizia","Scegli da 2 a 12 colori, attiva rimuovi sfondo perché non si tagli come rettangolo e nascondi livelli per vedere sotto.","Parti basso: quasi ogni vinile funziona con 2-5 colori."],
["Sovrapposizione e misura","Sovrapposto o a incastro, larghezza in cm o mm e segni di registro se l'allineamento preoccupa.","Controlla la larghezza sul tuo tappetino nella tabella sotto."],
["Scarica i livelli","SVG completo, SVG o DXF per livello, o lo ZIP con entrambi. Più grafiche? Lavoro in serie in un solo ZIP.","Silhouette Studio Basic non apre SVG: lì usa il DXF."]],
cdef:"La larghezza decide se sta sul tappetino e la misura finale su maglietta o tumbler. I massimi sotto lasciano un piccolo margine; trattali come guida e confermali sul tuo tappetino.",
table:{cap:"Tappetini e larghezza massima pratica (guida: controlla il tuo)",cols:["Tappetino","Misura del tappetino","Larghezza massima pratica","Uso tipico"],rows:[
["Cricut Joy","11,4 × 16,5 cm","Circa 10,8 cm","Etichette, piccoli adesivi, biglietti"],
["Cricut Joy Xtra","21,6 × 30,5 cm","Circa 21 cm","Adesivi e piccole grafiche per maglietta"],
["Explore / Maker","30,5 × 30,5 cm","Circa 29,2 cm","Magliette, insegne, shadow box"],
["Explore / Maker lungo","30,5 × 61 cm","Circa 29,2 cm di larghezza, più lungo che alto","Striscioni e adesivi allungati"]]},
bars:{title:"Livelli tipici per tipo di progetto",cap:"Guida, non limite misurato: quasi ogni grafica sta ben sotto il massimo di 12 colori, e meno livelli si spellicolano e allineano meglio.",rows:[["Logo semplice",2],["Adesivo per tumbler",3],["Grafica termoadesiva maglietta",4],["Shadow box in cartoncino",5],["Clipart dettagliata",8]],max:12,unit:"livelli"},
sections:[
{h:"Due ingressi: vettorializzare un'immagine o separare un SVG",p:[
"Quasi ogni strumento a livelli accetta solo un'immagine e ti lascia a piedi quando un SVG scaricato arriva come centinaia di pezzetti in colori quasi identici. Qui entrambi gli ingressi finiscono nella stessa lista. L'immagine viene vettorializzata zona per zona; l'SVG non viene ritracciato: i tracciati si raggruppano per colore e gruppo, bordi intatti.",
"La seconda strada è la riparazione: 23 tonalità di rosso diventano un livello abbassando il numero di colori, e conteggi di tracciati e nodi mostrano quale colore porta il dettaglio. Il piatto vettorializza meglio: <a href='/clipart-to-svg-converter/'>clipart</a> e <a href='/logo-to-svg-converter/'>loghi</a> semplici danno livelli più puliti delle foto, dove le sfumature forzano confini inventati."]},
{h:"Sovrapposto o a incastro? Decide il materiale",p:["Sovrapposto: ogni livello intero, colori sopra pressati o incollati sul livello completo sotto. A incastro: la forma sopra viene ritagliata dal livello inferiore, ogni colore tocca la superficie, un solo spessore totale."],
table:{cap:"Sovrapposto o a incastro per materiale (guida generale)",cols:["Materiale / progetto","Di solito","Perché"],rows:[
["Vinile termoadesivo (HTV) su maglietta","Sovrapposto","I livelli si pressano uno sull'altro; pochi, perché la grafica resti flessibile."],
["Adesivo in vinile","A incastro","Un solo spessore sta più piatto su vetro, tumbler e auto, senza gradino."],
["Cartoncino, shadow box","Sovrapposto","Ogni foglio è un livello intero; la profondità nasce dalla distanza tra fogli."],
["Infusible Ink","A incastro","I colori devono toccare il supporto; la sovrapposizione blocca il trasferimento."]]}},
{h:"Segni di registro: allineare senza indovinare",p:[
"Il vinile a livelli fallisce nell'allineamento, non nel taglio. I segni di registro mettono quadratini nella stessa posizione su ogni livello: taglia ogni colore con i suoi, allineali sotto la pellicola transfer e toglili per ultimi, mentre spellicoli l'eccesso. Stanno in ogni file per livello, SVG e DXF, e fanno da controllo scala: misura un quadratino dopo l'importazione; se la misura nota è sbagliata, l'importazione ha riscalato la grafica. Un colore sbagliato si corregge nel <a href='/svg-color-changer/'>cambia colori SVG</a> senza rifare i livelli."]},
{h:"Serie: magliette di squadra e ordini ripetuti in un ZIP",p:[
"Per una maglietta va bene; per dodici fa male. La modalità in serie applica stesso numero di colori, sovrapposizione, larghezza e unità a più immagini e restituisce un solo ZIP, una cartella per grafica con SVG e DXF per livello. Controlla prima la grafica più dettagliata, la peggiore da spellicolare, e ricorda che una larghezza comune dà altezze diverse a nomi lunghi e corti. Per caricare in Design Space, vedi <a href='/png-to-svg-for-cricut/'>PNG in SVG per Cricut</a>."]},
{h:"Problemi comuni dei file a livelli",p:["Quasi ogni problema di livelli ha poche cause:"],list:[
"Livelli fusi in un colore: appiattiti all'importazione o due riempimenti quasi identici. Separa i gruppi dopo il caricamento; se fonde ancora, abbassa i colori.",
"Rettangolo bianco tagliato intorno: lo sfondo è diventato un livello. Attiva rimuovi sfondo e nascondi livelli finché nessuno copre tutta la grafica. Così si pulisce anche il bianco chiuso in O, A e R.",
"Importazione enorme o minuscola: larghezza in un'unità, letta in un'altra, spesso mm come pollici. Reinserisci con l'unità giusta e verifica con i quadratini di registro.",
"Troppi tracciati o file rifiutato: una vettorializzazione dettagliata supera il limite di circa 5.000 tracciati di Design Space. Abbassa colori, semplifica o carica livello per livello.",
"Un livello è solo puntini: l'antialiasing ha creato un colore quasi doppione. Abbassa di un colore o nascondi quel livello."]},
{h:"Vendere ciò che fai e usare i file ovunque",p:[
"I file creati qui dalla tua grafica sono tuoi, anche su prodotti in vendita; nessun piano a pagamento sblocca l'uso commerciale. Questo copre il file, non il disegno dentro: vettorializzare il personaggio di un altro non lo rende tuo. Usa disegni tuoi, comprati con licenza commerciale o di pubblico dominio. Con SVG e DXF per livello, uno ZIP serve oggi su Cricut e domani su Silhouette o laser; in Studio Basic, che non apre SVG, porta il DXF. Solo DXF un colore? Il <a href='/png-to-dxf-converter/'>convertitore PNG in DXF</a> è più breve."]}],
faq:[
["Un SVG può davvero avere livelli? Design Space li tiene separati?","Sì: un gruppo con nome per colore, livello sotto per primo. Design Space li tiene separati se separi i gruppi invece di appiattire; ogni gruppo prende il suo colore di materiale."],
["Quanti colori per vinile e termoadesivo?","Vinile adesivo: 2-5 colori coprono quasi ogni adesivo. Termoadesivo: 2-4 livelli sovrapposti, perché ognuno aggiunge rigidità e una pressata. Dodici va bene per cartoncino, ma è più spellicolamento."],
["Perché escono più colori di quanti ne ha l'immagine?","I bordi sfumati, soprattutto nei JPG, sembrano colori extra al vettorializzatore. Abbassa il cursore e si piegano nel colore vero più vicino."],
["Sovrapposto o a incastro per termoadesivo, adesivo auto e cartoncino?","Il termoadesivo si sovrappone. Adesivi auto e tumbler a incastro, piatti e sottili. Cartoncino e shadow box si sovrappongono per natura."],
["Perché lo sfondo si taglia come rettangolo?","È stato vettorializzato come livello proprio. Attiva rimuovi sfondo e nascondi livelli finché non resta nessun rettangolo a piena misura."],
["Silhouette Studio Basic non apre il mio SVG. E ora?","Usa il DXF: ogni livello si scarica in entrambi i formati e Basic apre DXF. Misura un quadratino di registro dopo l'importazione per confermare la larghezza."],
["Posso separare un SVG esistente o convertire in serie?","Entrambi. Gli SVG esistenti si separano per colore e gruppo, senza ritracciare. Più immagini condividono un'impostazione in serie e tornano in un solo ZIP."]]
},
"png-to-svg-for-cricut":{
lead:"Converti PNG, JPG o WebP in un SVG a livelli alla misura della tua Cricut, con controllo di spellicolamento alla misura finale di taglio prima di sprecare vinile per scoprirlo.",
desc:"PNG in SVG per Cricut gratis: 2-8 livelli di colore, larghezza esatta, controllo spellicolamento, SVG, DXF e ZIP per livelli per Design Space.",
def:"Un convertitore PNG in SVG per Cricut vettorializza grafica piatta in veri tracciati di taglio, un livello per colore, alla larghezza che taglierai davvero. È la differenza tra un'immagine che Design Space può solo stampare e un file che può mandare alla lama.",
how:[
["Vettorializza i colori in livelli","L'immagine viene ridotta a 2–8 colori piatti, ognuno tracciato in contorni chiusi: un livello, un tappetino di materiale.","Riduzione colore · tracciato per colore","pal"],
["Sovrapponi o incastra","I livelli sovrapposti poggiano su una base piena e perdonano l'allineamento. Quelli a incastro combaciano bordo a bordo, per intarsi e Infusible Ink.","Sovrapposto · a incastro","vec"],
["Misura per la tua macchina","Larghezza di taglio in cm o mm, scelta Joy, Explore, Maker o massimo personalizzato, e il file si apre a misura di taglio.","Larghezza di taglio · modello macchina","wire"],
["Controlla lo spellicolamento","A misura finale segnala pezzetti, linee sottili e vuoti stretti, e avvisa se i tracciati sono troppi.","Controllo spellicolamento a misura reale","compare:Before|After"]],
why:["Perché un file di taglio non è un SVG come gli altri",[
["Un livello = un tappetino","Design Space taglia un colore alla volta; livelli separati lasciano caricare ogni colore di materiale a turno."],
["La misura cambia tutto","Un dettaglio che si spellicola a 25 cm può strapparsi a 8 cm. Controllarlo alla tua vera larghezza lo becca prima."],
["Tracciati, non pixel","Un PNG impacchettato in un SVG si stampa ancora come foto. La lama segue tracciati; i buchi di O e A restano buchi."]]],
pdef:"Imposta la misura prima di giudicare il dettaglio: il controllo di spellicolamento vale solo a misura finale.",
steps:[
["Aggiungi la tua immagine","Lascia PNG, JPG o WebP, o prova prima l'esempio. Grafica piatta e netta vettorializza più pulita.","Parti dalla versione più grande e pulita che hai."],
["Colori e stile livello","2-8 colori, sovrapposto per allineare facile o a incastro per combaciare esatto. Un livello dovrebbe valere un colore di materiale.","Meno colori si spellicolano quasi sempre meglio."],
["Larghezza e macchina","Larghezza finale in cm o mm, scegli la macchina e correggi ciò che gli avvisi di spellicolamento nominano.","Se avvisa, taglia più grande o semplifica; non affidarti alla fortuna."],
["Scarica e carica","SVG a livelli, DXF o ZIP per livelli. Segni di registro facoltativi.","Tieni l'SVG raggruppato al caricamento."]],
cdef:"Le misure dei tappetini sono quelle pubblicate da Cricut; il resto è impostazione di partenza: taglio di prova su scarto prima.",
table:{cap:"Impostazioni di partenza per grafica, materiale e macchina",cols:["Tipo di grafica","Materiale","Macchina","Parti da"],rows:[
["Adesivo logo o clipart","Vinile adesivo","Explore / Maker, tappetino 30,5 × 30,5 cm","2–4 colori, sovrapposto, larghezza fino a 29,2 cm"],
["Grafica maglietta","Vinile termoadesivo (HTV)","Explore / Maker, tappetino 30,5 × 30,5 cm","2–4 colori, sovrapposto, specchia su ogni tappetino"],
["Etichette e biglietti piccoli","Vinile adesivo / cartoncino","Joy, tappetino 11,4 × 16,5 cm","2–3 colori, larghezza dentro il tappetino da 11,4 cm"],
["Carta a livelli","Cartoncino","Explore / Maker, tappetino 30,5 × 30,5 o 30,5 × 61 cm","3–6 colori, sovrapposto, segni di registro attivi"],
["Grafica tazza o sottobicchiere","Infusible Ink","Explore / Maker","2–4 colori, a incastro, specchia, senza sovrapposizioni"],
["Stencil","Vinile stencil / Mylar","Qualsiasi, a misura del supporto","2 colori, a incastro, ponti larghi"]]},
bars:{title:"Livelli tipici per progetto",cap:"Più livelli vuol dire più tappetini, più spellicolamento e più disallineamento.",rows:[["Stencil o silhouette",2],["Adesivo in vinile",3],["Grafica termoadesiva maglietta",4],["Cartoncino a livelli",6]],max:8,unit:"livelli"},
sections:[
{h:"File di taglio o Stampa e taglia? Decidi prima di vettorializzare",p:[
"Vettorializza quando la grafica è forme piatte da tagliare in vinile, termoadesivo, cartoncino o materiale stencil. Scegli Stampa e taglia (Print Then Cut) per sfumature, ombre o foto, come un adesivo acquerello: Design Space stampa, legge i segni di registro e ritaglia il contorno. Vettorializzare quello in 2–8 colori butta ciò che lo rende bello, e l'area stampabile è più piccola del foglio perché i segni del sensore prendono spazio: segui l'avviso misura di Design Space per la tua carta.",
"Il test: se sai nominare ogni colore e compreresti un foglio di ciascuno, vettorializza; altrimenti stampa. Una grafica nera semplice forse ha bisogno solo del <a href='/black-and-white-image-to-svg-converter/'>convertitore immagine bianco e nero in SVG</a>, e la clipart piatta spesso vettorializza bene con il <a href='/clipart-to-svg-converter/'>convertitore clipart in SVG</a>."]},
{h:"Dal download al taglio: il percorso in Design Space",p:[
"In Design Space: Carica (Upload) → Carica immagine → scegli l'SVG a livelli → Inserisci. Controlla i livelli: uno per colore, ancora raggruppati; separare i gruppi troppo presto è così che i livelli si spostano. Il file porta la tua larghezza di taglio, ma confermala sulla tela.",
"Clicca Make It (crea): Design Space separa i tappetini per colore. Controlla che la misura materiale di ogni tappetino corrisponda al foglio e attiva lo specchio (Mirror) per termoadesivo e Infusible Ink, tagliati supporto in giù: la grafica deve uscire invertita per leggersi giusta una volta pressata. Lo specchio è per tappetino e può attivarsi da solo secondo il materiale: guarda comunque. Poi impostazione del materiale vero e taglio di prova su scarto."],
list:["Carica → Carica immagine → SVG a livelli → Inserisci.","Livelli: uno per colore, ancora raggruppati; conferma larghezza finale.","Make It → controlla ogni tappetino e misura materiale.","Specchio attivo per termoadesivo e Infusible Ink, su ogni tappetino.","Impostazione materiale vera, prova, poi taglio."]},
{h:"Spellicolamento: controllato alla tua misura finale",p:[
"Spellicolare, togliere tutto ciò che non è la tua grafica, è dove i file di taglio muoiono, e se il dettaglio si strappa dipende dalla misura finale. Il controllo è quindi alla tua larghezza di taglio, non a una predefinita. I pezzetti salgono con lo scarto: toglili, uniscili o taglia più grande. Le linee sottili si strappano spellicolando: ispessisci, togli un colore o aumenta la larghezza. I vuoti stretti intrappolano lo scarto: allarga o semplifica. Un pezzo di circa 1 mm o meno a misura finale merita sospetto sul vinile: un avviso invita a provare, non è una sentenza.",
"Troppi tracciati avvisa anche: vettorializzazione dettagliata rallenta Design Space e il caricamento può fallire. Meno colori aiuta; vedi <a href='/guides/how-to-reduce-svg-nodes/'>ridurre i nodi di un SVG</a>."]},
{h:"Problemi classici: gli errori che tutti fanno una volta",p:["Quasi tutto è file, misura o un interruttore dimenticato: controlla prima della lama."],list:[
"Stampa invece di tagliare: l'SVG contiene una foto, non tracciati. Rivettorializza qui e metti l'operazione su Taglia.",
"Linee doppie: un contorno intorno a un riempimento ha tracciato entrambi i bordi. Semplifica, abbassa colori o elimina il livello doppione.",
"Pezzetti ovunque: sorgente rumorosa o taglio troppo piccolo. Immagine più pulita, meno colori, rileggi gli avvisi.",
"Buchi di O, A ed e tappati: contatori troppo piccoli o interni tenuti come livello. Taglia più grande, lettere più grassette, interni trasparenti.",
"Vuoti tra livelli: l'incastro combacia esatto e ogni spostamento mostra lo sfondo. Sovrapposto o segni di registro.",
"Troppi tracciati: abbassa colori e dettaglio, togli i puntini.",
"Termoadesivo al contrario: lo specchio era spento su quel tappetino. Controlla ogni tappetino e ritaglia.",
"Troppo largo: tappetino 30,5 × 30,5 cm taglia al massimo 29,2 cm di larghezza; quello Joy è 11,4 cm. Riduci o imposta il modello."]},
{h:"Note per materiale: vinile, termoadesivo, cartoncino, Infusible Ink, stencil",p:[
"Il vinile adesivo è il materiale tranquillo: sovrapposto, senza specchio, pellicola transfer per posare. Il termoadesivo si taglia supporto in giù e specchiato; tieni le grafiche maglietta leggere, i livelli aggiungono spessore. Il cartoncino adora sovrapposto e segni di registro, e punisce i ponti sottili. Infusible Ink vuole incastro, specchio e zero sovrapposizioni: il colore del foglio non è il colore trasferito. Gli stencil vogliono ponti larghi. Per separare colori oltre un progetto, il <a href='/layered-svg-maker/'>creatore SVG a livelli</a> fa gli stessi livelli per qualsiasi plotter da taglio o laser."],
table:{cap:"Punti di partenza per materiale (conferma con una prova)",cols:["Materiale","Livelli","Specchio","Attenzione a"],rows:[
["Vinile adesivo","Sovrapposto","No","Pezzetti che salgono con lo scarto"],
["Vinile termoadesivo (HTV)","Sovrapposto, pochi colori","Sì, ogni tappetino","Pile spesse e testo al contrario"],
["Cartoncino","Sovrapposto + segni di registro","No","Ponti sottili che si strappano"],
["Infusible Ink","A incastro, senza sovrapposizioni","Sì","Vuoti che mostrano il supporto"],
["Vinile stencil","A incastro, ponti larghi","Dipende dall'uso","Centri lettera che cadono"]]}},
{h:"Sovrapposto, incastro e segni di registro",p:[
"Il sovrapposto ha una base piena sotto che nasconde piccoli difetti di allineamento: giusto per vinile, termoadesivo e carta. L'incastro condivide bordi esatti: più sottile e necessario quando la sovrapposizione si vedrebbe o bloccherebbe il trasferimento (Infusible Ink, intarsi), ma senza base che perdoni uno spostamento. I segni di registro stanno fuori grafica su ogni livello: taglia con ogni colore, allinea su di loro, spellicolali per ultimi. Se il tuo programma preferisce DXF (Silhouette Studio Basic), scaricalo qui o usa il <a href='/png-to-dxf-converter/'>convertitore PNG in DXF</a>; lo ZIP per livelli serve a tagliare ogni colore come lavoro separato."]},
{h:"Misure macchina senza indovinare",p:[
"Explore e Maker usano tappetini 30,5 × 30,5 cm e 30,5 × 61 cm; Cricut indica area di taglio massima 29,2 × 29,2 cm sul tappetino 30,5 × 30,5 cm. I tappetini Joy e Joy 2 sono 11,4 × 16,5 cm e 11,4 × 30,5 cm: una grafica pensata per Explore non sta su una Joy. Scegli il modello e lo strumento avvisa prima che tu scarichi una larghezza intagliabile. La lunghezza è flessibile (tappetino 30,5 × 61 cm o Smart Materials senza tappetino dove supportati); la larghezza è il limite duro. Troppo largo? Taglia in sezioni, separando in un vuoto naturale, mai in un volto o una parola."]}],
faq:[
["Perché Design Space tratta il mio SVG come immagine da stampare?","Contiene una foto, non tracciati, o l'operazione è Stampa e taglia. Questo strumento produce tracciati: controlla che l'operazione sia Taglia."],
["Quanti colori scelgo?","I meno che si leggano ancora come la grafica: da due a quattro per quasi ogni adesivo e maglietta. Ogni colore in più è un tappetino e uno spellicolamento in più."],
["Livelli sovrapposti o a incastro?","Sovrapposti per vinile, termoadesivo e cartoncino. A incastro per Infusible Ink, intarsi e stencil."],
["A che misura si aprirà l'SVG in Design Space?","Alla larghezza di taglio impostata; conferma sulla tela. Tappetino 30,5 × 30,5 cm taglia al massimo 29,2 cm di larghezza."],
["Devo specchiare la grafica?","Solo termoadesivo e Infusible Ink, su ogni tappetino. Vinile adesivo e cartoncino non si specchiano."],
["Posso prendere DXF o ZIP per livelli?","Sì: DXF per Silhouette Studio Basic e simili; ZIP per un file per colore."],
["Quali immagini danno cattivi file di taglio?","Foto, sfumature, ombre e testo minuscolo. Piatto e netto taglia meglio; il resto si stampa."]]
},
"svg-to-dxf-converter":{
lead:"Converti SVG in DXF alla larghezza esatta che inserisci, in millimetri o centimetri, livelli tenuti per colore o gruppo e controllo prima del taglio. Senza account, senza caricamento: la conversione gira nel browser.",
desc:"Convertire SVG in DXF gratis online: misura esatta in mm, DPI 96/72/90, livelli per colore, serie ZIP e controllo per Silhouette e LightBurn.",
def:"Convertire un SVG in DXF vuol dire riscrivere contorni vettoriali come polilinee DXF per programmi di taglio, laser e CAD. La parte dura è la scala: un SVG spesso non dichiara unità, mentre un plotter da taglio ha bisogno di una vera larghezza fisica, in millimetri, non in pixel di schermo.",
how:[
["Leggi la geometria SVG","Tracciati, forme, gruppi e trasformazioni si leggono come contorni. Gli elementi <use> diventano copie vere a ogni posizione.","DOMParser · trasformazioni · <use>","code:<svg>|<path>"],
["Imposta una vera misura fisica","Inserisci larghezza esatta in mm o cm, o tieni la misura salvata. File senza unità? Scegli il DPI di origine: 96, 72 o 90.","Larghezza mm/cm · DPI 96/72/90","vec"],
["Appiattisci curve, tieni livelli","Le curve diventano brevi segmenti dritti che seguono la curva da vicino. Colori e gruppi restano livelli DXF separati.","Polilinee · livelli per colore","wire"],
["Dichiara unità e scarica","L'intestazione DXF dichiara le unità ($INSUNITS): chi importa sa se i numeri sono millimetri o pollici. Le serie partono in uno ZIP.","DXF · $INSUNITS","file:DXF|units declared"]],
why:["Perché convertire il tuo SVG in DXF qui",[
["Misura esatta, non indovinata","Inserisci la larghezza finale e l'altezza segue le proporzioni: 254 mm non arrivano come 190,5 mm."],
["I livelli sopravvivono","Tagliare, incidere leggero e incidere restano su livelli DXF separati, non un solo contorno fuso."],
["Controllato prima di scaricare","Il controllo segnala tracciati aperti, doppioni, forme minuscole e testo saltato mentre la sorgente è ancora correggibile."]]],
pdef:"Quattro passi: aggiungi l'SVG, imposta la larghezza finale, leggi il controllo, scarica un DXF o uno ZIP di più file.",
steps:[
["Aggiungi il tuo SVG","Lascia uno o più file .svg, incolla codice SVG o carica prima l'SVG di esempio.","Più file si convertono insieme in uno ZIP."],
["Larghezza e unità","Inserisci larghezza esatta in mm o cm. Tieni la misura di un file senza unità? Scegli 96, 72 o 90 DPI secondo l'origine.","Illustrator di solito vuole 72; un vecchio Inkscape può volere 90."],
["Leggi il controllo","Conteggio tracciati, misure vere, tracciati aperti, doppioni, forme minuscole e testo saltato.","Correggi gli avvisi alla sorgente, poi riconverti."],
["Scarica e importa","Scarica DXF o ZIP e importa con i passi per programma qui sotto.","Misura una dimensione nota prima di tagliare materiale."]],
cdef:"La tabella dà l'impostazione chiave di importazione di ogni programma. Il grafico confronta i fattori scala dietro i comuni errori di misura.",
table:{cap:"Impostazioni SVG in DXF per programma",cols:["Programma","Unità esportazione","Livelli","Nota importazione"],rows:[
["LightBurn","mm","Per colore","Conferma che anche l'unità importazione DXF di LightBurn sia mm; assegna ogni livello a tagliare, marcare o incidere."],
["Silhouette Studio Basic","mm o cm, come il tuo Studio","Per colore","Basic apre DXF, non SVG. Reimposta la larghezza in Studio dopo l'apertura: la misura non sempre si tiene."],
["AutoCAD / Fusion 360","mm o cm","Per colore o gruppo","Unità dichiarate nell'intestazione; se un vecchio lettore le ignora, imposta le unità del disegno."],
["xTool Creative Space","mm","Per colore","Importa, conferma la larghezza mostrata, poi assegna il processo di ogni livello."]]},
bars:{title:"Fattori di misura sbagliata rispetto alla misura attesa",cap:"Larghezza importata diviso larghezza attesa che dà uno di questi fattori è uno scontro DPI o unità, non geometria rovinata.",rows:[["0,75× (72 letto come 96 DPI)",0.75],["0,9375× (90 letto come 96 DPI)",0.9375],["1× (corretto)",1],["1,333× (96 letto come 72 DPI)",1.333]],max:1.333,unit:"×"},
sections:[
{h:"Misura sbagliata all'importazione? Diagnostica dal rapporto",p:[
"Dividi la larghezza ottenuta per quella attesa; il rapporto nomina la causa. A 1,333×, un file 96 DPI è stato letto a 72 DPI. A 0,75× il contrario, tipico di SVG Illustrator (72 DPI) letto allo standard web 96 DPI. A 0,9375×, vecchio Inkscape a 90 DPI letto a 96. A 25,4×, millimetri letti come pollici; lo specchio, pollici letti come millimetri, dà circa 0,0394×.",
"Esempio numerico: un SVG senza unità largo 960 px misura 960 ÷ 96 × 25,4 = 254 mm a 96 DPI. Letto a 72 DPI diventa 338,7 mm, esattamente 1,333× troppo grande. Non correggere mai tirando gli angoli a occhio: scegli qui il DPI giusto, inserisci la larghezza finale esatta così il DPI non conta più, o correggi le unità di importazione nel caso 25,4×. Le unità sono dichiarate nell'intestazione ($INSUNITS), ma alcuni vecchi lettori ignorano la dichiarazione."],
table:{cap:"Diagnosi errore scala",cols:["Ottieni","Causa probabile","Correzione"],rows:[
["1,333× l'atteso","96 DPI letto a 72 DPI","Riconverti a 96 DPI o imposta larghezza esatta"],
["0,75× l'atteso","72 DPI (Illustrator) letto a 96 DPI","Riconverti a 72 DPI o imposta larghezza esatta"],
["0,9375× l'atteso","90 DPI (vecchio Inkscape) letto a 96 DPI","Riconverti a 90 DPI o imposta larghezza esatta"],
["25,4× l'atteso","Millimetri letti come pollici","Metti importazione in mm"],
["0,0394× l'atteso","Pollici letti come millimetri","Metti importazione in pollici"]]}},
{h:"Importare in LightBurn, Silhouette, Fusion e xTool",p:[
"LightBurn: esporta in millimetri, un livello per colore, poi File → Importa confermando che anche l'unità importazione DXF di LightBurn sia millimetri. Assegna ogni livello a tagliare, marcare o incidere e misura la larghezza totale prima di lanciare il lavoro sul tuo laser.",
"Silhouette Studio Basic: l'edizione gratuita apre DXF ma non SVG, motivo abituale per convertire. Apri il DXF in Studio e reimposta subito la larghezza grafica nel pannello misura, perché lì l'importazione DXF non tiene la misura in modo affidabile. Solo dopo, impostazioni taglio per livello e controllo sul tappetino 30,5 × 30,5 cm.",
"Fusion 360 e AutoCAD: inserisci o apri il DXF e controlla prima che le unità dichiarate corrispondano a quelle del disegno. Le polilinee chiuse diventano profili di schizzo; i tracciati aperti no. xTool Creative Space: importazione in millimetri, larghezza mostrata verificata, poi processo di ogni livello."]},
{h:"Il controllo, in parole semplici",p:["Il controllo gira prima del download, sorgente ancora aperta nell'editor. Dà conteggio tracciati e misure vere dei contorni, poi segnala quattro problemi correggibili."],list:[
"Tracciati aperti: estremità che non si incontrano. La macchina fa una fessura, non una forma chiusa, e il pezzo non cade. Chiudi il tracciato nell'editor.",
"Linee doppie: lo stesso contorno impilato su sé stesso. Il laser taglia due volte e brucia i bordi; la lama ritaglia la stessa linea. Elimina la copia.",
"Forme minuscole: dettagli più piccoli di quanto lama, kerf o fresa riproducano. Ingrandisci, semplifica o toglili apposta.",
"Testo saltato: il testo non viene convertito (sotto). Il conteggio evita che una scritta sparisca in silenzio."]},
{h:"Curve appiattite, maschere e testo: i limiti onesti",p:[
"Le curve vengono appiattite: ogni Bézier e arco diventa brevi segmenti dritti di polilinea. L'uscita non contiene vere entità ARC o CIRCLE. Segmenti fini tagliano puliti in pratica, ma un flusso CAD che esige un arco esatto per lavorare o misurare non lo otterrà qui, e nessuna impostazione lo cambia. I tracciati di mascheramento non vengono applicati: una forma nascosta in parte da maschera si esporta intera, compresa la parte invisibile; applica o rilascia maschere, o ritaglia a contorni veri, prima di convertire. Il testo viene saltato con avviso, perché una linea di taglio vuole contorni, non riferimenti font: converti il testo in tracciati in Illustrator, Inkscape o Figma prima."]},
{h:"Livelli, gruppi e simboli riutilizzati",p:[
"Struttura colori e gruppi passa come livelli DXF: contorni rossi di taglio, linee blu di marcatura e zone nere di incisione restano separabili in LightBurn, Silhouette Studio o programma xTool. Tieni la sorgente sensata: un colore per operazione, niente colori decorativi che diventano livelli inutili. La grafica riutilizzata viene espansa: una forma definita una volta e posizionata ovunque con <use> diventa contorno vero a ogni posizione e scala. Niente resta come riferimento che l'importazione potrebbe perdere, e il conteggio controllo include ogni copia: ciò che si taglierà davvero."]},
{h:"Conversione in serie e codice incollato",p:[
"Aggiungi più SVG insieme; ognuno si converte con stessa larghezza, unità e DPI e parte in un solo ZIP. Utile per pezzi che si assemblano, un foglio adesivi diviso o una cartella icone laser. Leggi il controllo file per file: un tracciato aperto in un pezzo si manca facile in serie. Ancora niente file? Incolla codice SVG, anche da assistente IA, o carica l'esempio per ispezionare prima livelli e controllo. Il codice incollato porta raramente una misura fisica affidabile: imposta tu la larghezza in mm."]},
{h:"Strumenti collegati per il passo dopo",p:[
"Hai solo un'immagine, non vettoriale? Usa il <a href='/png-to-dxf-converter/'>convertitore PNG in DXF</a>, che vettorializza immagini in contorni di taglio. Ridimensiona un SVG prima di convertire con il <a href='/svg-resizer/'>ridimensionatore SVG</a>, ispeziona livelli e misura nel <a href='/svg-viewer/'>visualizzatore SVG</a>, o crea grafica un colore per livello nel <a href='/layered-svg-maker/'>creatore SVG a livelli</a>, i cui livelli questo convertitore tiene in DXF."]}],
faq:[
["È gratis? I file vengono caricati?","Sì, gratis e senza account. La conversione gira nel browser: nessun file viene caricato su un server."],
["Come converto un SVG in DXF per Silhouette?","Lascia l'SVG, inserisci larghezza finale in mm, scarica il DXF e aprilo in Silhouette Studio. In Basic è la strada gratuita, perché apre DXF e non SVG; dopo l'apertura reimposta la larghezza in Studio."],
["Perché il mio DXF si è importato alla misura sbagliata?","Di solito scontro DPI o unità: 1,333× o 0,75× mescola 96/72 DPI, 0,9375× viene da file 90 DPI, 25,4× da millimetri letti in pollici. Riconverti con DPI giusto o larghezza esatta."],
["Livelli e colori si tengono?","I livelli si tengono per colore e gruppo. I colori livello DXF sono approssimativi: fidati della separazione, non del valore esatto."],
["Che succede al testo?","Gli elementi testo vengono saltati, con conteggio nel controllo. Converti il testo in contorni nell'editor, poi riconverti."],
["Le curve escono come archi veri?","No. Vengono appiattite in brevi segmenti polilinea che tagliano puliti, ma senza vere entità ARC o CIRCLE."],
["Posso convertire più file insieme?","Sì. Aggiungi più SVG, applica una misura e unità, leggi ogni controllo e scarica un solo ZIP."]]
},
"png-to-dxf-converter":{
lead:"Per Silhouette Studio Basic, laser e CNC: vettorializza un PNG in contorni di taglio chiusi alla larghezza esatta che inserisci, in millimetri o centimetri. Senza Designer Edition, senza iscrizione, senza caricamento.",
desc:"Convertire PNG in DXF gratis: contorni chiusi alla larghezza esatta in mm, senza iscrizione né caricamento, per Silhouette Basic, laser e CNC.",
def:"Convertire un PNG in DXF non è impacchettare la tua immagine in un file CAD. È vettorializzare le forme dell'immagine e scriverle come polilinee chiuse su livelli con nome, a misura reale in millimetri o centimetri, perché plotter da taglio, laser o CNC le seguano.",
how:[
["Leggi l'immagine","Lascia PNG, JPG o WebP. I pixel trasparenti contano come sfondo, e rimuovi sfondo pulisce uno sfondo uniforme perché non diventi mai cornice intorno alla grafica.","Canvas · trasparenza rispettata","compare:Before|After"],
["Separa in livelli","Modalità colore riduce la grafica a 2–8 colori, un livello DXF per colore. Modalità mono usa una soglia luminosità per stencil e scritte.","Livelli colore 2–8 · soglia mono","pal"],
["Pulisci i contorni","Rimuovi puntini elimina polvere e macchie JPEG; la levigatura toglie la scaletta dei bordi vettorializzati. Obiettivo: contorni incollati alla grafica senza migliaia di punti inutili.","Puntini · levigatura","wire"],
["Misura e scrittura DXF","Inserisci larghezza finale in mm o cm ed etichetta ogni livello Taglia, Incidi o Marca: il ruolo va nel nome livello. DXF combinato, ZIP per colore o ZIP in serie.","Larghezza esatta · polilinee chiuse","file:DXF|closed outlines"]],
why:["Perché DXF, e perché questa vettorializzazione",[
["Basic apre DXF","Silhouette Studio Basic, edizione gratuita, apre DXF ma non SVG: l'importazione SVG chiede la Designer Edition a pagamento. Il DXF è la strada PNG verso file di taglio che non costa niente."],
["Misura reale, non pixel","La larghezza inserita è la larghezza nel file, unità dichiarate. Dovrebbe importarsi già alla misura chiesta, non a una scala pixel arbitraria da correggere a occhio."],
["Controllato prima di tagliare","Il controllo dà contorni e nodi, dettaglio più piccolo in mm a misura finale e avvisi linee sottili, prima di sprecare un foglio di vinile."]]],
pdef:"Quattro passi. Le decisioni che contano: livelli colore o mono, e larghezza finale; il resto è regolazione finché i contorni sono puliti.",
steps:[
["Aggiungi la tua immagine","Lascia PNG, JPG o WebP, o prova l'esempio per vedere livelli e controllo.","Originale grande e piatto vettorializza molto meglio di piccolo e sfocato."],
["Livelli o mono","2–8 livelli colore, o mono per logo, stencil o scritta. Regola puntini e levigatura fino a bordi puliti, dettaglio intatto.","Etichetta ogni livello Taglia, Incidi o Marca nella lista."],
["Inserisci larghezza finale","Larghezza in mm o cm, poi leggi il controllo: contorni, nodi, dettaglio più piccolo a quella misura, avvisi linee sottili.","Troppo sottile da spellicolare o tagliare? Semplifica o ingrandisci."],
["Scarica e prova","DXF combinato, ZIP per colore o ZIP in serie. Taglio di prova su scarto prima.","Verifica una volta la misura importata contro la larghezza inserita."]],
cdef:"Le impostazioni dipendono dall'immagine, non dalla macchina. Parti dalla tabella, giudica anteprima e controllo a misura finale.",
table:{cap:"Impostazioni PNG in DXF per tipo immagine",cols:["Tipo immagine","Modalità","Colori","Soglia","Puntini","Levigatura","Attenzione a"],rows:[
["Logo un colore","Mono","—","Automatica","Basso","Media","Tratti sottili che spariscono"],
["Logo multicolore","Livelli colore","Come la grafica, 2–8","—","Basso","Media","Tonalità vicine che fondono"],
["Stencil o silhouette","Mono","—","Alza finché pieno","Media","Media","Isole che cadono"],
["Disegno a linea o schizzo","Mono","—","Abbassa per tratti pallidi","Alta per texture carta","Media","Linee rotte o doppie"],
["Clipart","Livelli colore","3–6","—","Basso","Media","Sfumature che si tagliano strane"],
["Foto","Mono","—","Alza finché leggibile","Alta","Alta","Aspettati solo due toni"]]},
bars:{title:"Pulizia vettorializzazione DXF per tipo immagine",cap:"Guida da 1 (scarso) a 5 (eccellente): forme piatte a bordi netti vettorializzano meglio; le foto diventano stencil due toni, non immagini ombreggiate.",max:5,unit:"/5",rows:[["Logo o scritta",5],["Clipart",4],["Disegno a linea",4],["Forma stencil",4],["Fotografia",2]]},
sections:[
{h:"Silhouette Studio Basic? Questo è il tuo formato",p:[
"L'edizione gratuita Basic di Silhouette Studio apre DXF, mentre aprire un SVG chiede la Designer Edition a pagamento. Ecco perché questo convertitore PNG in DXF esiste: vettorializza qui e il tuo PNG diventa un file di taglio che il programma gratuito può usare, senza pagare l'aggiornamento solo per importare.",
"In Studio, File → Apri il DXF. Arriva come contorni, non riempimenti colorati. Controlla la misura contro la larghezza inserita; se l'importazione l'ha riscalata, imposta la larghezza una volta, proporzioni bloccate. In multicolore, taglia un livello alla volta o apri i file ZIP per colore a turno. Materiale e lama nel pannello Invia, dalle impostazioni di partenza Studio, poi taglio di prova su scarto: una scritta vettorializzata può nascondere un tratto sottile che appare solo spellicolando il vinile."]},
{h:"Taglierà alla tua misura? Leggi il controllo",p:[
"Una vettorializzazione perfetta a schermo può fallire a 60 mm di larghezza, dove un dettaglio comodo diventa un capello. Il controllo lavora alla misura finale: conteggio contorni e nodi, dettaglio più piccolo in millimetri e avviso quando le linee sono abbastanza sottili da strapparsi, sollevarsi o rifiutare lo spellicolamento. Prendi l'avviso come decisione: ingrandire, ispessire la grafica, togliere dettaglio fine o accettare spellicolamento attento. Troppi nodi? Alza levigatura o rimozione puntini. I contorni sono chiusi, buchi O e A come anelli propri."]},
{h:"Taglia, incidi o marca: un lavoro per livello",p:[
"Il colore da solo non dice alla macchina cosa fare: ogni livello può essere etichettato Taglia, Incidi o Marca, scritto nel nome livello DXF. Nel programma laser assegni potenza e velocità per nome livello, senza indovinare quale contorno attraversa e quale è solo segno superficiale. I colori si fermano a otto apposta: i colori livello DXF usano palette fissa di 255 codici, e colori illimitati creano centinaia di livelli quasi identici gestiti male. Preferisci colori separati? Prendi lo ZIP per colore."]},
{h:"Kerf: perché gli incastri stretti escono lenti",p:[
"Il kerf è la larghezza materiale che fascio o fresa toglie passando. Una fessura disegnata esattamente larga quanto la sua linguetta finisce più larga del disegno, e l'incastro balla. La correzione è un offset, contorni taglio verso fuori e fori verso dentro, di circa mezzo kerf. Come intervalli di partenza da provare, molti laser da banco tolgono circa 0,1–0,3 mm in compensato sottile o acrilico; una CNC toglie tutto il diametro fresa. Macchina, materiale e velocità spostano il numero vero: taglia un incastro di prova, misura, sposta nel programma laser o CAM. Per vinile Silhouette, il kerf è di solito trascurabile."]},
{h:"Foto: stencil qui, incisione altrove",p:[
"Una fotografia non ha contorni, solo toni graduali: un DXF da lei è sempre semplificazione. Modalità mono, soglia alzata finché il soggetto si legge, dà stencil due toni: forte per insegna ritratto o sagoma spray, onesto su ciò che è. Alza puntini e levigatura perché la texture pelle non diventi coriandoli. Vuoi foto ombreggiata incisa? Non forzarla in DXF: il programma laser incide foto come raster, potenza variata pixel per pixel. Contorni taglio qui; ombreggiatura là."]},
{h:"Problemi comuni vettorializzazione DXF",p:["La maggior parte dei cattivi file di taglio viene da immagine sorgente o un'impostazione. Abbina il sintomo prima di rivettorializzare a caso:"],
table:{cap:"Problemi comuni e correzioni",cols:["Sintomo","Causa probabile","Correzione"],rows:[
["Cornice intorno alla grafica","Sfondo vettorializzato come forma","Rimuovi sfondo attivo, o PNG trasparente"],
["Linee sottili mancanti","Soglia troppo alta, o troppo sottile a misura finale","Abbassa soglia; guarda dettaglio più piccolo"],
["Forme fuse","Troppo pochi colori, soglia che ingoia vuoti","Aggiungi livello colore o inverti soglia"],
["Taglio dentellato e lento","Troppi nodi da sorgente rumorosa","Alza levigatura e puntini; ricontrolla nodi"],
["Misura sbagliata all'importazione","Scala importazione diversa","Conferma unità, imposta larghezza una volta"],
["Centri stencil che cadono","Isole come centro di una O","Aggiungi ponti o font stencil"],
["Parti bianche mancanti","Grafica bianca su trasparenza","Sfondo scuro, o inverti prima"]]}},
{h:"Laser, CNC e scegliere il convertitore giusto",p:[
"In laser, contorni chiusi su livelli con nome si importano puliti in LightBurn e simili: metti ogni livello in linea, riempimento o marcatura lì, nomi ruolo come mappa, e anteprima prima di lanciare. In CNC ottieni profili e fori a misura esatta per costruire percorsi. Conosci il limite: geometria, non istruzioni lavorazione. Ingressi, punti foratura, linguette e compensazioni utensile spettano al CAM; in plasma, dove fori decide se un bordo sopravvive.",
"Hai già un vettoriale? Salta la vettorializzazione con il <a href='/svg-to-dxf-converter/'>convertitore SVG in DXF</a>. Su Cricut, Design Space vuole SVG a livelli: <a href='/png-to-svg-for-cricut/'>PNG in SVG per Cricut</a>. Pulisci prima la grafica con il <a href='/black-and-white-image-to-svg-converter/'>convertitore immagine bianco e nero in SVG</a> o il <a href='/outline-image-to-svg-converter/'>convertitore contorno immagine in SVG</a>, poi torna qui per DXF a misura esatta."]}],
faq:[
["Funziona in Silhouette Studio Basic senza Designer Edition?","Sì, è il senso del formato. Basic apre DXF, mentre importazione SVG è funzione Designer Edition. Apri il DXF in Studio, controlla la misura e taglia."],
["Come converto un PNG in DXF gratis e senza caricamento?","Lascia il PNG qui, scegli livelli o mono, inserisci larghezza in mm e scarica il DXF. Gratis, senza iscrizione, e la vettorializzazione gira nel browser: l'immagine non viene caricata."],
["Che misura avrà il DXF?","La larghezza inserita, in mm o cm, unità dichiarate nel file; l'altezza segue le proporzioni. Se il programma importa a un'altra scala, imposta la larghezza una volta lì, proporzioni bloccate."],
["I contorni sono chiusi, buchi lettera compresi?","Sì. Le forme sono polilinee chiuse e i buchi, come centro di O o A, anelli chiusi propri: macchine e CAM vedono profili completi."],
["Posso convertire una foto in DXF?","Come stencil due toni, sì: modalità mono, soglia alzata finché il soggetto si legge. Per foto incisa ombreggiata, carica l'immagine come raster nel programma laser."],
["Livelli colore e ZIP, come funzionano?","Un livello per colore, otto massimo, ognuno etichettabile Taglia, Incidi o Marca nel nome. DXF combinato, ZIP di un DXF per colore, o serie di più immagini in uno ZIP."],
["Quali formati immagine posso usare?","PNG, JPG e WebP. Il PNG vettorializza più pulito: niente rumore compressione e trasparenza rispettata. Il JPG va bene per piatto, ma può chiedere più rimozione puntini sui bordi."]]
}
};
