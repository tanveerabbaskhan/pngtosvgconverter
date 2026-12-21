// de content for cut/DXF tools — localised intent, mm/cm first, decimal commas.
module.exports={
 "layered-svg-maker": {
  "lead": "Aus einem flachen Bild eine Plotterdatei mit einer Farbschicht pro Folienfarbe machen – oder eine vorhandene SVG in saubere Farbschichten zerlegen. Breite in mm einstellen, gestapelt oder ausgespart wählen, jede Schicht als SVG oder DXF herunterladen.",
  "desc": "SVG in Farbschichten zerlegen: Bild oder SVG als Plotterdatei, gestapelt oder ausgespart, exakte Breite in mm, SVG und DXF pro Schicht. Kostenlos.",
  "def": "Eine SVG mit Farbschichten speichert ein Motiv als getrennte Pfadgruppen, eine Gruppe pro Materialfarbe. Jede Farbe kommt auf ihren eigenen Bogen Plotterfolie, Flexfolie oder Tonkarton, die unterste Schicht zuerst. Dieses Werkzeug baut Schichten auf zwei Wegen: ein flaches Bild in Farbflächen nachzeichnen oder Pfade aus einer vorhandenen SVG trennen.",
  "how": [
   [
    "Bild nach Farben gruppieren",
    "Das Bild wird auf die Farben am Regler (2 bis 12) reduziert, jede Fläche wird als eigene Schicht nachgezeichnet. Weniger Farben plotten und entgittern sich sauberer.",
    "Farbreduktion · Nachzeichnen",
    "pal"
   ],
   [
    "Vorhandene SVG zerlegen",
    "Bei einer SVG werden die Pfade nach Füllfarbe und Gruppe getrennt: eine Schicht pro Farbe, ohne neu nachzuzeichnen.",
    "SVG-Pfade · nach Farbe/Gruppe",
    "wire"
   ],
   [
    "Überlappung festlegen",
    "Gestapelt lässt Schichten ganz, obere Farben liegen auf der Schicht darunter. Ausgespart schneidet die obere Form aus der unteren heraus: nebeneinander, nur eine Materialstärke.",
    "Gestapelt · ausgespart",
    "compare:Stacked|Knockout"
   ],
   [
    "Größe setzen, pro Schicht exportieren",
    "Breite in mm oder cm eingeben, bei Bedarf Passermarken setzen, dann die Gesamt-SVG, einzelne Schichten oder ein ZIP pro Schicht laden.",
    "mm · cm · ZIP",
    "file:SVG|layered"
   ]
  ],
  "why": [
   "Warum Schichten hier statt in der Plottersoftware bauen",
   [
    [
     "Beide Ausgangspunkte",
     "Bild nachzeichnen oder heruntergeladene SVG zerlegen, an einem Ort."
    ],
    [
     "Eine Datei, die Ihnen gehört",
     "SVG und DXF pro Schicht, nicht in einer App eingesperrt: Silhouette, Brother, Cricut oder Laser."
    ],
    [
     "Probleme früh sichtbar",
     "Pfad- und Knotenzahlen zeigen eine überladene Farbe, bevor sie Folie verschwendet."
    ]
   ]
  ],
  "pdef": "Vier Schritte, vom flachen Bild oder der verhedderten SVG zu Schichten in Plotterreihenfolge. Farbzahl und gestapelt-oder-ausgespart zählen am meisten.",
  "steps": [
   [
    "Bild oder SVG hinzufügen",
    "Ein Bild zum Nachzeichnen oder eine SVG zum Zerlegen nach Farbe und Gruppe. Kein Bild zur Hand? Beispiel laden.",
    "Flache, kräftige Motive schichten sich besser als Detailfotos."
   ],
   [
    "Farben setzen, Schichten bereinigen",
    "2 bis 12 Farben wählen, Hintergrund entfernen einschalten, damit der Hintergrund nicht als Rechteck geplottet wird, und Schichten ausblenden, um zu prüfen, was darunter liegt.",
    "Niedrig anfangen: Die meisten Folienmotive laufen mit 2 bis 5 Farben."
   ],
   [
    "Überlappung und Größe wählen",
    "Gestapelt oder ausgespart wählen, Breite in mm oder cm eingeben und Passermarken setzen, wenn das Ausrichten Sorgen macht.",
    "Breite unten gegen die Schneidematte prüfen."
   ],
   [
    "Schichten herunterladen",
    "Gesamt-SVG, SVG oder DXF pro Schicht oder das ZIP mit beidem. Mehrere Motive auf einmal: als Stapel in ein ZIP.",
    "Silhouette Studio Basic kann kein SVG öffnen; dort DXF nehmen."
   ]
  ],
  "cdef": "Die Breite entscheidet über Mattenpassung und Endgröße auf Shirt oder Tasse. Die praktischen Höchstbreiten unten lassen einen kleinen Rand; als Orientierung nehmen und mit der eigenen Matte abgleichen.",
  "table": {
   "cap": "Schneidematten und praktische Höchstbreite (Orientierung – Matte prüfen)",
   "cols": [
    "Gerät / Matte",
    "Mattenmaß",
    "Größte praktische Breite",
    "Typischer Einsatz"
   ],
   "rows": [
    [
     "Cricut Joy",
     "114 × 165 mm",
     "ca. 108 mm",
     "Etiketten, kleine Aufkleber, Karten"
    ],
    [
     "Cricut Joy Xtra",
     "216 × 305 mm",
     "ca. 210 mm",
     "Aufkleber, kleine Shirtmotive"
    ],
    [
     "Explore / Maker",
     "305 × 305 mm",
     "ca. 292 mm",
     "Shirts, Schilder, Shadowboxen"
    ],
    [
     "Explore / Maker lang",
     "305 × 610 mm",
     "ca. 292 mm breit, länger als hoch",
     "Banner, lange Aufkleber"
    ]
   ]
  },
  "bars": {
   "title": "Typische Schichtzahlen nach Motivart",
   "cap": "Orientierung, keine gemessene Grenze: Die meisten Motive bleiben deutlich unter dem Maximum von 12 Farben, und weniger Schichten entgittern und richten sich leichter aus.",
   "rows": [
    [
     "Einfaches Logo",
     2
    ],
    [
     "Tassenaufkleber",
     3
    ],
    [
     "Flexfolien-Shirtmotiv",
     4
    ],
    [
     "Tonkarton-Shadowbox",
     5
    ],
    [
     "Detailreiches Clipart",
     8
    ]
   ],
   "max": 12,
   "unit": "Schichten"
  },
  "sections": [
   {
    "h": "Zwei Wege: Bild nachzeichnen oder SVG zerlegen",
    "p": [
     "Die meisten Schicht-Werkzeuge nehmen nur ein Bild. Eine heruntergeladene Plotterdatei mit Hunderten Teilen in fast gleichen Farben bleibt dann ungelöst. Hier landen beide Eingaben in derselben Schichtliste: Ein Bild wird Fläche für Fläche nachgezeichnet, eine SVG nicht neu gezeichnet, sondern nach Füllfarbe und Gruppe gebündelt – Kanten exakt.",
     "So werden aus 23 Rottönen eine Schicht, und Pfad-/Knotenzahlen zeigen, welche Farbe das Detail trägt. Flache Motive wie <a href=\"/clipart-to-svg-converter/\">Clipart</a> und einfache <a href=\"/logo-to-svg-converter/\">Logos</a> schichten sich sauberer als Fotos mit Verläufen."
    ]
   },
   {
    "h": "Gestapelt oder ausgespart? Das Material entscheidet",
    "p": [
     "Gestapelt lässt jede Schicht ganz, obere Farben liegen darauf. Ausgespart schneidet die obere Form aus der unteren heraus: eine Materialstärke, jede Farbe berührt die Oberfläche."
    ],
    "table": {
     "cap": "Gestapelt oder ausgespart nach Material",
     "cols": [
      "Material",
      "Meist",
      "Warum"
     ],
     "rows": [
      [
       "Flexfolie (HTV)",
       "Gestapelt",
       "Aufeinander gepresst; Zahl niedrig halten, damit es flexibel bleibt."
      ],
      [
       "Plotterfolie",
       "Ausgespart",
       "Eine Stärke liegt flach auf Glas und Auto, ohne Kante."
      ],
      [
       "Tonkarton, Shadowbox",
       "Gestapelt",
       "Jeder Bogen volle Schicht; Tiefe durch Abstand."
      ],
      [
       "Infusible Ink",
       "Ausgespart",
       "Direkter Kontakt zum Rohling nötig; Überlappung blockiert."
      ]
     ]
    }
   },
   {
    "h": "Passermarken: ohne Raten ausrichten",
    "p": [
     "Nicht das Plotten, das Ausrichten scheitert bei mehrfarbiger Folie. Passermarken setzen kleine Quadrate an dieselbe Stelle jeder Schicht: mit jeder Farbe plotten, unter Übertragungsfolie ausrichten, Quadrate zuletzt abziehen. Sie stehen in jeder Datei pro Schicht, SVG wie DXF.",
     "Zugleich Maßkontrolle: Ein Quadrat nach dem Import messen – stimmt die Größe nicht, wurde skaliert. Falsche Farbe im <a href=\"/svg-color-changer/\">SVG-Farbwechsler</a> korrigieren statt neu zu bauen."
    ]
   },
   {
    "h": "Stapel: Teamshirts in einem ZIP",
    "p": [
     "Für ein Shirt ok, für zwölf eine Qual. Der Stapelmodus wendet Farbzahl, Überlappung, Breite und Einheit auf mehrere Bilder an: ein ZIP, ein Ordner pro Motiv mit SVG und DXF pro Schicht. Nur der Name ändert sich? Ein Download.",
     "Das detailreichste Motiv zuerst prüfen, es entgittert am schlechtesten. Gemeinsame Breite gibt langen und kurzen Namen unterschiedliche Höhen. Upload-Schritte: <a href=\"/png-to-svg-for-cricut/\">PNG in SVG für Cricut</a>."
    ]
   },
   {
    "h": "Fehler bei Schichtdateien",
    "p": [
     "Wenige Ursachen erklären die meisten Probleme:"
    ],
    "list": [
     "Farben verschmolzen: beim Import abgeflacht oder Füllungen fast gleich. Entgruppieren, sonst Farbzahl senken.",
     "Weißes Rechteck: Hintergrund wurde Schicht. Hintergrund entfernen an, Schichten ausblenden prüfen – löscht auch Weiß in O, A, R.",
     "Riesig oder winzig: mm als Zoll gelesen. Mit richtiger Einheit neu eingeben, an Passerquadraten prüfen.",
     "Zu viele Pfade: 5.000-Pfade-Grenze von Design Space. Farben senken oder pro Schicht hochladen.",
     "Schicht nur Sprenkel: Kantenmischung. Zahl um eins senken oder Schicht ausblenden."
    ]
   },
   {
    "h": "Verkaufen und überall nutzen",
    "p": [
     "Dateien aus eigenem Motiv gehören Ihnen, auch auf verkauften Produkten – keine Lizenzstufe nötig. Das gilt für die Datei, nicht fremde Kunst darin: Nur selbst Gezeichnetes, kommerziell Gekauftes oder Gemeinfreies verwenden.",
     "SVG und DXF pro Schicht: ein ZIP für Plotter heute, Silhouette oder Laser später. Studio Basic braucht DXF; einfarbig geht kürzer mit dem <a href=\"/png-to-dxf-converter/\">PNG-zu-DXF-Konverter</a>."
    ]
   }
  ],
  "faq": [
   [
    "Hat eine SVG wirklich Schichten für Design Space?",
    "Ja, eine Gruppe pro Farbe, unterste zuerst. Entgruppieren statt abflachen, dann bleibt jede Farbe getrennt."
   ],
   [
    "Wie viele Farben für Folie und Flexfolie?",
    "Plotterfolie 2 bis 5, Flexfolie 2 bis 4 gestapelt. Zwölf passt zu Tonkarton, heißt aber mehr Entgittern."
   ],
   [
    "Warum mehr Farben als im Bild?",
    "Kantenmischungen, besonders in JPGs, wirken wie Zusatzfarben. Regler senken, sie fallen in die nächste echte Farbe."
   ],
   [
    "Gestapelt oder ausgespart?",
    "Flexfolie und Tonkarton stapeln, Auto- und Tassenaufkleber sparen aus – eine Stärke flach."
   ],
   [
    "Warum plottet der Hintergrund als Rechteck?",
    "Er wurde eigene Schicht. Hintergrund entfernen an und Schichten ausblenden, bis kein Rechteck bleibt."
   ],
   [
    "Studio Basic öffnet kein SVG – was nun?",
    "DXF nehmen, jede Schicht gibt es in beiden Formaten. Passerquadrat messen zur Größenkontrolle."
   ],
   [
    "SVG zerlegen oder Stapel umwandeln?",
    "Beides: SVGs nach Farbe/Gruppe zerlegen, mehrere Bilder mit einer Einstellung als ein ZIP."
   ]
  ]
 },
 "png-to-svg-for-cricut": {
  "lead": "Aus PNG, JPG oder WebP eine geschichtete SVG in der Größe für Ihren Cricut machen – mit Entgitter-Prüfung in der endgültigen Plottgröße, bevor Folie dafür draufgeht.",
  "desc": "PNG kostenlos in SVG für Cricut: 2–8 Farbschichten, exakte Breite in mm, Entgitter-Prüfung, geschichtete SVG, DXF und ZIP pro Schicht für Design Space.",
  "def": "Ein PNG-zu-SVG-Konverter für Cricut zeichnet flache Motive als echte Schnittpfade nach, eine Schicht pro Farbe, in der Breite, die Sie wirklich plotten. Das ist der Unterschied zwischen einem Bild, das Design Space nur drucken kann, und einer Datei, die es an die Klinge schicken kann.",
  "how": [
   [
    "Farben in Schichten nachzeichnen",
    "Das Bild wird auf 2–8 flache Farben reduziert, jede als geschlossene Pfade nachgezeichnet – eine Schicht, eine Matte Material.",
    "Farbquantisierung · Nachzeichnen pro Farbe",
    "pal"
   ],
   [
    "Schichten stapeln oder ausschneiden",
    "Gestapelte Schichten sitzen auf einer soliden Basis und verzeihen Ausrichtfehler. Ausgeschnittene (ausgesparte) Schichten passen Kante an Kante, für Einlegearbeiten und Infusible Ink.",
    "Gestapelt · ausgespart",
    "vec"
   ],
   [
    "Für Ihr Gerät bemessen",
    "Plottbreite in mm oder cm setzen, Joy, Explore, Maker oder ein eigenes Maximum wählen, und die Datei öffnet in Plottgröße.",
    "Plottbreite · Gerätevorlage",
    "wire"
   ],
   [
    "Prüfen, ob es sich entgittern lässt",
    "In Endgröße markiert es winzige Teile, dünne Linien und enge Lücken und warnt bei hohen Pfadzahlen.",
    "Entgitter-Prüfung",
    "compare:Before|After"
   ]
  ],
  "why": [
   "Warum eine Plotterdatei nicht einfach eine SVG ist",
   [
    [
     "Schichten sind Matten",
     "Design Space plottet eine Farbe nach der anderen; getrennte Schichten lassen jede Materialfarbe der Reihe nach laden."
    ],
    [
     "Größe ändert alles",
     "Detail, das bei 25 cm entgittert, kann bei 7,5 cm reißen. Prüfen in echter Plottbreite fängt es vorher ab."
    ],
    [
     "Pfade, keine Pixel",
     "Ein PNG in einer SVG druckt immer noch als Bild. Nachgezeichnete Pfade folgt die Klinge; Löcher in O und A bleiben Löcher."
    ]
   ]
  ],
  "pdef": "Größe setzen, bevor Detail beurteilt wird – die Entgitter-Prüfung bedeutet nur in Endgröße etwas.",
  "steps": [
   [
    "Bild hinzufügen",
    "PNG, JPG oder WebP ablegen oder zuerst das Beispiel drücken. Kräftige, flache Motive zeichnen am saubersten nach.",
    "Mit der größten, saubersten Version anfangen, die Sie haben."
   ],
   [
    "Farben und Schichtstil wählen",
    "2–8 Farben wählen, gestapelt für leichtes Ausrichten oder ausgespart für exakte Passung. Eine Schicht sollte eine Materialfarbe bedeuten.",
    "Weniger Farben entgittern fast immer besser."
   ],
   [
    "Plottbreite und Gerät setzen",
    "Endbreite in mm oder cm eingeben, Gerät wählen und beheben, was die Entgitter-Warnungen nennen.",
    "Wenn es warnt: größer plotten oder vereinfachen – nicht einfach hoffen."
   ],
   [
    "Herunterladen und hochladen",
    "Geschichtete SVG, DXF oder ZIP pro Schicht herunterladen. Passermarken sind optional.",
    "SVG beim Hochladen gruppiert lassen."
   ]
  ],
  "cdef": "Mattenmaße sind die veröffentlichten Maße von Cricut; der Rest sind Starteinstellungen – zuerst auf Resten testplotten.",
  "table": {
   "cap": "Starteinstellungen nach Motivart, Material und Gerät",
   "cols": [
    "Motivart",
    "Material",
    "Gerät",
    "Anfangen mit"
   ],
   "rows": [
    [
     "Logo- oder Clipart-Aufkleber",
     "Selbstklebende Plotterfolie",
     "Explore / Maker, Matte 30,5 × 30,5 cm",
     "2–4 Farben, gestapelt, Breite bis 292 mm"
    ],
    [
     "T-Shirt-Grafik",
     "Flexfolie (HTV)",
     "Explore / Maker, Matte 30,5 × 30,5 cm",
     "2–4 Farben, gestapelt, Spiegeln für jede Matte an"
    ],
    [
     "Kleine Etiketten und Karten",
     "Plotterfolie / Tonkarton",
     "Joy, Matte 114 × 165 mm",
     "2–3 Farben, Breite innerhalb der 114-mm-Matte halten"
    ],
    [
     "Geschichtete Papierkunst",
     "Tonkarton",
     "Explore / Maker, Matte 30,5 × 30,5 oder 30,5 × 61 cm",
     "3–6 Farben, gestapelt, Passermarken an"
    ],
    [
     "Tassen- oder Untersetzermotiv",
     "Infusible Ink",
     "Explore / Maker",
     "2–4 Farben, ausgespart, Spiegeln an, keine Überlappung"
    ],
    [
     "Schablone",
     "Schablonenfolie / Mylar",
     "Beliebig, auf Rohling bemessen",
     "2 Farben, ausgespart, Stege breit halten"
    ]
   ]
  },
  "bars": {
   "title": "Typische Schichten nach Projektart",
   "cap": "Mehr Schichten heißt mehr Matten, mehr Entgittern, mehr Versatz.",
   "rows": [
    [
     "Schablone oder Silhouette",
     2
    ],
    [
     "Folienaufkleber",
     3
    ],
    [
     "Flexfolien-Shirtgrafik",
     4
    ],
    [
     "Geschichtete Tonkartonkunst",
     6
    ]
   ],
   "max": 8,
   "unit": "Schichten"
  },
  "sections": [
   {
    "h": "Plotterdatei oder Print Then Cut?",
    "p": [
     "Nachzeichnen für flache Formen aus Plotterfolie, Flexfolie, Tonkarton oder Schablone. Print Then Cut für Verläufe und Fotos, etwa Aquarell-Aufkleber: Design Space druckt, liest Passermarken, schneidet außen herum. In 2–8 Farben nachgezeichnet geht der Reiz verloren, und Sensormarken verkleinern die Druckfläche.",
     "Test: Jede Farbe benennbar und als Bogen kaufbar? Nachzeichnen. Sonst drucken. Schwarz genügt oft der <a href=\"/black-and-white-image-to-svg-converter/\">Schwarz-Weiß-Konverter</a>, flaches Clipart der <a href=\"/clipart-to-svg-converter/\">Clipart-Konverter</a>."
    ]
   },
   {
    "h": "Von Download zu Make It in Design Space",
    "p": [
     "Hochladen → Bild hochladen → geschichtete SVG → Einfügen. Ebenen prüfen: eine pro Farbe, noch gruppiert – frühes Entgruppieren lässt Schichten driften. Plottbreite auf der Arbeitsfläche bestätigen.",
     "Make It trennt Matten nach Farbe. Materialgröße je Bogen prüfen, Spiegeln für Flexfolie und Infusible Ink an – sie plotten mit Trägerfolie unten, das Motiv muss umgekehrt lesen. Spiegeln gilt pro Matte: hinsehen. Materialeinstellung wählen, auf Rest testplotten."
    ],
    "list": [
     "Hochladen → SVG → Einfügen, gruppiert lassen.",
     "Endbreite auf Arbeitsfläche bestätigen.",
     "Make It: Matten und Materialgrößen prüfen.",
     "Spiegeln für Flexfolie/Infusible Ink, jede Matte.",
     "Testplotten, dann plotten."
    ]
   },
   {
    "h": "Entgittern in Endgröße geprüft",
    "p": [
     "Entgittern ist, wo Plotterdateien scheitern – ob Detail reißt, entscheidet die Endgröße. Darum prüft das Werkzeug in Ihrer Plottbreite, nicht in Standardgröße.",
     "Winzige Teile heben sich mit dem Abfall: entfernen oder größer plotten. Dünne Linien reißen: verdicken oder Farbe streichen. Enge Lücken fangen Abfall: Abstand weiten. Teile um 1 mm verdienen Misstrauen – Warnung heißt testplotten. Hohe Pfadzahlen bremsen Design Space; weniger Farben helfen, siehe <a href=\"/guides/how-to-reduce-svg-nodes/\">SVG-Knoten reduzieren</a>."
    ]
   },
   {
    "h": "Die Pannen, die jeder einmal hat",
    "p": [
     "Meist Datei, Größe oder ein vergessener Schalter:"
    ],
    "list": [
     "Druckbild statt Schnitt: Bild statt Pfade oder Vorgang Print Then Cut. Neu nachzeichnen, Vorgang Schneiden.",
     "Doppellinien: Kontur plus Füllung doppelt gezeichnet. Vereinfachen oder Schicht löschen.",
     "Winzige Teile: verrauschte Quelle oder zu klein. Saubereres Bild, weniger Farben.",
     "O/A-Löcher gefüllt: Innenräume zu klein. Größer, fettere Schrift.",
     "Lücken: ausgespart verzeiht keinen Versatz. Gestapelt oder Passermarken.",
     "Zu viele Pfade: Farben, Detail und Sprenkel reduzieren.",
     "Flexfolie verkehrt: Spiegeln auf einer Matte aus. Jede Matte prüfen."
    ]
   },
   {
    "h": "Materialnotizen",
    "p": [
     "Plotterfolie: gestapelt, ungespiegelt, Übertragungsfolie. Flexfolie: Trägerfolie unten, gespiegelt, wenige Schichten gegen Dicke. Tonkarton: gestapelt mit Passermarken, dünne Stege reißen. Infusible Ink: ausgespart, gespiegelt, keine Überlappung. Schablone: breite Stege. Farbtrennung für jeden Plotter: <a href=\"/layered-svg-maker/\">SVG in Farbschichten zerlegen</a>."
    ],
    "table": {
     "cap": "Material-Startpunkte (testplotten)",
     "cols": [
      "Material",
      "Schichten",
      "Spiegeln",
      "Achten auf"
     ],
     "rows": [
      [
       "Plotterfolie",
       "Gestapelt",
       "Nein",
       "Winzige Teile heben sich"
      ],
      [
       "Flexfolie (HTV)",
       "Gestapelt, wenige",
       "Ja, jede Matte",
       "Dicke, verkehrter Text"
      ],
      [
       "Tonkarton",
       "Gestapelt + Marken",
       "Nein",
       "Dünne Stege"
      ],
      [
       "Infusible Ink",
       "Ausgespart",
       "Ja",
       "Lücken zum Rohling"
      ],
      [
       "Schablonenfolie",
       "Ausgespart, breite Stege",
       "Je nach Einsatz",
       "Buchstabenmitten"
      ]
     ]
    }
   },
   {
    "h": "Gestapelt, ausgespart, Passermarken",
    "p": [
     "Gestapelt legt eine Basis darunter und versteckt kleine Fehler. Ausgespart teilt exakte Kanten, nötig bei Infusible Ink, verzeiht aber keinen Versatz.",
     "Passermarken sitzen außerhalb des Motivs auf jeder Schicht: mitplotten, daran ausrichten, weg entgittern. DXF für Silhouette Studio Basic gibt es hier oder über den <a href=\"/png-to-dxf-converter/\">PNG-zu-DXF-Konverter</a>."
    ]
   },
   {
    "h": "Gerätegrößen ohne Raten",
    "p": [
     "Explore/Maker: Matten 30,5 × 30,5 cm und 30,5 × 61 cm, größter Plottbereich 292 × 292 mm. Joy/Joy 2: 114 × 165 mm und 114 × 305 mm – Explore-Motive passen nicht auf Joy. Vorlage wählen, das Werkzeug warnt vor unplottbarer Breite.",
     "Länge ist flexibel, Breite die harte Grenze. Zu breit? An natürlicher Lücke teilen, nicht durch Gesicht oder Wort."
    ]
   }
  ],
  "faq": [
   [
    "Warum Druckbild statt Schnitt in Design Space?",
    "Bild statt Pfade oder Vorgang Print Then Cut. Hier kommen Pfade heraus – Vorgang auf Schneiden prüfen."
   ],
   [
    "Wie viele Farben?",
    "Wenigste, die als Motiv lesen: zwei bis vier für Aufkleber und Shirts. Mehr heißt mehr Matten und Entgittern."
   ],
   [
    "Gestapelt oder ausgespart?",
    "Gestapelt für Folie, Flexfolie, Tonkarton. Ausgespart für Infusible Ink, Einlegearbeiten, Schablonen."
   ],
   [
    "Welche Größe öffnet in Design Space?",
    "Ihre Plottbreite; auf Arbeitsfläche bestätigen. Matte 30,5 cm plottet max. 292 mm breit."
   ],
   [
    "Spiegeln nötig?",
    "Nur Flexfolie und Infusible Ink, jede Matte. Folie und Tonkarton nicht."
   ],
   [
    "DXF oder ZIP pro Schicht statt SVG?",
    "Ja: DXF für Silhouette Studio Basic, ZIP für eine Datei pro Farbe."
   ],
   [
    "Welche Bilder taugen nicht?",
    "Fotos, Verläufe, Schatten, winziger Text. Kräftig und flach plottet am besten."
   ]
  ]
 },
 "svg-to-dxf-converter": {
  "lead": "SVG in DXF umwandeln, in exakt der Breite, die Sie setzen, in Millimetern oder Zentimetern, mit Schichten nach Farbe oder Gruppe und Vorabprüfung vor dem Plotten. Kein Konto, kein Upload: Die Umwandlung läuft im Browser.",
  "desc": "SVG kostenlos in DXF umwandeln: exakte Größe in mm, 96/72/90 DPI, Schichten nach Farbe, Stapel-ZIP und Vorabprüfung für Silhouette und LightBurn.",
  "def": "Ein SVG-zu-DXF-Konverter schreibt Vektorkonturen als DXF-Polylinien für Plotter-, Laser- und CAD-Software um. Der schwierige Teil ist der Maßstab: SVG-Größen sind oft einheitenlos, ein Plotter braucht aber eine echte physische Breite.",
  "how": [
   [
    "SVG-Geometrie lesen",
    "Pfade, Formen, Gruppen und Transformationen werden als Konturen gelesen. <use>-Elemente werden zu echten Kopien an jeder Platzierung aufgelöst.",
    "DOMParser · Transformationen · <use>",
    "code:<svg>|<path>"
   ],
   [
    "Echte physische Größe setzen",
    "Exakte Breite in mm oder cm eingeben oder gespeicherte Größe behalten. Bei einheitenlosen Dateien die Erstellungs-DPI wählen: 96, 72 oder 90.",
    "Breite mm/cm · DPI 96/72/90",
    "vec"
   ],
   [
    "Kurven abflachen, Schichten behalten",
    "Kurven werden kurze gerade Polyliniensegmente, die der Kurve eng folgen. Farben und Gruppen bleiben getrennte DXF-Schichten.",
    "Polylinien-Abflachung · Schichten",
    "wire"
   ],
   [
    "Einheiten deklarieren und laden",
    "Der DXF-Kopf deklariert seine Einheiten ($INSUNITS), sodass Importsoftware weiß, ob Zahlen Millimeter oder Zoll meinen. Stapel laden als ein ZIP.",
    "DXF · $INSUNITS",
    "file:DXF|units declared"
   ]
  ],
  "why": [
   "Warum SVG hier in DXF umwandeln",
   [
    [
     "Exakte Größe, kein Raten",
     "Endbreite direkt setzen; Höhe folgt dem Motivverhältnis, sodass 254 mm nicht als 190,5 mm ankommen."
    ],
    [
     "Schichten überleben",
     "Schneide-, Ritz- und Gravurfarben bleiben auf getrennten DXF-Schichten, nicht eine verschmolzene Kontur."
    ],
    [
     "Vor dem Download geprüft",
     "Die Vorabprüfung markiert offene Pfade, Dubletten, winzige Formen und übersprungenen Text, solange die Quelle noch zu reparieren ist."
    ]
   ]
  ],
  "pdef": "Vier Schritte: SVG hinzufügen, Endbreite setzen, Vorabbericht lesen, dann eine DXF oder ein ZIP mit mehreren laden.",
  "steps": [
   [
    "SVG hinzufügen",
    "Eine oder mehrere .svg-Dateien ablegen, SVG-Code einfügen oder zuerst die Beispiel-SVG laden.",
    "Stapeldateien wandeln gemeinsam in ein ZIP um."
   ],
   [
    "Breite und Einheiten setzen",
    "Exakte Breite in mm oder cm eingeben. Gespeicherte Größe einer einheitenlosen Datei behalten? 96, 72 oder 90 DPI passend zur Quelle wählen.",
    "Illustrator braucht meist 72; altes Inkscape kann 90 brauchen."
   ],
   [
    "Vorabbericht lesen",
    "Pfadzahl, Ausdehnung, offene Pfade, Dubletten, winzige Formen und übersprungenen Text prüfen.",
    "Warnungen in der Quelle beheben, dann neu umwandeln."
   ],
   [
    "Herunterladen und importieren",
    "DXF oder ZIP laden und mit den Schritten pro Software unten importieren.",
    "Ein bekanntes Maß messen, bevor Material geplottet wird."
   ]
  ],
  "cdef": "Die Tabelle nennt die wichtigste Importeinstellung jedes Programms. Das Diagramm vergleicht die Maßstabsfaktoren hinter häufigen Falschgrößen.",
  "table": {
   "cap": "SVG-zu-DXF-Einstellungen nach Software",
   "cols": [
    "Software",
    "Exporteinheiten",
    "Schichten",
    "Importnotiz"
   ],
   "rows": [
    [
     "LightBurn",
     "mm",
     "Pro Farbe",
     "Bestätigen, dass die DXF-Importeinheit mm ist; jede Schicht Schneiden, Ritzen oder Gravieren zuweisen."
    ],
    [
     "Silhouette Studio Basic",
     "mm oder Zoll, passend zu Studio",
     "Pro Farbe",
     "Basic öffnet DXF, kein SVG. Breite nach dem Öffnen in Studio neu setzen; Größe wird nicht zuverlässig behalten."
    ],
    [
     "AutoCAD / Fusion 360",
     "mm oder Zoll",
     "Pro Farbe oder Gruppe",
     "Einheiten stehen im Kopf; ignoriert ein älterer Leser sie, Zeichnungseinheiten angleichen."
    ],
    [
     "xTool Creative Space",
     "mm",
     "Pro Farbe",
     "Importieren, angezeigte Breite bestätigen, dann jeder Schicht einen Prozess zuweisen."
    ]
   ]
  },
  "bars": {
   "title": "Falschgrößen-Faktoren relativ zur erwarteten Größe",
   "cap": "Importierte Breite geteilt durch erwartete Breite, die einem dieser Faktoren entspricht, heißt DPI- oder Einheitenfehler, keine beschädigte Geometrie.",
   "rows": [
    [
     "0,75× (72 als 96 DPI gelesen)",
     0.75
    ],
    [
     "0,9375× (90 als 96 DPI gelesen)",
     0.9375
    ],
    [
     "1× (korrekt)",
     1
    ],
    [
     "1,333× (96 als 72 DPI gelesen)",
     1.333
    ]
   ],
   "max": 1.333,
   "unit": "×"
  },
  "sections": [
   {
    "h": "Falsche Größe? Am Verhältnis erkennen",
    "p": [
     "Erhaltene durch erwartete Breite teilen – das Verhältnis nennt die Ursache. 1,333×: 96 DPI bei 72 gelesen. 0,75×: umgekehrt, typisch Illustrator (72 DPI) bei Webstandard 96. 0,9375×: altes Inkscape (90 DPI) bei 96. 25,4×: mm als Zoll, Spiegel 0,0394×.",
     "Beispiel: 960 px einheitenlos sind 960 ÷ 96 × 25,4 = 254 mm bei 96 DPI, bei 72 DPI 338,7 mm. Nie Ecken nach Augenmaß ziehen: richtige DPI wählen oder exakte Endbreite setzen, dann ist DPI egal. $INSUNITS steht im Kopf, ältere Leser ignorieren es aber."
    ],
    "table": {
     "cap": "Maßstabsfehler-Diagnose",
     "cols": [
      "Erhalten",
      "Ursache",
      "Lösung"
     ],
     "rows": [
      [
       "1,333×",
       "96 bei 72 DPI",
       "96 DPI oder exakte Breite"
      ],
      [
       "0,75×",
       "72 (Illustrator) bei 96",
       "72 DPI oder exakte Breite"
      ],
      [
       "0,9375×",
       "90 (altes Inkscape) bei 96",
       "90 DPI oder exakte Breite"
      ],
      [
       "25,4×",
       "mm als Zoll",
       "Import auf mm"
      ],
      [
       "0,0394×",
       "Zoll als mm",
       "Import auf Zoll"
      ]
     ]
    }
   },
   {
    "h": "Import: LightBurn, Silhouette, Fusion, xTool",
    "p": [
     "LightBurn: mm exportieren, Schicht pro Farbe, Datei → Importieren, Importeinheit mm bestätigen, Schichten Schneiden/Ritzen/Gravieren zuweisen, Gesamtbreite messen.",
     "Silhouette Studio Basic öffnet DXF, kein SVG – der übliche Umwandlungsgrund. Nach dem Öffnen Breite im Größenfeld neu setzen, DXF-Größe bleibt dort unzuverlässig. Dann Schneideeinstellungen pro Schicht, Mattenpassung prüfen. Fusion 360/AutoCAD: Einheiten gegen Zeichnung prüfen, geschlossene Polylinien werden Skizzenprofile. xTool: mm importieren, Breite prüfen, Prozess pro Schicht setzen."
    ]
   },
   {
    "h": "Vorabbericht in einfachen Worten",
    "p": [
     "Vor dem Download, solange die Quelle offen ist: Pfadzahl, Ausdehnung und vier behebbare Probleme."
    ],
    "list": [
     "Offene Pfade: Enden treffen sich nicht – Schlitz statt Form, Teil fällt nicht heraus. Im Editor schließen.",
     "Doppellinien: Kontur auf sich selbst – Laser versengt, Klinge plottet doppelt. Kopie löschen.",
     "Winzige Formen: kleiner als Klinge, Schnittfuge oder Fräser. Vergrößern oder entfernen.",
     "Übersprungener Text: wird nicht umgewandelt; Zahl verhindert stilles Verschwinden."
    ]
   },
   {
    "h": "Grenzen: Abflachung, Beschneidung, Text",
    "p": [
     "Kurven werden kurze gerade Polyliniensegmente – keine echten ARC-/CIRCLE-Elemente. Das plottet glatt, aber CAD mit exaktem Bogenbedarf bekommt hier keinen, keine Einstellung ändert das.",
     "Beschneidung wird nicht angewendet: versteckte Teile exportieren ganz mit. Vorher anwenden, lösen oder zuschneiden. Text wird mit Warnung übersprungen – Schnittlinien brauchen Konturen. In Illustrator, Inkscape oder Figma in Pfade umwandeln."
    ]
   },
   {
    "h": "Schichten, Gruppen, Symbole",
    "p": [
     "Farbe und Gruppe werden DXF-Schichten: rote Schneide-, blaue Ritz-, schwarze Gravurlinien bleiben in LightBurn, Studio oder xTool trennbar. Eine Farbe pro Vorgang, keine Dekofarben als sinnlose Schichten.",
     "<use>-Wiederholungen werden echte Konturen an jeder Position und Größe. Nichts bleibt Verweis, den Software fallen lässt; die Pfadzahl zählt jede Kopie wie geplottet."
    ]
   },
   {
    "h": "Stapel und eingefügter Code",
    "p": [
     "Mehrere SVGs teilen Breite, Einheit und DPI und kommen als ein ZIP – für Teile, Aufkleberbögen, Laser-Icons. Vorabprüfung pro Datei: Ein offener Pfad übersieht sich im Stapel.",
     "Kein Datei? SVG-Code einfügen, auch von KI, oder Beispiel laden. Eingefügter Code hat selten verlässliche Größe – Breite selbst setzen."
    ]
   },
   {
    "h": "Nächster Schritt",
    "p": [
     "Nur ein Bild? <a href=\"/png-to-dxf-converter/\">PNG-zu-DXF-Konverter</a> zeichnet nach. Vorher skalieren mit <a href=\"/svg-resizer/\">SVG-Größenänderer</a>, prüfen im <a href=\"/svg-viewer/\">SVG-Betrachter</a>, Schichten bauen in <a href=\"/layered-svg-maker/\">SVG in Farbschichten zerlegen</a> – dieser Konverter erhält sie in DXF."
    ]
   }
  ],
  "faq": [
   [
    "Kostenlos und ohne Upload?",
    "Ja, kein Konto. Umwandlung im Browser, nichts geht auf einen Server."
   ],
   [
    "Warum falsche Größe beim Import?",
    "DPI-/Einheitenfehler: 1,333×/0,75× = 96/72, 0,9375× = 90 DPI, 25,4× = mm als Zoll. Richtige DPI oder exakte Breite."
   ],
   [
    "Silhouette Studio Basic?",
    "Ja, Basic öffnet DXF statt SVG. Breite in Studio neu setzen."
   ],
   [
    "Schichten und Farben bleiben?",
    "Schichten nach Farbe/Gruppe ja; DXF-Farben nur annähernd, auf Trennung verlassen."
   ],
   [
    "Was ist mit Text?",
    "Übersprungen mit Zählung. Vorher in Konturen umwandeln."
   ],
   [
    "Echte Bögen?",
    "Nein, abgeflachte Polylinien – glatt im Schnitt, keine ARC/CIRCLE."
   ],
   [
    "Mehrere Dateien?",
    "Ja, eine Einstellung, Vorabprüfung je Datei, ein ZIP."
   ]
  ]
 },
 "png-to-dxf-converter": {
  "lead": "Für Silhouette Studio Basic, Laser und CNC: PNG in geschlossene Schnittkonturen nachzeichnen, in exakt der Breite, die Sie eingeben, in Millimetern oder Zentimetern. Keine Designer Edition, keine Anmeldung, nichts hochgeladen.",
  "desc": "PNG in DXF mit geschlossenen Konturen, exakt in Ihrer Breite in mm. Kostenlos, ohne Anmeldung und Upload – für Silhouette Studio Basic, Laser und CNC.",
  "def": "Ein PNG-zu-DXF-Konverter verpackt Ihr Bild nicht in einer CAD-Datei. Er zeichnet die Formen im Bild nach und schreibt sie als geschlossene Polylinien auf benannte Schichten, bemessen in echten Millimetern oder Zentimetern, denen Plotter, Laser oder CNC-Maschine folgen.",
  "how": [
   [
    "Bild lesen",
    "PNG, JPG oder WebP ablegen. Durchsichtige Pixel zählen als Hintergrund, und Hintergrund entfernen löscht eine schlichte Kulisse, damit sie nie ein Kasten um Ihr Motiv wird.",
    "Canvas · Alpha respektiert",
    "compare:Before|After"
   ],
   [
    "In Schichten aufteilen",
    "Farbmodus reduziert Motive auf 2–8 Farben, eine DXF-Schicht pro Farbe. Mono-Modus nutzt eine Helligkeitsschwelle für Schablonen und Schrift.",
    "Farbschichten 2–8 · Mono-Schwelle",
    "pal"
   ],
   [
    "Konturen bereinigen",
    "Sprenkel entfernen lässt Staub und JPEG-Flecken fallen; Glättung entfernt Treppenwackeln an nachgezeichneten Kanten. Ziel sind Konturen, die am Motiv anliegen, ohne Tausende unnötiger Punkte.",
    "Sprenkel entfernen · Glättung",
    "wire"
   ],
   [
    "Bemessen und DXF schreiben",
    "Endbreite in mm oder cm eingeben und jede Schicht Schneiden, Gravieren oder Ritzen markieren – die Rolle kommt in den Schichtnamen. Kombinierte DXF, ZIP pro Farbe oder Stapel-ZIP laden.",
    "Exakte Breite · geschlossene Polylinien",
    "file:DXF|closed outlines"
   ]
  ],
  "why": [
   "Warum DXF, und warum diese Nachzeichnung",
   [
    [
     "Basic-Edition öffnet DXF",
     "Silhouette Studio Basic, die kostenlose Edition, öffnet DXF, aber kein SVG – SVG-Import braucht die bezahlte Designer Edition. DXF ist der Weg von PNG zur Plotterdatei, der nichts kostet."
    ],
    [
     "Echte Größe, keine Pixelgröße",
     "Die eingegebene Breite ist die Breite in der Datei, Einheiten deklariert. Sie sollte schon mit dem gewünschten Maß importieren, nicht in willkürlichem Pixelmaßstab zum Korrigieren nach Augenmaß."
    ],
    [
     "Vor dem Plotten geprüft",
     "Die Vorabprüfung meldet Kontur- und Knotenzahlen, kleinstes Detail in mm in Endgröße und Dünnlinien-Warnungen – bevor ein Bogen Folie verschwendet ist."
    ]
   ]
  ],
  "pdef": "Umwandeln dauert vier Schritte. Die Entscheidungen, die zählen, sind Farbschichten oder Mono und die Endbreite; der Rest ist Feinjustierung, bis Konturen sauber aussehen.",
  "steps": [
   [
    "Bild hinzufügen",
    "PNG, JPG oder WebP ablegen oder zuerst das Beispiel probieren, um Schichten und Vorabprüfung zu sehen.",
    "Große Originale in flachen Farben zeichnen weit besser nach als kleine, unscharfe."
   ],
   [
    "Schichten oder Mono wählen",
    "2–8 Farbschichten wählen oder Mono für Logo, Schablone oder Schrift. Sprenkel entfernen und Glättung justieren, bis Kanten sauber sind, Detail intakt.",
    "Jede Schicht in der Schichtliste Schneiden, Gravieren oder Ritzen markieren."
   ],
   [
    "Endbreite eingeben",
    "Breite in mm oder cm eingeben, dann Vorabprüfung lesen: Konturen, Knoten, kleinstes Detail in dieser Größe, Dünnlinien-Warnungen.",
    "Zu fein zum Entgittern oder Plotten? Motiv vereinfachen oder größer bemessen."
   ],
   [
    "Herunterladen und testplotten",
    "Kombinierte DXF, ZIP pro Farbe oder Stapel-ZIP speichern. Zuerst auf Rest testplotten.",
    "Importierte Größe einmal gegen die eingegebene Breite prüfen."
   ]
  ],
  "cdef": "Einstellungen hängen vom Bild ab, nicht vom Gerät. Mit der Tabelle anfangen, dann Vorschau und Vorabprüfung in Endgröße beurteilen.",
  "table": {
   "cap": "PNG-zu-DXF-Einstellungen nach Bildart",
   "cols": [
    "Bildart",
    "Modus",
    "Farben",
    "Schwelle",
    "Sprenkel",
    "Glättung",
    "Achten auf"
   ],
   "rows": [
    [
     "Einfarbiges Logo",
     "Mono",
     "—",
     "Auto",
     "Niedrig",
     "Mittel",
     "Dünne Striche, die verschwinden"
    ],
    [
     "Mehrfarbiges Logo",
     "Farbschichten",
     "Motiv angleichen, 2–8",
     "—",
     "Niedrig",
     "Mittel",
     "Ähnliche Töne, die verschmelzen"
    ],
    [
     "Schablone oder Silhouette",
     "Mono",
     "—",
     "Erhöhen, bis solide",
     "Mittel",
     "Mittel",
     "Inseln, die herausfallen"
    ],
    [
     "Strichzeichnung oder Skizze",
     "Mono",
     "—",
     "Für blasse Linien senken",
     "Hoch bei Papiertextur",
     "Mittel",
     "Gebrochene, doppelte Linien"
    ],
    [
     "Clipart",
     "Farbschichten",
     "3–6",
     "—",
     "Niedrig",
     "Mittel",
     "Verläufe, die seltsam aufteilen"
    ],
    [
     "Foto",
     "Mono",
     "—",
     "Erhöhen, bis es liest",
     "Hoch",
     "Hoch",
     "Nur zwei Töne erwarten"
    ]
   ]
  },
  "bars": {
   "title": "Wie sauber jede Bildart in DXF nachzeichnet",
   "cap": "Orientierung, 1 (schlecht) bis 5 (ausgezeichnet): Flache Formen mit harten Kanten zeichnen am besten nach; Fotos werden Zweiton-Schablonen, keine schattierten Bilder.",
   "rows": [
    [
     "Logo oder Schrift",
     5
    ],
    [
     "Clipart",
     4
    ],
    [
     "Strichzeichnung",
     4
    ],
    [
     "Schablonenform",
     4
    ],
    [
     "Foto",
     2
    ]
   ],
   "max": 5,
   "unit": "/5"
  },
  "sections": [
   {
    "h": "Silhouette Studio Basic: Ihr Format",
    "p": [
     "Basic öffnet DXF, SVG braucht die bezahlte Designer Edition. Darum hier nachzeichnen: PNG wird Plotterdatei für kostenlose Software.",
     "In Studio Datei → DXF öffnen: Konturen statt Füllungen. Größe gegen Eingabe prüfen, sonst Breite einmal mit verriegeltem Verhältnis setzen. Mehrfarbig schichtweise plotten oder ZIP-Dateien nacheinander öffnen. Material/Klinge im Senden-Feld, auf Rest testplotten – dünne Schriftstriche zeigen sich erst beim Entgittern."
    ]
   },
   {
    "h": "Plottet es in Ihrer Größe? Vorabprüfung",
    "p": [
     "Auf dem Bildschirm perfekt, bei 60 mm Haarlinien: Die Vorabprüfung rechnet in Endgröße – Konturen, Knoten, kleinstes Detail in mm, Dünnlinien-Warnung.",
     "Warnung heißt entscheiden: größer, dicker, Detail streichen oder sorgfältig entgittern. Viele Knoten? Glättung/Sprenkel erhöhen. Konturen geschlossen, O/A-Innenräume eigene Schleifen."
    ]
   },
   {
    "h": "Jeder Schicht eine Aufgabe",
    "p": [
     "Farbe sagt keinem Gerät, was zu tun ist: Schneiden, Gravieren oder Ritzen steht im DXF-Schichtnamen. In Lasersoftware Leistung/Geschwindigkeit nach Name zuweisen statt raten.",
     "Acht Farben Maximum mit Absicht: DXF nutzt feste 255er-Palette, mehr Farben machen fast gleiche Schichten, die Software schlecht abbildet. Getrennt lieber ZIP pro Farbe."
    ]
   },
   {
    "h": "Schnittfuge und lockere Steckverbindungen",
    "p": [
     "Schnittfuge ist entferntes Material auf dem Weg von Strahl oder Fräser. Schlitz gleich Zapfenbreite endet breiter – Verbindung wackelt. Versatz um halbe Fuge: Pfade außen, Löcher innen.",
     "Desktop-Laser entfernen grob 0,1–0,3 mm in dünnem Sperrholz/Acryl, CNC den vollen Fräserdurchmesser. Testverbindung schneiden, messen, in Laser-/CAM-Software versetzen. Bei Folie meist egal."
    ]
   },
   {
    "h": "Fotos: Schablone hier, Gravur anderswo",
    "p": [
     "Fotos haben Töne, keine Konturen – DXF daraus ist Vereinfachung. Mono mit Schwelle, bis das Motiv liest: Zweiton-Schablone für Schild oder Sprühvorlage. Sprenkel/Glättung hoch, sonst wird Haut zu Konfetti.",
     "Schattiert gravieren? Nicht durch DXF zwingen: Lasersoftware graviert Raster Pixel für Pixel. Schnittpfade hier, Schattierung dort."
    ]
   },
   {
    "h": "Laser, CNC, Plasma – und Grenzen",
    "p": [
     "Geschlossene Konturen auf benannten Schichten importieren sauber in LightBurn: Linie/Füllung/Ritzen nach Rollennamen, Vorschau vor dem Lauf. CNC bekommt exakte Profile und Löcher für Werkzeugwege.",
     "Aber Geometrie, keine Fertigung: Anfahrwege, Einstiche, Haltestege, Werkzeugversatz gehören ins CAM – bei Plasma entscheidet der Einstich über die Kante. Vektor schon da? <a href=\"/svg-to-dxf-converter/\">SVG-zu-DXF</a>. Cricut? <a href=\"/png-to-svg-for-cricut/\">PNG in SVG für Cricut</a>. Vorher bereinigen: <a href=\"/black-and-white-image-to-svg-converter/\">Schwarz-Weiß</a> oder <a href=\"/outline-image-to-svg-converter/\">Konturen</a>."
    ]
   },
   {
    "h": "Fehler beheben",
    "p": [
     "Meist Quelle oder eine Einstellung – Symptom abgleichen statt zufällig neu zeichnen:"
    ],
    "table": {
     "cap": "DXF-Probleme und Lösungen",
     "cols": [
      "Symptom",
      "Ursache",
      "Lösung"
     ],
     "rows": [
      [
       "Kasten ums Motiv",
       "Hintergrund gezeichnet",
       "Hintergrund entfernen / transparentes PNG"
      ],
      [
       "Dünne Linien fehlen",
       "Schwelle hoch / zu fein",
       "Schwelle senken, kleinstes Detail prüfen"
      ],
      [
       "Formen verschmolzen",
       "Zu wenige Farben",
       "Farbschicht dazu oder Schwelle umkehren"
      ],
      [
       "Zackig, langsam",
       "Zu viele Knoten",
       "Glättung/Sprenkel hoch"
      ],
      [
       "Falsche Größe",
       "Importmaßstab",
       "Einheiten prüfen, Breite setzen"
      ],
      [
       "Schablonenmitten fallen",
       "Inseln wie O-Mitte",
       "Stege oder Schablonenschrift"
      ],
      [
       "Weiß fehlt",
       "Weiß auf transparent",
       "Dunkler Grund oder umkehren"
      ]
     ]
    }
   }
  ],
  "faq": [
   [
    "Basic ohne Designer Edition?",
    "Ja, das ist der Sinn: Basic öffnet DXF, SVG ist Designer-Funktion. Öffnen, Größe prüfen, plotten."
   ],
   [
    "Welche Größe bekommt die DXF?",
    "Ihre Breite in mm/cm, Einheiten deklariert, Höhe proportional. Sonst Breite in Software setzen, Verhältnis verriegelt."
   ],
   [
    "Konturen geschlossen, auch Buchstabenlöcher?",
    "Ja, geschlossene Polylinien; O/A-Mitten eigene Schleifen für Plotter und CAM."
   ],
   [
    "Foto in DXF?",
    "Als Zweiton-Schablone ja. Schattiert gravieren: Raster in Lasersoftware."
   ],
   [
    "Farbschichten und ZIP?",
    "Eine Schicht pro Farbe, max. acht, Rolle im Namen. Kombiniert, pro Farbe oder Stapel als ZIP."
   ],
   [
    "Welche Formate?",
    "PNG, JPG, WebP. PNG am saubersten, Transparenz respektiert; JPG braucht mehr Sprenkel-Entfernung."
   ],
   [
    "Kostenlos, Upload?",
    "Kostenlos, keine Anmeldung, Nachzeichnen im Browser – sicher für Kundenlogos."
   ]
  ]
 }
};
