// Svenska guide-/jämförelsesidor, 2026-12-21. Skrivna för svensk sökintention,
// inte ord-för-ord-översatta.
module.exports = {
  convert: {
    title: 'Konvertera PNG till SVG: inställningar för rena kanter',
    desc: 'Konvertera PNG till SVG steg för steg: rätt förinställning, färgantal och mjukhet för logotyp, ikon och skärmönster – och misstagen som gör spårningen grötig.',
    h1: 'Konvertera PNG till SVG utan grötig spårning',
    lead: 'En PNG är ett rutnät av pixlar, en SVG är former. Att konvertera betyder att spåra pixlarna till banor – och inställningarna avgör om resultatet blir en ren logotyp eller tusen vingliga klumpar. Den här guiden går igenom valen i ordning.',
    crumb: 'Konvertera PNG till SVG',
    cta: { label: 'Öppna gratis PNG-till-SVG-konverteraren', path: '/' },
    sections: [
      { h: 'Innan du börjar: går din PNG att spåra?', p: [
        'Platta motiv spåras bra: logotyper, ikoner, clipart, signaturer och diagram med en handfull solida färger. Fotografier och mjuka färgövergångar spåras dåligt, eftersom en vektorfil bara kan lagra platta färgytor – en himmel med övergång blir synliga band. Är bilden ett foto och ska förbli fotografisk, behåll PNG:n.',
        'Utgå från den största versionen du har. En logotyp på 2000 px ger spåraren rena kanter att följa; samma logotyp på 200 px tvingar den att gissa var kurvorna var, och gissningen syns som bulor. Har PNG:n en vit låda runt motivet, använd en transparent version om det finns en – annars spåras bakgrunden som en form också.',
      ] },
      { h: 'De fem stegen', list: [
        'Släpp PNG:n på konverteraren (eller klistra in med Ctrl+V). Inget laddas upp; spårningen körs i din webbläsare.',
        'Välj förinställningen som passar motivet: Logotyp för platta märken, Illustration för tecknat, Linjeteckning för skisser och signaturer, Foto för posteriserad fotokonst.',
        'Sätt färgantalet till antalet platta färger som faktiskt finns i bilden. En tvåfärgad logotyp spårad med 24 färger får bruslager; en tecknad figur spårad med 4 förlorar sin skuggning.',
        'Justera mjukheten tills hörnen ser rätt ut: lägre håller hörnen skarpa, högre rundar av pixeltrapporna. Ändra en reglage i taget och titta på förhandsvisningen.',
        'Jämför vid 200–400 % zoom med draghandtaget, kontrollera nodantal och filstorlek, ladda sedan ner SVG:n eller kopiera dess kod.',
      ] },
      { h: 'Inställningar efter bildtyp', p: [
        'De här startvärdena kommer från konverterarens förinställningar. Se dem som en första gissning och finjustera sedan mot förhandsvisningen – rätt siffra är den där kanterna slutar vingla och små detaljer överlever.',
      ], table: { cap: 'Rekommenderade startinställningar efter PNG-typ', cols: ['PNG-typ', 'Förinställning', 'Färger', 'Detalj', 'Mjukhet', 'Ta bort fläckar'], rows: [
        ['Logotyp', 'Logotyp', '4–8', '70%', '25–30%', '12 px²'],
        ['Ikon', 'Logotyp', '3–6', '70%', '20%', '12 px²'],
        ['Platt illustration', 'Illustration', '12–20', '75%', '45%', '8 px²'],
        ['Linjeteckning / skiss', 'Linjeteckning (Mono)', '2 (bläck)', '85%', '35%', '4 px²'],
        ['Signatur', 'Mono, tröskel 160', '2 (bläck)', '85%', '55%', '3 px²'],
        ['Skannat dokument', 'Mono + Brusreducering 1,5', '2 (bläck)', '85%', '40%', '40 px²'],
        ['Fotografi', 'Foto', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'De fyra misstagen som förstör en spårning', list: [
        'För många färger. Kantutjämnade kanter innehåller mellannuanser; ber du om 64 färger blir de gloriolager runt varje form. Matcha den riktiga paletten i stället.',
        'Att mjuka upp allt. Hög mjukhet smälter skarpa logotyphörn och tunna bokstavsstreck. Logotyper vill oftast ha 20–30 %, inte 80 %.',
        'Att ignorera fläckar. Damm, JPEG-liknande brus och papperskorn blir hundratals små banor som blåser upp filen och ställer till det för skärmaskiner. Höj ”Ta bort fläckar” tills de försvinner, stanna sedan – för långt och punkter och prickar i bokstäver försvinner också.',
        'Att spåra en pytteliten källa. Att skala upp en favicon på 64 px kan inte uppfinna detaljer. Räkna med ett mjukt resultat, eller rita om märket i större storlek först.',
      ] },
      { h: 'Kontrollera resultatet innan du laddar ner', p: [
        'Zooma in och titta på tre ställen: hörn (skarpa där originalet är skarpt), kurvor (mjuka, inte fasetterade) och hål (insidan av bokstäver som O, A och e ska vara tom, inte fylld). Kasta sedan en blick på siffrorna: en logotyp som bara behöver några hundra noder men visar flera tusen är överspårad – sänk detaljen eller färgantalet och spåra igen.',
        'Öppna till slut den nedladdade SVG:n en gång i verktyget du faktiskt ska använda – Figma, Illustrator, Inkscape, Cricut Design Space eller din webbplats. Det är där en felaktig storlek eller en dold bakgrundsrektangel syns, inte i förhandsvisningen.',
      ] },
      { h: 'När du inte ska konvertera', p: [
        'Behåll PNG för fotografier, skärmdumpar med liten text och bilder där färgövergångarna är själva poängen. Konvertera när motivet är platt och du behöver det större, skarpare, redigerbart per färg eller utskuret av en maskin. Är du osäker på vilket format projektet behöver går PNG-mot-SVG-jämförelsen nedan igenom beslutet.',
      ] },
    ],
    faq: [
      ['Blir kvaliteten bättre av att konvertera PNG till SVG?', 'Det tillför inga detaljer som aldrig fanns, men det tar bort pixeleringen: de spårade formerna skalar till vilken storlek som helst utan att bli suddiga. En ren, stor PNG ger en ren SVG; en pytteliten, suddig PNG ger en mjuk men förenklad.'],
      ['Varför är min SVG större än PNG:n?', 'Fotografier och färgövergångar behöver många former, vilket kan väga tyngre än en välkomprimerad PNG. Minska färgerna, sänk detaljen, höj ”Ta bort fläckar”, eller acceptera att den här bilden bör förbli en PNG.'],
      ['Förblir texten i min PNG redigerbar?', 'Nej. Bokstäver spåras som konturer, så de skalar perfekt men är inte levande text. Skriv om viktig text i ditt designverktyg om du behöver ändra den senare.'],
      ['Kan jag konvertera en PNG med transparent bakgrund?', 'Ja. Transparenta pixlar blir aldrig former, så SVG:n behåller sin genomskinliga bakgrund. För vit bakgrund slår du på ”Ta bort bakgrund” i konverteraren.'],
      ['Är det gratis, och laddas min fil upp?', 'Konverteraren är gratis utan registrering och utan vattenmärke, och PNG:n spåras helt i din webbläsare – filen når aldrig en server.'],
    ],
    related: [
      ['PNG vs SVG: vilket format behöver du?', '/compare/png-vs-svg/'],
      ['Logotyp till SVG-konverterare', '/logo-to-svg-converter/'],
      ['Transparent bild till SVG-konverterare', '/transparent-image-to-svg-converter/'],
      ['Så minskar du SVG-noder', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG vs SVG: skillnaden och vilket format du ska välja',
    desc: 'PNG vs SVG jämförda ärligt: skalning, filstorlek, transparens, redigering och tryck. Se när varje format vinner och när det lönar sig att konvertera.',
    h1: 'PNG vs SVG: vilket format ska du egentligen använda?',
    lead: 'Inget av formaten är ”bättre”. PNG lagrar pixlar och är oslagbart för fotografier; SVG lagrar former och är oslagbart för logotyper, ikoner och allt som måste skalas. Rätt val beror på vad bilden är och var den ska bo.',
    crumb: 'PNG vs SVG',
    cta: { label: 'Konvertera en PNG till SVG gratis', path: '/' },
    sections: [
      { h: 'Skillnaden i en mening', p: [
        'En PNG är ett rutnät av färgade pixlar med fast storlek: förstorar du den sträcks pixlarna ut till suddighet. En SVG är en lista av matematiska former – linjer, kurvor och fyllningar – som webbläsaren eller skrivaren ritar om i vilken storlek du än ber om, så den är skarp vid 16 px och i affischstorlek från samma fil.',
      ] },
      { h: 'Sida vid sida', table: { cap: 'PNG och SVG jämförda på det som avgör riktiga projekt', cols: ['Egenskap', 'PNG (raster)', 'SVG (vektor)'], rows: [
        ['Skalning', 'Blir suddig eller pixelig vid förstoring', 'Skalar till vilken storlek som helst utan förlust'],
        ['Filstorlek', 'Växer med pixelantal och detalj', 'Växer med formernas komplexitet; pytteliten för platt konst'],
        ['Fotografier', 'Utmärkt – miljoner färger, mjuka övergångar', 'Dåligt – övergångar blir platta band'],
        ['Logotyper och ikoner', 'Behöver en ny export för varje storlek', 'En fil för varje storlek, ofta några KB'],
        ['Transparens', 'Ja, alfakanal', 'Ja, tom yta är helt enkelt transparent'],
        ['Redigering', 'Redigera pixlar i en rasterredigerare', 'Redigera former och färger i Figma, Illustrator, Inkscape'],
        ['Styling med CSS', 'Inte möjligt', 'Möjligt när SVG:n ligger inline på en sida'],
        ['Animation', 'Bara som APNG eller bildsekvenser', 'Former kan animeras med CSS eller JavaScript'],
        ['Skärmaskiner', 'Bladet har ingen bana att följa', 'Slutna banor är precis vad Cricut och lasrar skär'],
        ['Tryck och skyltning', 'Kräver ett högupplöst original', 'Upplösningsoberoende vid varje tryckstorlek'],
      ] } },
      { h: 'När PNG vinner', list: [
        'Fotografier och fotoliknande konst med färgövergångar, skuggor och textur.',
        'Skärmdumpar och bilder med liten text som måste förbli pixeltrogen.',
        'Överallt där SVG inte accepteras: många sociala plattformar, e-postklienter och äldre program vill fortfarande ha PNG eller JPG.',
        'Komplexa bilder där en SVG-spårning skulle bli större än PNG:n den kom från.',
      ] },
      { h: 'När SVG vinner', list: [
        'Logotyper, ikoner, illustrationer och diagram – allt platt som förekommer i flera storlekar.',
        'Webbplatser: en liten fil, knivskarp på retina-skärmar, omfärgbar med CSS.',
        'Tryck, skyltning, merch och broderi, där samma motiv produceras i många storlekar.',
        'Skärning och gravering: Cricut, Silhouette, laser- och vinylmaskiner behöver vektorbanor.',
      ] },
      { h: 'Myten om filstorlek', p: [
        '”SVG är alltid mindre” stämmer bara för platt konst. En enkel logotyp kan vara 3 KB som SVG och 80 KB som stor PNG. Spåra ett fotografi däremot, och SVG:n kan nå megabyte av små banor medan PNG:n förblir några hundra kilobyte. Komplexiteten avgör: former är billiga, pixlar är billiga – det din bild har minst av vinner.',
      ] },
      { h: 'Ett snabbt beslut', list: [
        'Är det ett foto eller fullt av färgövergångar? Behåll PNG (eller JPG/WebP).',
        'Är det platt konst som används i mer än en storlek? Använd SVG.',
        'Behöver en maskin skära eller gravera det? SVG, ingen diskussion.',
        'Har du bara en PNG av platt konst? Konvertera den – spårningen bygger om formerna, och guiden nedan visar inställningarna som håller den ren.',
      ] },
    ],
    faq: [
      ['Är SVG bättre kvalitet än PNG?', 'För platt konst, ja i praktiken: den blir aldrig pixelig. För fotografier behåller PNG detaljer som en SVG-spårning skulle platta till band. Kvaliteten beror på bilden, inte bara formatet.'],
      ['Kan jag göra en PNG till en riktig SVG?', 'Ja, genom spårning: konverteraren hittar varje färgyta och ritar om den som vektorbanor. Att bara byta namn på en .png-fil till .svg fungerar inte – pixlarna finns fortfarande kvar inuti.'],
      ['Vilket är mindre, PNG eller SVG?', 'Platta logotyper och ikoner är oftast mycket mindre som SVG. Fotografier och detaljrika illustrationer är oftast mindre som PNG. Kontrollera båda filstorlekarna innan du bestämmer dig.'],
      ['Stöder webbläsare och telefoner SVG?', 'Varje modern webbläsare visar SVG, och det är standarden för webbikoner och logotyper. Vissa sociala plattformar och e-postklienter avvisar det fortfarande – exportera en PNG för dem.'],
      ['Bör min logotyp vara PNG eller SVG?', 'Behåll originalet som SVG så att det skalar från favicon till skyltning, och exportera PNG-kopior i de storlekar specifika plattformar ber om.'],
    ],
    related: [
      ['Så konverterar du PNG till SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Raster till vektor-konverterare', '/raster-to-vector-converter/'],
      ['SVG till PNG-konverterare', '/svg-to-png-converter/'],
      ['Så minskar du SVG-noder', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Minska SVG-noder utan att förstöra formen',
    desc: 'För många noder gör SVG:er långsamma, enorma och oskärbara. Fem sätt att minska SVG-noder – spåra om, förenkla, precision – och hur du kontrollerar att inget gick sönder.',
    h1: 'Så minskar du SVG-noder utan att förstöra formen',
    lead: 'Varje punkt på en bana är en nod. En ren logotyp behöver några hundra; en slarvig spårning kan ge tiotusentals, och filen blir långsam att rendera, plågsam att redigera och avvisad av skärprogram. Här är hur du får ner antalet säkert.',
    crumb: 'Minska SVG-noder',
    cta: { label: 'Öppna SVG-optimeraren', path: '/svg-optimizer/' },
    sections: [
      { h: 'Varför nodantalet spelar roll', p: [
        'Noder är ankarpunkterna en bana byggs av. Webbläsare måste beräkna varenda en vid varje rendering, redigerare blir långsamma när de markeras, och Cricut Design Space avvisar SVG:er med mer än ungefär 5 000 banor. Filstorleken följer samma kurva: varje nod är siffror i filen, så halverade noder betyder ungefär halverad bandata.',
        'Målet är inte minsta möjliga siffra. Tar du bort för många blir kurvor fasetterade, hörn rundas av och tunna detaljer kollapsar. Målet är det minsta antalet noder som fortfarande ser identiskt ut i den storlek motivet ska användas.',
      ] },
      { h: 'Ta först reda på var noderna finns', p: [
        'Öppna filen i en SVG-visare eller redigerare och kontrollera totalerna: banor, noder och filstorlek. En enda bana med 20 000 noder pekar på en överdetaljerad spårning. Hundratals små banor pekar på fläckbrus. Långa decimalsiffror överallt pekar på överdriven precision. Varje orsak har en annan lösning, så diagnostisera innan du optimerar.',
      ] },
      { h: 'Fem sätt att minska noder, i ordning', list: [
        'Spåra om med färre färger och lägre detalj. Det är den största hävstången för spårat motiv: varje färglager och varje detaljsteg lägger till banor. En logotyp spårad med 8 färger i stället för 32 förlorar ofta de flesta noderna utan synlig förändring.',
        'Höj ”Ta bort fläckar” och mjukheten under spårningen. Damm och kantutjämningsfransar blir små banor; att ta bort dem vid spårningen är renare än att radera dem efteråt.',
        'Förenkla befintliga banor. Banförenkling (i Inkscape, Illustrator eller en optimerare) tar bort noder som knappt ändrar kurvan. Arbeta på en kopia och jämför vid 200 % zoom.',
        'Runda sifferprecisionen. Koordinater som 123,456789 har ingen synlig betydelse; två decimaler räcker för skärm och det mesta tryck. Det krymper filen utan att ta bort en enda nod.',
        'Radera det ingen ser: dolda lager, tomma grupper, redigerarmetadata och former som helt täcks av andra. Att slå ihop banor med samma fyllning minskar också overheaden.',
      ] },
      { h: 'Optimerare, kompressor eller minifier?', table: { cap: 'Vilket städverktyg gör vad med din SVG', cols: ['Verktyg', 'Tar bort noder?', 'Rundar siffror?', 'Bäst för'], rows: [
        ['SVG-optimerare', 'Indirekt, via städning', 'Ja, säkert', 'Vardaglig städning som behåller motivet identiskt'],
        ['SVG-kompressor', 'Aggressivt, med precisionsförlust', 'Ja, hårt', 'Minsta möjliga fil för webben'],
        ['SVG-minifier', 'Nej', 'Valfritt', 'Förlustfri borttagning av blanksteg och kommentarer'],
        ['Spåra om källbilden', 'Ja, vid källan', 'Inte tillämpligt', 'Spårningar som var överdetaljerade från början'],
      ] } },
      { h: 'Kontrollera att du inte förstörde den', p: [
        'Jämför före och efter sida vid sida i den största storlek motivet ska användas, sedan en gång till inzoomad på den snävaste kurvan och den tunnaste linjen. Kontrollera hål i bokstäver, skarpa hörn och varje ställe där två former möts. Ska den skäras, bekräfta att banorna fortfarande är slutna och att banantalet ligger inom din maskinprograms gräns innan du slösar material.',
      ] },
    ],
    faq: [
      ['Hur många noder bör en SVG ha?', 'En enkel logotyp: några hundra. En detaljrik illustration: några tusen. Tiotusentals betyder oftast att spårningsinställningarna var för detaljerade för motivet.'],
      ['Minskar färre noder kvaliteten?', 'Bara förbi punkten där borttagna noder formade kurvan. Gjort varsamt ser motivet identiskt ut i normala storlekar – jämför alltid inzoomad innan du sparar över originalet.'],
      ['Varför avvisar Cricut min SVG?', 'Design Space har en bangräns (ungefär 5 000 banor) och kämpar med mycket komplexa filer. Spåra om med färre färger och högre fläckborttagning, eller förenkla banorna, och ladda upp igen.'],
      ['Är färre noder alltid en mindre fil?', 'Nästan alltid, eftersom varje nod är koordinattext i filen. Att runda sifferprecisionen krymper filen ytterligare utan att röra formen.'],
      ['Kan jag minska noder utan originalbilden?', 'Ja. Banförenkling och precisionsrundning arbetar på själva SVG:n. Att spåra om behöver källbilden men ger oftast det renaste resultatet.'],
    ],
    related: [
      ['SVG-optimerare', '/svg-optimizer/'],
      ['SVG-kompressor', '/svg-compressor/'],
      ['Så konverterar du PNG till SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG vs SVG', '/compare/png-vs-svg/'],
    ],
  },
};
