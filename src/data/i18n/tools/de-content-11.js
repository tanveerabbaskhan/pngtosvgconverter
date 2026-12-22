// de content for bulk tool — Plotter/Stapelverarbeitung-led, cm/mm, decimal commas.
// Only shipped features claimed. No per-file overrides, no HEIC, no SVG input,
// no PDF/EPS, no unlimited guarantee. Sizes/counts are guidance, not measured stats.
module.exports = {
 "bulk-png-to-svg": {
  "lead": "PNG zu SVG als Stapelverarbeitung: viele Bilder gleichzeitig in Plotterdateien verwandeln und als ein ZIP mit einem Ordner pro Motiv herunterladen. Vor dem Download zeigt ein Prüfbericht, welche Datei beim Entgittern Ärger machen würde.",
  "desc": "PNG zu SVG Stapelverarbeitung: mehrere Bilder gleichzeitig als Plotterdateien, Prüfbericht pro Datei, ein ZIP mit SVG und DXF. Kostenlos, ohne Upload.",
  "def": "Stapelverarbeitung heißt: Statt jedes Motiv einzeln zu öffnen, nachzuzeichnen und zu speichern, laufen viele Bilder in einem Durchgang mit denselben Einstellungen durch. Der eigentliche Gewinn ist die Kontrolle davor: Jede Datei wird in der fertigen Breite geprüft, damit winzige Teile, haarfeine Linien und überladene Pfade auffallen, solange Folie noch nicht verschwendet ist.",
  "how": [
   ["Den ganzen Ordner auf einmal ablegen", "PNG, JPG, WebP, GIF, BMP und AVIF dürfen gemischt in einen Durchgang — alles, was Ihr Browser öffnen kann. Eine SVG im Stapel wird mit Begründung übersprungen, nicht stillschweigend fallen gelassen.", "Gemischte Formate · ein Durchgang", "pal"],
   ["Eine Einstellung für den Stapel", "2 bis 12 Farben, Glättung, Flecken entfernen, gestapelte oder ausgesparte Farbschichten, Hintergrund entfernen und Passermarken gelten für jedes Motiv, dazu eine fertige Breite für das ganze Set.", "Gemeinsame Einstellungen · 2–12 Farben", "vec"],
   ["Prüfbericht lesen", "Jede Datei bekommt vor dem Download eine Zeile: Status, Schichten, Pfade, Knoten, kleinstes Detail in der Endgröße und Warnungen bei Teilen unter 1,6 mm oder Linien unter 0,8 mm.", "Bericht pro Datei · Warnungen", "bars:Pfade|Knoten|Schichten"],
   ["Ein ZIP mit Ordnern laden", "Ein Ordner pro Motiv mit flacher SVG, SVG mit Farbschichten, DXF sowie SVG und DXF pro Schicht. Originalnamen bleiben erhalten; Namenskonflikte bekommen ein -2 und stehen in der _report.txt.", "ZIP · Ordner pro Motiv", "file:SVG|Stapel"]
  ],
  "why": ["Warum das Set hier statt Datei für Datei plotten", [
   ["Der Bericht kommt zuerst", "Warnungen erscheinen vor dem Download, solange eine schlechte Datei noch repariert oder aussortiert werden kann."],
   ["Ein Set, das zusammenpasst", "Eine Breite, eine Farbzahl, ein Schichtstil für alle Motive — das fertige Set wirkt wie aus einem Guss."],
   ["Nichts verlässt Ihren Rechner", "Die Umwandlung läuft im Browser: kein Upload, keine Anmeldung, kein Wasserzeichen auf Dateien, die Sie verkaufen oder plotten."]
  ]],
  "pdef": "Vier Schritte vom Bilderordner zum ZIP mit Plotterdateien. Der Schritt, der sonst gern ausfällt — jede Datei in Endgröße prüfen — ist hier eingebaut.",
  "steps": [
   ["Viele Bilder gemeinsam ablegen", "Das ganze Set auswählen oder den Ordnerinhalt hineinziehen. PNG, JPG und WebP gemischt ist in Ordnung. Kein Motiv zur Hand? Das Beispiel-Set mit 3 Designs laden.", "Dateinamen jetzt sinnvoll vergeben: Sie werden die Ordnernamen im ZIP."],
   ["Gemeinsame Einstellungen einmal setzen", "2 bis 12 Farben, Glättung, Flecken entfernen, gestapelt oder ausgespart, Hintergrund entfernen und Passermarken wählen. Dann eine fertige Breite in cm, mm oder Zoll für alle Motive eingeben.", "Einstellungen für das detailreichste Motiv wählen, nicht für das einfachste."],
   ["Jede Zeile des Berichts lesen", "Status, Schichten, Pfade und Knoten pro Datei prüfen, dazu das kleinste Detail bei Ihrer Endbreite. Markierte Dateien reparieren oder herausnehmen: winzige Teile, dünne Linien, über etwa 5.000 Pfade, offene oder doppelte Pfade.", "Übersprungene und fehlgeschlagene Dateien bleiben mit Grund in der Liste — nichts verschwindet leise."],
   ["ZIP herunterladen", "Jedes Motiv liegt im eigenen Ordner mit flacher SVG, Schicht-SVG, DXF und Dateien pro Schicht. Die _report.txt im ZIP zeigt alle Umbenennungen.", "Zwei Dateien mit gleichem Namen? Die zweite wird zu name-2, nie überschrieben."]
  ],
  "cdef": "Der Bericht beurteilt jedes Motiv in der Breite, die wirklich geplottet wird: Ein Teil, das bei 25 cm sauber entgittert, kann bei 7,6 cm reißen. Die Schwellen unten sind Orientierung für übliche Plotter- und Flexfolie, keine harten Grenzen.",
  "table": {
   "cap": "Warnungen im Prüfbericht und was dann zu tun ist (Orientierung in Endgröße)",
   "cols": ["Warnung", "Wird markiert, wenn", "Übliche Lösung"],
   "rows": [
    ["Winzige Teile", "Ein Teil ist schmaler als 1,6 mm", "Motiv größer plotten, eine Farbe weniger wählen oder das Detail in der Vorlage vereinfachen"],
    ["Dünne Linien", "Eine Linie ist schmaler als 0,8 mm", "Linie in der Vorlage verstärken oder dieses Motiv größer schneiden"],
    ["Zu viele Pfade", "Eine Datei überschreitet etwa 5.000 Pfade", "Farbzahl senken, Glättung erhöhen oder Flecken entfernen einschalten"],
    ["Offene oder doppelte Pfade", "Konturen schließen nicht, oder derselbe Pfad wiederholt sich", "Vorlage bereinigen und diese eine Datei erneut durch den Stapel schicken"],
    ["Übersprungen oder fehlgeschlagen", "Eine SVG als Eingabe oder eine Datei, die der Browser nicht öffnen kann", "SVGs in die Schicht- oder DXF-Werkzeuge geben; fehlgeschlagenes Bild neu exportieren"]
   ]
  },
  "bars": {
   "title": "Typische Stapelgrößen in Plotter-Shops",
   "cap": "Orientierung, keine gemessene Grenze: Das Werkzeug setzt keine künstliche Dateigrenze, aber der Arbeitsspeicher Ihres Browsers ist die praktische Obergrenze für sehr große Stapel.",
   "rows": [["Beispiel-Set", 3], ["Ein Shop-Listing als Set", 10], ["Icon- oder Logo-Set", 24], ["Saisonale Motivserie", 40], ["Komplette Shop-Auffrischung", 60]],
   "max": 60,
   "unit": "Motive"
  },
  "sections": [
   {
    "h": "Der Prüfbericht ist der Punkt, nicht die Zugabe",
    "p": [
     "Fünfzig Dateien umzuwandeln ist leicht; zu wissen, welche drei auf der Schneidematte scheitern, ist die eigentliche Arbeit. Deshalb steht der Bericht vor dem Download, eine Zeile pro Datei: Status, Schichtzahl, Pfad- und Knotenzahlen, das kleinste Detail in mm bei Ihrer Endbreite und klare Warnungen. Ein Motiv kann am Bildschirm in jeder Zoomstufe perfekt aussehen und trotzdem einen Punkt von 1,0 mm verstecken, den kein Entgitterhaken sauber anhebt.",
     "Lesen Sie ihn wie eine Packliste. Dateien ohne Warnung gehen direkt ins ZIP. Eine markierte Datei ist eine Entscheidung, kein Aus: das Set etwas größer plotten, die Farbzahl senken, damit fummelige Details zusammenwachsen, oder dieses eine Motiv herausnehmen und die Vorlage überarbeiten. Übersprungene und fehlgeschlagene Dateien stehen mit Grund in derselben Tabelle — ein fehlendes Motiv fällt jetzt auf, nicht erst bei der Kundenbestellung."
    ]
   },
   {
    "h": "Ein ZIP, ein Ordner pro Motiv, Dateinamen bleiben",
    "p": [
     "Der Download spiegelt, wie Shops tatsächlich ablegen. Jedes Motiv bekommt einen eigenen Ordner mit Ihrem Originalnamen: darin die flache SVG für den einfarbigen Schnitt, die SVG mit einer Farbschicht pro Folienfarbe, eine DXF für Silhouette und Laser sowie SVG und DXF pro Schicht fürs Schneiden Farbe für Farbe. Keine Umbenennungsrunde hinterher, kein Raten zwischen motiv-37-final-v2 und motiv-38.",
     "Namenskonflikte werden offen behandelt. Tragen zwei Vorlagen denselben Namen — etwa ein PNG und ein JPG desselben Motivs — wird der zweite Ordner mit -2 umbenannt statt den ersten zu überschreiben, und jede Umbenennung steht in der _report.txt im ZIP. Schauen Sie dort zuerst hinein, wenn ein Ordnername fremd wirkt; dort steht auch, was übersprungen wurde und warum."
    ]
   },
   {
    "h": "Für Plotter-Shops und Verkäufer mit ganzen Motivserien",
    "p": [
     "Ein Listing besteht selten aus einem Motiv. Es sind zwölf Varianten, ein Saison-Bundle oder dieselbe Vorlage für Tasse, Shirt und Tasche. Einzeln umgewandelt driftet das Set auseinander: eine Datei mit 6 Farben, die nächste mit 5, Breiten aus dem Gedächtnis getippt. Der Stapel sperrt das Rezept fest — gleiche Farben, gleicher Schichtstil, gleiche Endbreite — damit sich das Set beim Kunden in der Plottersoftware einheitlich verhält.",
     "Auch hier verdient der Bericht seinen Platz. Pfadzahlen nahe 5.000 warnen Sie, bevor ein Käufer an einem Importfehler scheitert und Ihnen schreibt, und die Spalte mit dem kleinsten Detail sagt, ob die Tassenversion mit 7,6 cm Breite entgittert oder zerfetzt. Braucht ein Motiv tiefere Schichtarbeit, als die gemeinsamen Einstellungen hergeben, gehört diese eine Datei in das Werkzeug zum <a href='/layered-svg-maker/'>SVG in Farbschichten zerlegen</a>, statt den ganzen Stapel um sie herum zu verbiegen."
    ]
   },
   {
    "h": "Icon-Sets, Logo-Sets und der gemischte Ordner",
    "p": [
     "Echte Ordner sind unordentlich. Ein Logo-Set kommt als PNGs vom Grafiker, JPGs aus einer Kunden-Mail und WebPs von einer Website, mit einem GIF und einer BMP dazwischen. Weil das Öffnen im Browser passiert, kann alles mit in denselben Durchgang, was der Browser dekodieren kann — PNG, JPG, WebP, GIF, BMP, AVIF — und kommt im gleichen Format, in gleicher Breite und mit gleicher Schichtstruktur heraus. Diese Einheitlichkeit macht ein Icon-Set brauchbar, und genau sie geht beim Umwandeln einzeln verloren.",
     "Zwei ehrliche Ausnahmen. SVG-Dateien werden mit Begründung übersprungen, weil ein Vektor durch Nachzeichnen nur schlechter würde; zerlegen Sie diese in <a href='/layered-svg-maker/'>Farbschichten</a> oder schicken Sie sie Richtung DXF. Und ein Foto, das sich in einen Clipart-Stapel verirrt hat, wird tausende Pfade erzeugen und jede Warnung auslösen — der Bericht tut dann genau seine Arbeit. Nehmen Sie das Foto heraus; flache, kräftige Motive sind das Material für Stapel."
    ]
   },
   {
    "h": "Gemeinsame Einstellungen: der Kompromiss, bewusst gewählt",
    "p": [
     "Ein Rezept für alle Dateien ist die Geschwindigkeit und zugleich die Grenze. Es gibt keine Einstellung pro Datei und kein automatisches Preset, das pro Bild rät. Wählen Sie also für das schwierigste Motiv im Set: die Farbzahl, die sein Detail hält, die Glättung, die seine Ecken nicht schmilzt. Einfachere Motive im selben Stapel kommen einfach sauber heraus. Braucht eine Vorlage wirklich andere Behandlung, läuft sie als eigener kleiner Stapel — zwei ZIPs schlagen ein verwässertes Set.",
     "Die Breite verdient denselben Gedanken. Eine Endbreite für alle Motive heißt: Ein breites Banner und ein hohes Abzeichen enden gleich breit und unterschiedlich hoch — richtig für ein Shirt-Set, falsch für einen Aufkleberbogen mit gleicher Höhe. Sortieren Sie Stapel nach dem späteren Schnitt, nicht nur nach Ordner. Passermarken helfen beim Ausrichten der Farbschichten, wenn mehrere Farben übereinander müssen. Für ein einzelnes Bild mit Sonderwünschen ist der <a href='/'>Haupt-Konverter von PNG zu SVG</a> der kürzere Weg, und Größen für Cricut-Matten stehen bei <a href='/png-to-svg-for-cricut/'>PNG zu SVG für Cricut</a>."
    ]
   },
   {
    "h": "Fehler im Stapel beheben",
    "p": ["Die meisten Stapelprobleme sind eine einzelne Datei, die aus der Reihe tanzt, nicht der ganze Durchgang:"],
    "list": [
     "Eine schlechte Datei unter fünfzig: Der Bericht nennt sie samt Grund. Nur dieses Motiv reparieren oder entfernen und erneut laufen lassen — oder den Rest jetzt laden und den Nachzügler getrennt nachholen. Die anderen neunundvierzig sind keine Geiseln.",
     "Ein Ordner heißt plötzlich name-2: Zwei Vorlagen teilten einen Dateinamen. Die _report.txt im ZIP listet den Konflikt; benennen Sie die Vorlagen um, wenn der Unterschied für Ihren Shop zählt.",
     "Die Größen wirken im Set uneinheitlich: Jedes Motiv bekam dieselbe Endbreite, also schwanken die Höhen mit den Proportionen der Vorlagen. Nach Ausrichtung stapeln oder gleiche Breiten als Regel des Sets akzeptieren.",
     "Der Browser wird bei einem riesigen Stapel träge: Es gibt keine künstliche Dateigrenze, aber der Speicher ist endlich und jedes Motiv wird lokal nachgezeichnet. Sehr große Sets in Durchgänge von wenigen Dutzend teilen, besonders bei großen Vorlagen.",
     "Ein Motiv ist in tausende Pfade explodiert: Vermutlich ein Foto oder stark texturiertes JPG unter flacher Clipart. Farben senken, Glättung erhöhen und erneut versuchen — oder ganz aus dem Stapel nehmen.",
     "Eine SVG wurde übersprungen: Absicht. Vektoren werden hier nicht nachgezeichnet; in Farbschichten zerlegen oder für Silhouette-Arbeit Richtung DXF konvertieren."
    ]
   },
   {
    "h": "Privat gebaut — und wo die anderen Werkzeuge passen",
    "p": [
     "Alles läuft in Ihrem Browser-Tab. Motive werden nie hochgeladen, es gibt kein Konto anzulegen und kein Wasserzeichen auf den Dateien — wichtig, wenn der Stapel die noch unveröffentlichten Listings des nächsten Monats enthält. Die Kehrseite der lokalen Verarbeitung ist der Speicherhinweis oben: Ihr Rechner macht die Arbeit, also gehören enorme Stapel geteilt statt erzwungen.",
     "Stapelverarbeitung ist für Sets. Ein einzelnes Bild gehört in den <a href='/'>Haupt-Konverter</a>, wo Sie an einer Nachzeichnung feilen können. Tiefe Entscheidungen zu Farbschichten gehören ins <a href='/layered-svg-maker/'>Schicht-Werkzeug</a>. Wer mit Silhouette Studio Basic nur DXF braucht, nimmt den <a href='/png-to-dxf-converter/'>PNG-zu-DXF-Konverter</a> — wobei jeder Ordner im Stapel-ZIP ohnehin eine DXF enthält, sodass ein Shop mit Cricut und Silhouette beide aus einem Durchgang bedient."
    ]
   }
  ],
  "faq": [
   ["Wie viele Bilder kann ich gleichzeitig umwandeln?", "Das Werkzeug setzt keine künstliche Dateigrenze; wenige Dutzend Motive in einem Durchgang sind normaler Gebrauch. Die ehrliche Grenze ist der Arbeitsspeicher Ihres Browsers, weil das Nachzeichnen lokal läuft: Sehr große Stapel oder Stapel mit riesigen Vorlagen in kleinere Durchgänge teilen."],
   ["Welche Formate dürfen in denselben Stapel?", "PNG, JPG, WebP, GIF, BMP und AVIF — alles, was Ihr Browser öffnen kann — lassen sich mischen. SVG-Dateien werden mit Begründung im Bericht übersprungen, weil ein Vektor in Schichten zerlegt oder konvertiert gehört, nicht nachgezeichnet."],
   ["Was prüft der Prüfbericht genau?", "Jede Datei bekommt vor dem Download eine Zeile: Status, Schichten, Pfade, Knoten und das kleinste Detail in mm bei Ihrer Endbreite. Gewarnt wird bei Teilen unter 1,6 mm, Linien unter 0,8 mm, Dateien über etwa 5.000 Pfaden sowie offenen oder doppelten Pfaden. Übersprungene und fehlgeschlagene Dateien stehen mit Grund in der Liste."],
   ["Kann jedes Motiv eigene Einstellungen haben?", "Nein — ein gemeinsames Rezept macht den Stapel einheitlich: Farben, Glättung, Flecken entfernen, Schichtstil, Hintergrund entfernen, Passermarken und Endbreite gelten für alle. Ein Motiv mit Sonderbedarf läuft als eigener kleiner Stapel."],
   ["Was steckt im ZIP?", "Ein Ordner pro Motiv mit Ihrem Originalnamen, darin flache SVG, SVG mit Farbschichten, DXF sowie SVG und DXF pro Schicht. Teilen zwei Vorlagen einen Namen, bekommt der zweite Ordner ein -2, und die _report.txt im ZIP listet jede Umbenennung, jeden übersprungenen und jeden fehlgeschlagenen Eintrag."],
   ["Warum ist eine Datei gescheitert, während der Rest lief?", "Meist ein Format, das der Browser nicht öffnen kann, eine absichtlich übersprungene SVG oder eine Vorlage, die so detailreich ist, dass sie die Pfadwarnungen auslöst. Der Bericht nennt den Grund pro Datei, und der Rest des Stapels lädt trotzdem herunter."],
   ["Werden meine Motive irgendwo hochgeladen?", "Nein. Die Umwandlung läuft vollständig in Ihrem Browser, ohne Anmeldung und ohne Wasserzeichen. Das heißt auch: Ihr Rechner zeichnet nach, weshalb das Teilen enormer Stapel alles flüssig hält."]
  ]
 }
};
