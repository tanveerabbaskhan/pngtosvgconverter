// de content for text + stencil tools — Plotter/Schriftzug/Schablone-led, cm/mm, decimal commas.
// Only shipped features claimed. No font library, no editable-text export, no stencil
// bridges in the text tool, no multi-tone layers, no AI background removal, no HEIC.
// Sizes/counts are guidance, not measured stats.
module.exports = {
 "text-to-svg-converter": {
  "lead": "Text zu SVG für den Plotter: Ihren Schriftzug eintippen, Schrift und Bogenform wählen und als reine Pfade herunterladen — ohne einziges Textelement in der Datei. So schneidet die Maschine exakt das, was Sie sehen, auch auf einem Rechner ohne Ihre Schrift.",
  "desc": "Text zu SVG als Plotterdatei: Schriftzug eintippen, eigene Schrift laden, verschweißen, Bogenform, SVG, DXF und PNG. Kostenlos, ohne Upload.",
  "def": "Ein Schriftzug als SVG-Datei ist nur dann plotterfertig, wenn die Buchstaben als Konturen vorliegen statt als Text. Bleibt es Text, ersetzt die Plottersoftware eine fehlende Schrift durch irgendeine andere — und aus Ihrem Design wird ein fremdes. Dieses Werkzeug wandelt jeden Buchstaben in Pfade um, misst die fertige Breite in cm und prüft vor dem Download, ob Punzen und feine Linien das Entgittern überleben.",
  "how": [
   ["Schriftzug eintippen", "Mehrere Zeilen sind erlaubt. Schriftstil aus den Systemschriften Ihres Geräts wählen oder eine eigene TTF-, OTF-, WOFF- oder WOFF2-Datei laden — sie wird nur lokal gelesen, nie hochgeladen.", "Mehrzeilig · eigene Schriftdatei", "pal"],
   ["Formen und ausrichten", "Größe, Laufweite, Zeilenabstand und Ausrichtung einstellen, den Schriftzug auf Wunsch in eine Bogenform biegen und die Füllfarbe für die Vorschau wählen.", "Bogenform · Laufweite", "vec"],
   ["Verschweißen oder Kontur", "Überlappende Buchstaben zu einer Schnittlinie verschweißen — Punzen wie im e oder a bleiben erhalten — oder als hohle Konturschrift ausgeben. Der Prüfbericht zeigt Pfade, Knoten, kleinstes Detail und Punzenzahl.", "Verschweißen · Prüfbericht", "bars:Pfade|Knoten|Punzen"],
   ["In Endgröße herunterladen", "Fertige Breite in cm, mm oder Zoll eingeben; sie steht exakt so in der Datei. Export als SVG, DXF für Silhouette und Laser sowie PNG für die Vorschau.", "SVG · DXF · PNG", "file:SVG|Schriftzug"]
  ],
  "why": ["Warum der Schriftzug hier statt in der Plottersoftware entsteht", [
   ["Keine Schrift wird ersetzt", "Die Datei enthält nur Pfade und kein Textelement. Wer sie öffnet, plottet Ihre Buchstaben — nicht eine Ersatzschrift des fremden Rechners."],
   ["Entgittern wird vorher geprüft", "Warnungen bei Teilen unter 1,6 mm und Linien unter 0,8 mm erscheinen vor dem Download, solange Flexfolie noch nicht verschnitten ist."],
   ["Ihre Schrift bleibt Ihre", "Eine geladene Schriftdatei wird nur in Ihrem Browser gelesen. Kein Upload, keine Anmeldung, kein Wasserzeichen auf der Plotterdatei."]
  ]],
  "pdef": "Vier Schritte vom getippten Wort zur Plotterdatei in Endgröße. Der Schritt, der sonst fehlt — Punzen und feinste Linien vor dem Schnitt prüfen — ist hier eingebaut.",
  "steps": [
   ["Text eintippen und Schrift wählen", "Schriftzug eingeben, gern mehrzeilig. Einen Stil aus den Systemschriften Ihres Geräts nehmen oder die eigene Schrift als TTF, OTF, WOFF oder WOFF2 laden.", "Die Schriftliste hängt von Ihrem Gerät ab — eine gekaufte Schrift laden Sie am besten als Datei."],
   ["Abstände, Bogen und Farbe setzen", "Größe, Laufweite, Zeilenabstand und Ausrichtung feinjustieren. Für Tassen- und Kranz-Designs den Schriftzug in eine Bogenform biegen, Füllfarbe nach der Folie wählen.", "Bei Schreibschriften die Laufweite leicht negativ stellen, damit Buchstaben sich berühren und verschweißen lassen."],
   ["Verschweißen, Kontur, Prüfbericht", "Überlappungen verschweißen, damit die Maschine keine inneren Schnittlinien fährt, oder die hohle Konturschrift einschalten. Dann Pfade, Knoten, kleinstes Detail und Punzenzahl im Bericht lesen.", "Warnungen unter 1,6 mm Teilgröße oder 0,8 mm Linienstärke sind Orientierung für übliche Flexfolie — größer plotten löst fast alles."],
   ["Breite eingeben und laden", "Fertige Breite in cm, mm oder Zoll eintragen und als SVG, DXF oder PNG herunterladen. Die Breite steht exakt in der Datei, kein Nachmessen in der Plottersoftware.", "Für Silhouette Studio Basic die DXF nehmen, für Cricut und Laser die SVG."]
  ],
  "cdef": "Der Prüfbericht beurteilt den Schriftzug in der Breite, die wirklich geplottet wird: Eine Punze, die bei 25 cm sauber entgittert, kann bei 8 cm auf der Tasse zuwachsen. Die Schwellen unten sind Orientierung für übliche Plotter- und Flexfolie, keine harten Grenzen.",
  "table": {
   "cap": "Warnungen im Prüfbericht und was dann zu tun ist (Orientierung in Endgröße)",
   "cols": ["Warnung", "Wird markiert, wenn", "Übliche Lösung"],
   "rows": [
    ["Winzige Teile", "Ein Teil ist schmaler als 1,6 mm, etwa ein i-Punkt", "Schriftzug größer plotten oder eine kräftigere Schrift wählen"],
    ["Dünne Linien", "Eine Linie ist schmaler als 0,8 mm, etwa ein Haarstrich", "Fetteren Schriftschnitt nehmen oder die Endbreite erhöhen"],
    ["Kleine Punzen", "Innenräume wie in e, a oder o werden sehr eng", "Größer schneiden oder eine Schrift mit offenen Punzen wählen"],
    ["Überlappungen nicht verschweißt", "Buchstaben berühren sich, innere Linien würden mitgeschnitten", "Verschweißen einschalten, damit nur die Außenkontur geschnitten wird"],
    ["Schriftlizenz ungeklärt", "Die geladene Schrift darf vielleicht nicht kommerziell genutzt werden", "Lizenz der eigenen Schrift prüfen — das Werkzeug kann sie nicht erteilen"]
   ]
  },
  "bars": {
   "title": "Typische fertige Breiten für Schriftzüge",
   "cap": "Orientierung aus üblicher Plotterpraxis, keine Vorgabe: Maßgeblich ist die Fläche, auf die gepresst oder geklebt wird — messen Sie sie und tragen Sie die Breite exakt ein.",
   "rows": [["Tasse oder Glas", 8], ["Turnbeutel oder Tasche", 20], ["Shirt Brust", 25], ["Hoodie Rücken", 30], ["Banner oder Schild", 60]],
   "max": 60,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Warum Pfade statt Text: die Ersatzschrift-Falle",
    "p": [
     "Fast jeder kennt den Moment: Die Datei sah zu Hause perfekt aus, in der Plottersoftware des Kunden oder auf dem zweiten Rechner steht plötzlich eine völlig andere Schrift da. Der Grund ist fast immer derselbe — die SVG enthielt noch Text, und wo die Schrift fehlt, wird ersetzt, still und ohne Warnung. Bei einem verkauften Design ist das kein Schönheitsfehler, sondern eine Reklamation.",
     "Hier wird jeder Buchstabe beim Erstellen in Konturen umgewandelt; in der fertigen Datei steht kein einziges Textelement. Was Sie in der Vorschau sehen, ist die Schnittlinie. Das gilt auch für DXF und PNG. Ehrlich benannt: Der Text lässt sich in der Datei nicht mehr umtippen — ein Wort ändern heißt, den Schriftzug hier neu zu erstellen."
    ]
   },
   {
    "h": "Eigene Schrift laden, ohne sie aus der Hand zu geben",
    "p": [
     "Die Stile zur Auswahl kommen aus den Systemschriften Ihres Geräts — ehrlich gesagt keine riesige Bibliothek, sondern das, was ohnehin installiert ist. Für alles andere laden Sie Ihre eigene Schriftdatei: TTF, OTF, WOFF und WOFF2 werden direkt im Browser gelesen und nirgends hochgeladen. Eine gekaufte Schreibschrift für den Shop bleibt damit auf Ihrem Rechner, und der fertige Schriftzug ist trotzdem reine Kontur.",
     "Zwei Dinge bleiben Ihre Verantwortung. Erstens die Lizenz: Ob eine Schrift für verkaufte Plotterdateien oder gepresste Shirts genutzt werden darf, steht in ihrer Lizenz, und dieses Werkzeug kann sie weder prüfen noch erteilen. Zweitens die Wahl des Schnitts: Sehr dünne Haarstriche sehen am Bildschirm elegant aus und reißen beim Entgittern. Der Prüfbericht warnt bei Linien unter 0,8 mm in Endgröße — nehmen Sie die Warnung ernst, bevor die Folie auf der Matte liegt."
    ]
   },
   {
    "h": "Verschweißen: wenn Buchstaben sich berühren",
    "p": [
     "Schreibschriften leben davon, dass Buchstaben ineinanderlaufen. Ungeschweißt schneidet der Plotter jede Überlappung als innere Linie mit — das Ergebnis sind feine Schlitze im fertigen Schriftzug, die beim Pressen aufreißen oder beim Entgittern hängen bleiben. Der Verschweiß-Schalter verbindet überlappende Buchstaben zu einer einzigen Außenkontur, und zwar so, dass Punzen erhalten bleiben: Das Innere von e, a und o wird nicht zugeschweißt.",
     "Daneben steht die hohle Konturschrift: Statt gefüllter Buchstaben entsteht nur die Umrisslinie als schmale Bahn — beliebt für große Worte auf Hoodies, wo eine volle Fläche zu steif wirken würde. Bedenken Sie, dass die Konturbahn selbst ein Teil ist, das entgittert werden muss; bei kleiner Endbreite wird sie schnell dünner als 0,8 mm, und genau dafür ist die Warnung im Bericht da. Für Motive statt Schriftzüge gehört das Bild in den <a href='/'>Haupt-Konverter von PNG zu SVG</a>."
    ]
   },
   {
    "h": "Bogenform für Tassen, Kränze und runde Schilder",
    "p": [
     "Ein Schriftzug im Bogen — oben gewölbt über einem Kranz, unten geschwungen unter einem Motiv — ist das halbe Sortiment vieler Plotter-Shops. Hier biegen Sie die Zeile mit einem Regler, statt jeden Buchstaben einzeln zu drehen. Laufweite und Zeilenabstand bleiben dabei einstellbar, und mehrzeilige Schriftzüge biegen sich gemeinsam, sodass ein zweizeiliges Tassen-Design seine Abstände behält.",
     "Eine ehrliche Grenze: Es ist ein Bogen, kein geschlossener Kreis. Wer Text rund um ein rundes Schild laufen lassen will, braucht dafür ein anderes Werkzeug; hier bleibt es bei der offenen Wölbung nach oben oder unten. Und Vorsicht bei verbundenen Schriften wie Arabisch oder Urdu: Gerade gesetzt bleibt die Verbindung der Buchstaben erhalten, wie der Browser sie formt; die Bogenform kann Verbindungen aufbrechen. Schauen Sie sich die Vorschau in dem Fall genau an, bevor Sie schneiden."
    ]
   },
   {
    "h": "Endgröße in cm: messen, eintragen, plotten",
    "p": [
     "Die fertige Breite geben Sie in cm, mm oder Zoll ein, und sie steht exakt so in der Datei. Das klingt selbstverständlich, ist es aber nicht: Viele Schriftzug-Dateien kommen in irgendeiner Pixelgröße an und müssen in der Plottersoftware erst auf Maß gezogen werden — wobei aus 25 cm schnell 24,3 werden. Hier messen Sie die Brustfläche oder die Tasse einmal, tragen das Maß ein und importieren eine Datei, die schon stimmt.",
     "Die Größe entscheidet auch über das Entgittern, deshalb rechnet der Prüfbericht in Endgröße: Pfade, Knoten, kleinstes Detail und die Zahl der Punzen, dazu Warnungen bei Teilen unter 1,6 mm und Linien unter 0,8 mm. Ein i-Punkt von 1,2 mm auf einer Tasse ist eine Entscheidung, kein Verbot — mit ruhiger Hand und gutem Haken geht er, in Serie für einen Shop vielleicht nicht. Größen für Cricut-Matten und -Material stehen bei <a href='/png-to-svg-for-cricut/'>PNG zu SVG für Cricut</a>."
    ]
   },
   {
    "h": "Fehler beim Schriftzug beheben",
    "p": ["Die meisten Probleme sind eine Einstellung, nicht die Schrift selbst:"],
    "list": [
     "Buchstaben haben Schlitze oder innere Linien: Die Überlappungen wurden mitgeschnitten. Verschweißen einschalten und neu laden — die Außenkontur bleibt, die Innenschnitte verschwinden.",
     "Punzen wachsen beim Entgittern zu: Der Schriftzug ist für diese Schrift zu klein. Endbreite erhöhen oder eine Schrift mit offeneren Innenräumen wählen; der Bericht zeigt die Punzenzahl.",
     "Die Schrift sieht anders aus als erwartet: Die Stile kommen von Ihrem Gerät. Fehlt Ihre Schrift in der Liste, laden Sie sie als TTF-, OTF-, WOFF- oder WOFF2-Datei — sie wird nur lokal gelesen.",
     "Arabische oder Urdu-Buchstaben trennen sich im Bogen: Verbundene Schriften gerade setzen, dort bleibt die Formung erhalten. In der Bogenform immer die Vorschau prüfen.",
     "Der Schriftzug wirkt zu schmal oder zu breit: Laufweite und Zeilenabstand sind eigene Regler. Erst die Abstände setzen, dann die Endbreite eintragen — nicht umgekehrt.",
     "Es fehlt eine Schablonen-Version mit Stegen: Die gibt es hier nicht. Aus einem Bild eine sprühfertige Schablone mit Stegen macht der <a href='/image-to-stencil-generator/'>Schablonen-Generator</a>."
    ]
   },
   {
    "h": "Privat gebaut — und wo die anderen Werkzeuge passen",
    "p": [
     "Alles läuft in Ihrem Browser-Tab: Text, geladene Schriftdatei und Export verlassen den Rechner nicht, es gibt kein Konto und kein Wasserzeichen. Kostenlos ist das Werkzeug ebenfalls; ehrlich benannt bleiben die Grenzen: keine große Schriftbibliothek, kein editierbarer Text, keine Schablonenstege.",
     "Für mehrfarbige Schriftzüge mit einer Folienfarbe pro Schicht lohnt der Blick ins <a href='/layered-svg-maker/'>Werkzeug für Farbschichten</a>, sobald ein Motiv dazukommt. Ein Logo oder Bild wird im <a href='/'>Haupt-Konverter</a> nachgezeichnet, und wer aus einem Bild eine Schablone zum Sprühen oder fürs Tattoo braucht, nimmt den <a href='/image-to-stencil-generator/'>Schablonen-Generator</a>. Der Schriftzug selbst bleibt hier: eintippen, prüfen, in cm laden."
    ]
   }
  ],
  "faq": [
   ["Enthält die SVG noch Text, den ich ändern kann?", "Nein — und das ist Absicht. Jeder Buchstabe wird in Pfade umgewandelt, die Datei enthält kein Textelement. So kann keine Software eine fehlende Schrift ersetzen. Ein Wort ändern heißt, den Schriftzug hier neu zu erstellen."],
   ["Kann ich meine eigene Schrift verwenden?", "Ja. Laden Sie eine TTF-, OTF-, WOFF- oder WOFF2-Datei; sie wird nur in Ihrem Browser gelesen und nie hochgeladen. Die Stile zur Auswahl ohne Datei kommen aus den Systemschriften Ihres Geräts — eine große Bibliothek gibt es hier nicht."],
   ["Darf ich die Schrift kommerziell nutzen?", "Das entscheidet die Lizenz Ihrer Schrift, nicht dieses Werkzeug. Prüfen Sie vor dem Verkauf von Plotterdateien oder gepressten Textilien, ob die Lizenz das erlaubt. Das Werkzeug kann keine Rechte erteilen."],
   ["Was macht das Verschweißen genau?", "Überlappende Buchstaben werden zu einer einzigen Außenkontur verbunden, damit der Plotter keine inneren Linien schneidet. Punzen — die Innenräume in e, a, o — bleiben dabei erhalten und werden nicht zugeschweißt."],
   ["Geht auch Text im geschlossenen Kreis?", "Nein. Möglich ist eine offene Bogenform nach oben oder unten, wie für Tassen und Kränze üblich. Text rund um ein rundes Schild braucht ein anderes Werkzeug."],
   ["Warum warnt der Bericht bei 1,6 mm und 0,8 mm?", "Das sind Orientierungswerte für übliche Plotter- und Flexfolie in Endgröße: Kleinere Teile und dünnere Linien reißen oder bleiben beim Entgittern hängen. Es sind Warnungen, keine Verbote — größer plotten löst fast alles."],
   ["Funktioniert Arabisch oder Urdu?", "Gerade gesetzt bleibt die verbundene Form der Buchstaben erhalten, wie Ihr Browser sie formt. Die Bogenform kann Verbindungen aufbrechen, also in dem Fall die Vorschau genau prüfen, bevor Sie schneiden."]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Bild zu Schablone: Aus einem Foto oder Motiv wird eine einfarbige Schablone mit Stegen, damit Inseln wie das Innere eines O nicht herausfallen. Als SVG und DXF für den Plotter oder als gekacheltes PDF zum Ausdrucken und Ausschneiden.",
  "desc": "Schablone aus Bild erstellen: Inseln erkennen, Stege automatisch setzen, SVG, DXF und Druck-PDF in Endgröße. Kostenlos, ohne Upload.",
  "def": "Eine Schablone scheitert selten am Motiv, sondern an den Inseln: Teile, die von ausgeschnittenem Bereich umschlossen sind und ohne Verbindung herausfallen — das Innere eines O, ein Auge im Gesicht, der Punkt über dem i. Dieses Werkzeug erkennt solche Inseln, setzt Stege in einstellbarer Breite und zeigt vor dem Download, wie viele Inseln es vorher und nachher gibt.",
  "how": [
   ["Bild ablegen", "Foto oder Motiv laden und mit Schwelle, Kontrast, Invertieren, Flecken entfernen und Glättung in ein klares Schwarz-Weiß verwandeln. Starkes Licht und ruhiger Hintergrund helfen am meisten.", "Schwelle · Kontrast · Invertieren", "pal"],
   ["Modus wählen", "Voreinstellungen für Tattoo, Sprühen und Basteln setzen unterschiedliche Ausgangswerte für Detail und Stegbreite — danach bleibt jeder Regler von Hand einstellbar.", "Tattoo · Spray · Basteln", "vec"],
   ["Inseln und Stege prüfen", "Die Erkennung zählt Inseln vor und nach den automatischen Stegen. Stegbreite in mm einstellen oder Stege ganz abschalten; der Prüfbericht warnt bei dünnen Stegen und winzigen Details.", "Inseln vorher/nachher · Stege in mm", "bars:Inseln|Stege|Detail"],
   ["In Endgröße laden", "Fertige Breite in cm, mm oder Zoll eingeben und als SVG, DXF oder PNG laden — oder als gekacheltes PDF in A4 oder Letter mit Überlappung, Passermarken und 50-mm-Prüfbalken.", "SVG · DXF · Druck-PDF", "file:SVG|Schablone"]
  ],
  "why": ["Warum die Schablone hier statt von Hand geschnitten wird", [
   ["Inseln fallen nicht heraus", "Automatische Stege verbinden eingeschlossene Teile mit dem Rest der Schablone — gezählt vorher und nachher, nicht geraten."],
   ["Groß geht auch ohne Plotter", "Das gekachelte PDF verteilt die Schablone in Endgröße auf A4- oder Letter-Blätter mit Überlappung und Passermarken zum Zusammenkleben."],
   ["Ihr Bild bleibt bei Ihnen", "Die Umwandlung läuft im Browser: kein Upload, keine Anmeldung, kein Wasserzeichen — auch nicht auf einem Tattoo-Entwurf."]
  ]],
  "pdef": "Vier Schritte vom Bild zur sprüh- oder plotterfertigen Schablone. Der Schritt, der von Hand am längsten dauert — jede Insel finden und verstegen — ist hier eingebaut.",
  "steps": [
   ["Bild laden und schwarz-weiß stellen", "Motiv ablegen, dann Schwelle und Kontrast so setzen, dass das Motiv klar steht. Invertieren, wenn die Schablone umgekehrt sprühen soll; Flecken entfernen und Glättung gegen raue Kanten.", "Ein Foto mit starkem Licht und ruhigem Hintergrund schlägt jede Regler-Akrobatik."],
   ["Modus als Ausgangspunkt nehmen", "Tattoo, Sprühen oder Basteln wählen — die Voreinstellungen starten mit passenden Werten für Detailtiefe und Stegbreite. Danach jeden Regler nach dem eigenen Material feinjustieren.", "Für Sprühfarbe lieber weniger Detail und breitere Stege als fürs Tattoo."],
   ["Inseln zählen, Stege setzen", "Anzeige lesen: Inseln vorher und nachher. Stegbreite in mm an Material und Größe anpassen oder Stege abschalten, wenn das Motiv keine braucht. Warnungen zu dünnen Stegen ernst nehmen.", "Ein Steg, der im Karton hält, kann in dünner Folie reißen — Breite nach dem Material wählen."],
   ["Breite eingeben und laden", "Fertige Breite in cm, mm oder Zoll eintragen. SVG oder DXF für Plotter und Laser, PNG für die Vorschau, oder das gekachelte PDF zum Ausdrucken, Zusammenkleben und Ausschneiden.", "Beim PDF zuerst den 50-mm-Prüfbalken nachmessen — stimmt er, stimmt die ganze Schablone."]
  ],
  "cdef": "Der Prüfbericht beurteilt die Schablone in der Breite, die wirklich geschnitten wird: Ein Steg von 2 mm hält in Karton, reißt aber vielleicht in dünner Folie, und ein Detail, das bei 40 cm sprüht, klebt bei 12 cm zu. Die Schwellen sind Orientierung für übliches Schablonenmaterial, keine harten Grenzen.",
  "table": {
   "cap": "Warnungen im Prüfbericht und was dann zu tun ist (Orientierung in Endgröße)",
   "cols": ["Warnung", "Wird markiert, wenn", "Übliche Lösung"],
   "rows": [
    ["Inseln ohne Steg", "Eingeschlossene Teile sind nicht mit dem Rest verbunden", "Automatische Stege einschalten oder Stegbreite erhöhen"],
    ["Dünne Stege", "Ein Steg ist für Material und Größe sehr schmal", "Stegbreite in mm erhöhen oder die Schablone größer schneiden"],
    ["Winzige Details", "Das kleinste Detail ist in Endgröße sehr fein", "Schwelle anpassen, Glättung erhöhen oder größer arbeiten"],
    ["Foto zu flach", "Wenig Kontrast, unruhiger Hintergrund, Motiv zerfällt", "Stärkeres Licht, ruhiger Hintergrund, dann Kontrast nachregeln"],
    ["PDF-Maßstab falsch", "Der 50-mm-Prüfbalken misst nicht 50 mm", "Im Druckdialog 100 Prozent statt Anpassen wählen und neu drucken"]
   ]
  },
  "bars": {
   "title": "Typische fertige Breiten für Schablonen",
   "cap": "Orientierung aus üblicher Praxis, keine Vorgabe: Maßgeblich ist die Fläche — Oberarm, Tasche, Wand — messen Sie sie und tragen Sie die Breite exakt ein.",
   "rows": [["Tattoo-Vorlage", 10], ["Tasche oder Shirt", 20], ["Kissen oder Schild", 30], ["Wandbild klein", 45], ["Wandmotiv groß", 80]],
   "max": 80,
   "unit": "cm"
  },
  "sections": [
   {
    "h": "Inseln und Stege: der Teil, den man erst vermisst, wenn er fehlt",
    "p": [
     "Jede Schablone ist ein Blatt mit Löchern — und manche Löcher umschließen ein Stück Blatt vollständig. Dieses Stück heißt Insel: das Innere eines O, der helle Fleck in einem Auge, der Raum zwischen Arm und Körper einer Figur. Ohne Verbindung fällt die Insel beim Ausschneiden heraus, und die Schablone sprüht an dieser Stelle einen Klecks statt einer Form. Von Hand findet man Inseln, indem man das Motiv lange anstarrt; übersehen wird trotzdem eine.",
     "Hier zählt die Erkennung die Inseln und zeigt die Zahl vor und nach den automatischen Stegen. Ein Steg ist eine schmale Brücke aus Material, die die Insel mit dem Rest verbindet; seine Breite stellen Sie in mm ein, passend zu Karton, Folie oder Schablonenpapier. Wer ein Motiv ohne Inseln hat oder die Stege lieber selbst in der Plottersoftware setzt, schaltet sie ab. Der Prüfbericht nennt dazu Inseln, Stege, kleinstes Detail und warnt bei Stegen, die für die Endgröße zu dünn wirken."
    ]
   },
   {
    "h": "Vom Foto zur Schablone: Licht schlägt Regler",
    "p": [
     "Ein Foto wird hier nicht von einer KI freigestellt — es gibt keine automatische Hintergrundentfernung und keine mehrtonigen Schichten, sondern ein ehrliches Schwarz-Weiß über Schwelle und Kontrast. Das funktioniert erstaunlich gut, wenn das Foto mitspielt: starkes, seitliches Licht, ruhiger Hintergrund, ein Motiv mit klaren Schatten. Ein Gesicht im Gegenlicht vor einer Bücherwand dagegen zerfällt in Flecken, egal wie die Regler stehen.",
     "Die Reihenfolge beim Einstellen: erst Kontrast, bis Licht und Schatten sich trennen, dann die Schwelle, bis das Motiv steht, dann Flecken entfernen gegen Staub und JPEG-Rauschen, zuletzt Glättung gegen treppige Kanten. Invertieren kehrt um, was gesprüht wird und was stehen bleibt — bei dunklen Motiven auf hellem Grund oft der entscheidende Klick. HEIC-Fotos vom iPhone müssen vorher als JPG oder PNG exportiert werden; das Werkzeug liest sie nicht."
    ]
   },
   {
    "h": "Tattoo, Spray, Basteln: drei Modi, drei Kompromisse",
    "p": [
     "Die Modi sind Voreinstellungen, keine Magie: Sie starten die Regler an unterschiedlichen Punkten. Tattoo beginnt detailreicher und mit schmaleren Stegen, weil die Vorlage auf Haut übertragen und nicht durchgesprüht wird. Sprühen startet gröber und mit breiteren Stegen, weil Farbe unter feine Kanten kriecht und dünne Stege im nassen Karton reißen. Basteln liegt dazwischen, für Papier, Stoff und Schwammtechnik.",
     "Nach dem Modus bleibt alles von Hand einstellbar — er erspart nur das Raten am Anfang. Entscheidend ist am Ende das Material: Dieselbe Schablone in 2 mm Stegbreite hält in Schablonenfolie, wellt sich aber in dünnem Papier. Wer unsicher ist, schneidet einen kleinen Testausschnitt in Endgröße und sprüht ihn auf Restmaterial. Das kostet fünf Minuten und erspart die Wand. Für farbige Motive mit einer Schicht pro Farbe ist das <a href='/layered-svg-maker/'>Werkzeug für Farbschichten</a> der richtige Ort."
    ]
   },
   {
    "h": "Große Schablone, kleiner Drucker: das gekachelte PDF",
    "p": [
     "Nicht jede Schablone braucht einen Plotter. Das Druck-PDF verteilt das Motiv in exakter Endgröße auf A4- oder Letter-Blätter, mit Überlappung an den Kanten, Passermarken zum Ausrichten, Seitenbeschriftung und einem 50-mm-Prüfbalken auf dem ersten Blatt. Ausdrucken, an den Marken zusammenkleben, ausschneiden — so entsteht eine 80-cm-Wandschablone aus einem normalen Drucker.",
     "Zwei Handgriffe entscheiden über das Maß. Erstens im Druckdialog 100 Prozent beziehungsweise Tatsächliche Größe wählen, nie Anpassen — sonst schrumpft jede Seite ein paar Prozent und die Marken passen nicht mehr. Zweitens den Prüfbalken mit dem Lineal nachmessen: Misst er 50 mm, stimmt die ganze Schablone; misst er weniger, war es der Druckdialog. Die Überlappung gibt Ihnen Klebefläche, ohne dass Linien verloren gehen — schneiden Sie die weiße Kante eines Blatts an der Marke ab und legen Sie es über das nächste."
    ]
   },
   {
    "h": "Endgröße in cm und die Dateien dahinter",
    "p": [
     "Die fertige Breite geben Sie in cm, mm oder Zoll ein, und sie steht exakt so in SVG, DXF und PDF. Das ist bei Schablonen wichtiger als bei fast allem anderen: Eine Tattoo-Vorlage, die 2 cm zu groß aus dem Drucker kommt, ist kein ungefährer Entwurf, sondern ein anderes Tattoo. Messen Sie die Stelle — Oberarm, Taschenfront, Wandfeld — und tragen Sie das Maß ein, statt später in der Software zu ziehen.",
     "Die SVG geht an Cricut und Laser, die DXF an Silhouette Studio Basic und viele Laserprogramme, die PNG dient als Vorschau oder zum Weitergeben. Für Silhouette-Arbeit aus Bildern allgemein hilft der <a href='/png-to-dxf-converter/'>PNG-zu-DXF-Konverter</a>. Und weil der Prüfbericht in Endgröße rechnet, sehen Sie vor dem Schnitt, ob das kleinste Detail bei Ihrer Breite noch sprüht oder schon zuklebt."
    ]
   },
   {
    "h": "Fehler bei der Schablone beheben",
    "p": ["Die meisten Schablonenprobleme sind Licht, Schwelle oder Stegbreite:"],
    "list": [
     "Teile fallen beim Ausschneiden heraus: Das sind Inseln ohne Verbindung. Automatische Stege einschalten und die Inselzahl vorher/nachher vergleichen.",
     "Das Motiv zerfällt in Flecken: Zu wenig Kontrast oder unruhiger Hintergrund. Neues Foto mit starkem Licht und ruhigem Grund, dann Schwelle und Flecken entfernen nachregeln.",
     "Stege reißen im Material: Breite in mm erhöhen oder stabileres Material nehmen. Die Warnung bei dünnen Stegen ist Orientierung — Ihr Material hat das letzte Wort.",
     "Farbe kriecht unter die Kanten: Schablone flach andrücken, aus größerer Entfernung nebeln statt fluten, und feine Details bei kleiner Endgröße vereinfachen.",
     "Das PDF ist zu klein: Im Druckdialog stand Anpassen statt 100 Prozent. Prüfbalken nachmessen, Einstellung ändern, neu drucken.",
     "Es fehlt Farbe oder Graustufen: Diese Schablone ist bewusst einlagig und einfarbig. Mehrtonige Arbeit gehört ins <a href='/layered-svg-maker/'>Schicht-Werkzeug</a>, ein Schriftzug in den <a href='/text-to-svg-converter/'>Text-zu-SVG-Konverter</a>."
    ]
   },
   {
    "h": "Privat gebaut — und wo die anderen Werkzeuge passen",
    "p": [
     "Alles läuft in Ihrem Browser-Tab: Das Bild wird nie hochgeladen, es gibt kein Konto und kein Wasserzeichen auf SVG, DXF, PNG oder PDF. Bei einem Tattoo-Entwurf oder einem unveröffentlichten Wandmotiv ist das keine Kleinigkeit. Kostenlos ist das Werkzeug ebenfalls; die Grenzen sind ehrlich benannt — einlagig statt mehrtonig, Schwelle statt KI-Freistellung, kein HEIC.",
     "Ein Schriftzug als Schablone beginnt besser als Text: Der <a href='/text-to-svg-converter/'>Text-zu-SVG-Konverter</a> macht aus getippten Worten reine Pfade. Ein Bild, das einfach nur nachgezeichnet werden soll, gehört in den <a href='/'>Haupt-Konverter von PNG zu SVG</a>, und farbige Motive mit einer Schicht pro Folienfarbe ins <a href='/layered-svg-maker/'>Schicht-Werkzeug</a>. Die Schablone mit Stegen bleibt hier."
    ]
   }
  ],
  "faq": [
   ["Was ist eine Insel, und warum brauche ich Stege?", "Eine Insel ist ein Stück Schablonenmaterial, das vollständig von ausgeschnittenem Bereich umschlossen ist — etwa das Innere eines O. Ohne Steg, eine schmale Materialbrücke zum Rest, fällt sie heraus. Das Werkzeug erkennt Inseln und setzt Stege automatisch; die Breite stellen Sie in mm ein."],
   ["Kann ich die Stege abschalten?", "Ja. Stege lassen sich ganz abschalten, etwa wenn Ihr Motiv keine Inseln hat oder Sie Stege lieber selbst in der Plottersoftware setzen. Die Inselzahl vorher und nachher zeigt, was die Automatik getan hätte."],
   ["Geht das auch ohne Plotter?", "Ja. Das gekachelte PDF verteilt die Schablone in Endgröße auf A4- oder Letter-Blätter mit Überlappung, Passermarken und Seitenbeschriftung. Ausdrucken, zusammenkleben, ausschneiden. Der 50-mm-Prüfbalken bestätigt das Maß."],
   ["Welche Bilder funktionieren am besten?", "Motive mit starkem Licht, klarem Kontrast und ruhigem Hintergrund. Es gibt keine KI-Hintergrundentfernung: Schwelle und Kontrast trennen Motiv und Grund, also hilft ein gutes Foto mehr als jeder Regler. HEIC wird nicht gelesen — vorher als JPG oder PNG exportieren."],
   ["Was unterscheiden die Modi Tattoo, Spray und Basteln?", "Es sind Voreinstellungen für Detail und Stegbreite: Tattoo feiner, Sprühen gröber mit breiteren Stegen, Basteln dazwischen. Danach bleibt jeder Regler von Hand einstellbar."],
   ["Gibt es mehrfarbige oder mehrtonige Schablonen?", "Nein, diese Schablone ist bewusst einlagig und einfarbig — eine Schicht, eine Farbe. Für Motive mit einer Schicht pro Folienfarbe nehmen Sie das Schicht-Werkzeug."],
   ["Wird mein Bild hochgeladen?", "Nein. Die Umwandlung läuft vollständig in Ihrem Browser, ohne Anmeldung und ohne Wasserzeichen. SVG, DXF, PNG und PDF entstehen auf Ihrem Rechner."]
  ]
 }
};
