// Deutsche Guide-/Vergleichsseiten, 2026-12-21. Eigenständig formuliert nach
// deutscher Suchintention (Plotter/Entgittern), keine wörtliche Übersetzung.
module.exports = {
  convert: {
    title: 'PNG in SVG umwandeln: Einstellungen für saubere Vektoren',
    desc: 'PNG in SVG umwandeln, Schritt für Schritt: passende Vorlage, Farbanzahl und Glättung für Logo, Icon und Plotterdatei – plus die Fehler, die Kanten ruinieren.',
    h1: 'PNG in SVG umwandeln – ohne ausgefranste Kanten',
    lead: 'Ein PNG besteht aus Pixeln, ein SVG aus Formen. Beim Umwandeln werden die Pixel als Pfade nachgezeichnet – und die Einstellungen entscheiden, ob daraus ein sauberes Logo wird oder tausend wackelige Kleckse. Diese Anleitung geht die Entscheidungen der Reihe nach durch.',
    crumb: 'PNG in SVG umwandeln',
    cta: { label: 'Kostenlosen PNG-zu-SVG-Konverter öffnen', path: '/' },
    sections: [
      { h: 'Vor dem Start: Lässt sich dein PNG überhaupt vektorisieren?', p: [
        'Flächige Grafiken lassen sich gut nachzeichnen: Logos, Icons, Cliparts, Unterschriften und Diagramme mit wenigen, klaren Farben. Fotos und weiche Farbverläufe dagegen nicht – eine Vektordatei kennt nur flächige Farbzonen, aus einem Himmelsverlauf werden sichtbare Streifen. Soll ein Foto ein Foto bleiben, behalte das PNG.',
        'Nimm immer die größte Version, die du hast. Ein Logo mit 2000 px gibt dem Tracer saubere Kanten; dasselbe Logo mit 200 px zwingt ihn zu raten, wo die Kurven waren – und dieses Raten sieht man als Beulen. Hat das PNG einen weißen Kasten um die Grafik, nimm wenn möglich eine transparente Version, sonst wird der Hintergrund als eigene Form mitgezeichnet.',
      ] },
      { h: 'In fünf Schritten zum SVG', list: [
        'PNG auf den Konverter ziehen (oder mit Strg+V einfügen). Es wird nichts hochgeladen, das Nachzeichnen läuft komplett in deinem Browser.',
        'Vorlage passend zur Grafik wählen: Logo für flächige Markenzeichen, Illustration für Comics, Linienzeichnung für Skizzen und Unterschriften, Foto für posterisierte Foto-Art.',
        'Farbanzahl auf die tatsächlich vorhandenen flächigen Farben einstellen. Ein zweifarbiges Logo mit 24 Farben bekommt Rausch-Ebenen dazu; ein Comic mit nur 4 Farben verliert seine Schattierung.',
        'Glättung so einstellen, bis die Ecken stimmen: niedriger hält Ecken scharf, höher rundet die Pixeltreppen ab. Immer nur einen Regler ändern und die Live-Vorschau beobachten.',
        'Bei 200–400 % Zoom mit dem Ziehgriff vergleichen, Knotenanzahl und Dateigröße prüfen, dann SVG herunterladen oder den Code kopieren.',
      ] },
      { h: 'Einstellungen je nach Bildtyp', p: [
        'Diese Startwerte stammen aus den Vorlagen des Konverters. Sieh sie als erste Schätzung und feile dann an der Vorschau nach – richtig ist die Zahl, bei der Kanten aufhören zu wackeln und kleine Details überleben.',
      ], table: { cap: 'Empfohlene Start-Einstellungen nach PNG-Typ', cols: ['PNG-Typ', 'Vorlage', 'Farben', 'Detail', 'Glättung', 'Flecken entfernen'], rows: [
        ['Logo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Icon', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Flächige Illustration', 'Illustration', '12–20', '75%', '45%', '8 px²'],
        ['Linienzeichnung / Skizze', 'Linienzeichnung (Mono)', '2 (Tinte)', '85%', '35%', '4 px²'],
        ['Unterschrift', 'Mono, Schwelle 160', '2 (Tinte)', '85%', '55%', '3 px²'],
        ['Gescanntes Dokument', 'Mono + Entrauschen 1,5', '2 (Tinte)', '85%', '40%', '40 px²'],
        ['Fotografie', 'Foto', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'Die vier Fehler, die jede Vektorisierung ruinieren', list: [
        'Zu viele Farben. Kantenglättung erzeugt Zwischentöne; wer 64 Farben verlangt, bekommt daraus Halo-Schichten um jede Form. Richte dich stattdessen nach der echten Palette.',
        'Alles glattbügeln. Hohe Glättung schmilzt scharfe Logo-Ecken und dünne Buchstabenstriche weg. Logos wollen meist 20–30 %, nicht 80 %.',
        'Flecken ignorieren. Staub, JPEG-Rauschen und Papierkorn werden zu Hunderten winziger Pfade – die Datei bläht sich auf, und beim Plotten musst du jeden Krümel einzeln entgittern. „Flecken entfernen“ so weit hochdrehen, bis sie verschwinden, dann stoppen: Zu weit, und Punkte auf dem i verschwinden gleich mit.',
        'Eine winzige Vorlage nachzeichnen. Ein hochskaliertes Favicon mit 64 px kann keine Details erfinden. Rechne mit einem weichen Ergebnis – oder zeichne das Zeichen vorher größer neu.',
      ] },
      { h: 'Ergebnis prüfen, bevor du herunterlädst', p: [
        'Zoome hinein und schau dir drei Stellen an: Ecken (scharf, wo das Original scharf ist), Kurven (glatt statt facettiert) und Löcher (das Innere von Buchstaben wie O, A und e muss leer sein, nicht gefüllt). Dann ein Blick auf die Zahlen: Braucht ein Logo nur wenige hundert Knoten, zeigt aber mehrere tausend, ist es überzeichnet – Detail oder Farbanzahl senken und neu tracen. Für eine Plotterdatei gilt: Jeder überflüssige Knoten ist ein Schnitt, den du später entgittern musst.',
        'Öffne das heruntergeladene SVG zum Schluss einmal in dem Programm, mit dem du wirklich arbeitest – Figma, Illustrator, Inkscape, deine Plottersoftware oder deine Website. Dort zeigt sich eine falsche Größe oder ein verstecktes Hintergrund-Rechteck, nicht in der Vorschau.',
      ] },
      { h: 'Wann du besser nicht umwandelst', p: [
        'Behalte das PNG bei Fotos, Screenshots mit kleinem Text und Bildern, bei denen die Farbverläufe der eigentliche Punkt sind. Umwandeln lohnt sich, wenn die Grafik flächig ist und du sie größer, schärfer, farblich editierbar oder als Plotterdatei brauchst. Unsicher, welches Format dein Projekt braucht? Der PNG-vs.-SVG-Vergleich unten geht die Entscheidung durch.',
      ] },
    ],
    faq: [
      ['Wird die Qualität besser, wenn ich PNG in SVG umwandle?', 'Details, die nie da waren, kommen nicht dazu – aber die Verpixelung verschwindet: Die nachgezeichneten Formen skalieren auf jede Größe, ohne zu verschwimmen. Ein sauberes, großes PNG ergibt ein sauberes SVG; ein winziges, unscharfes ein glattes, aber vereinfachtes.'],
      ['Warum ist mein SVG größer als das PNG?', 'Fotos und Farbverläufe brauchen viele Formen, das kann ein gut komprimiertes PNG übertreffen. Farben reduzieren, Detail senken, „Flecken entfernen“ erhöhen – oder akzeptieren, dass dieses Bild ein PNG bleiben sollte.'],
      ['Bleibt der Text in meinem PNG editierbar?', 'Nein. Buchstaben werden als Umrisse nachgezeichnet, sie skalieren perfekt, sind aber kein lebender Text mehr. Wichtigen Text im Designprogramm neu tippen, wenn du ihn später ändern willst.'],
      ['Geht das auch mit transparentem Hintergrund?', 'Ja. Transparente Pixel werden nie zu Formen, das SVG behält seinen durchsichtigen Hintergrund. Bei weißem Hintergrund im Konverter „Hintergrund entfernen“ einschalten.'],
      ['Ist das kostenlos, und wird meine Datei hochgeladen?', 'Der Konverter ist kostenlos, ohne Anmeldung und ohne Wasserzeichen, und das PNG wird komplett in deinem Browser nachgezeichnet – die Datei erreicht nie einen Server.'],
    ],
    related: [
      ['PNG vs. SVG: Welches Format brauchst du?', '/compare/png-vs-svg/'],
      ['Logo in SVG umwandeln', '/logo-to-svg-converter/'],
      ['Transparentes Bild in SVG umwandeln', '/transparent-image-to-svg-converter/'],
      ['SVG-Knoten reduzieren', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG vs. SVG: Unterschied einfach erklärt – was ist besser?',
    desc: 'Unterschied PNG und SVG: Welches Format für Logo, Website, Druck und Plotter? Skalierung, Dateigröße und Transparenz im Vergleich – mit klarer Empfehlung.',
    h1: 'PNG vs. SVG: Welches Format solltest du wirklich nehmen?',
    lead: 'Keines der beiden Formate ist pauschal „besser“. PNG speichert Pixel und ist bei Fotos unschlagbar; SVG speichert Formen und ist bei Logos, Icons und allem, was skalieren muss, unschlagbar. Entscheidend ist, was das Bild ist und wo es landen soll.',
    crumb: 'PNG vs. SVG',
    cta: { label: 'PNG kostenlos in SVG umwandeln', path: '/' },
    sections: [
      { h: 'Der Unterschied in einem Satz', p: [
        'Ein PNG ist ein Raster aus farbigen Pixeln mit fester Größe: Vergrößerst du es, dehnen sich die Pixel zu Unschärfe. Ein SVG ist eine Liste mathematischer Formen – Linien, Kurven und Füllungen –, die Browser oder Drucker in genau der Größe neu zeichnet, die du verlangst. So ist dieselbe Datei bei 16 px scharf und auf Plakatgröße auch.',
      ] },
      { h: 'Direkt nebeneinander', table: { cap: 'PNG und SVG im Vergleich – worauf es in echten Projekten ankommt', cols: ['Eigenschaft', 'PNG (Raster)', 'SVG (Vektor)'], rows: [
        ['Skalierung', 'Wird beim Vergrößern unscharf oder pixelig', 'Skaliert ohne Verlust auf jede Größe'],
        ['Dateigröße', 'Wächst mit Pixelzahl und Detail', 'Wächst mit Formkomplexität; winzig bei flächiger Grafik'],
        ['Fotos', 'Exzellent – Millionen Farben, weiche Verläufe', 'Schwach – Verläufe werden zu flächigen Streifen'],
        ['Logos und Icons', 'Braucht für jede Größe einen neuen Export', 'Eine Datei für jede Größe, oft nur wenige KB'],
        ['Transparenz', 'Ja, Alphakanal', 'Ja, leerer Raum ist einfach transparent'],
        ['Bearbeiten', 'Pixel im Rastereditor bearbeiten', 'Formen und Farben in Figma, Illustrator, Inkscape'],
        ['Styling mit CSS', 'Nicht möglich', 'Möglich, wenn das SVG direkt in der Seite steckt'],
        ['Animation', 'Nur als APNG oder Bildfolge', 'Formen lassen sich mit CSS oder JavaScript animieren'],
        ['Plotter und Laser', 'Die Klinge hat keinen Pfad, dem sie folgen kann', 'Geschlossene Pfade sind genau das, was Plotter und Laser schneiden'],
        ['Druck und Beschilderung', 'Braucht ein hochauflösendes Original', 'Auflösungsunabhängig bei jeder Druckgröße'],
      ] } },
      { h: 'Wann PNG gewinnt', list: [
        'Fotos und fotoähnliche Grafiken mit Farbverläufen, Schatten und Struktur.',
        'Screenshots und Bilder mit kleinem Text, der pixelgenau bleiben muss.',
        'Überall, wo SVG nicht akzeptiert wird: Viele Social-Media-Plattformen, E-Mail-Programme und ältere Software wollen weiterhin PNG oder JPG.',
        'Komplexe Bilder, bei denen ein SVG-Trace größer wäre als das PNG, aus dem er stammt.',
      ] },
      { h: 'Wann SVG gewinnt', list: [
        'Logos, Icons, Illustrationen und Diagramme – alles Flächige, das in mehreren Größen vorkommt.',
        'Websites: eine kleine Datei, gestochen scharf auf Retina-Displays, per CSS umfärbbar.',
        'Druck, Beschilderung, Merch und Stickerei, wo dieselbe Grafik in vielen Größen produziert wird.',
        'Schneiden und Gravieren: Plotter, Laser und Folienmaschinen brauchen Vektorpfade – nur so wird aus der Grafik eine brauchbare Plotterdatei, die sich sauber entgittern lässt.',
      ] },
      { h: 'Der Mythos von der Dateigröße', p: [
        '„SVG ist immer kleiner“ stimmt nur für flächige Grafiken. Ein einfaches Logo kann als SVG 3 KB groß sein und als großes PNG 80 KB. Zeichnest du aber ein Foto nach, kann das SVG auf Megabyte winziger Pfade anwachsen, während das PNG bei wenigen hundert Kilobyte bleibt. Entscheidend ist die Komplexität: Formen sind billig, Pixel sind billig – wovon dein Bild weniger hat, gewinnt.',
      ] },
      { h: 'Die schnelle Entscheidung', list: [
        'Ist es ein Foto oder voller Farbverläufe? PNG behalten (oder JPG/WebP).',
        'Ist es eine flächige Grafik, die in mehr als einer Größe gebraucht wird? SVG nehmen.',
        'Muss eine Maschine es schneiden oder gravieren? SVG, keine Diskussion.',
        'Hast du von einer flächigen Grafik nur ein PNG? Umwandeln – das Tracen baut die Formen neu auf, und die Anleitung unten zeigt die Einstellungen, die es sauber halten.',
      ] },
    ],
    faq: [
      ['Hat SVG bessere Qualität als PNG?', 'Bei flächigen Grafiken praktisch ja: Es wird nie pixelig. Bei Fotos behält PNG Details, die ein SVG-Trace zu Streifen abflachen würde. Die Qualität hängt vom Bild ab, nicht allein vom Format.'],
      ['Kann ich aus einem PNG ein echtes SVG machen?', 'Ja, durch Nachzeichnen: Der Konverter findet jede Farbzone und zeichnet sie als Vektorpfade neu. Einfach eine .png-Datei in .svg umzubenennen funktioniert nicht – die Pixel stecken dann immer noch drin.'],
      ['Was ist kleiner, PNG oder SVG?', 'Flächige Logos und Icons sind als SVG meist deutlich kleiner. Fotos und detailreiche Illustrationen sind meist als PNG kleiner. Vor der Entscheidung beide Dateigrößen ansehen.'],
      ['Unterstützen Browser und Handys SVG?', 'Jeder moderne Browser zeigt SVG an, es ist der Standard für Web-Icons und Logos. Manche Social-Media-Plattformen und E-Mail-Programme lehnen es noch ab – für die ein PNG exportieren.'],
      ['Sollte mein Logo PNG oder SVG sein?', 'Das Original als SVG behalten, damit es vom Favicon bis zur Beschilderung skaliert, und PNG-Kopien in den Größen exportieren, die einzelne Plattformen verlangen.'],
    ],
    related: [
      ['PNG in SVG umwandeln: so geht es', '/guides/how-to-convert-png-to-svg/'],
      ['Rastergrafik in Vektor umwandeln', '/raster-to-vector-converter/'],
      ['SVG in PNG umwandeln', '/svg-to-png-converter/'],
      ['SVG-Knoten reduzieren', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'SVG-Knoten reduzieren, ohne die Form zu zerstören',
    desc: 'Zu viele Knoten machen SVGs langsam, riesig und unplottbar. Fünf Wege, SVG-Knoten zu reduzieren – neu tracen, vereinfachen, Präzision – plus die Kontrolle danach.',
    h1: 'SVG-Knoten reduzieren, ohne die Form zu zerstören',
    lead: 'Jeder Punkt auf einem Pfad ist ein Knoten. Ein sauberes Logo braucht wenige hundert; ein sorgloser Trace kann zehntausende erzeugen – dann rendert die Datei langsam, lässt sich mühsam bearbeiten und wird von der Plottersoftware abgelehnt. So bringst du die Zahl sicher herunter.',
    crumb: 'SVG-Knoten reduzieren',
    cta: { label: 'SVG-Optimierer öffnen', path: '/svg-optimizer/' },
    sections: [
      { h: 'Warum die Knotenanzahl zählt', p: [
        'Knoten sind die Ankerpunkte, aus denen ein Pfad gebaut ist. Browser müssen jeden einzelnen bei jedem Rendern berechnen, Editoren werden beim Auswählen träge, und Cricut Design Space lehnt SVGs mit mehr als etwa 5.000 Pfaden ab. Die Dateigröße folgt derselben Kurve: Jeder Knoten sind Zahlen in der Datei, halb so viele Knoten bedeuten grob halb so viele Pfaddaten. Beim Plotten kommt dazu: Jeder überflüssige Knoten ist ein Schnitt mehr, den du hinterher entgittern musst.',
        'Ziel ist nicht die kleinstmögliche Zahl. Entfernst du zu viele, werden Kurven facettiert, Ecken runden ab und dünne Details kollabieren. Ziel ist die kleinste Knotenzahl, die in der Größe, in der die Grafik benutzt wird, noch identisch aussieht.',
      ] },
      { h: 'Erst herausfinden, wo die Knoten stecken', p: [
        'Öffne die Datei in einem SVG-Betrachter oder Editor und prüfe die Summen: Pfade, Knoten und Dateigröße. Ein einzelner Pfad mit 20.000 Knoten deutet auf einen überdetailierten Trace hin. Hunderte winziger Pfade deuten auf Flecken-Rauschen hin. Lange Dezimalzahlen überall deuten auf übertriebene Präzision hin. Jede Ursache hat eine andere Lösung, also erst diagnostizieren, dann optimieren.',
      ] },
      { h: 'Fünf Wege, Knoten zu reduzieren – in dieser Reihenfolge', list: [
        'Mit weniger Farben und weniger Detail neu tracen. Das ist bei nachgezeichneter Grafik der größte Hebel: Jede Farbschicht und jede Detailstufe fügt Pfade hinzu. Ein Logo, das mit 8 statt 32 Farben getraced wird, verliert oft die meisten Knoten ohne sichtbare Veränderung.',
        'Beim Tracen „Flecken entfernen“ und Glättung erhöhen. Staub und Kantenglättungs-Säume werden zu winzigen Pfaden; sie beim Tracen zu entfernen ist sauberer, als sie hinterher zu löschen.',
        'Bestehende Pfade vereinfachen. Pfadvereinfachung (in Inkscape, Illustrator oder einem Optimierer) entfernt Knoten, die die Kurve kaum verändern. An einer Kopie arbeiten und bei 200 % Zoom vergleichen.',
        'Zahlenpräzision runden. Koordinaten wie 123,456789 haben keine sichtbare Bedeutung; zwei Dezimalstellen reichen für Bildschirm und die meisten Drucke. Das schrumpft die Datei, ohne einen einzigen Knoten zu entfernen.',
        'Löschen, was niemand sieht: versteckte Ebenen, leere Gruppen, Editor-Metadaten und Formen, die komplett von anderen verdeckt sind. Pfade mit gleicher Füllung zusammenzuführen senkt den Overhead zusätzlich.',
      ] },
      { h: 'Optimierer, Kompressor oder Minifier?', table: { cap: 'Welches Aufräum-Werkzeug was mit deinem SVG macht', cols: ['Werkzeug', 'Entfernt Knoten?', 'Rundet Zahlen?', 'Am besten für'], rows: [
        ['SVG-Optimierer', 'Indirekt, über Aufräumen', 'Ja, sicher', 'Alltägliches Aufräumen, das die Grafik identisch lässt'],
        ['SVG-Kompressor', 'Aggressiv, mit Präzisionsverlust', 'Ja, hart', 'Kleinstmögliche Datei fürs Web'],
        ['SVG-Minifier', 'Nein', 'Optional', 'Verlustfreies Entfernen von Leerzeichen und Kommentaren'],
        ['Quellbild neu tracen', 'Ja, an der Quelle', 'Nicht anwendbar', 'Traces, die von Anfang an überdetailiert waren'],
      ] } },
      { h: 'Prüfen, dass du nichts kaputt gemacht hast', p: [
        'Vergleiche Vorher und Nachher nebeneinander in der größten Größe, in der die Grafik benutzt wird, und dann noch einmal in die engste Kurve und die dünnste Linie hineingezoomt. Prüfe Löcher in Buchstaben, scharfe Ecken und jede Stelle, an der zwei Formen aufeinandertreffen. Soll geplottet werden, stelle sicher, dass die Pfade noch geschlossen sind und die Pfadanzahl im Limit deiner Maschinensoftware liegt, bevor du Material verschwendest.',
      ] },
    ],
    faq: [
      ['Wie viele Knoten sollte ein SVG haben?', 'Ein einfaches Logo: wenige hundert. Eine detailreiche Illustration: wenige tausend. Zehntausende bedeuten meist, dass die Trace-Einstellungen für die Grafik zu detailiert waren.'],
      ['Senkt Knoten reduzieren die Qualität?', 'Nur jenseits des Punkts, an dem entfernte Knoten die Kurve geformt haben. Sorgfältig gemacht sieht die Grafik in normalen Größen identisch aus – vor dem Überschreiben des Originals immer hineingezoomt vergleichen.'],
      ['Warum lehnt Cricut mein SVG ab?', 'Design Space hat ein Pfadlimit (etwa 5.000 Pfade) und kommt mit sehr komplexen Dateien schlecht zurecht. Mit weniger Farben und mehr Fleckenentfernung neu tracen oder die Pfade vereinfachen, dann erneut hochladen.'],
      ['Bedeuten weniger Knoten immer eine kleinere Datei?', 'Fast immer, denn jeder Knoten ist Koordinatentext in der Datei. Zahlenpräzision zu runden schrumpft die Datei weiter, ohne die Form anzutasten.'],
      ['Geht Knoten reduzieren auch ohne das Originalbild?', 'Ja. Pfadvereinfachung und Präzisionsrundung arbeiten am SVG selbst. Neu tracen braucht das Quellbild, liefert aber meist das sauberste Ergebnis.'],
    ],
    related: [
      ['SVG-Optimierer', '/svg-optimizer/'],
      ['SVG-Kompressor', '/svg-compressor/'],
      ['PNG in SVG umwandeln: so geht es', '/guides/how-to-convert-png-to-svg/'],
      ['PNG vs. SVG', '/compare/png-vs-svg/'],
    ],
  },
};
