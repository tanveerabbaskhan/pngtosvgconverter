// pl content-12 — ploter, naklejki i toppery, mm/cm, przecinki dziesiętne.
module.exports = {
 "text-to-svg-converter": {
  "lead": "Wpisz imię, napis na topper albo szyld i zamień go w SVG z konturami gotowymi do plotera. Litery stają się prawdziwymi obrysami, więc plik wygląda tak samo także na komputerze bez Twojej czcionki.",
  "desc": "Tekst na SVG za darmo: litery jako kontury do plotera, własna czcionka, łuk, SVG, DXF i PNG. Bez wysyłania plików.",
  "def": "Tekst na SVG znaczy, że każda litera staje się ścieżką wektorową, a nie żywym napisem. W pliku nie ma elementu <text>, więc ploter, laser ani drukarnia nie będą szukać Twojej czcionki ani zamieniać jej na podobną. Do naklejek z imieniem, topperów i szyldów to najbezpieczniejsza postać pliku.",
  "how": [
   [
    "Wpisz napis",
    "Jedna linia albo kilka: imię i data, nazwa pracowni i hasło. Wyrównanie do lewej, do środka albo do prawej.",
    "Kilka linii · wyrównanie",
    "pal"
   ],
   [
    "Wybierz albo wgraj czcionkę",
    "Skorzystaj z czcionek systemowych urządzenia albo wgraj własny plik TTF, OTF, WOFF lub WOFF2. Plik czcionki zostaje w przeglądarce i nigdzie nie jest wysyłany.",
    "Czcionki systemowe · własny plik",
    "vec"
   ],
   [
    "Łuk i dokładny rozmiar",
    "Rozmiar liter, odstępy między literami i wysokość linii ustawisz osobno. Całą linię wygniesz w łuk, wybierzesz kolor i podasz dokładną szerokość w centymetrach.",
    "Łuk · dokładna szerokość",
    "bars:Ścieżki|Węzły|Oczka"
   ],
   [
    "Sprawdź i pobierz",
    "Raport wstępny pokazuje ścieżki, węzły, najmniejszy element i oczka liter. Potem pobierz SVG, DXF albo PNG, za darmo i bez znaku wodnego.",
    "SVG · DXF · PNG",
    "file:SVG|Napis"
   ]
  ],
  "why": [
   "Dlaczego nie obrazek ani żywy tekst",
   [
    [
     "Czcionka nie zginie",
     "Litery są konturami, więc imię nie zmieni kształtu na innej maszynie."
    ],
    [
     "Gotowe do cięcia",
     "Spawanie łączy stykające się litery, oczka zostają zachowane."
    ],
    [
     "Nic nie jest wysyłane",
     "Napis i czcionka zostają w przeglądarce, bez konta."
    ]
   ]
  ],
  "pdef": "Cztery kroki: wpisać, wybrać czcionkę, ustawić szerokość i przeczytać raport przed pobraniem. Zobaczyć najmniejszy element przed cięciem to oszczędność folii.",
  "steps": [
   [
    "Wpisz imię albo napis",
    "Na topper rozdziel imię i wiek albo datę na linie. Na szyld nazwa pracowni duża u góry, usługa albo telefon małe pod spodem.",
    "Sprawdź pisownię przed pobraniem: konturów nie poprawisz jak tekstu."
   ],
   [
    "Dobierz czcionkę i odstępy",
    "Styl systemowy albo własny plik. Rozmiar, odstępy i wysokość linii pod odległość czytania. Cienkie pismo odręczne na małej naklejce łatwo się rwie.",
    "W małym rozmiarze gruba, spokojna czcionka jest bezpieczniejsza niż zawijasy."
   ],
   [
    "Łuk, spawanie albo pusty kontur",
    "Okrągła tabliczka lubi łuk. Połączone imię, które ma zejść w jednym kawałku, potrzebuje spawania. Pusty kontur, gdy tniemy tylko brzeg litery.",
    "Po wygięciu sprawdź styki liter w powiększonym podglądzie."
   ],
   [
    "Podaj szerokość i czytaj raport",
    "Dokładna szerokość w calach, centymetrach albo milimetrach. Raport pokazuje ścieżki, węzły, najmniejszy element i oczka. Potem pobierz SVG, DXF albo PNG.",
    "Element poniżej 1,6 mm albo linia poniżej 0,8 mm prosi się o powiększenie."
   ]
  ],
  "cdef": "Raport liczy wszystko w Twojej gotowej szerokości. Imię, które czysto tnie się na tabliczce 60 cm, na naklejce 8 cm może nie dać się wybrać. Progi poniżej to wskazówka dla folii i pleksi, nie twardy zakaz.",
  "table": {
   "cap": "Ostrzeżenia raportu wstępnego i co z nimi zrobić (w gotowym rozmiarze)",
   "cols": [
    "Ostrzeżenie",
    "Kiedy się pojawia",
    "Zwykłe rozwiązanie"
   ],
   "rows": [
    [
     "Za małe elementy",
     "Element węższy niż 1,6 mm",
     "Powiększyć szerokość albo usunąć kropki i zawijasy"
    ],
    [
     "Cienkie linie",
     "Linia cieńsza niż 0,8 mm",
     "Wziąć grubszą czcionkę albo ciąć większe"
    ],
    [
     "Małe oczka",
     "Wewnątrz a, 8 albo 0 jest ciasno",
     "Powiększyć rozmiar; pusty kontur może zgubić środek"
    ],
    [
     "Litery tną się osobno",
     "Spawanie wyłączone, a litery się stykają",
     "Włączyć spawanie, jeśli ma być jeden kawałek"
    ],
    [
     "Styki na łuku rozeszły się",
     "Łuk rozerwał pismo łączone",
     "Zmniejszyć łuk albo zostawić linię prostą"
    ]
   ]
  },
  "bars": {
   "title": "Zwykłe gotowe szerokości: od etykiety po szyld",
   "cap": "Wskazówka: dokładna szerokość zależy od miejsca i odległości czytania. W narzędziu szerokość podasz dokładnie.",
   "rows": [
    [
     "Etykieta na słoik",
     70
    ],
    [
     "Topper z imieniem",
     120
    ],
    [
     "Tablica powitalna",
     450
    ],
    [
     "Tabliczka na ladę",
     600
    ],
    [
     "Szyld pracowni",
     900
    ]
   ],
   "max": 900,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Litery jako kontury, nie żywy tekst",
    "p": [
     "Gdy wysyłasz zwykły tekst, cudza maszyna może podstawić inną czcionkę i imię zmieni kształt. Tutaj obrys litery staje się ścieżką i nie zostaje element <text>. Ploter pójdzie dokładnie po linii z podglądu, a pracownia laserowa nie musi prosić o czcionkę.",
     "Druga strona medalu: po pobraniu literówki nie poprawisz w pliku. Trzeba wrócić do narzędzia i zrobić od nowa. Imiona, daty i telefony przeczytaj na głos przed pobraniem. Ta minuta ratuje cały arkusz folii."
    ]
   },
   {
    "h": "Czcionka: systemowa albo Twój plik",
    "p": [
     "Narzędzie zaczyna od czcionek systemowych urządzenia. Jeśli pracownia ma stały krój, wgraj TTF, OTF, WOFF albo WOFF2; plik jest czytany w przeglądarce i nie jest wysyłany. To nie jest biblioteka czcionek i czcionki nie są tu sprzedawane ani rozdawane.",
     "Prawo do użycia czcionki jest po Twojej stronie. Krój z logo klienta albo kupiona czcionka ślubna tylko wtedy, gdy masz prawo jej użyć. Gwarancji licencji nie ma, a zamiana liter w kontury warunków licencji nie kasuje."
    ]
   },
   {
    "h": "Linie, odstępy i łuk",
    "p": [
     "Imię i data, nazwa i hasło mogą dzielić jeden plik. Rozmiar liter, odstępy i wysokość linii ustawisz osobno, z wyrównaniem do lewej, środka albo prawej. Okrągła tablica powitalna albo łukowaty szyld wygnie całą linię.",
     "W piśmie łączonym, jak arabskie albo urdu, przeglądarka poprawnie składa prostą linię, ale łuk może rozerwać połączenia liter. Powiększ podgląd i sprawdź każdy styk; jeśli się rozszedł, zmniejsz łuk albo zostaw linię prostą."
    ]
   },
   {
    "h": "Spawanie i pusty kontur to inne zadania",
    "p": [
     "W piśmie odręcznym litery stykają się ze sobą. Spawanie łączy stykające się części w jeden kształt, żeby imię schodziło z podkładu w jednym kawałku przy wybieraniu. Oczka w a, 8 i 0 zostają zachowane i nie zalewają się.",
     "Pusty kontur zostawia tylko brzeg litery, dobry pod malowanie albo lekką tabliczkę. Ale mostków jak w szablonie nie buduje. Środek litery po cięciu może wypaść, więc sprawdź rozmiar oczek w raporcie."
    ]
   },
   {
    "h": "Dokładna szerokość i kontrola przed cięciem",
    "p": [
     "Gotową szerokość podasz dokładnie w calach, centymetrach albo milimetrach, żeby tabliczka weszła w swoje miejsce. Kolor pomaga wyobrazić sobie białą, złotą albo czarną folię na tle. SVG dla plotera, DXF dla lasera i Silhouette, PNG do pokazania klientowi.",
     "Raport pokazuje liczbę ścieżek i węzłów, najmniejszy element i oczka. Element poniżej 1,6 mm trudno wybrać haczykiem, linia poniżej 0,8 mm może się zerwać. To wskazówki: gruba folia i pleksi znoszą więcej, cienka folia mniej."
    ]
   },
   {
    "h": "Częste problemy i proste rozwiązania",
    "p": [
     "Większość kłopotów bierze się z za cienkiej czcionki albo pośpiechu z rozmiarem:"
    ],
    "list": [
     "Kropki i zawijasy giną przy cięciu: powiększ szerokość albo weź grubszą czcionkę, nie ignoruj ostrzeżenia o małych elementach.",
     "Odręczne imię schodzi kawałkami: włącz spawanie, żeby stykające się litery stały się jednym kształtem.",
     "Środek pustej litery wypadł: mostków to narzędzie nie buduje; zostaw literę pełną albo zrób szablon w <a href='/image-to-stencil-generator/'>generatorze szablonów</a>.",
     "Na łuku rozeszły się połączenia arabskich liter: zmniejsz łuk i sprawdź podgląd; prosta linia jest pewniejsza.",
     "Na innej maszynie kształt się zmienił: wysyłaj SVG albo DXF, nie zrzut ekranu; kontury są wszędzie takie same.",
     "Kolor się nie zgadza: kolor jest tylko do podglądu, prawdziwy da Twoja folia albo pleksi."
    ]
   },
   {
    "h": "Za darmo, prywatnie, i sąsiednie narzędzia",
    "p": [
     "Wszystko dzieje się w przeglądarce: napis, czcionka i gotowy plik nie są wysyłane. Bez rejestracji i znaku wodnego. Imię klienta albo nazwa pracowni zostaje na Twoim urządzeniu.",
     "Jeśli obok napisu ma się ciąć obrazek albo logo, zamień je w <a href='/'>głównym konwerterze PNG na SVG</a>. Kilka kolorów warstwami zrobi <a href='/layered-svg-maker/'>narzędzie warstw</a>, rozmiary pod Cricut znajdziesz w <a href='/png-to-svg-for-cricut/'>przewodniku Cricut</a>. Napis do malowania z mostkami zrobi <a href='/image-to-stencil-generator/'>generator szablonów</a>."
    ]
   }
  ],
  "faq": [
   [
    "Czy po pobraniu poprawię imię?",
    "Nie. W pliku są kontury, nie edytowalny tekst. Popraw napis w narzędziu i pobierz jeszcze raz; za to kształt nie zależy od cudzych czcionek."
   ],
   [
    "Czy moja czcionka jest wysyłana?",
    "Nie. TTF, OTF, WOFF albo WOFF2 jest czytany w przeglądarce. Biblioteki czcionek ani gwarancji licencji narzędzie nie daje; prawo użycia musi być po Twojej stronie."
   ],
   [
    "Czy spawanie zaleje oczka liter?",
    "Nie. Spawanie łączy tylko stykające się części. Oczka w a, 8 i 0 zostają i są liczone w raporcie."
   ],
   [
    "Arabski napis można wygiąć w łuk?",
    "Prostą linię przeglądarka składa poprawnie. Łuk może rozerwać połączenia, więc sprawdź powiększony podgląd i w razie potrzeby zmniejsz wygięcie."
   ],
   [
    "Który plik do czego?",
    "SVG dla większości ploterów, DXF dla lasera i Silhouette, PNG do pokazania klientowi. Wszystkie trzy powstają z tego samego projektu."
   ],
   [
    "W jakich jednostkach podaje się szerokość?",
    "Cale, centymetry albo milimetry. Raport liczy najmniejszy element i cienkie linie właśnie w tej gotowej szerokości."
   ],
   [
    "Czy to naprawdę za darmo?",
    "Tak: bez rejestracji, wysyłania i znaku wodnego. Praca idzie w Twojej przeglądarce, napis zostaje u Ciebie."
   ]
  ]
 },
 "image-to-stencil-generator": {
  "lead": "Wgraj obrazek albo logo i dostań jednowarstwowy szablon, w którym środki liter trzymają się na mostkach. Pobierz SVG, DXF albo PNG, a na duży rozmiar PDF w arkuszach z zakładką i znacznikami pasowania.",
  "desc": "Generator szablonów za darmo: jedna warstwa, mostki, SVG, DXF, PNG i PDF w arkuszach A4. Bez wysyłania i rejestracji.",
  "def": "Szablon to jeden wycięty arkusz, przez który przechodzi farba. Główna trudność to osobne środki, jak wewnątrz 0 albo a: bez mostka wypadają. Narzędzie znajduje takie wyspy i samo buduje mostki, żeby arkusz został w jednym kawałku.",
  "how": [
   [
    "Wgraj obrazek",
    "Logo, napis, sylwetka albo wyraźny rysunek liniowy. Płaski obrazek o silnym kontraście daje najlepszy szablon; rozmyte zdjęcie czystych krawędzi nie da.",
    "Płaski obrazek · kontrast",
    "pal"
   ],
   [
    "Ustaw próg i czyszczenie",
    "Próg decyduje, co zostanie czarne. Podnieś kontrast, w razie potrzeby odwróć, usuń drobne plamki i wygładź krawędzie, żeby nóż się nie szarpał.",
    "Próg · usuwanie plamek",
    "vec"
   ],
   [
    "Zbuduj mostki",
    "Narzędzie liczy wyspy i pokazuje liczbę przed mostkami i po nich. Szerokość mostka zmienisz w milimetrach albo wyłączysz mostki całkiem.",
    "Mostki · liczba przed i po",
    "bars:Wyspy|Mostki|Szerokość"
   ],
   [
    "Rozmiar i pobieranie",
    "Podaj dokładną szerokość i pobierz SVG, DXF albo PNG. Na dużą tablicę złóż PDF w arkuszach A4 albo Letter z zakładką i znacznikami pasowania.",
    "SVG · DXF · PDF w arkuszach",
    "file:SVG|Szablon"
   ]
  ],
  "why": [
   "Czym lepsze od ręcznych mostków",
   [
    [
     "Środki nie wypadną",
     "Wyspy znajdują się same, mostki budują się z liczbą przed i po."
    ],
    [
     "Duży rozmiar da się wydrukować",
     "PDF w arkuszach: zakładka, znaczniki pasowania i linijka 50 mm."
    ],
    [
     "Obrazek zostaje u Ciebie",
     "Wszystko w przeglądarce: bez wysyłania i rejestracji."
    ]
   ]
  ],
  "pdef": "Cztery kroki: wgrać obrazek, ustawić próg, sprawdzić mostki i pobrać w potrzebnej szerokości. Policzenie wysp przed cięciem to sedno szablonu.",
  "steps": [
   [
    "Wybierz czysty obrazek",
    "Logo, sylwetka albo rysunek grubą linią. Monogramy, znaki pracowni i ornamenty idą dobrze. HEIC nie jest obsługiwany: najpierw zrób JPG albo PNG.",
    "Ciemna sylwetka na białym tle daje najczystszy wynik."
   ],
   [
    "Próg i czyszczenie",
    "Próg ustaw tak, żeby figura była cała, a tło nie wchodziło w projekt. Kontrast w górę, w razie potrzeby odwrócenie, usuwanie plamek i wygładzanie krawędzi.",
    "Zacznij od presetu tatuaż, spray albo craft, potem popraw ręcznie."
   ],
   [
    "Sprawdź wyspy i mostki",
    "Raport pokazuje, ile osobnych kawałków było i ile zostało po mostkach. Szerokość w milimetrach dobierz tak, by arkusz był mocny, a projekt nie ociężał.",
    "Przed wyłączeniem mostków zapytaj: na czym będzie się trzymał środek?"
   ],
   [
    "Szerokość i plik",
    "Podaj gotową szerokość. Mała praca to SVG, DXF albo PNG; duża tablica to PDF w arkuszach A4 albo Letter z podpisami stron i znacznikami.",
    "Po wydruku zmierz linijkę 50 mm i sprawdź skalę."
   ]
  ],
  "cdef": "Kontrola idzie w gotowej szerokości: wyspy, mostki, najmniejszy element i cienkie linie. Mostek mocny na tablicy 60 cm na małym szablonie może obciążyć projekt.",
  "table": {
   "cap": "Ostrzeżenia raportu i co z nimi zrobić",
   "cols": [
    "Ostrzeżenie",
    "Kiedy się pojawia",
    "Zwykłe rozwiązanie"
   ],
   "rows": [
    [
     "Wyspy zostały",
     "Po mostkach są osobne kawałki",
     "Włączyć mostki albo zrobić je szersze"
    ],
    [
     "Mostek cienki",
     "Szerokości za mało na Twój arkusz",
     "Zwiększyć szerokość mostka w milimetrach"
    ],
    [
     "Cienkie linie",
     "Linia za cienka na cięcie i farbę",
     "Powiększyć rozmiar albo pogrubić linię w oryginale"
    ],
    [
     "Plamki zostały",
     "Drobny brud tła wszedł w projekt",
     "Wzmocnić usuwanie plamek albo poprawić próg"
    ],
    [
     "Krawędzie poszarpane",
     "Słaby kontrast porwał figurę miejscami",
     "Podnieść kontrast albo wziąć czystszy obrazek"
    ]
   ]
  },
  "bars": {
   "title": "Zwykłe szerokości szablonów: od tatuażu po szyld",
   "cap": "Wskazówka: szerokość zależy od powierzchni i odległości. Duży rozmiar PDF tnie na arkusze.",
   "rows": [
    [
     "Kontur tatuażu",
     80
    ],
    [
     "Kubek albo butelka",
     90
    ],
    [
     "Torba albo koszulka",
     220
    ],
    [
     "Ściana",
     400
    ],
    [
     "Szyld pracowni",
     600
    ]
   ],
   "max": 600,
   "unit": "mm"
  },
  "sections": [
   {
    "h": "Jedna warstwa, a środki nie wypadają",
    "p": [
     "Stara bolączka szablonu: środek 0, 8 albo a po cięciu oddziela się i farba zalewa miejsce, które miało zostać czyste. Narzędzie znajduje takie wyspy i łączy je z główną figurą cienkimi mostkami. W farbie zostanie lekka linia, za to litera jest czytelna, a arkusz cały.",
     "To szablon jednowarstwowy, nie kilka kolorów. Jeśli potrzebne są półtony i warstwy, to nie tutaj: warstwy robi <a href='/layered-svg-maker/'>narzędzie warstw</a>. Tutaj zadanie jest jedno: jeden arkusz, jeden kolor, bez wypadających kawałków."
    ]
   },
   {
    "h": "Wybór obrazka i próg",
    "p": [
     "Najlepszy szablon wychodzi z płaskiego obrazka o silnym kontraście: czarne logo na białym, sylwetka grubą linią, monogram. Próg decyduje, co jest wycinane. Za wysoki próg zje jasne linie, za niski przyciągnie brud tła do projektu.",
     "Kontrast czyści krawędzie, odwrócenie zamienia wycinane z zostawianym. Usuwanie plamek zbiera drobny brud, wygładzanie zdejmuje ząbki z krawędzi. To nie jest poprawiacz AI: z rozmytego zdjęcia czystego logo nie zrobi. HEIC też nie jest obsługiwany."
    ]
   },
   {
    "h": "Mostki: liczba przed i po, szerokość",
    "p": [
     "Narzędzie najpierw liczy wyspy, potem buduje mostki i liczy znowu, żeby było widać, ile kawałków się połączyło. Szerokość mostka podaje się w milimetrach. Cienki mostek lżej wygląda, ale arkusz jest słabszy; szeroki jest mocniejszy, ale w farbie bardziej widoczny. Papierowi i cienkiej folii szerzej, grubemu mylarowi cieniej.",
     "Mostki można wyłączyć, jeśli osobne kawałki świadomie położysz rękami. Ale wtedy środki wypadną, więc najpierw zobacz liczbę wysp. Szablon imienny wygodnie zacząć od <a href='/text-to-svg-converter/'>tekstu na SVG</a>, a obrazek napisu przynieść tutaj."
    ]
   },
   {
    "h": "Presety: tatuaż, spray i craft",
    "p": [
     "Trzy presety przyspieszają start. Tatuaż ciągnie do cienkiej czystej linii, spray do szerokich mostków i mocnego arkusza, craft trzyma równowagę dla papieru i folii. To nie magia: po presecie popraw próg i szerokość mostków pod swój rozmiar.",
     "Gotową szerokość podasz dokładnie, więc z jednego obrazka wyjdzie i mały wzór na kubek, i duży na ścianę. W małym rozmiarze pilnuj ostrzeżenia o cienkich liniach: linia normalna na tablicy w miniaturze zaleje się farbą."
    ]
   },
   {
    "h": "Pliki i druk dużego w arkuszach",
    "p": [
     "SVG dla plotera, DXF dla lasera i Silhouette, PNG do pokazania wyniku. Jeśli projekt jest większy niż arkusz drukarki, jak szyld albo ściana, złóż PDF w arkuszach. Na A4 albo Letter projekt dzieli się z zakładką, strony mają podpisy i znaczniki pasowania, żeby linie przy sklejaniu nie uciekły.",
     "W PDF jest linijka 50 mm. Po wydruku zmierz ją: jeśli nie ma dokładnie 50 mm, drukarka zmieniła skalę i przed sklejaniem trzeba wybrać druk w rzeczywistym rozmiarze. Jedna kontrola ratuje rozmiar całego szyldu."
    ]
   },
   {
    "h": "Częste problemy i proste rozwiązania",
    "p": [
     "Większość bolączek szablonu bierze się z czyszczenia obrazka albo szerokości mostków:"
    ],
    "list": [
     "Środek litery wypadł: włącz mostki i sprowadź liczbę wysp prawie do zera.",
     "Farba podciekła pod mostek: mostek cienki albo arkusz odstał od powierzchni; zrób szerszy i dociśnij arkusz.",
     "W projekcie wycięły się drobne plamki: wzmocnij usuwanie plamek albo popraw próg.",
     "Krawędzie ząbkowane: dodaj wygładzania i zacznij od większego, czystszego obrazka.",
     "Wydrukowany szyld jest mniejszy: zmierz linijkę 50 mm i przedrukuj w skali 100%.",
     "Ze zdjęcia czysty szablon nie wychodzi: narzędzie jest jednowarstwowe, bez AI; najpierw sprowadź obrazek do czarno-białej sylwetki."
    ]
   },
   {
    "h": "Za darmo, prywatnie, i sąsiednie narzędzia",
    "p": [
     "Obrazek zostaje w przeglądarce: bez wysyłania i rejestracji. Logo klienta albo monogram nie wychodzą z Twojego urządzenia.",
     "Szablon imienny zacznij od <a href='/text-to-svg-converter/'>tekstu na SVG</a>. Sam DXF da <a href='/png-to-dxf-converter/'>konwerter PNG na DXF</a>, kilka kolorów warstwami <a href='/layered-svg-maker/'>narzędzie warstw</a>, zwykły obrazek w wektor <a href='/'>główny konwerter</a>. Każde narzędzie ma swoją pracę; szablon oddaje jeden arkusz z mostkami."
    ]
   }
  ],
  "faq": [
   [
    "Ze zdjęcia wyjdzie szablon?",
    "Z płaskiego kontrastowego obrazka tak. Prawdziwe zdjęcie ma dużo półtonów, a narzędzie jest jednowarstwowe i bez AI; najpierw sprowadź zdjęcie do czarno-białej sylwetki."
   ],
   [
    "Mostki da się wyłączyć?",
    "Tak, i szerokość da się zmieniać w milimetrach. Bez mostków środki wypadną, więc najpierw zobacz liczbę wysp w raporcie."
   ],
   [
    "Jak drukować duży szyld?",
    "PDF w arkuszach dzieli projekt na A4 albo Letter z zakładką, podpisami i znacznikami pasowania. Sklej arkusze, wytnij i najpierw sprawdź linijkę 50 mm."
   ],
   [
    "Który preset na tatuaż?",
    "Preset tatuaż jest ustawiony na cienką czystą linię. Próg i rozmiar i tak sprawdź pod swój rysunek; narzędzie robi kontur, a nie daje rad o skórze."
   ],
   [
    "HEIC się nada?",
    "Nie, HEIC nie jest obsługiwany. Zamień zdjęcie z telefonu na JPG albo PNG i wgraj je."
   ],
   [
    "Co robi odwrócenie?",
    "Zamienia wycinane z zostawianym. Dla jasnego rysunku na ciemnym tle odwrócenie daje właściwy arkusz."
   ],
   [
    "Czy obrazek jest gdzieś wysyłany?",
    "Nie. Wszystko liczy się w przeglądarce, bez rejestracji. Gotowe SVG, DXF, PNG albo PDF pobierają się prosto na urządzenie."
   ]
  ]
 }
};
