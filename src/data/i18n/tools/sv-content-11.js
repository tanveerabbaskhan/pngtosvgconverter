module.exports = {
  "bulk-png-to-svg": {
    lead: "Släpp en hel mapp med dekalbilder på en gång och gör dem till ordnade skärfiler i stället för att spåra dem en och en. En inställning gäller hela batchen, en förkontrollrapport visar varje fil före nedladdning, och den färdiga ZIP-filen ger en egen mapp per motiv.",
    desc: "Gratis bulkkonverterare PNG till SVG: många bilder på en gång, förkontroll per fil, ZIP med mappar för SVG, SVG i lager och DXF.",
    def: "En bulkkonverterare bearbetar många platta bilder i ett svep med samma inställningar och kontrollerar sedan varje resultat innan du laddar ner något. Den passar när en dekalbeställning är trettio namn, logotyper till burkar och motiv till muggar som alla ska ha samma färdiga bredd, medan det äter hela kvällen att öppna varje bild för sig. Originalen skickas ingenstans: spårningen sker i din webbläsare.",
    how: [
      ["Släpp hela batchen", "Dra in många bilder i PNG, JPG, WebP, GIF, BMP eller AVIF på en gång. SVG-filer hoppas över med angiven anledning, eftersom de redan är vektorer och inte ska spåras om.", "PNG · JPG · WebP · GIF · BMP · AVIF", "pal"],
      ["Ställ in en gång för alla", "Välj 2 till 12 färger, utjämning, ta bort fläckar, staplat eller utskuret, ta bort bakgrund och passmärken. Inställningarna gäller varje bild i batchen.", "2–12 färger · en bredd", "wire"],
      ["Läs förkontrollrapporten", "Före nedladdning visar tabellen status, lager, banor, noder och minsta detalj i mm för varje fil, plus varningar som är värda att åtgärda.", "Kontroll före skärning", "compare:Stacked|Knockout"],
      ["Ladda ner ZIP med mappar", "Varje motiv får en egen mapp: platt SVG, SVG i lager, DXF samt SVG- och DXF-filer per lager. Originalnamnen behålls, så beställningen är lätt att hitta igen.", "ZIP · SVG · DXF", "file:SVG|bulk"]
    ],
    why: ["Varför batch här, i stället för trettio upprepningar av samma inställning", [
      ["Ett beslut, många filer", "Färger, färdig bredd och bakgrund ställs in en gång, så namnmärken från samma beställning inte skiljer sig i storlek sinsemellan."],
      ["Problem syns innan vinyl slösas", "Förkontrollrapporten markerar för små bokstäver eller för många banor medan du fortfarande kan rätta källbilden."],
      ["ZIP redo att lämna över", "En mapp per motiv och behållna filnamn gör att du eller en hjälpreda i butiken hittar kundens fil utan att gissa."]
    ]],
    pdef: "Fyra steg från mappen med kundbilder till en ZIP redo för skärning. Steget som lönar sig mest är att läsa rapporten, inte själva nedladdningen.",
    steps: [
      ["Samla bilderna till en beställning", "Lägg först all grafik till ett jobb i en mapp och släpp sedan allt tillsammans. Inga filer till hands? Exempelbatchen med tre motiv visar hur det ser ut.", "Gruppera efter beställning, blanda inte kunder."],
      ["Välj gemensamma inställningar", "Ställ in antal färger, utjämning och ta bort fläckar, slå på ta bort bakgrund när genomskinlig eller vit bakgrund inte ska skäras, och välj staplat eller utskuret.", "Vinydekaler blir oftast rena med 2 till 5 färger."],
      ["Kontrollera rapporten, rätta det markerade", "Se varje fils status, antal lager, banor och noder samt minsta detalj. En varning betyder att filen vill ha uppmärksamhet före skärning, inte att den säkert misslyckas.", "Bokstäver under 1,6 mm lossnar lätt vid rensning."],
      ["Ladda ner och skär mapp för mapp", "ZIP-filen ger en mapp per motiv med platt SVG, SVG i lager, DXF och filer per lager. Öppna mappen och skär färg för färg.", "Silhouette Studio Basic kan inte öppna SVG; använd DXF där."]
    ],
    cdef: "En färdig bredd gäller hela batchen, så välj bredden efter den smalaste produkten först. Tabellen nedan är vägledning för bredd vid vanliga dekaljobb, ingen maskingräns.",
    table: {
      cap: "Vägledning för färdig bredd per produkt (kontrollera din yta)",
      cols: ["Produkt", "Vanlig färdig bredd", "Batchanteckning"],
      rows: [
        ["Etiketter till burkar och flaskor", "4,0–6,0 cm", "Liten text ger snabbt varningar; förenkla den först"],
        ["Namnmärken till vattenflaskor", "7,0–9,0 cm", "En bredd för alla namn, så setet ser jämnt ut"],
        ["Dekaler till bilrutor", "12,0–18,0 cm", "Välj utskuret så dekalen ligger plant mot glaset"],
        ["Logotyper till fraktlådor", "6,0–10,0 cm", "Kontrollera minsta detalj i den mest detaljerade logotypen"]
      ]
    },
    bars: {
      title: "Bekväm batchstorlek per jobbtyp",
      cap: "Bara vägledning, ingen uppmätt gräns: det finns ingen konstgjord gräns för antal filer, men webbläsarens minne är den praktiska gränsen, så mycket stora batcher är bekvämare att dela i två.",
      rows: [["Namn i en klass", 24], ["Beställning av flaskmärken", 20], ["Butikens logotypset", 8], ["Säsongsmotiv", 15]],
      max: 30,
      unit: "bilder"
    },
    sections: [
      { h: "Beställningen med namnmärken: jobbet verktyget är byggt för", p: [
        "En dekalbutik får sällan ett enda motiv. Det som kommer är en namnlista till vattenflaskor, etiketter till syltburkar eller samma logotyp i flera färgvarianter. Att spåra dem en och en betyder att ställa in bredd, färger och bakgrund om och om igen, och en fil med glömd inställning kommer ut i annan storlek än resten.",
        "Här släpper du allt, ställer in en gång, och varje bild får samma behandling. Den gemensamma färdiga bredden är den viktiga delen: namnsetet ser ut som ett set för att det verkligen tillverkades i en bredd, inte för att du var noggrann trettio gånger i rad."
      ]},
      { h: "Gemensamma inställningar: vad som delas och vad som inte gör det", p: [
        "Antal färger från 2 till 12, utjämning, ta bort fläckar, staplat eller utskuret, ta bort bakgrund, passmärken och en färdig bredd i tum, cm eller mm gäller hela batchen. Det är avsiktligt: jämnheten är skälet att köra batch. Om en bild behöver annan behandling, ta ut den och kör den separat, till exempel via <a href='/layered-svg-maker/'>skaparen för SVG i lager</a> när du behöver finare kontroll över lagren.",
        "Välj staplat när det övre lagret kan ligga på det undre, som textilfolie på en tröja. Välj utskuret när dekalen måste ligga plant, som på en bilruta eller vattenflaska, så det inte finns lagerkanter att fastna i vid tvätt."
      ]},
      { h: "Förkontrollrapporten: läs den före nedladdning", p: [
        "Förkontrolltabellen är delen som sparar vinyl. För varje fil visar den status, antal lager, banor och noder samt minsta detalj i mm vid den färdiga bredd du valt. Överhoppade eller misslyckade filer listas med anledning, så ingenting försvinner tyst ur din batch.",
        "Varningar att uppmärksamma: detalj under 1,6 mm, linje tunnare än 0,8 mm, över 5 000 banor, öppna banor och dubbla banor. En varning är inget förbud; den betyder att motivet kan vara svårt att rensa eller långsamt att skära. Rätta källbilden, eller acceptera det medvetet, innan plottern startar."
      ]},
      { h: "Format som tas emot, och varför SVG hoppas över", p: [
        "PNG, JPG, WebP, GIF, BMP och AVIF kan släppas tillsammans, så en blandad mapp från en kund behöver ingen formatändring i förväg. Bilder med genomskinlig bakgrund blir renast med ta bort bakgrund påslaget, eftersom genomskinligheten inte förvandlas till en rektangel som skärs.",
        "En SVG-fil hoppas över med angiven anledning. Det är inget fel: SVG är redan vektor, och att spåra om den skulle bara förstöra rena banor. Om din SVG ska delas i färglager, använd <a href='/layered-svg-maker/'>skaparen för SVG i lager</a>; har du en enda bild är <a href='/'>konverteraren PNG till SVG</a> på startsidan snabbare."
      ]},
      { h: "Inuti ZIP-filen: en mapp per motiv", p: [
        "Varje motiv får en egen mapp: platt SVG för enkel skärning, SVG i lager med en grupp per färg, DXF för program som inte öppnar SVG, samt SVG- och DXF-filer per lager när du skär färg för färg. Vid Cricut-jobb förklarar guiden <a href='/png-to-svg-for-cricut/'>PNG till SVG för Cricut</a> hur en fil i lager öppnas i Design Space.",
        "Originalfilernas namn behålls, så kundnamnet på bilden stannar på dess mapp. När två namn krockar får den andra filen ändelsen -2, och filen _report.txt i ZIP-filen visar vilket namn som blev vad, så inget motiv skrivs över i tysthet."
      ]},
      { h: "Hur många på en gång? Webbläsarens minne, ingen konstgjord gräns", p: [
        "Det finns ingen konstgjord gräns för antal bilder och ingen vattenstämpel, registrering eller uppladdning: allt bearbetas i din webbläsare, så kundfiler lämnar aldrig din dator. Den praktiska gränsen är webbläsarens minne, som beror på bildstorlek och dator.",
        "En batch med några dussin vanliga bilder går oftast smidigt. Om webbläsaren blir långsam, dela jobbet efter beställning eller produkt och kör två batcher; samma inställningar är lätta att upprepa. Mycket stora, detaljerade bilder tar mer minne än enkla etiketter, så räkna storlek, inte bara antal filer."
      ]},
      { h: "När en fil i batchen krånglar", p: [
        "En skadad bild förstör inte hela körningen. Den syns i rapporten som överhoppad eller misslyckad, med anledning, och resten skapas normalt. Rätta den filen och kör den igen, ensam eller med nästa batch.",
        "De vanligaste problemen är text som är för liten vid den färdiga bredden, en JPG-logotyp med taggiga kanter och en bakgrund som inte är helt genomskinlig. Öka bredden, förenkla texten eller be kunden om en PNG med genomskinlig bakgrund. När du bara behöver DXF från ett motiv är <a href='/png-to-dxf-converter/'>konverteraren PNG till DXF</a> den kortare vägen."
      ]}
    ],
    faq: [
      ["Hur många bilder kan jag konvertera på en gång?", "Det finns ingen konstgjord gräns. Den praktiska gränsen är webbläsarens minne, så en mycket stor batch eller mycket detaljerade bilder är bekvämare att dela i två körningar."],
      ["Vilka format tar en batch emot?", "PNG, JPG, WebP, GIF, BMP och AVIF kan blandas i ett släpp. SVG-filer hoppas över med angiven anledning, eftersom de redan är vektorer."],
      ["Får alla bilder samma inställningar?", "Ja: färger, utjämning, ta bort fläckar, staplat eller utskuret, ta bort bakgrund, passmärken och en färdig bredd är gemensamma för hela batchen. En bild som behöver annan behandling körs separat."],
      ["Vad visar förkontrollrapporten?", "Status, lager, banor, noder och minsta detalj i mm för varje fil, med varningar för detalj under 1,6 mm, linje under 0,8 mm, över 5 000 banor, öppna eller dubbla banor samt anledningar till överhoppning eller misslyckande."],
      ["Vad finns i den nedladdade ZIP-filen?", "En mapp per motiv: platt SVG, SVG i lager, DXF samt SVG och DXF per lager. Originalnamnen behålls; krockande namn får -2 och listas i _report.txt."],
      ["Laddas mina bilder upp till en server?", "Nej. Spårningen sker i din webbläsare, utan registrering och utan vattenstämpel, så kundfiler stannar på din dator."],
      ["Kan jag prova först utan egna filer?", "Ja, exempelbatchen med tre motiv visar inställningarna, förkontrollrapporten och ZIP-strukturen innan du använder riktig kundgrafik."]
    ]
  }
};
