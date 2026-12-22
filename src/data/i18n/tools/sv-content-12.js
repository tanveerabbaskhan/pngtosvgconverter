// sv content-12 — skärmaskin, dekaler och tårtdekoration, mm/cm, decimalkomma.
module.exports = {
 "text-to-svg-converter": {
  "lead": "Skriv ett namn, en text till tårtdekoration eller en skylt och gör den till SVG med konturer redo för skärmaskinen. Bokstäverna blir riktiga ytterlinjer, så filen ser likadan ut även på en dator utan ditt typsnitt.",
  "desc": "Text till SVG gratis: bokstäver som skärkonturer, eget typsnitt, båge, SVG, DXF och PNG. Ingen uppladdning.",
  "def": "Text till SVG betyder att varje bokstav blir en vektorkontur i stället för levande text. Det finns inget <text>-element i filen, så skärmaskinen, lasern eller tryckeriet letar inte efter ditt typsnitt och byter inte till ett liknande. Till namndekaler, tårtdekorationer och skyltar är det den säkraste filformen.",
  "how": [
   [
    "Skriv din text",
    "En rad eller flera: namn och datum, ateljens namn och slogan. Vänster-, mitt- eller högerjustering.",
    "Flera rader · justering",
    "pal"
   ],
   [
    "Välj eller ta med typsnitt",
    "Använd enhetens systemtypsnitt eller ladda din egen TTF-, OTF-, WOFF- eller WOFF2-fil. Typsnittsfilen stannar i webbläsaren och skickas ingenstans.",
    "Systemtypsnitt · egen fil",
    "vec"
   ],
   [
    "Båge och exakt mått",
    "Bokstavsstorlek, bokstavsavstånd och radhöjd ställs in var för sig. Hela raden böjs i båge, färg väljs och färdig bredd ges exakt i centimeter.",
    "Båge · exakt bredd",
    "bars:Konturer|Noder|Hålrum"
   ],
   [
    "Kontrollera och ladda ner",
    "Förkontrollen visar konturer, noder, minsta detalj och bokstävernas hålrum. Ladda sedan ner SVG, DXF eller PNG, gratis och utan vattenstämpel.",
    "SVG · DXF · PNG",
    "file:SVG|Text"
   ]
  ],
  "why": [
   "Varför inte bild eller levande text",
   [
    [
     "Typsnittet försvinner inte",
     "Bokstäverna är konturer, namnet ändrar inte form på en annan maskin."
    ],
    [
     "Redo att skära",
     "Svetsning förenar bokstäver som rör varandra, hålrummen bevaras."
    ],
    [
     "Inget laddas upp",
     "Text och typsnitt stannar i din webbläsare, inget konto behövs."
    ]
   ]
  ],
  "pdef": "Fyra steg: skriva, välja typsnitt, sätta bredden och läsa rapporten före nedladdning. Att se minsta detaljen före skärning sparar vinyl.",
  "steps": [
   [
    "Skriv namn eller text",
    "Till tårtdekoration delar du namn och ålder eller datum på rader. Till skylt ateljens namn stort överst, tjänst eller telefon litet under.",
    "Kontrollera stavningen före nedladdning: konturer rättas inte som text."
   ],
   [
    "Välj typsnitt och avstånd",
    "Systemstil eller egen fil. Storlek, avstånd och radhöjd efter läsavståndet. Tunn handstil på liten dekal går lätt sönder.",
    "I liten storlek är ett fylligt lugnt typsnitt säkrare än snirklar."
   ],
   [
    "Båge, svetsning eller tom kontur",
    "Rund skylt gillar båge. Sammanhängande namn som ska lossna i ett stycke behöver svetsning. Tom kontur när bara bokstavskanten skärs.",
    "Efter böjningen kontrollerar du bokstavsfogarna i förstorad förhandsvisning."
   ],
   [
    "Ge bredden och läs rapporten",
    "Exakt bredd i tum, centimeter eller millimeter. Rapporten visar konturer, noder, minsta detalj och hålrum. Ladda sedan ner SVG, DXF eller PNG.",
    "Detalj under 1,6 mm eller linje under 0,8 mm vill förstoras."
   ]
  ],
  "cdef": "Rapporten räknar allt i din färdiga bredd. Ett namn som skärs rent på en skylt på 60 cm kanske inte går att rensa på en dekal på 8 cm. Trösklarna nedan är vägledning för vinyl och akryl, inget hårt förbud.",
  "table": {
   "cap": "Förkontrollens varningar och vad du gör (i färdig storlek)",
   "cols": [
    "Varning",
    "När den dyker upp",
    "Vanlig lösning"
   ],
   "rows": [
    [
     "För små detaljer",
     "Detalj smalare än 1,6 mm",
     "Förstora bredden eller ta bort prickar och snirklar"
    ],
    [
     "Tunna linjer",
     "Linje tunnare än 0,8 mm",
     "Ta grövre typsnitt eller skär större"
    ],
    [
     "Små hålrum",
     "Inne i a, 8 eller 0 är det trångt",
     "Förstora storleken; tom kontur kan tappa mitten"
    ],
    [
     "Bokstäver skärs var för sig",
     "Svetsning av och bokstäverna rör varandra",
     "Slå på svetsning om det ska bli ett stycke"
    ],
    [
     "Fogarna i bågen gick isär",
     "Bågen slet sönder sammanhängande skrift",
     "Minska bågen eller lämna raden rak"
    ]
   ]
  },
  "bars": {
   "title": "Vanliga färdiga bredder: från etikett till skylt",
   "cap": "Vägledning: exakt bredd beror på plats och läsavstånd. I verktyget ges bredden exakt.",
   "rows": [
    [
     "Etikett till burk",
     70
    ],
    [
     "Tårtdekoration med namn",
     120
    ],
    [
     "Välkomstskylt",
     450
    ],
    [
     "Skylt på disken",
     600
    ],
    [
     "Ateljéskylt",
     900
    ]
   ],
   "max": 900,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Bokstäver som konturer, inte levande text",
    "p": [
     "När du skickar vanlig text kan någon annans maskin sätta ett annat typsnitt och namnet ändrar form. Här blir bokstavens ytterlinje en kontur och inget <text>-element blir kvar. Skärmaskinen följer linjen från förhandsvisningen och laserateljén behöver inte be om typsnittet.",
     "Andra sidan också: efter nedladdning rättas ett stavfel inte i filen. Du måste tillbaka till verktyget och göra om. Namn, datum och telefoner läser du högt före nedladdning. Den minuten räddar ett helt vinylark."
    ]
   },
   {
    "h": "Typsnitt: system eller din egen fil",
    "p": [
     "Verktyget börjar med enhetens systemtypsnitt. Har ateljén ett fast typsnitt laddar du TTF, OTF, WOFF eller WOFF2; filen läses i webbläsaren och skickas inte. Det här är inget typsnittsbibliotek och typsnitt säljs eller delas inte här.",
     "Rätten att använda typsnittet är din. Typsnitt från en kunds logotyp eller köpt bröllopstypsnitt bara om du har rätt att använda det. Ingen licensgaranti finns, och att göra bokstäver till konturer raderar inte licensvillkoren."
    ]
   },
   {
    "h": "Rader, avstånd och båge",
    "p": [
     "Namn och datum, namn och slogan kan dela en fil. Bokstavsstorlek, avstånd och radhöjd ställs in var för sig, med vänster-, mitt- eller högerjustering. Rund välkomstskylt eller bågformad skylt böjer hela raden.",
     "I sammanhängande skrift, som arabiska eller urdu, sätter webbläsaren den raka raden rätt, men bågen kan slita sönder bokstavsfogarna. Förstora förhandsvisningen och kontrollera varje fog; gick den isär minskar du bågen eller lämnar raden rak."
    ]
   },
   {
    "h": "Svetsning och tom kontur är olika jobb",
    "p": [
     "I handstil rör bokstäverna varandra. Svetsning förenar delarna som rör varandra till en form, så namnet lossnar i ett stycke vid rensning. Hålrummen i a, 8 och 0 bevaras och fylls inte.",
     "Tom kontur lämnar bara bokstavskanten, bra för målning eller lätt skylt. Men bryggor som i en schablon bygger den inte. Bokstavens mitt kan falla ut efter skärning, så kontrollera hålrummens storlek i rapporten."
    ]
   },
   {
    "h": "Exakt bredd och kontroll före skärning",
    "p": [
     "Färdig bredd ges exakt i tum, centimeter eller millimeter, så skylten passar sin plats. Färg hjälper dig föreställa vit, guld- eller svart vinyl mot bakgrunden. SVG till skärmaskinen, DXF till laser och Silhouette, PNG att visa kunden.",
     "Rapporten visar antal konturer och noder, minsta detalj och hålrum. Detalj under 1,6 mm är svår att rensa med krok, linje under 0,8 mm kan gå av. Det är vägledning: tjock vinyl och akryl tål mer, tunn folie mindre."
    ]
   },
   {
    "h": "Vanliga problem och enkla lösningar",
    "p": [
     "De flesta bekymmer kommer av för tunt typsnitt eller brådska med storleken:"
    ],
    "list": [
     "Prickar och snirklar försvinner vid skärning: förstora bredden eller ta grövre typsnitt, strunta inte i varningen för små detaljer.",
     "Handskrivet namn lossnar i bitar: slå på svetsning så bokstäverna som rör varandra blir en form.",
     "Mitten på tom bokstav föll ut: bryggor bygger det här verktyget inte; lämna bokstaven fylld eller gör schablon i <a href='/image-to-stencil-generator/'>schablongeneratorn</a>.",
     "I bågen gick arabiska bokstavsfogar isär: minska bågen och kontrollera förhandsvisningen; rak rad är säkrare.",
     "På annan maskin ändrades formen: skicka SVG eller DXF, inte skärmbild; konturer är likadana överallt.",
     "Färgen stämmer inte: färg är bara för förhandsvisning, den riktiga ger din vinyl eller akryl."
    ]
   },
   {
    "h": "Gratis, privat, och grannverktygen",
    "p": [
     "Allt sker i webbläsaren: text, typsnitt och färdig fil laddas inte upp. Ingen registrering och ingen vattenstämpel. Kundens namn eller ateljens namn stannar på din enhet.",
     "Ska bild eller logotyp också skäras bredvid texten gör du om den i <a href='/'>huvudkonverteraren PNG till SVG</a>. Flera färger i lager gör <a href='/layered-svg-maker/'>lagerverktyget</a>, Cricut-mått hittar du i <a href='/png-to-svg-for-cricut/'>Cricut-guiden</a>. Text att måla med bryggor gör <a href='/image-to-stencil-generator/'>schablongeneratorn</a>."
    ]
   }
  ],
  "faq": [
   [
    "Kan jag rätta namnet efter nedladdning?",
    "Nej. I filen finns konturer, inte redigerbar text. Rätta texten i verktyget och ladda ner igen; i gengäld beror formen inte på andras typsnitt."
   ],
   [
    "Laddas mitt typsnitt upp någonstans?",
    "Nej. TTF, OTF, WOFF eller WOFF2 läses i webbläsaren. Typsnittsbibliotek och licensgaranti ger verktyget inte; användningsrätten måste vara din."
   ],
   [
    "Fyller svetsning bokstävernas hålrum?",
    "Nej. Svetsning förenar bara delar som rör varandra. Hålrummen i a, 8 och 0 blir kvar och räknas i rapporten."
   ],
   [
    "Kan arabisk text böjas i båge?",
    "Den raka raden sätter webbläsaren rätt. Bågen kan slita sönder fogarna, så kontrollera förstorad förhandsvisning och minska böjningen vid behov."
   ],
   [
    "Vilken fil till vad?",
    "SVG till de flesta skärmaskiner, DXF till laser och Silhouette, PNG att visa kunden. Alla tre görs från samma design."
   ],
   [
    "I vilka enheter ges bredden?",
    "Tum, centimeter eller millimeter. Rapporten räknar minsta detalj och tunna linjer just i den färdiga bredden."
   ],
   [
    "Är det verkligen gratis?",
    "Ja: utan registrering, uppladdning och vattenstämpel. Arbetet går i din webbläsare, texten stannar hos dig."
   ]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Ladda en bild eller logotyp och få en enlagers schablon där bokstavsmitterna hålls av bryggor. Ladda ner SVG, DXF eller PNG, och för stort mått PDF i ark med överlapp och passmärken.",
  "desc": "Schablongenerator gratis: ett lager, bryggor, SVG, DXF, PNG och PDF i A4-ark. Ingen uppladdning eller registrering.",
  "def": "En schablon är ett utskuret ark som färgen passerar genom. Huvudsvårigheten är separata mittar, som inne i 0 eller a: utan brygga faller de ut. Verktyget hittar sådana öar och bygger bryggor självt, så arket förblir ett stycke.",
  "how": [
   [
    "Ladda en bild",
    "Logotyp, text, silhuett eller tydlig linjeteckning. Platt bild med stark kontrast ger bästa schablonen; suddigt foto ger inga rena kanter.",
    "Platt bild · kontrast",
    "pal"
   ],
   [
    "Ställ tröskel och rengöring",
    "Tröskeln avgör vad som förblir svart. Höj kontrasten, invertera vid behov, ta bort små fläckar och jämna kanterna så kniven inte rycker.",
    "Tröskel · fläckborttagning",
    "vec"
   ],
   [
    "Bygg bryggor",
    "Verktyget räknar öar och visar antalet före och efter bryggor. Bryggbredden ändras i millimeter eller bryggorna stängs av helt.",
    "Bryggor · antal före och efter",
    "bars:Öar|Bryggor|Bredd"
   ],
   [
    "Mått och nedladdning",
    "Ge exakt bredd och ladda ner SVG, DXF eller PNG. Till stor skylt sätter du ihop PDF i A4- eller Letter-ark med överlapp och passmärken.",
    "SVG · DXF · PDF i ark",
    "file:SVG|Schablon"
   ]
  ],
  "why": [
   "Vad som är bättre än handbryggor",
   [
    [
     "Mittarna faller inte ut",
     "Öar hittas själva, bryggor byggs med antal före och efter."
    ],
    [
     "Stort mått går att skriva ut",
     "PDF i ark: överlapp, passmärken och linjal på 50 mm."
    ],
    [
     "Bilden stannar hos dig",
     "Allt i webbläsaren: ingen uppladdning eller registrering."
    ]
   ]
  ],
  "pdef": "Fyra steg: ladda bild, ställa tröskel, kontrollera bryggor och ladda ner i behövlig bredd. Att räkna öar före skärning är schablonens kärna.",
  "steps": [
   [
    "Välj ren bild",
    "Logotyp, silhuett eller teckning med grov linje. Monogram, ateljémärken och ornament går bra. HEIC stöds inte: gör först JPG eller PNG.",
    "Mörk silhuett på vit bakgrund ger renast resultat."
   ],
   [
    "Tröskel och rengöring",
    "Tröskeln sätter du så figuren är hel och bakgrunden inte går in i designen. Kontrast upp, invertering vid behov, fläckborttagning och kantutjämning.",
    "Börja med förinställningen tatuering, spray eller hantverk, rätta sedan för hand."
   ],
   [
    "Kontrollera öar och bryggor",
    "Rapporten visar hur många separata bitar det fanns och hur många som blev kvar efter bryggor. Bredden i millimeter väljer du så arket är starkt och designen inte tyngs.",
    "Innan du stänger av bryggorna, fråga: vad ska mitten hålla sig i?"
   ],
   [
    "Bredd och fil",
    "Ge färdig bredd. Litet jobb är SVG, DXF eller PNG; stor skylt är PDF i A4- eller Letter-ark med sidrubriker och märken.",
    "Efter utskrift mäter du linjalen på 50 mm och kontrollerar skalan."
   ]
  ],
  "cdef": "Kontrollen går i färdig bredd: öar, bryggor, minsta detalj och tunna linjer. Brygga som är stark på skylt på 60 cm kan tynga en liten schablon.",
  "table": {
   "cap": "Rapportens varningar och vad du gör",
   "cols": [
    "Varning",
    "När den dyker upp",
    "Vanlig lösning"
   ],
   "rows": [
    [
     "Öar blev kvar",
     "Efter bryggor finns separata bitar",
     "Slå på bryggor eller gör dem bredare"
    ],
    [
     "Bryggan är tunn",
     "Bredden räcker inte för ditt ark",
     "Öka bryggbredden i millimeter"
    ],
    [
     "Tunna linjer",
     "Linjen är för tunn för skärning och färg",
     "Förstora måttet eller gör linjen grövre i originalet"
    ],
    [
     "Fläckar blev kvar",
     "Smuts från bakgrunden gick in i designen",
     "Stärk fläckborttagningen eller rätta tröskeln"
    ],
    [
     "Kanterna är trasiga",
     "Svag kontrast slet sönder figuren ställvis",
     "Höj kontrasten eller ta renare bild"
    ]
   ]
  },
  "bars": {
   "title": "Vanliga schablonbredder: från tatuering till skylt",
   "cap": "Vägledning: bredden beror på yta och avstånd. Stort mått delar PDF i ark.",
   "rows": [
    [
     "Tatueringskontur",
     80
    ],
    [
     "Mugg eller flaska",
     90
    ],
    [
     "Väska eller t-shirt",
     220
    ],
    [
     "Vägg",
     400
    ],
    [
     "Ateljéskylt",
     600
    ]
   ],
   "max": 600,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Ett lager, och mittarna faller inte ut",
    "p": [
     "Schablonens gamla bekymmer: mitten på 0, 8 eller a skiljs efter skärning och färgen fyller stället som skulle förbli rent. Verktyget hittar sådana öar och förbinder dem med huvudfiguren med tunna bryggor. I färgen blir en lätt linje kvar, i gengäld går bokstaven att läsa och arket är helt.",
     "Det här är en enlagers schablon, inte flera färger. Behövs halvtoner och lager är det inte här: lager gör <a href='/layered-svg-maker/'>lagerverktyget</a>. Här är jobbet ett: ett ark, en färg, inga bitar som faller ut."
    ]
   },
   {
    "h": "Bildval och tröskel",
    "p": [
     "Bästa schablonen kommer från platt bild med stark kontrast: svart logotyp på vitt, silhuett med grov linje, monogram. Tröskeln avgör vad som skärs ut. För hög tröskel äter ljusa linjer, för låg drar bakgrundens smuts in i designen.",
     "Kontrast rengör kanter, invertering byter utskuret mot kvarlämnat. Fläckborttagning samlar liten smuts, utjämning tar tänderna från kanten. Det här är ingen AI-förbättrare: av suddigt foto gör den ingen ren logotyp. HEIC stöds inte heller."
    ]
   },
   {
    "h": "Bryggor: antal före och efter, bredd",
    "p": [
     "Verktyget räknar först öar, bygger sedan bryggor och räknar igen, så det syns hur många bitar som förenades. Bryggbredden ges i millimeter. Tunn brygga ser lättare ut men arket är svagare; bred är starkare men syns mer i färgen. Till papper och tunn folie bredare, till tjock mylar tunnare.",
     "Bryggor kan stängas av om separata bitar medvetet läggs för hand. Men då faller mittarna ut, så se först antalet öar. Namnschablon börjar bekvämt med <a href='/text-to-svg-converter/'>text till SVG</a>, och textbilden tas hit."
    ]
   },
   {
    "h": "Förinställningar: tatuering, spray och hantverk",
    "p": [
     "Tre förinställningar skyndar starten. Tatuering drar mot tunn ren linje, spray mot breda bryggor och starkt ark, hantverk håller balans för papper och folie. Det är ingen magi: efter förinställningen rättar du tröskel och bryggbredd efter ditt mått.",
     "Färdig bredd ges exakt, så ur en bild kommer både litet motiv till mugg och stort till vägg. I litet mått vaktar du varningen för tunna linjer: linje som är normal på skylt kan i miniatyr fyllas av färg."
    ]
   },
   {
    "h": "Filer och utskrift av stort i ark",
    "p": [
     "SVG till skärmaskinen, DXF till laser och Silhouette, PNG att visa resultatet. Är designen större än skrivarark, som skylt eller vägg, sätter du ihop PDF i ark. På A4 eller Letter delas designen med överlapp, sidorna har rubriker och passmärken så linjerna inte flyr vid ihopklistring.",
     "I PDF finns linjal på 50 mm. Efter utskrift mäter du den: är den inte exakt 50 mm har skrivaren ändrat skalan och utskrift i verklig storlek måste väljas före ihopklistring. En kontroll räddar hela skyltens mått."
    ]
   },
   {
    "h": "Vanliga problem och enkla lösningar",
    "p": [
     "De flesta schablonbekymmer kommer av bildrengöring eller bryggbredd:"
    ],
    "list": [
     "Bokstavens mitt föll ut: slå på bryggor och sänk antalet öar nästan till noll.",
     "Färg läckte under bryggan: bryggan är tunn eller arket har lossnat från ytan; gör den bredare och tryck arket.",
     "I designen skars små fläckar ut: stärk fläckborttagningen eller rätta tröskeln.",
     "Kanterna är tandade: lägg till utjämning och börja med större renare bild.",
     "Utskriven skylt är mindre: mät linjalen på 50 mm och skriv ut igen i skala 100 %.",
     "Av foto blir ingen ren schablon: verktyget är enlagers, utan AI; för först ner bilden till svartvit silhuett."
    ]
   },
   {
    "h": "Gratis, privat, och grannverktygen",
    "p": [
     "Bilden stannar i webbläsaren: ingen uppladdning eller registrering. Kundens logotyp eller monogram lämnar inte din enhet.",
     "Namnschablon börjar du med <a href='/text-to-svg-converter/'>text till SVG</a>. Bara DXF ger <a href='/png-to-dxf-converter/'>konverteraren PNG till DXF</a>, flera färger i lager <a href='/layered-svg-maker/'>lagerverktyget</a>, vanlig bild till vektor <a href='/'>huvudkonverteraren</a>. Varje verktyg har sitt jobb; schablonen lämnar ett ark med bryggor."
    ]
   }
  ],
  "faq": [
   [
    "Blir det schablon av foto?",
    "Av platt kontrastrik bild ja. Riktigt foto har många halvtoner och verktyget är enlagers utan AI; för först ner fotot till svartvit silhuett."
   ],
   [
    "Kan bryggor stängas av?",
    "Ja, och bredden kan ändras i millimeter. Utan bryggor faller mittarna ut, så se först antalet öar i rapporten."
   ],
   [
    "Hur skrivs stor skylt ut?",
    "PDF i ark delar designen på A4 eller Letter med överlapp, rubriker och passmärken. Klistra ihop arken, skär ut och kontrollera först linjalen på 50 mm."
   ],
   [
    "Vilken förinställning till tatuering?",
    "Förinställningen tatuering är ställd för tunn ren linje. Tröskel och mått kontrollerar du ändå efter din teckning; verktyget gör kontur, ger inga råd om hud."
   ],
   [
    "Går HEIC?",
    "Nej, HEIC stöds inte. Gör om telefonfotot till JPG eller PNG och ladda det."
   ],
   [
    "Vad gör invertering?",
    "Byter utskuret mot kvarlämnat. För ljus teckning på mörk bakgrund ger invertering rätt ark."
   ],
   [
    "Laddas bilden upp någonstans?",
    "Nej. Allt räknas i webbläsaren, utan registrering. Färdig SVG, DXF, PNG eller PDF laddas ner rakt till enheten."
   ]
  ]
 }
};
