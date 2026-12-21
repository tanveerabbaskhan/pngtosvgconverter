// sv content for cut/DXF tools — localised intent, mm/cm first, decimal commas.
module.exports={
 "layered-svg-maker": {
  "lead": "Gör en platt bild till en skärfil med ett färglager per vinylfärg, eller dela en SVG du redan har i prydliga färglager. Sätt bredden i mm, välj staplat eller utskuret, ladda ner varje lager som SVG eller DXF.",
  "desc": "Skapa SVG i färglager gratis: dela bild eller SVG i färglager, staplat eller utskuret, exakt bredd i mm, SVG och DXF per lager.",
  "def": "En SVG i färglager lagrar motivet som separata banor, en grupp per materialfärg. Varje färg skärs ur eget ark vinyl, textilfolie eller kartong, nedersta lagret först. Verktyget bygger lager på två sätt: spårar en platt bild till färgytor eller delar banor i en befintlig SVG.",
  "how": [
   [
    "Gruppera bilden efter färg",
    "Bilden reduceras till färgerna på reglaget, 2 till 12, och varje yta spåras som eget lager. Färre färger skär och rensar renare.",
    "Färgreducering · spårning",
    "pal"
   ],
   [
    "Dela en SVG du har",
    "Banorna i en befintlig SVG delas efter fyllnadsfärg och grupp: ett lager per färg, ingen ny spårning.",
    "SVG-banor · efter färg/grupp",
    "wire"
   ],
   [
    "Bestäm överlappning",
    "Staplat behåller lagren hela, övre färger ligger på lagret under. Utskuret skär den övre formen ur lagret under: sida vid sida, en tjocklek.",
    "Staplat · utskuret",
    "compare:Stacked|Knockout"
   ],
   [
    "Sätt storlek, exportera per lager",
    "Ange bredd i mm eller cm, lägg till passmärken vid behov, ladda ner hela SVG:n, enskilda lager eller ZIP per lager.",
    "mm · cm · ZIP",
    "file:SVG|layered"
   ]
  ],
  "why": [
   "Varför bygga lager här i stället för i skärprogrammet",
   [
    [
     "Båda startpunkterna",
     "Spåra en bild eller dela en nedladdad SVG, på samma ställe."
    ],
    [
     "En fil du behåller",
     "SVG och DXF per lager, inte låst i en app: Cricut, Silhouette, Brother eller laser."
    ],
    [
     "Problem syns tidigt",
     "Antal banor och noder avslöjar en överdetaljerad färg innan vinyl slösas."
    ]
   ]
  ],
  "pdef": "Fyra steg, från platt bild eller trasslig SVG till lager i skärordning. Antal färger och staplat-eller-utskuret betyder mest.",
  "steps": [
   [
    "Lägg till bild eller SVG",
    "En bild att spåra eller en SVG att dela efter färg och grupp. Ingen fil? Ladda exemplet.",
    "Platta, tydliga motiv lagrar bättre än detaljrika foton."
   ],
   [
    "Sätt färger, städa lagren",
    "Välj 2 till 12 färger, slå på ta bort bakgrund så bakgrunden inte skärs som rektangel, dölj lager för att se vad som ligger under.",
    "Börja lågt: de flesta vinylmotiv fungerar med 2 till 5 färger."
   ],
   [
    "Välj överlappning och storlek",
    "Staplat eller utskuret, bredd i mm eller cm, passmärken om inpassningen oroar.",
    "Kontrollera bredden mot skärmattan nedan."
   ],
   [
    "Ladda ner lagren",
    "Hela SVG:n, SVG eller DXF per lager, eller ZIP med båda. Flera motiv: batch till en ZIP.",
    "Silhouette Studio Basic kan inte öppna SVG; använd DXF där."
   ]
  ],
  "cdef": "Bredden avgör mattpassning och slutstorlek på tröja eller mugg. Praktiska maxbredder nedan lämnar liten marginal; se dem som vägledning och jämför med din matta.",
  "table": {
   "cap": "Skärmattor och praktisk maxbredd (vägledning – kontrollera mattan)",
   "cols": [
    "Matta",
    "Mattstorlek",
    "Största praktiska bredd",
    "Typisk användning"
   ],
   "rows": [
    [
     "Cricut Joy",
     "114 × 165 mm",
     "Ca 108 mm",
     "Etiketter, små dekaler, kort"
    ],
    [
     "Cricut Joy Xtra",
     "216 × 305 mm",
     "Ca 210 mm",
     "Dekaler, små tröjtryck"
    ],
    [
     "Explore / Maker",
     "305 × 305 mm",
     "Ca 292 mm",
     "Tröjor, skyltar, skuggboxar"
    ],
    [
     "Explore / Maker lång",
     "305 × 610 mm",
     "Ca 292 mm bred, längre än hög",
     "Banderoller, långa dekaler"
    ]
   ]
  },
  "bars": {
   "title": "Typiskt antal lager per motivtyp",
   "cap": "Vägledning, ingen uppmätt gräns: de flesta motiv ligger långt under max 12 färger, och färre lager rensar och passar in lättare.",
   "rows": [
    [
     "Enkel logotyp",
     2
    ],
    [
     "Muggdekal",
     3
    ],
    [
     "Textilfolie på tröja",
     4
    ],
    [
     "Skuggbox i kartong",
     5
    ],
    [
     "Detaljerad clipart",
     8
    ]
   ],
   "max": 12,
   "unit": "lager"
  },
  "sections": [
   {
    "h": "Två vägar in: spåra bild eller dela SVG",
    "p": [
     "De flesta lagerverktyg tar bara en bild. En nedladdad SVG med hundratals lösa bitar i nästan samma färg blir då olöst. Här hamnar båda i samma lagerlista: bilden spåras yta för yta, SVG:n spåras inte om utan grupperas efter fyllnadsfärg och grupp, kanterna exakta.",
     "Det är reparationen: 23 röda nyanser blir ett lager när färgantalet sänks, och ban-/nodantal visar vilken färg som bär detaljen. Platta motiv spårar bäst, så <a href=\"/clipart-to-svg-converter/\">clipart</a> och enkla <a href=\"/logo-to-svg-converter/\">logotyper</a> lagrar renare än foton med gradienter."
    ]
   },
   {
    "h": "Staplat eller utskuret? Materialet avgör",
    "p": [
     "Staplat: varje lager helt, övre färger pressade på lagret under. Utskuret: övre formen skärs ur lagret under, varje färg mot ytan, en tjocklek."
    ],
    "table": {
     "cap": "Staplat eller utskuret efter material",
     "cols": [
      "Material",
      "Välj oftast",
      "Varför"
     ],
     "rows": [
      [
       "Textilfolie (HTV) på tröja",
       "Staplat",
       "Pressas på varandra; håll antalet lågt för mjukhet."
      ],
      [
       "Självhäftande vinyl",
       "Utskuret",
       "En tjocklek ligger plant på glas och bil, ingen kant."
      ],
      [
       "Kartong, skuggbox",
       "Staplat",
       "Varje ark helt lager; djup av avstånd."
      ],
      [
       "Infusible Ink",
       "Utskuret",
       "Kontakt med ämnet krävs; överlappning blockerar."
      ]
     ]
    }
   },
   {
    "h": "Passmärken: passa in utan att gissa",
    "p": [
     "Det är inpassningen, inte skärningen, som fäller flerfärgsvinyl. Passmärken sätter små kvadrater på samma plats i varje lager: skär varje färg med kvadrater, passa in under transfertejp, dra bort kvadraterna sist. De finns i varje fil per lager, SVG som DXF.",
     "De är också måttkontroll: mät en kvadrat efter import. Fel storlek betyder att importen skalade om motivet. Rätta en fel färg i <a href=\"/svg-color-changer/\">SVG-färgbytaren</a> i stället för att bygga om."
    ]
   },
   {
    "h": "Batch: lagtröjor i en ZIP",
    "p": [
     "En tröja går bra, tolv är plågsamt. Batchläge använder samma färgantal, överlappning, bredd och enhet på flera bilder: en ZIP, en mapp per motiv med SVG och DXF per lager. Bara namnet ändras? En nedladdning.",
     "Kontrollera det mest detaljerade motivet först, det rensar sämst. Samma bredd ger långa och korta namn olika höjd. Uppladdning i Design Space: <a href=\"/png-to-svg-for-cricut/\">PNG till SVG för Cricut</a>."
    ]
   },
   {
    "h": "Felsökning av lagerfiler",
    "p": [
     "Få orsaker förklarar de flesta problem:"
    ],
    "list": [
     "Färger sammanslagna: tillplattade vid import eller nästan lika fyllningar. Dela upp efter uppladdning, annars sänk färgantalet.",
     "Vit rektangel skärs: bakgrunden blev ett lager. Ta bort bakgrund på, dölj lager och kontrollera – tar även vitt i O, A, R.",
     "Import enorm eller pytteliten: mm läst som tum. Ange rätt enhet igen, kontrollera mot passkvadrater.",
     "För många banor: Design Spaces gräns 5 000 banor. Färre färger eller ladda upp per lager.",
     "Lager av bara prickar: kantblandning skapade nästan-färg. Sänk antalet ett steg eller dölj lagret."
    ]
   },
   {
    "h": "Sälj det du gör, använd filerna överallt",
    "p": [
     "Filer från ditt eget motiv är dina, även på produkter du säljer – ingen licensnivå behövs. Det gäller filen, inte andras konst i den: använd eget, kommersiellt köpt eller fritt material.",
     "SVG och DXF per lager: en ZIP för Cricut i dag, Silhouette eller laser senare. Studio Basic kräver DXF; enfärgat går snabbare med <a href=\"/png-to-dxf-converter/\">PNG till DXF-konverteraren</a>."
    ]
   }
  ],
  "faq": [
   [
    "Har en SVG verkligen lager för Design Space?",
    "Ja, en grupp per färg, nedersta först. Dela upp i stället för att platta till, så hålls färgerna isär."
   ],
   [
    "Hur många färger för vinyl och textilfolie?",
    "Vinyl 2 till 5, textilfolie 2 till 4 staplade. Tolv passar kartong men betyder mer rensning."
   ],
   [
    "Varför fler färger än bilden har?",
    "Kantblandningar, särskilt i JPG, ser ut som extra färger. Sänk reglaget så faller de in i närmaste riktiga färg."
   ],
   [
    "Staplat eller utskuret?",
    "Textilfolie och kartong staplas, bil- och muggdekaler skärs ut – en tjocklek plant."
   ],
   [
    "Varför skärs bakgrunden som rektangel?",
    "Den blev ett eget lager. Ta bort bakgrund på och dölj lager tills ingen rektangel finns kvar."
   ],
   [
    "Studio Basic öppnar inte SVG – vad göra?",
    "Ta DXF, varje lager finns i båda format. Mät en passkvadrat som storlekskontroll."
   ],
   [
    "Dela befintlig SVG eller batch?",
    "Båda: SVG delas efter färg/grupp, flera bilder med en inställning blir en ZIP."
   ]
  ]
 },
 "png-to-svg-for-cricut": {
  "lead": "Gör PNG, JPG eller WebP till en SVG i färglager i storlek för din Cricut, med rensningskontroll i slutlig skärstorlek innan vinyl går åt till att upptäcka felet.",
  "desc": "PNG till SVG för Cricut gratis: 2–8 färglager, exakt bredd i mm, rensningskontroll, SVG i lager, DXF och ZIP per lager för Design Space.",
  "def": "En PNG till SVG-konverterare för Cricut spårar platta motiv till riktiga skärbanor, ett lager per färg, i bredden du faktiskt skär. Det är skillnaden mellan en bild Design Space bara kan skriva ut och en fil den kan skicka till kniven.",
  "how": [
   [
    "Spåra färger till lager",
    "Bilden reduceras till 2–8 platta färger, var och en spårad till slutna banor – ett lager, en matta material.",
    "Färgkvantisering · spårning per färg",
    "pal"
   ],
   [
    "Stapla eller skär ut lagren",
    "Staplade lager ligger på solid bas och förlåter inpassningsfel. Utskurna lager passar kant mot kant, för inlägg och Infusible Ink.",
    "Staplat · utskuret",
    "vec"
   ],
   [
    "Dimensionera för maskinen",
    "Sätt skärbredd i mm eller cm, välj Joy, Explore, Maker eller eget max, så öppnas filen i skärstorlek.",
    "Skärbredd · maskinförval",
    "wire"
   ],
   [
    "Kontrollera rensningen",
    "I slutstorlek flaggas små bitar, tunna linjer och trånga glipor, med varning för många banor.",
    "Rensningskontroll",
    "compare:Before|After"
   ]
  ],
  "why": [
   "Varför en skärfil inte bara är en SVG",
   [
    [
     "Lager är mattor",
     "Design Space skär en färg i taget; separata lager låter dig ladda varje materialfärg i turordning."
    ],
    [
     "Storlek ändrar allt",
     "Detalj som rensar vid 25 cm kan riva vid 7,5 cm. Kontroll i verklig bredd fångar det först."
    ],
    [
     "Banor, inte pixlar",
     "En PNG inuti SVG skrivs fortfarande ut som bild. Spårade banor följer kniven; hål i O och A förblir hål."
    ]
   ]
  ],
  "pdef": "Sätt storleken innan du bedömer detaljen – rensningskontrollen betyder något bara i slutstorlek.",
  "steps": [
   [
    "Lägg till bilden",
    "Släpp PNG, JPG eller WebP, eller tryck Exempel först. Tydliga platta motiv spårar renast.",
    "Börja med största, renaste versionen du har."
   ],
   [
    "Välj färger och lagerstil",
    "2–8 färger, staplat för lätt inpassning eller utskuret för exakt passform. Ett lager bör vara en materialfärg.",
    "Färre färger rensar nästan alltid bättre."
   ],
   [
    "Sätt bredd och maskin",
    "Ange slutbredd i mm eller cm, välj maskin och åtgärda det rensningsvarningarna namnger.",
    "Varnar det: skär större eller förenkla – hoppas inte bara."
   ],
   [
    "Ladda ner och upp",
    "SVG i lager, DXF eller ZIP per lager. Passmärken valfria.",
    "Behåll SVG:n grupperad vid uppladdning."
   ]
  ],
  "cdef": "Mattstorlekar är Cricuts publicerade mått; resten är startinställningar – provskär på spill först.",
  "table": {
   "cap": "Startinställningar efter motiv, material och maskin",
   "cols": [
    "Motivtyp",
    "Material",
    "Maskin",
    "Börja med"
   ],
   "rows": [
    [
     "Logotyp- eller clipartdekal",
     "Självhäftande vinyl",
     "Explore / Maker, matta 30,5 × 30,5 cm",
     "2–4 färger, staplat, bredd upp till 292 mm"
    ],
    [
     "T-shirtmotiv",
     "Textilfolie (HTV)",
     "Explore / Maker, matta 30,5 × 30,5 cm",
     "2–4 färger, staplat, Spegel på varje matta"
    ],
    [
     "Små etiketter och kort",
     "Vinyl / kartong",
     "Joy, matta 114 × 165 mm",
     "2–3 färger, bredd inom 114 mm-mattan"
    ],
    [
     "Lagerkonst i papper",
     "Kartong",
     "Explore / Maker, 30,5 × 30,5 eller 30,5 × 61 cm",
     "3–6 färger, staplat, passmärken på"
    ],
    [
     "Mugg- eller underläggsmotiv",
     "Infusible Ink",
     "Explore / Maker",
     "2–4 färger, utskuret, Spegel på, ingen överlappning"
    ],
    [
     "Schablon",
     "Schablonvinyl / Mylar",
     "Valfri, efter ämnet",
     "2 färger, utskuret, breda bryggor"
    ]
   ]
  },
  "bars": {
   "title": "Typiska lager per projekttyp",
   "cap": "Fler lager betyder fler mattor, mer rensning, mer felpassning.",
   "rows": [
    [
     "Schablon eller silhuett",
     2
    ],
    [
     "Vinyldekal",
     3
    ],
    [
     "Textilfolie på tröja",
     4
    ],
    [
     "Lagerkonst i kartong",
     6
    ]
   ],
   "max": 8,
   "unit": "lager"
  },
  "sections": [
   {
    "h": "Skärfil eller Print Then Cut?",
    "p": [
     "Spåra platta former för vinyl, textilfolie, kartong eller schablon. Välj Print Then Cut för gradienter och foton, till exempel akvarellklistermärke: Design Space skriver ut, läser passmärken, skär runt. Spårat till 2–8 färger försvinner det fina, och sensormärken krymper utskriftsytan.",
     "Test: kan du namnge varje färg och köpa ett ark av var och en? Spåra. Annars skriv ut. Svart räcker ofta med <a href=\"/black-and-white-image-to-svg-converter/\">svartvit-konverteraren</a>, platt clipart med <a href=\"/clipart-to-svg-converter/\">clipart-konverteraren</a>."
    ]
   },
   {
    "h": "Från nedladdning till Make It",
    "p": [
     "Ladda upp → Ladda upp bild → SVG i lager → Infoga. Kontrollera Lager: ett per färg, fortfarande grupperade – tidig uppdelning får lager att driva. Bekräfta skärbredden på arbetsytan.",
     "Make It delar mattor efter färg. Kontrollera materialstorlek per ark, slå på Spegel för textilfolie och Infusible Ink som skärs med baksidan nedåt – motivet måste läsas spegelvänt efter press. Spegel gäller per matta: titta ändå. Välj materialinställning, provskär på spill."
    ],
    "list": [
     "Ladda upp → SVG → Infoga, behåll grupperat.",
     "Bekräfta slutbredd på arbetsytan.",
     "Make It: kontrollera mattor och materialstorlekar.",
     "Spegel för textilfolie/Infusible Ink, varje matta.",
     "Provskär, skär sedan."
    ]
   },
   {
    "h": "Rensning kontrollerad i slutstorlek",
    "p": [
     "Rensning – att dra bort allt som inte är motivet – är där skärfiler faller, och om detalj river avgörs av slutstorleken. Därför kontrollerar verktyget i din skärbredd, inte standardstorlek.",
     "Små bitar lyfter med spillet: ta bort eller skär större. Tunna linjer river: tjocka till eller stryk en färg. Trånga glipor fångar spill: vidga avstånd. Bitar runt 1 mm förtjänar misstanke – varning betyder provskär. Många banor bromsar Design Space; färre färger hjälper, se <a href=\"/guides/how-to-reduce-svg-nodes/\">minska SVG-noder</a>."
    ]
   },
   {
    "h": "Missarna alla gör en gång",
    "p": [
     "Oftast filen, storleken eller en glömd växel:"
    ],
    "list": [
     "Utskriftsbild i stället för skärning: bild i stället för banor eller Print Then Cut. Spåra om, åtgärd Skär.",
     "Dubbla linjer: kontur plus fyllning spårad två gånger. Förenkla eller radera lagret.",
     "Små bitar överallt: brusig källa eller för litet. Renare bild, färre färger.",
     "O/A-hål fylls: innerutrymmen för små. Större, fetare text.",
     "Glipor: utskuret förlåter ingen förskjutning. Staplat eller passmärken.",
     "För många banor: minska färger, detalj och prickar.",
     "Textilfolie bakvänd: Spegel av på en matta. Kontrollera varje matta."
    ]
   },
   {
    "h": "Materialanteckningar",
    "p": [
     "Vinyl: staplat, ospeglat, transfertejp. Textilfolie: baksida nedåt, speglat, få lager mot tjocklek. Kartong: staplat med passmärken, tunna bryggor river. Infusible Ink: utskuret, speglat, ingen överlappning. Schablon: breda bryggor. Färgdelning för alla skärmaskiner: <a href=\"/layered-svg-maker/\">skapa SVG i färglager</a>."
    ],
    "table": {
     "cap": "Materialstartpunkter (provskär)",
     "cols": [
      "Material",
      "Lager",
      "Spegel",
      "Se upp för"
     ],
     "rows": [
      [
       "Vinyl",
       "Staplat",
       "Nej",
       "Små bitar lyfter"
      ],
      [
       "Textilfolie (HTV)",
       "Staplat, få",
       "Ja, varje matta",
       "Tjocklek, bakvänd text"
      ],
      [
       "Kartong",
       "Staplat + märken",
       "Nej",
       "Tunna bryggor"
      ],
      [
       "Infusible Ink",
       "Utskuret",
       "Ja",
       "Glipor till ämnet"
      ],
      [
       "Schablonvinyl",
       "Utskuret, breda bryggor",
       "Beror på bruk",
       "Bokstavscentra"
      ]
     ]
    }
   },
   {
    "h": "Staplat, utskuret och passmärken",
    "p": [
     "Staplat lägger en bas under och döljer små fel. Utskuret delar exakta kanter, nödvändigt vid Infusible Ink, men förlåter ingen förskjutning.",
     "Passmärken sitter utanför motivet på varje lager: skär med, passa in mot dem, rensa bort. DXF för Silhouette Studio Basic finns här eller via <a href=\"/png-to-dxf-converter/\">PNG till DXF-konverteraren</a>."
    ]
   },
   {
    "h": "Maskinstorlekar utan gissning",
    "p": [
     "Explore/Maker: mattor 30,5 × 30,5 cm och 30,5 × 61 cm, största skäryta 292 × 292 mm. Joy/Joy 2: 114 × 165 mm och 114 × 305 mm – Explore-motiv passar inte Joy. Välj förval så varnar verktyget för oskärbar bredd.",
     "Längden är flexibel, bredden hårda gränsen. För brett? Dela vid naturlig glipa, inte genom ansikte eller ord."
    ]
   }
  ],
  "faq": [
   [
    "Varför utskriftsbild i Design Space?",
    "Bild i stället för banor eller Print Then Cut. Här blir det banor – kontrollera åtgärden Skär."
   ],
   [
    "Hur många färger?",
    "Få som läser som motivet: två till fyra för dekaler och tröjor. Fler betyder fler mattor och rensning."
   ],
   [
    "Staplat eller utskuret?",
    "Staplat för vinyl, textilfolie, kartong. Utskuret för Infusible Ink, inlägg, schabloner."
   ],
   [
    "Vilken storlek öppnas i Design Space?",
    "Din skärbredd; bekräfta på arbetsytan. Matta 30,5 cm skär max 292 mm brett."
   ],
   [
    "Måste jag spegla?",
    "Bara textilfolie och Infusible Ink, varje matta. Vinyl och kartong inte."
   ],
   [
    "DXF eller ZIP per lager i stället?",
    "Ja: DXF för Silhouette Studio Basic, ZIP för en fil per färg."
   ],
   [
    "Vilka bilder passar inte?",
    "Foton, gradienter, skuggor, pytteliten text. Tydligt och platt skär bäst."
   ]
  ]
 },
 "svg-to-dxf-converter": {
  "lead": "Konvertera SVG till DXF i exakt bredden du sätter, i millimeter eller centimeter, med lager efter färg eller grupp och förkontroll före skärning. Inget konto, ingen uppladdning: allt i webbläsaren.",
  "desc": "Konvertera SVG till DXF gratis: exakt storlek i mm, 96/72/90 DPI, lager efter färg, batch-ZIP och förkontroll för Silhouette och LightBurn.",
  "def": "En SVG till DXF-konverterare skriver om vektorkonturer till DXF-polylinjer för skär-, laser- och CAD-program. Det svåra är skalan: SVG-storlekar saknar ofta enhet, en skärmaskin behöver verklig fysisk bredd.",
  "how": [
   [
    "Läs SVG-geometrin",
    "Banor, former, grupper och transformationer läses som konturer. <use>-element löses till riktiga kopior vid varje placering.",
    "DOMParser · transformationer · <use>",
    "code:<svg>|<path>"
   ],
   [
    "Sätt verklig fysisk storlek",
    "Ange exakt bredd i mm eller cm, eller behåll sparad storlek. Utan enhet: välj skapande-DPI 96, 72 eller 90.",
    "Bredd mm/cm · DPI 96/72/90",
    "vec"
   ],
   [
    "Platta kurvor, behåll lager",
    "Kurvor blir korta raka polylinjesegment tätt längs kurvan. Färger och grupper förblir separata DXF-lager.",
    "Polylinjeutplattning · lager",
    "wire"
   ],
   [
    "Deklarera enheter, ladda ner",
    "DXF-huvudet deklarerar enheter ($INSUNITS) så importprogrammet vet om tal betyder millimeter eller tum. Batch blir en ZIP.",
    "DXF · $INSUNITS",
    "file:DXF|units declared"
   ]
  ],
  "why": [
   "Varför konvertera SVG till DXF här",
   [
    [
     "Exakt storlek, ingen gissning",
     "Sätt slutbredden direkt; höjden följer motivets proportion, så 254 mm anländer inte som 190,5 mm."
    ],
    [
     "Lager överlever",
     "Skär-, rits- och gravyrfärger stannar på separata DXF-lager, inte en sammanslagen kontur."
    ],
    [
     "Kontrollerat före nedladdning",
     "Förkontrollen flaggar öppna banor, dubbletter, små former och överhoppad text medan källan går att laga."
    ]
   ]
  ],
  "pdef": "Fyra steg: lägg till SVG, sätt slutbredd, läs förkontrollrapporten, ladda ner en DXF eller ZIP med flera.",
  "steps": [
   [
    "Lägg till SVG",
    "Släpp en eller flera .svg-filer, klistra in SVG-kod eller ladda exempel-SVG först.",
    "Batchfiler konverteras ihop till en ZIP."
   ],
   [
    "Sätt bredd och enheter",
    "Exakt bredd i mm eller cm. Behåll sparad storlek utan enhet? Välj 96, 72 eller 90 DPI efter källan.",
    "Illustrator oftast 72; gammal Inkscape kan behöva 90."
   ],
   [
    "Läs förkontrollrapporten",
    "Antal banor, utsträckning, öppna banor, dubbletter, små former, överhoppad text.",
    "Åtgärda varningar i källan, konvertera om."
   ],
   [
    "Ladda ner och importera",
    "DXF eller ZIP, importera med stegen per program nedan.",
    "Mät ett känt mått innan material skärs."
   ]
  ],
  "cdef": "Tabellen anger varje programs viktigaste importinställning. Diagrammet jämför skalfaktorerna bakom vanliga felstorlekar.",
  "table": {
   "cap": "SVG till DXF-inställningar per program",
   "cols": [
    "Program",
    "Exportenheter",
    "Lager",
    "Importnotis"
   ],
   "rows": [
    [
     "LightBurn",
     "mm",
     "Per färg",
     "Bekräfta DXF-importenhet mm; tilldela lager skär, rits eller gravyr."
    ],
    [
     "Silhouette Studio Basic",
     "mm eller tum, som Studio",
     "Per färg",
     "Basic öppnar DXF, inte SVG. Sätt bredden igen i Studio; storlek behålls opålitligt."
    ],
    [
     "AutoCAD / Fusion 360",
     "mm eller tum",
     "Per färg eller grupp",
     "Enheter deklarerade i huvudet; äldre läsare kan ignorera – matcha ritningsenheter."
    ],
    [
     "xTool Creative Space",
     "mm",
     "Per färg",
     "Importera, bekräfta visad bredd, sätt process per lager."
    ]
   ]
  },
  "bars": {
   "title": "Felstorleksfaktorer mot förväntad storlek",
   "cap": "Importerad bredd delad med förväntad som matchar en faktor betyder DPI- eller enhetsfel, inte skadad geometri.",
   "rows": [
    [
     "0,75× (72 läst som 96 DPI)",
     0.75
    ],
    [
     "0,9375× (90 läst som 96 DPI)",
     0.9375
    ],
    [
     "1× (rätt)",
     1
    ],
    [
     "1,333× (96 läst som 72 DPI)",
     1.333
    ]
   ],
   "max": 1.333,
   "unit": "×"
  },
  "sections": [
   {
    "h": "Fel storlek? Läs förhållandet",
    "p": [
     "Dela erhållen bredd med förväntad – förhållandet namnger orsaken. 1,333×: 96 DPI läst vid 72. 0,75×: tvärtom, typiskt Illustrator (72 DPI) vid webbstandard 96. 0,9375×: gammal Inkscape (90 DPI) vid 96. 25,4×: mm läst som tum, spegeln 0,0394×.",
     "Exempel: 960 px utan enhet är 960 ÷ 96 × 25,4 = 254 mm vid 96 DPI, vid 72 DPI 338,7 mm. Dra aldrig hörn på ögonmått: välj rätt DPI eller sätt exakt slutbredd, då spelar DPI ingen roll. $INSUNITS står i huvudet men äldre läsare ignorerar det."
    ],
    "table": {
     "cap": "Skalfelsdiagnos",
     "cols": [
      "Du fick",
      "Orsak",
      "Åtgärd"
     ],
     "rows": [
      [
       "1,333×",
       "96 vid 72 DPI",
       "96 DPI eller exakt bredd"
      ],
      [
       "0,75×",
       "72 (Illustrator) vid 96",
       "72 DPI eller exakt bredd"
      ],
      [
       "0,9375×",
       "90 (gammal Inkscape) vid 96",
       "90 DPI eller exakt bredd"
      ],
      [
       "25,4×",
       "mm som tum",
       "Import till mm"
      ],
      [
       "0,0394×",
       "tum som mm",
       "Import till tum"
      ]
     ]
    }
   },
   {
    "h": "Import: LightBurn, Silhouette, Fusion, xTool",
    "p": [
     "LightBurn: exportera mm, lager per färg, Arkiv → Importera, bekräfta importenhet mm, tilldela skär/rits/gravyr, mät totalbredden.",
     "Silhouette Studio Basic öppnar DXF, inte SVG – vanliga skälet att konvertera. Sätt bredden igen i storlekspanelen, DXF-storlek behålls opålitligt där. Sedan skärinställningar per lager och mattkontroll. Fusion 360/AutoCAD: matcha enheter mot ritningen, slutna polylinjer blir skissprofiler. xTool: importera mm, kontrollera bredd, sätt process per lager."
    ]
   },
   {
    "h": "Förkontrollen på enkel svenska",
    "p": [
     "Före nedladdning, medan källan är öppen: antal banor, utsträckning och fyra åtgärdbara problem."
    ],
    "list": [
     "Öppna banor: ändar möts inte – skåra i stället för form, biten faller inte ut. Stäng i redigeraren.",
     "Dubbla linjer: kontur på sig själv – laser svider, kniv skär dubbelt. Radera kopian.",
     "Små former: mindre än kniv, skärspalt eller fräs klarar. Förstora eller ta bort.",
     "Överhoppad text: konverteras inte; antalet hindrar tyst försvinnande."
    ]
   },
   {
    "h": "Gränser: utplattning, beskärning, text",
    "p": [
     "Kurvor blir korta raka polylinjesegment – inga riktiga ARC-/CIRCLE-element. Det skär jämnt, men CAD som kräver exakt båge får ingen här, ingen inställning ändrar det.",
     "Beskärning tillämpas inte: dolda delar exporteras hela. Tillämpa, släpp eller beskär till riktiga konturer först. Text hoppas över med varning – skärlinjer kräver konturer. Gör om text till banor i Illustrator, Inkscape eller Figma."
    ]
   },
   {
    "h": "Lager, grupper och symboler",
    "p": [
     "Färg och grupp blir DXF-lager: röda skär-, blå rits-, svarta gravyrlinjer förblir separerbara i LightBurn, Studio eller xTool. En färg per åtgärd, inga dekorfärger som meningslösa lager.",
     "<use>-upprepningar blir riktiga konturer vid varje plats och storlek. Inget förblir referens som program kan tappa; banantalet räknar varje kopia som den skärs."
    ]
   },
   {
    "h": "Batch och inklistrad kod",
    "p": [
     "Flera SVG delar bredd, enhet och DPI och blir en ZIP – för delar, klistermärksark, laserikoner. Förkontroll per fil: en öppen bana gömmer sig lätt i batch.",
     "Ingen fil? Klistra in SVG-kod, även från AI, eller ladda exemplet. Inklistrad kod har sällan pålitlig storlek – sätt bredden själv."
    ]
   },
   {
    "h": "Nästa steg",
    "p": [
     "Bara en bild? <a href=\"/png-to-dxf-converter/\">PNG till DXF-konverteraren</a> spårar den. Skala före med <a href=\"/svg-resizer/\">SVG-storleksändraren</a>, kontrollera i <a href=\"/svg-viewer/\">SVG-visaren</a>, bygg lager i <a href=\"/layered-svg-maker/\">skapa SVG i färglager</a> – den här bevarar dem i DXF."
    ]
   }
  ],
  "faq": [
   [
    "Gratis och utan uppladdning?",
    "Ja, inget konto. Konvertering i webbläsaren, inget till server."
   ],
   [
    "Varför fel storlek vid import?",
    "DPI-/enhetsfel: 1,333×/0,75× = 96/72, 0,9375× = 90 DPI, 25,4× = mm som tum. Rätt DPI eller exakt bredd."
   ],
   [
    "Silhouette Studio Basic?",
    "Ja, Basic öppnar DXF i stället för SVG. Sätt bredden igen i Studio."
   ],
   [
    "Behålls lager och färger?",
    "Lager efter färg/grupp ja; DXF-färger ungefärliga, lita på separationen."
   ],
   [
    "Texten då?",
    "Hoppas över med antal. Gör om till konturer först."
   ],
   [
    "Riktiga bågar?",
    "Nej, utplattade polylinjer – jämna i skärning, inga ARC/CIRCLE."
   ],
   [
    "Flera filer?",
    "Ja, en inställning, förkontroll per fil, en ZIP."
   ]
  ]
 },
 "png-to-dxf-converter": {
  "lead": "För Silhouette Studio Basic, laser och CNC: spåra PNG till slutna skärkonturer i exakt bredden du anger, i millimeter eller centimeter. Ingen Designer Edition, ingen registrering, inget uppladdat.",
  "desc": "PNG till DXF med slutna konturer, exakt i din bredd i mm. Gratis, utan registrering och uppladdning – för Silhouette Studio Basic, laser och CNC.",
  "def": "En PNG till DXF-konverterare packar inte in bilden i en CAD-fil. Den spårar formerna och skriver dem som slutna polylinjer på namngivna lager, i verkliga millimeter eller centimeter, för skärmaskin, laser eller CNC att följa.",
  "how": [
   [
    "Läs bilden",
    "Släpp PNG, JPG eller WebP. Genomskinliga pixlar är bakgrund, och ta bort bakgrund raderar enkel fond så den aldrig blir låda runt motivet.",
    "Canvas · alfa respekteras",
    "compare:Before|After"
   ],
   [
    "Dela i lager",
    "Färgläge reducerar till 2–8 färger, ett DXF-lager per färg. Monoläge använder en ljushetströskel för schabloner och text.",
    "Färglager 2–8 · monotöskel",
    "pal"
   ],
   [
    "Städa konturerna",
    "Ta bort prickar släpper damm och JPEG-fläckar; utjämning tar trappvobbel från spårade kanter. Målet är konturer tätt mot motivet utan tusentals onödiga punkter.",
    "Prickar · utjämning",
    "wire"
   ],
   [
    "Dimensionera och skriv DXF",
    "Ange slutbredd i mm eller cm och märk varje lager Skär, Gravyr eller Rits – rollen hamnar i lagernamnet. Kombinerad DXF, ZIP per färg eller batch-ZIP.",
    "Exakt bredd · slutna polylinjer",
    "file:DXF|closed outlines"
   ]
  ],
  "why": [
   "Varför DXF, och varför denna spårning",
   [
    [
     "Basic öppnar DXF",
     "Silhouette Studio Basic, gratisversionen, öppnar DXF men inte SVG – SVG kräver betalda Designer Edition. DXF är vägen från PNG till skärfil som kostar noll."
    ],
    [
     "Verklig storlek, inte pixelstorlek",
     "Bredden du anger är bredden i filen, enheter deklarerade. Den bör importeras redan i rätt mått, inte godtycklig pixelskala att rätta på ögonmått."
    ],
    [
     "Kontrollerat före skärning",
     "Förkontrollen rapporterar konturer och noder, minsta detalj i mm i slutstorlek och tunnlinjevarningar – innan ett vinylark slösas."
    ]
   ]
  ],
  "pdef": "Fyra steg. Besluten som betyder något är färglager eller mono och slutbredden; resten är finjustering tills konturerna är rena.",
  "steps": [
   [
    "Lägg till bilden",
    "Släpp PNG, JPG eller WebP, eller prova exemplet för lager och förkontroll.",
    "Stora original i platta färger spårar långt bättre än små suddiga."
   ],
   [
    "Välj lager eller mono",
    "2–8 färglager, eller mono för logotyp, schablon eller text. Justera prickar och utjämning tills kanter är rena, detalj intakt.",
    "Märk varje lager Skär, Gravyr eller Rits i listan."
   ],
   [
    "Ange slutbredd",
    "Bredd i mm eller cm, läs sedan förkontrollen: konturer, noder, minsta detalj, tunnlinjevarningar.",
    "För fint att rensa eller skära? Förenkla eller förstora."
   ],
   [
    "Ladda ner och provskär",
    "Kombinerad DXF, ZIP per färg eller batch-ZIP. Provskär på spill först.",
    "Kontrollera importerad storlek mot angiven bredd en gång."
   ]
  ],
  "cdef": "Inställningar beror på bilden, inte maskinen. Börja i tabellen, bedöm sedan förhandsvisning och förkontroll i slutstorlek.",
  "table": {
   "cap": "PNG till DXF-inställningar per bildtyp",
   "cols": [
    "Bildtyp",
    "Läge",
    "Färger",
    "Tröskel",
    "Prickar",
    "Utjämning",
    "Se upp för"
   ],
   "rows": [
    [
     "Enfärgad logotyp",
     "Mono",
     "—",
     "Auto",
     "Låg",
     "Medel",
     "Tunna streck försvinner"
    ],
    [
     "Flerfärgad logotyp",
     "Färglager",
     "Efter motiv, 2–8",
     "—",
     "Låg",
     "Medel",
     "Lika nyanser slås ihop"
    ],
    [
     "Schablon eller silhuett",
     "Mono",
     "—",
     "Höj tills solid",
     "Medel",
     "Medel",
     "Öar faller ut"
    ],
    [
     "Linjeteckning eller skiss",
     "Mono",
     "—",
     "Sänk för svaga linjer",
     "Hög för papperstextur",
     "Medel",
     "Brutna, dubbla linjer"
    ],
    [
     "Clipart",
     "Färglager",
     "3–6",
     "—",
     "Låg",
     "Medel",
     "Gradienter delar sig konstigt"
    ],
    [
     "Foto",
     "Mono",
     "—",
     "Höj tills det läser",
     "Hög",
     "Hög",
     "Vänta bara två toner"
    ]
   ]
  },
  "bars": {
   "title": "Hur rent varje bildtyp spårar till DXF",
   "cap": "Vägledning, 1 (dåligt) till 5 (utmärkt): platta former med hårda kanter spårar bäst; foton blir tvåtonsschabloner, inte skuggade bilder.",
   "rows": [
    [
     "Logotyp eller text",
     5
    ],
    [
     "Clipart",
     4
    ],
    [
     "Linjeteckning",
     4
    ],
    [
     "Schablonform",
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
    "h": "Silhouette Studio Basic: ditt format",
    "p": [
     "Basic öppnar DXF, SVG kräver betalda Designer Edition. Därför spåra här: PNG blir skärfil för gratis programvara.",
     "I Studio Arkiv → Öppna DXF: konturer, inte fyllningar. Kontrollera storlek mot angiven bredd, annars sätt bredden en gång med låst proportion. Flerfärgat skärs lager för lager eller ZIP-filer i turordning. Material/kniv i Skicka-panelen, provskär på spill – tunna textstreck syns först vid rensning."
    ]
   },
   {
    "h": "Skär det i din storlek? Förkontrollen",
    "p": [
     "Perfekt på skärmen, hårlinjer vid 60 mm: förkontrollen räknar i slutstorlek – konturer, noder, minsta detalj i mm, tunnlinjevarning.",
     "Varning betyder besluta: större, tjockare, stryk detalj eller rensa försiktigt. Många noder? Höj utjämning/prickar. Konturer slutna, O/A-innerutrymmen egna slingor."
    ]
   },
   {
    "h": "Ge varje lager ett jobb",
    "p": [
     "Färg säger ingen maskin vad den ska göra: Skär, Gravyr eller Rits står i DXF-lagernamnet. I laserprogram sätts effekt/hastighet efter namn i stället för gissning.",
     "Åtta färger max med avsikt: DXF använder fast 255-palett, fler färger ger nästan lika lager som program mappar dåligt. Separat hellre ZIP per färg."
    ]
   },
   {
    "h": "Skärspalt och lösa passningar",
    "p": [
     "Skärspalt är material som stråle eller fräs tar bort på vägen. Spår lika brett som tappen slutar bredare – fogen glappar. Förskjut halva spalten: banor utåt, hål inåt.",
     "Skrivbordslaser tar grovt 0,1–0,3 mm i tunn plywood/akryl, CNC hela fräsdiametern. Skär provfog, mät, förskjut i laser-/CAM-program. För vinyl oftast försumbart."
    ]
   },
   {
    "h": "Foton: schablon här, gravyr annorstädes",
    "p": [
     "Foton har toner, inga konturer – DXF därifrån är förenkling. Mono med tröskel tills motivet läser: tvåtonsschablon för skylt eller spraymall. Prickar/utjämning högt, annars blir hud konfetti.",
     "Skuggad gravyr? Tvinga inte genom DXF: laserprogram graverar raster pixel för pixel. Skärbanor här, skuggning där."
    ]
   },
   {
    "h": "Laser, CNC, plasma – och gränser",
    "p": [
     "Slutna konturer på namngivna lager importeras rent i LightBurn: linje/fyllning/rits efter rollnamn, förhandsvisa före körning. CNC får exakta profiler och hål för verktygsbanor.",
     "Men geometri, inte tillverkning: ansatser, genombrott, hållbryggor och verktygsförskjutning hör till CAM – vid plasma avgör genombrottet kanten. Vektor redan? <a href=\"/svg-to-dxf-converter/\">SVG till DXF</a>. Cricut? <a href=\"/png-to-svg-for-cricut/\">PNG till SVG för Cricut</a>. Städa först: <a href=\"/black-and-white-image-to-svg-converter/\">svartvitt</a> eller <a href=\"/outline-image-to-svg-converter/\">konturer</a>."
    ]
   },
   {
    "h": "Felsökning",
    "p": [
     "Oftast källan eller en inställning – matcha symptomet i stället för att spåra om slumpmässigt:"
    ],
    "table": {
     "cap": "DXF-problem och åtgärder",
     "cols": [
      "Symptom",
      "Orsak",
      "Åtgärd"
     ],
     "rows": [
      [
       "Låda runt motivet",
       "Bakgrund spårad",
       "Ta bort bakgrund / genomskinlig PNG"
      ],
      [
       "Tunna linjer saknas",
       "Tröskel hög / för fint",
       "Sänk tröskel, kontrollera minsta detalj"
      ],
      [
       "Former sammanslagna",
       "För få färger",
       "Lägg färglager eller vänd tröskel"
      ],
      [
       "Hackigt, långsamt",
       "För många noder",
       "Utjämning/prickar upp"
      ],
      [
       "Fel storlek",
       "Importskala",
       "Kontrollera enheter, sätt bredd"
      ],
      [
       "Schabloncentra faller",
       "Öar som O-mitt",
       "Bryggor eller schablonfont"
      ],
      [
       "Vitt saknas",
       "Vitt på genomskinligt",
       "Mörk bakgrund eller invertera"
      ]
     ]
    }
   }
  ],
  "faq": [
   [
    "Basic utan Designer Edition?",
    "Ja, det är poängen: Basic öppnar DXF, SVG är Designer-funktion. Öppna, kontrollera storlek, skär."
   ],
   [
    "Vilken storlek får DXF:en?",
    "Din bredd i mm/cm, enheter deklarerade, höjd proportionell. Annars sätt bredden i programmet, låst proportion."
   ],
   [
    "Slutna konturer, även bokstavshål?",
    "Ja, slutna polylinjer; O/A-mittar egna slingor för skärmaskin och CAM."
   ],
   [
    "Foto till DXF?",
    "Som tvåtonsschablon ja. Skuggad gravyr: raster i laserprogram."
   ],
   [
    "Färglager och ZIP?",
    "Ett lager per färg, max åtta, roll i namnet. Kombinerad, per färg eller batch som ZIP."
   ],
   [
    "Vilka format?",
    "PNG, JPG, WebP. PNG renast, genomskinlighet respekteras; JPG kräver mer prickborttagning."
   ],
   [
    "Gratis, uppladdning?",
    "Gratis, ingen registrering, spårning i webbläsaren – säkert för kundlogotyper."
   ]
  ]
 }
};
