// pl content for cut/DXF tools — localised intent, mm/cm first, decimal commas.
module.exports={
 "layered-svg-maker": {
  "lead": "Zamień płaski obraz w plik do plotera z jedną warstwą na kolor folii albo rozdziel posiadaną grafikę SVG na czyste warstwy kolorów. Ustaw szerokość w mm, wybierz układanie lub wycinanie, pobierz każdą warstwę jako SVG albo DXF.",
  "desc": "SVG w warstwach kolorów za darmo: rozdziel obraz lub SVG na warstwy, układane lub wycinane, dokładna szerokość w mm, SVG i DXF na warstwę.",
  "def": "SVG w warstwach kolorów przechowuje projekt jako osobne grupy ścieżek, jedną na kolor materiału. Każdy kolor wycina się z osobnego arkusza folii samoprzylepnej, flexu lub kartonu, najniższa warstwa najpierw. Narzędzie buduje warstwy dwojako: obrysowuje płaski obraz na obszary kolorów albo rozdziela ścieżki w istniejącej SVG.",
  "how": [
   [
    "Grupuj obraz według koloru",
    "Obraz jest redukowany do kolorów na suwaku, 2 do 12, a każdy obszar obrysowany jako osobna warstwa. Mniej kolorów czyściej się wycina i wybiera.",
    "Redukcja kolorów · obrysowywanie",
    "pal"
   ],
   [
    "Rozdziel posiadaną SVG",
    "Ścieżki istniejącej SVG są rozdzielane według koloru wypełnienia i grupy: warstwa na kolor, bez ponownego obrysu.",
    "Ścieżki SVG · według koloru/grupy",
    "wire"
   ],
   [
    "Ustal nakładanie",
    "Układanie zachowuje warstwy w całości, górne kolory leżą na niższej. Wycinanie usuwa górny kształt z warstwy pod spodem: obok siebie, jedna grubość.",
    "Układanie · wycinanie",
    "compare:Stacked|Knockout"
   ],
   [
    "Ustaw rozmiar, eksportuj warstwy",
    "Podaj szerokość w mm lub cm, dodaj znaczniki pasowania, pobierz całą SVG, pojedyncze warstwy albo ZIP na warstwę.",
    "mm · cm · ZIP",
    "file:SVG|layered"
   ]
  ],
  "why": [
   "Po co budować warstwy tutaj, a nie w programie plotera",
   [
    [
     "Oba punkty startu",
     "Obrysuj obraz albo rozdziel pobraną SVG, w jednym miejscu."
    ],
    [
     "Plik, który zostaje Twój",
     "SVG i DXF na warstwę, nie zamknięte w jednej aplikacji: Cricut, Silhouette, Brother albo laser."
    ],
    [
     "Problemy widać wcześnie",
     "Liczby ścieżek i węzłów pokazują przesadzony kolor, zanim zmarnuje folię."
    ]
   ]
  ],
  "pdef": "Cztery kroki, od płaskiego obrazu lub splątanej SVG do warstw w kolejności wycinania. Liczba kolorów i układanie-czy-wycinanie znaczą najwięcej.",
  "steps": [
   [
    "Dodaj obraz lub SVG",
    "Obraz do obrysu albo SVG do rozdzielenia według koloru i grupy. Brak pliku? Wczytaj przykład.",
    "Płaskie, wyraziste grafiki warstwują się lepiej niż szczegółowe zdjęcia."
   ],
   [
    "Ustaw kolory, oczyść warstwy",
    "Wybierz 2 do 12 kolorów, włącz usuwanie tła, by tło nie wycinało się jako prostokąt, ukrywaj warstwy, by sprawdzić, co jest pod spodem.",
    "Zacznij nisko: większość projektów z folii działa przy 2 do 5 kolorach."
   ],
   [
    "Wybierz nakładanie i rozmiar",
    "Układanie lub wycinanie, szerokość w mm lub cm, znaczniki pasowania, jeśli martwi Cię dopasowanie.",
    "Sprawdź szerokość względem maty poniżej."
   ],
   [
    "Pobierz warstwy",
    "Cała SVG, SVG lub DXF na warstwę, albo ZIP z oboma. Kilka projektów: partia do jednego ZIP.",
    "Silhouette Studio Basic nie otworzy SVG; tam użyj DXF."
   ]
  ],
  "cdef": "Szerokość decyduje o dopasowaniu do maty i rozmiarze końcowym na koszulce lub kubku. Praktyczne maksima poniżej zostawiają mały margines; traktuj je orientacyjnie i porównaj z własną matą.",
  "table": {
   "cap": "Maty tnące i praktyczna maksymalna szerokość (orientacyjnie – sprawdź matę)",
   "cols": [
    "Mata",
    "Rozmiar maty",
    "Największa praktyczna szerokość",
    "Typowe użycie"
   ],
   "rows": [
    [
     "Cricut Joy",
     "114 × 165 mm",
     "Ok. 108 mm",
     "Etykiety, małe naklejki, kartki"
    ],
    [
     "Cricut Joy Xtra",
     "216 × 305 mm",
     "Ok. 210 mm",
     "Naklejki, małe nadruki na koszulki"
    ],
    [
     "Explore / Maker",
     "305 × 305 mm",
     "Ok. 292 mm",
     "Koszulki, szyldy, shadow boxy"
    ],
    [
     "Explore / Maker długa",
     "305 × 610 mm",
     "Ok. 292 mm szerokości, dłuższa niż wyższa",
     "Banery, długie naklejki"
    ]
   ]
  },
  "bars": {
   "title": "Typowa liczba warstw według rodzaju projektu",
   "cap": "Orientacyjnie, nie zmierzona granica: większość projektów jest daleko poniżej maksimum 12 kolorów, a mniej warstw łatwiej się wybiera i dopasowuje.",
   "rows": [
    [
     "Proste logo",
     2
    ],
    [
     "Naklejka na kubek",
     3
    ],
    [
     "Flex na koszulce",
     4
    ],
    [
     "Shadow box z kartonu",
     5
    ],
    [
     "Szczegółowy clipart",
     8
    ]
   ],
   "max": 12,
   "unit": "warstw"
  },
  "sections": [
   {
    "h": "Dwie drogi: obrys obrazu albo rozdzielenie SVG",
    "p": [
     "Większość narzędzi warstwowych bierze tylko obraz. Pobrana SVG z setkami luźnych elementów w prawie tych samych kolorach zostaje wtedy bez rozwiązania. Tutaj oba wejścia trafiają na tę samą listę warstw: obraz jest obrysowywany obszar po obszarze, SVG nie jest rysowana od nowa, lecz grupowana według wypełnienia i grupy, krawędzie dokładnie.",
     "To naprawa: 23 odcienie czerwieni stają się jedną warstwą po obniżeniu liczby kolorów, a liczby ścieżek/węzłów pokazują, który kolor niesie detal. Płaskie grafiki obrysowują się najlepiej, więc <a href=\"/clipart-to-svg-converter/\">clipart</a> i proste <a href=\"/logo-to-svg-converter/\">loga</a> warstwują się czyściej niż zdjęcia z gradientami."
    ]
   },
   {
    "h": "Układanie czy wycinanie? Decyduje materiał",
    "p": [
     "Układanie: każda warstwa cała, górne kolory na warstwie pod spodem. Wycinanie: górny kształt usunięty z warstwy pod spodem, każdy kolor dotyka powierzchni, jedna grubość."
    ],
    "table": {
     "cap": "Układanie czy wycinanie według materiału",
     "cols": [
      "Materiał",
      "Zwykle",
      "Dlaczego"
     ],
     "rows": [
      [
       "Flex (HTV) na koszulce",
       "Układanie",
       "Wprasowane na siebie; mało warstw dla miękkości."
      ],
      [
       "Folia samoprzylepna",
       "Wycinanie",
       "Jedna grubość leży płasko na szkle i aucie, bez krawędzi."
      ],
      [
       "Karton, shadow box",
       "Układanie",
       "Każdy arkusz cała warstwa; głębia z odstępu."
      ],
      [
       "Infusible Ink",
       "Wycinanie",
       "Potrzebny kontakt z podłożem; nakładka blokuje."
      ]
     ]
    }
   },
   {
    "h": "Znaczniki pasowania: dopasowanie bez zgadywania",
    "p": [
     "To dopasowanie, nie wycinanie, gubi wielokolorową folię. Znaczniki pasowania stawiają małe kwadraty w tym samym miejscu każdej warstwy: wytnij każdy kolor z kwadratami, dopasuj pod folią transferową, zdejmij kwadraty na końcu. Są w każdym pliku warstwy, SVG i DXF.",
     "To też kontrola miary: zmierz kwadrat po imporcie. Zły rozmiar znaczy, że import przeskalował projekt. Zły kolor popraw w <a href=\"/svg-color-changer/\">zmieniaczu kolorów SVG</a>, zamiast budować od nowa."
    ]
   },
   {
    "h": "Partia: koszulki drużynowe w jednym ZIP",
    "p": [
     "Jedna koszulka ujdzie, dwanaście to męka. Tryb partii stosuje tę samą liczbę kolorów, nakładanie, szerokość i jednostkę do kilku obrazów: jeden ZIP, folder na projekt z SVG i DXF na warstwę. Zmienia się tylko nazwisko? Jedno pobranie.",
     "Najpierw sprawdź najbardziej szczegółowy projekt, wybiera się najgorzej. Wspólna szerokość daje długim i krótkim nazwiskom różne wysokości. Wysyłka do Design Space: <a href=\"/png-to-svg-for-cricut/\">PNG na SVG do Cricut</a>."
    ]
   },
   {
    "h": "Rozwiązywanie problemów z warstwami",
    "p": [
     "Niewiele przyczyn wyjaśnia większość problemów:"
    ],
    "list": [
     "Kolory połączone: spłaszczone przy imporcie albo prawie równe wypełnienia. Rozgrupuj po wysyłce, inaczej obniż liczbę kolorów.",
     "Biały prostokąt się wycina: tło stało się warstwą. Włącz usuwanie tła, ukrywaj warstwy – usuwa też biel w O, A, R.",
     "Import ogromny lub malutki: mm odczytane jako cale. Podaj właściwą jednostkę, sprawdź na kwadratach pasowania.",
     "Za dużo ścieżek: limit Design Space 5 000 ścieżek. Mniej kolorów albo wysyłka warstwami.",
     "Warstwa samych kropek: mieszanie krawędzi utworzyło prawie-kolor. Obniż liczbę o jeden albo ukryj warstwę."
    ]
   },
   {
    "h": "Sprzedawaj to, co robisz, używaj plików wszędzie",
    "p": [
     "Pliki z własnej grafiki są Twoje, także na sprzedawanych produktach – bez poziomu licencji. Dotyczy to pliku, nie cudzej sztuki w nim: używaj własnej, kupionej komercyjnie albo z domeny publicznej.",
     "SVG i DXF na warstwę: jeden ZIP na Cricut dziś, Silhouette albo laser później. Studio Basic wymaga DXF; jednokolorowo szybciej <a href=\"/png-to-dxf-converter/\">konwerterem PNG na DXF</a>."
    ]
   }
  ],
  "faq": [
   [
    "Czy SVG naprawdę ma warstwy dla Design Space?",
    "Tak, grupę na kolor, najniższa najpierw. Rozgrupuj zamiast spłaszczać, kolory zostaną osobno."
   ],
   [
    "Ile kolorów na folię i flex?",
    "Folia 2 do 5, flex 2 do 4 układane. Dwanaście pasuje kartonowi, ale znaczy więcej wybierania."
   ],
   [
    "Dlaczego więcej kolorów niż na obrazie?",
    "Mieszania krawędzi, zwłaszcza w JPG, wyglądają jak dodatkowe kolory. Obniż suwak, wpadną w najbliższy prawdziwy kolor."
   ],
   [
    "Układanie czy wycinanie?",
    "Flex i karton układaj, naklejki na auto i kubek wycinaj – jedna grubość płasko."
   ],
   [
    "Dlaczego tło wycina się jako prostokąt?",
    "Stało się osobną warstwą. Włącz usuwanie tła i ukrywaj warstwy, aż prostokąt zniknie."
   ],
   [
    "Studio Basic nie otwiera SVG – co robić?",
    "Weź DXF, każda warstwa jest w obu formatach. Zmierz kwadrat pasowania dla kontroli rozmiaru."
   ],
   [
    "Rozdzielić SVG czy partię?",
    "Oba: SVG według koloru/grupy, kilka obrazów z jednym ustawieniem jako jeden ZIP."
   ]
  ]
 },
 "png-to-svg-for-cricut": {
  "lead": "Zamień PNG, JPG lub WebP w SVG w warstwach kolorów w rozmiarze na Twój Cricut, z kontrolą wybierania w końcowym rozmiarze cięcia, zanim zmarnujesz folię.",
  "desc": "PNG na SVG do Cricut za darmo: 2–8 warstw kolorów, dokładna szerokość w mm, kontrola wybierania, SVG warstwowa, DXF i ZIP na warstwę do Design Space.",
  "def": "Konwerter PNG na SVG do Cricut obrysowuje płaskie grafiki na prawdziwe ścieżki cięcia, warstwa na kolor, w szerokości, którą naprawdę wycinasz. To różnica między obrazem, który Design Space może tylko wydrukować, a plikiem, który może wysłać do ostrza.",
  "how": [
   [
    "Obrysuj kolory na warstwy",
    "Obraz redukowany do 2–8 płaskich kolorów, każdy obrysowany na zamknięte ścieżki – warstwa, mata materiału.",
    "Kwantyzacja kolorów · obrys na kolor",
    "pal"
   ],
   [
    "Układaj lub wycinaj warstwy",
    "Warstwy układane leżą na solidnej podstawie i wybaczają błędy dopasowania. Wycinane pasują krawędź w krawędź, do wstawek i Infusible Ink.",
    "Układanie · wycinanie",
    "vec"
   ],
   [
    "Wymiaruj pod maszynę",
    "Ustaw szerokość cięcia w mm lub cm, wybierz Joy, Explore, Maker albo własne maksimum, plik otworzy się w rozmiarze cięcia.",
    "Szerokość cięcia · preset maszyny",
    "wire"
   ],
   [
    "Sprawdź wybieranie",
    "W rozmiarze końcowym oznacza małe elementy, cienkie linie i ciasne szczeliny, ostrzega przy wielu ścieżkach.",
    "Kontrola wybierania",
    "compare:Before|After"
   ]
  ],
  "why": [
   "Dlaczego plik do cięcia to nie po prostu SVG",
   [
    [
     "Warstwy to maty",
     "Design Space wycina jeden kolor naraz; osobne warstwy pozwalają ładować każdy kolor materiału po kolei."
    ],
    "Detal, który wybiera się przy 25 cm, może rwać się przy 7,5 cm. Kontrola w prawdziwej szerokości łapie to najpierw.",
    [
     "Ścieżki, nie piksele",
     "PNG wewnątrz SVG nadal drukuje się jako obraz. Obrysowane ścieżki śledzi ostrze; dziury w O i A zostają dziurami."
    ]
   ]
  ],
  "pdef": "Ustaw rozmiar, zanim ocenisz detal – kontrola wybierania znaczy coś tylko w rozmiarze końcowym.",
  "steps": [
   [
    "Dodaj obraz",
    "Upuść PNG, JPG lub WebP, albo najpierw naciśnij Przykład. Wyraziste płaskie grafiki obrysowują się najczyściej.",
    "Zacznij od największej, najczystszej wersji, jaką masz."
   ],
   [
    "Wybierz kolory i styl warstw",
    "2–8 kolorów, układanie dla łatwego dopasowania albo wycinanie dla dokładnego pasowania. Warstwa powinna być kolorem materiału.",
    "Mniej kolorów prawie zawsze lepiej się wybiera."
   ],
   [
    "Ustaw szerokość i maszynę",
    "Podaj szerokość końcową w mm lub cm, wybierz maszynę i napraw to, co nazywają ostrzeżenia wybierania.",
    "Ostrzega? Wycinaj większe albo uprość – nie tylko miej nadzieję."
   ],
   [
    "Pobierz i wyślij",
    "SVG warstwowa, DXF albo ZIP na warstwę. Znaczniki pasowania opcjonalne.",
    "Zostaw SVG zgrupowaną przy wysyłce."
   ]
  ],
  "cdef": "Rozmiary mat to wymiary Cricut; reszta to ustawienia startowe – tnij próbnie na odpadzie.",
  "table": {
   "cap": "Ustawienia startowe według projektu, materiału i maszyny",
   "cols": [
    "Rodzaj projektu",
    "Materiał",
    "Maszyna",
    "Zacznij od"
   ],
   "rows": [
    [
     "Naklejka z logo lub clipartu",
     "Folia samoprzylepna",
     "Explore / Maker, mata 30,5 × 30,5 cm",
     "2–4 kolory, układanie, szerokość do 292 mm"
    ],
    [
     "Grafika na koszulkę",
     "Flex (HTV)",
     "Explore / Maker, mata 30,5 × 30,5 cm",
     "2–4 kolory, układanie, Lustro na każdej macie"
    ],
    [
     "Małe etykiety i kartki",
     "Folia / karton",
     "Joy, mata 114 × 165 mm",
     "2–3 kolory, szerokość w macie 114 mm"
    ],
    [
     "Sztuka papierowa warstwowa",
     "Karton",
     "Explore / Maker, 30,5 × 30,5 lub 30,5 × 61 cm",
     "3–6 kolorów, układanie, znaczniki pasowania"
    ],
    [
     "Motyw na kubek lub podkładkę",
     "Infusible Ink",
     "Explore / Maker",
     "2–4 kolory, wycinanie, Lustro, bez nakładki"
    ],
    [
     "Szablon",
     "Folia szablonowa / Mylar",
     "Dowolna, pod podłoże",
     "2 kolory, wycinanie, szerokie mostki"
    ]
   ]
  },
  "bars": {
   "title": "Typowe warstwy według rodzaju projektu",
   "cap": "Więcej warstw znaczy więcej mat, więcej wybierania, więcej niedopasowania.",
   "rows": [
    [
     "Szablon lub sylwetka",
     2
    ],
    [
     "Naklejka foliowa",
     3
    ],
    [
     "Flex na koszulce",
     4
    ],
    [
     "Sztuka kartonowa warstwowa",
     6
    ]
   ],
   "max": 8,
   "unit": "warstw"
  },
  "sections": [
   {
    "h": "Plik do cięcia czy Print Then Cut?",
    "p": [
     "Obrysuj płaskie kształty na folię, flex, karton albo szablon. Print Then Cut wybierz dla gradientów i zdjęć, np. naklejki akwarelowej: Design Space drukuje, czyta znaczniki, wycina wokół. Obrysowane do 2–8 kolorów traci urok, a znaczniki zmniejszają obszar druku.",
     "Test: umiesz nazwać każdy kolor i kupić arkusz każdego? Obrysuj. Inaczej drukuj. Czerni często wystarczy <a href=\"/black-and-white-image-to-svg-converter/\">konwerter czarno-biały</a>, płaskiemu clipartowi <a href=\"/clipart-to-svg-converter/\">konwerter clipartu</a>."
    ]
   },
   {
    "h": "Od pobrania do Make It",
    "p": [
     "Prześlij → Prześlij obraz → SVG warstwowa → Wstaw. Sprawdź Warstwy: jedna na kolor, nadal zgrupowane – wczesne rozgrupowanie powoduje dryf. Potwierdź szerokość cięcia na obszarze roboczym.",
     "Make It dzieli maty według koloru. Sprawdź rozmiar materiału na arkusz, włącz Lustro dla flexu i Infusible Ink wycinanych podkładem w dół – motyw musi czytać się odwrotnie po wprasowaniu. Lustro obowiązuje na matę: spójrz. Wybierz ustawienie materiału, tnij próbnie na odpadzie."
    ],
    "list": [
     "Prześlij → SVG → Wstaw, zostaw zgrupowane.",
     "Potwierdź szerokość końcową na obszarze.",
     "Make It: sprawdź maty i rozmiary materiału.",
     "Lustro dla flexu/Infusible Ink, każda mata.",
     "Cięcie próbne, potem właściwe."
    ]
   },
   {
    "h": "Wybieranie sprawdzone w rozmiarze końcowym",
    "p": [
     "Wybieranie – odrywanie wszystkiego, co nie jest motywem – to miejsce porażki plików, a czy detal się rwie, decyduje rozmiar końcowy. Dlatego narzędzie sprawdza w Twojej szerokości cięcia, nie standardowej.",
     "Małe elementy podnoszą się z odpadem: usuń albo wycinaj większe. Cienkie linie rwią się: pogrub albo skreśl kolor. Ciasne szczeliny łapią odpad: poszerz odstęp. Elementy ok. 1 mm zasługują na podejrzenie – ostrzeżenie znaczy tnij próbnie. Wiele ścieżek spowalnia Design Space; mniej kolorów pomaga, zobacz <a href=\"/guides/how-to-reduce-svg-nodes/\">redukcja węzłów SVG</a>."
    ]
   },
   {
    "h": "Wpadki, które każdy zalicza raz",
    "p": [
     "Zwykle plik, rozmiar albo zapomniany przełącznik:"
    ],
    "list": [
     "Obraz do druku zamiast cięcia: obraz zamiast ścieżek albo Print Then Cut. Obrysuj ponownie, operacja Wytnij.",
     "Podwójne linie: kontur plus wypełnienie obrysowane dwa razy. Uprość albo usuń warstwę.",
     "Małe elementy wszędzie: zaszumione źródło albo za małe. Czystszy obraz, mniej kolorów.",
     "Dziury O/A wypełnione: wnętrza za małe. Większe, grubszy krój.",
     "Szczeliny: wycinanie nie wybacza przesunięcia. Układanie albo znaczniki.",
     "Za dużo ścieżek: ogranicz kolory, detal i kropki."
    ]
   },
   {
    "h": "Uwagi o materiałach",
    "p": [
     "Folia: układanie, bez lustra, folia transferowa. Flex: podkład w dół, lustro, mało warstw przeciw grubości. Karton: układanie ze znacznikami, cienkie mostki rwią się. Infusible Ink: wycinanie, lustro, bez nakładki. Szablon: szerokie mostki. Rozdzielanie kolorów na każdy ploter: <a href=\"/layered-svg-maker/\">SVG w warstwach kolorów</a>."
    ],
    "table": {
     "cap": "Punkty startowe materiałów (tnij próbnie)",
     "cols": [
      "Materiał",
      "Warstwy",
      "Lustro",
      "Uważaj na"
     ],
     "rows": [
      [
       "Folia",
       "Układanie",
       "Nie",
       "Małe elementy się podnoszą"
      ],
      [
       "Flex (HTV)",
       "Układanie, mało",
       "Tak, każda mata",
       "Grubość, odwrotny tekst"
      ],
      [
       "Karton",
       "Układanie + znaczniki",
       "Nie",
       "Cienkie mostki"
      ],
      [
       "Infusible Ink",
       "Wycinanie",
       "Tak",
       "Szczeliny do podłoża"
      ],
      [
       "Folia szablonowa",
       "Wycinanie, szerokie mostki",
       "Zależy od użycia",
       "Środki liter"
      ]
     ]
    }
   },
   {
    "h": "Układanie, wycinanie i znaczniki pasowania",
    "p": [
     "Układanie kładzie podstawę pod spód i ukrywa małe błędy. Wycinanie dzieli dokładne krawędzie, konieczne przy Infusible Ink, ale nie wybacza przesunięcia.",
     "Znaczniki pasowania siedzą poza motywem na każdej warstwie: wytnij z nimi, dopasuj do nich, wybierz je. DXF do Silhouette Studio Basic jest tutaj albo przez <a href=\"/png-to-dxf-converter/\">konwerter PNG na DXF</a>."
    ]
   },
   {
    "h": "Rozmiary maszyn bez zgadywania",
    "p": [
     "Explore/Maker: maty 30,5 × 30,5 cm i 30,5 × 61 cm, największy obszar 292 × 292 mm. Joy/Joy 2: 114 × 165 mm i 114 × 305 mm – projekty Explore nie zmieszczą się na Joy. Wybierz preset, narzędzie ostrzeże przed niewycinalną szerokością.",
     "Długość jest elastyczna, szerokość twardą granicą. Za szeroko? Dziel w naturalnej szczelinie, nie przez twarz ani słowo."
    ]
   }
  ],
  "faq": [
   [
    "Dlaczego obraz do druku w Design Space?",
    "Obraz zamiast ścieżek albo Print Then Cut. Tu wychodzą ścieżki – sprawdź operację Wytnij."
   ],
   [
    "Ile kolorów?",
    "Najmniej, które czyta się jako motyw: dwa do czterech na naklejki i koszulki. Więcej to więcej mat i wybierania."
   ],
   [
    "Układanie czy wycinanie?",
    "Układanie na folię, flex, karton. Wycinanie na Infusible Ink, wstawki, szablony."
   ],
   [
    "Jaki rozmiar otworzy się w Design Space?",
    "Twoja szerokość cięcia; potwierdź na obszarze. Mata 30,5 cm tnie maks. 292 mm szerokości."
   ],
   [
    "Czy muszę odbijać lustrzanie?",
    "Tylko flex i Infusible Ink, każda mata. Folia i karton nie."
   ],
   [
    "DXF albo ZIP na warstwę zamiast SVG?",
    "Tak: DXF do Silhouette Studio Basic, ZIP na plik na kolor."
   ]
  ]
 },
 "svg-to-dxf-converter": {
  "lead": "Konwertuj SVG na DXF w dokładnej szerokości, którą ustawisz, w milimetrach lub centymetrach, z warstwami według koloru lub grupy i kontrolą wstępną przed cięciem. Bez konta, bez wysyłki: wszystko w przeglądarce.",
  "desc": "Konwertuj SVG na DXF za darmo: dokładny rozmiar w mm, 96/72/90 DPI, warstwy według koloru, ZIP partii i kontrola wstępna dla Silhouette i LightBurn.",
  "def": "Konwerter SVG na DXF przepisuje kontury wektorowe na polilinie DXF dla programów plotera, lasera i CAD. Trudna jest skala: rozmiary SVG często nie mają jednostki, a ploter potrzebuje prawdziwej fizycznej szerokości.",
  "how": [
   [
    "Czytaj geometrię SVG",
    "Ścieżki, kształty, grupy i transformacje czytane jako kontury. Elementy <use> rozwiązywane na prawdziwe kopie w każdym miejscu.",
    "DOMParser · transformacje · <use>",
    "code:<svg>|<path>"
   ],
   [
    "Ustaw prawdziwy rozmiar fizyczny",
    "Podaj dokładną szerokość w mm lub cm, albo zachowaj zapisany rozmiar. Bez jednostki: wybierz DPI tworzenia 96, 72 albo 90.",
    "Szerokość mm/cm · DPI 96/72/90",
    "vec"
   ],
   [
    "Spłaszcz krzywe, zachowaj warstwy",
    "Krzywe stają się krótkimi prostymi segmentami polilinii blisko krzywej. Kolory i grupy zostają osobnymi warstwami DXF.",
    "Spłaszczanie polilinii · warstwy",
    "wire"
   ],
   [
    "Zadeklaruj jednostki, pobierz",
    "Nagłówek DXF deklaruje jednostki ($INSUNITS), więc program importu wie, czy liczby znaczą milimetry czy cale. Partia jako jeden ZIP.",
    "DXF · $INSUNITS",
    "file:DXF|units declared"
   ]
  ],
  "why": [
   "Po co konwertować SVG na DXF tutaj",
   [
    [
     "Dokładny rozmiar, nie zgadywanie",
     "Ustaw szerokość końcową wprost; wysokość podąża za proporcją, więc 254 mm nie przyjedzie jako 190,5 mm."
    ],
    [
     "Warstwy przetrwają",
     "Kolory cięcia, rysowania i graweru zostają na osobnych warstwach DXF, nie jedna połączona kontura."
    ],
    [
     "Sprawdzone przed pobraniem",
     "Kontrola wstępna oznacza otwarte ścieżki, duplikaty, małe kształty i pominięty tekst, gdy źródło da się naprawić."
    ]
   ]
  ],
  "pdef": "Cztery kroki: dodaj SVG, ustaw szerokość końcową, przeczytaj raport wstępny, pobierz jedną DXF albo ZIP z kilkoma.",
  "steps": [
   [
    "Dodaj SVG",
    "Upuść jeden lub kilka plików .svg, wklej kod SVG albo wczytaj przykładową SVG.",
    "Pliki partii konwertują się razem do jednego ZIP."
   ],
   [
    "Ustaw szerokość i jednostki",
    "Dokładna szerokość w mm lub cm. Zachowujesz zapisany rozmiar bez jednostki? Wybierz 96, 72 albo 90 DPI według źródła.",
    "Illustrator zwykle 72; stary Inkscape może potrzebować 90."
   ],
   [
    "Przeczytaj raport wstępny",
    "Liczba ścieżek, zasięg, otwarte ścieżki, duplikaty, małe kształty, pominięty tekst.",
    "Napraw ostrzeżenia w źródle, konwertuj ponownie."
   ],
   [
    "Pobierz i importuj",
    "DXF albo ZIP, importuj krokami dla programu poniżej.",
    "Zmierz jeden znany wymiar, zanim wytniesz materiał."
   ]
  ],
  "cdef": "Tabela podaje najważniejsze ustawienie importu każdego programu. Wykres porównuje czynniki skali za częstymi błędami rozmiaru.",
  "table": {
   "cap": "Ustawienia SVG na DXF według programu",
   "cols": [
    "Program",
    "Jednostki eksportu",
    "Warstwy",
    "Uwaga importu"
   ],
   "rows": [
    [
     "LightBurn",
     "mm",
     "Na kolor",
     "Potwierdź jednostkę importu DXF mm; przypisz warstwom cięcie, rysowanie lub grawer."
    ],
    [
     "Silhouette Studio Basic",
     "mm lub cale, jak Studio",
     "Na kolor",
     "Basic otwiera DXF, nie SVG. Ustaw szerokość ponownie w Studio; rozmiar zachowuje się niepewnie."
    ],
    [
     "AutoCAD / Fusion 360",
     "mm lub cale",
     "Na kolor lub grupę",
     "Jednostki zadeklarowane w nagłówku; starszy czytnik może je ignorować – dopasuj jednostki rysunku."
    ],
    [
     "xTool Creative Space",
     "mm",
     "Na kolor",
     "Importuj, potwierdź pokazaną szerokość, ustaw proces na warstwę."
    ]
   ]
  },
  "bars": {
   "title": "Czynniki błędnego rozmiaru względem oczekiwanego",
   "cap": "Zaimportowana szerokość podzielona przez oczekiwaną, pasująca do czynnika, znaczy błąd DPI lub jednostek, nie uszkodzoną geometrię.",
   "rows": [
    [
     "0,75× (72 odczytane jako 96 DPI)",
     0.75
    ],
    [
     "0,9375× (90 odczytane jako 96 DPI)",
     0.9375
    ],
    [
     "1× (poprawnie)",
     1
    ],
    [
     "1,333× (96 odczytane jako 72 DPI)",
     1.333
    ]
   ],
   "max": 1.333,
   "unit": "×"
  },
  "sections": [
   {
    "h": "Zły rozmiar? Czytaj proporcję",
    "p": [
     "Podziel otrzymaną szerokość przez oczekiwaną – proporcja nazywa przyczynę. 1,333×: 96 DPI odczytane przy 72. 0,75×: odwrotnie, typowo Illustrator (72 DPI) przy standardzie sieci 96. 0,9375×: stary Inkscape (90 DPI) przy 96. 25,4×: mm odczytane jako cale, lustro 0,0394×.",
     "Przykład: 960 px bez jednostki to 960 ÷ 96 × 25,4 = 254 mm przy 96 DPI, przy 72 DPI 338,7 mm. Nigdy nie ciągnij rogów na oko: wybierz właściwe DPI albo ustaw dokładną szerokość końcową, wtedy DPI nie ma znaczenia. $INSUNITS jest w nagłówku, ale starsze czytniki je ignorują."
    ],
    "table": {
     "cap": "Diagnostyka błędu skali",
     "cols": [
      "Otrzymałeś",
      "Przyczyna",
      "Naprawa"
     ],
     "rows": [
      [
       "1,333×",
       "96 przy 72 DPI",
       "96 DPI albo dokładna szerokość"
      ],
      [
       "0,75×",
       "72 (Illustrator) przy 96",
       "72 DPI albo dokładna szerokość"
      ],
      [
       "0,9375×",
       "90 (stary Inkscape) przy 96",
       "90 DPI albo dokładna szerokość"
      ],
      [
       "25,4×",
       "mm jako cale",
       "Import na mm"
      ],
      [
       "0,0394×",
       "cale jako mm",
       "Import na cale"
      ]
     ]
    }
   },
   {
    "h": "Import: LightBurn, Silhouette, Fusion, xTool",
    "p": [
     "LightBurn: eksportuj mm, warstwa na kolor, Plik → Importuj, potwierdź jednostkę importu mm, przypisz cięcie/rysowanie/grawer, zmierz szerokość całkowitą.",
     "Silhouette Studio Basic otwiera DXF, nie SVG – zwykły powód konwersji. Ustaw szerokość ponownie w panelu rozmiaru, rozmiar DXF zachowuje się tam niepewnie. Potem ustawienia cięcia na warstwę i kontrola maty. Fusion 360/AutoCAD: dopasuj jednostki do rysunku, zamknięte polilinie stają się profilami szkicu. xTool: importuj mm, sprawdź szerokość, ustaw proces na warstwę."
    ]
   },
   {
    "h": "Kontrola wstępna prostym językiem",
    "p": [
     "Przed pobraniem, gdy źródło jest otwarte: liczba ścieżek, zasięg i cztery naprawialne problemy."
    ],
    "list": [
     "Otwarte ścieżki: końce się nie spotykają – nacięcie zamiast kształtu, element nie wypadnie. Zamknij w edytorze.",
     "Podwójne linie: kontura na sobie – laser przypala, ostrze tnie podwójnie. Usuń kopię.",
     "Małe kształty: mniejsze, niż ostrze, szczelina cięcia lub frez potrafią. Powiększ albo usuń.",
     "Pominięty tekst: nie jest konwertowany; liczba zapobiega cichemu zniknięciu."
    ]
   },
   {
    "h": "Granice: spłaszczanie, przycinanie, tekst",
    "p": [
     "Krzywe stają się krótkimi prostymi segmentami polilinii – bez prawdziwych elementów ARC/CIRCLE. Tnie się gładko, ale CAD wymagający dokładnego łuku go tu nie dostanie, żadne ustawienie tego nie zmienia.",
     "Przycinanie nie jest stosowane: ukryte części eksportują się w całości. Zastosuj, zwolnij albo przytnij do prawdziwych kontur najpierw. Tekst jest pomijany z ostrzeżeniem – linie cięcia wymagają kontur. Zamień tekst na ścieżki w Illustrator, Inkscape albo Figma."
    ]
   },
   {
    "h": "Warstwy, grupy i symbole",
    "p": [
     "Kolor i grupa stają się warstwami DXF: czerwone linie cięcia, niebieskie rysowania, czarne graweru zostają rozdzielalne w LightBurn, Studio albo xTool. Jeden kolor na operację, bez kolorów dekoracyjnych jako bezsensownych warstw.",
     "Powtórzenia <use> stają się prawdziwymi konturami w każdym miejscu i rozmiarze. Nic nie zostaje odwołaniem, które program może zgubić; liczba ścieżek liczy każdą kopię tak, jak się wycina."
    ]
   },
   {
    "h": "Partia i wklejony kod",
    "p": [
     "Kilka SVG dzieli szerokość, jednostkę i DPI i staje się jednym ZIP – na części, arkusze naklejek, ikony laserowe. Kontrola wstępna na plik: jedna otwarta ścieżka łatwo ukryje się w partii.",
     "Brak pliku? Wklej kod SVG, także z AI, albo wczytaj przykład. Wklejony kod rzadko ma pewny rozmiar – ustaw szerokość sam."
    ]
   },
   {
    "h": "Następny krok",
    "p": [
     "Tylko obraz? <a href=\"/png-to-dxf-converter/\">Konwerter PNG na DXF</a> go obrysuje. Skaluj przedtem <a href=\"/svg-resizer/\">zmieniaczem rozmiaru SVG</a>, sprawdź w <a href=\"/svg-viewer/\">podglądzie SVG</a>, buduj warstwy w <a href=\"/layered-svg-maker/\">SVG w warstwach kolorów</a> – ten zachowa je w DXF."
    ]
   }
  ],
  "faq": [
   [
    "Za darmo i bez wysyłki?",
    "Tak, bez konta. Konwersja w przeglądarce, nic na serwer."
   ],
   [
    "Dlaczego zły rozmiar przy imporcie?",
    "Błąd DPI/jednostek: 1,333×/0,75× = 96/72, 0,9375× = 90 DPI, 25,4× = mm jako cale. Właściwe DPI albo dokładna szerokość."
   ],
   [
    "Silhouette Studio Basic?",
    "Tak, Basic otwiera DXF zamiast SVG. Ustaw szerokość ponownie w Studio."
   ],
   [
    "Czy warstwy i kolory zostaną?",
    "Warstwy według koloru/grupy tak; kolory DXF przybliżone, ufaj rozdzielaniu."
   ],
   [
    "Co z tekstem?",
    "Pominięty z liczbą. Najpierw zamień na kontury."
   ],
   [
    "Prawdziwe łuki?",
    "Nie, spłaszczone polilinie – gładkie w cięciu, bez ARC/CIRCLE."
   ],
   [
    "Kilka plików?",
    "Tak, jedno ustawienie, kontrola wstępna na plik, jeden ZIP."
   ]
  ]
 },
 "png-to-dxf-converter": {
  "lead": "Dla Silhouette Studio Basic, lasera i CNC: obrysuj PNG na zamknięte kontury cięcia w dokładnej szerokości, którą podasz, w milimetrach lub centymetrach. Bez Designer Edition, bez rejestracji, nic nie wysłane.",
  "desc": "PNG na DXF z zamkniętymi konturami, dokładnie w Twojej szerokości w mm. Za darmo, bez rejestracji i wysyłki – dla Silhouette Studio Basic, lasera i CNC.",
  "def": "Konwerter PNG na DXF nie pakuje obrazu w plik CAD. Obrysowuje kształty i zapisuje je jako zamknięte polilinie na nazwanych warstwach, w prawdziwych milimetrach lub centymetrach, za którymi podąży ploter, laser albo CNC.",
  "how": [
   [
    "Czytaj obraz",
    "Upuść PNG, JPG lub WebP. Przezroczyste piksele to tło, a usuwanie tła kasuje proste tło, by nigdy nie stało się pudełkiem wokół projektu.",
    "Canvas · alfa respektowana",
    "compare:Before|After"
   ],
   [
    "Podziel na warstwy",
    "Tryb kolorów redukuje do 2–8 kolorów, warstwa DXF na kolor. Tryb mono używa jednego progu jasności na szablony i napisy.",
    "Warstwy kolorów 2–8 · próg mono",
    "pal"
   ],
   [
    "Oczyść kontury",
    "Usuwanie kropek odrzuca kurz i plamki JPEG; wygładzanie zdejmuje schodkowe drganie z krawędzi. Celem kontury blisko projektu bez tysięcy zbędnych punktów.",
    "Kropki · wygładzanie",
    "wire"
   ],
   [
    "Wymiaruj i zapisz DXF",
    "Podaj szerokość końcową w mm lub cm i oznacz warstwy Wytnij, Graweruj albo Rysuj – rola trafia do nazwy warstwy. Połączona DXF, ZIP na kolor albo ZIP partii.",
    "Dokładna szerokość · zamknięte polilinie",
    "file:DXF|closed outlines"
   ]
  ],
  "why": [
   "Po co DXF i po co ten obrys",
   [
    [
     "Basic otwiera DXF",
     "Silhouette Studio Basic, darmowa wersja, otwiera DXF, ale nie SVG – SVG wymaga płatnej Designer Edition. DXF to droga z PNG do pliku cięcia za zero."
    ],
    [
     "Prawdziwy rozmiar, nie pikselowy",
     "Szerokość, którą podajesz, jest szerokością w pliku, jednostki zadeklarowane. Powinna importować się już we właściwej mierze, nie dowolnej skali pikselowej do poprawki na oko."
    ],
    [
     "Sprawdzone przed cięciem",
     "Kontrola wstępna raportuje kontury i węzły, najmniejszy detal w mm w rozmiarze końcowym i ostrzeżenia cienkich linii – zanim zmarnuje się arkusz folii."
    ]
   ]
  ],
  "pdef": "Cztery kroki. Decyzje, które znaczą, to warstwy kolorów czy mono i szerokość końcowa; reszta to dostrajanie, aż kontury będą czyste.",
  "steps": [
   [
    "Dodaj obraz",
    "Upuść PNG, JPG lub WebP, albo wypróbuj przykład dla warstw i kontroli wstępnej.",
    "Duże oryginały w płaskich kolorach obrysowują się daleko lepiej niż małe rozmyte."
   ],
   [
    "Wybierz warstwy albo mono",
    "2–8 warstw kolorów, albo mono na logo, szablon lub napis. Dostrajaj kropki i wygładzanie, aż krawędzie czyste, detal cały.",
    "Oznacz warstwy Wytnij, Graweruj albo Rysuj na liście."
   ],
   [
    "Podaj szerokość końcową",
    "Szerokość w mm lub cm, potem przeczytaj kontrolę: kontury, węzły, najmniejszy detal, ostrzeżenia cienkich linii.",
    "Za drobne do wybierania lub cięcia? Uprość albo powiększ."
   ],
   [
    "Pobierz i tnij próbnie",
    "Połączona DXF, ZIP na kolor albo ZIP partii. Najpierw tnij próbnie na odpadzie.",
    "Sprawdź zaimportowany rozmiar względem podanej szerokości raz."
   ]
  ],
  "cdef": "Ustawienia zależą od obrazu, nie maszyny. Zacznij od tabeli, potem oceń podgląd i kontrolę wstępną w rozmiarze końcowym.",
  "table": {
   "cap": "Ustawienia PNG na DXF według rodzaju obrazu",
   "cols": [
    "Rodzaj obrazu",
    "Tryb",
    "Kolory",
    "Próg",
    "Kropki",
    "Wygładzanie",
    "Uważaj na"
   ],
   "rows": [
    [
     "Logo jednokolorowe",
     "Mono",
     "—",
     "Auto",
     "Niskie",
     "Średnie",
     "Cienkie kreski znikają"
    ],
    [
     "Logo wielokolorowe",
     "Warstwy kolorów",
     "Według grafiki, 2–8",
     "—",
     "Niskie",
     "Średnie",
     "Podobne odcienie się łączą"
    ],
    [
     "Szablon lub sylwetka",
     "Mono",
     "—",
     "Podnoś, aż solidne",
     "Średnie",
     "Średnie",
     "Wyspy wypadają"
    ],
    [
     "Rysunek liniowy lub szkic",
     "Mono",
     "—",
     "Obniż dla słabych linii",
     "Wysokie dla tekstury papieru",
     "Średnie",
     "Przerwane, podwójne linie"
    ],
    [
     "Clipart",
     "Warstwy kolorów",
     "3–6",
     "—",
     "Niskie",
     "Średnie",
     "Gradienty dzielą się dziwnie"
    ],
    [
     "Zdjęcie",
     "Mono",
     "—",
     "Podnoś, aż czyta się",
     "Wysokie",
     "Wysokie",
     "Spodziewaj się tylko dwóch tonów"
    ]
   ]
  },
  "bars": {
   "title": "Jak czysto każdy rodzaj obrazu obrysowuje się na DXF",
   "cap": "Orientacyjnie, 1 (słabo) do 5 (doskonale): płaskie kształty z twardymi krawędziami obrysowują się najlepiej; zdjęcia stają się dwutonowymi szablonami, nie cieniowanymi obrazami.",
   "rows": [
    [
     "Logo lub napis",
     5
    ],
    [
     "Clipart",
     4
    ],
    [
     "Rysunek liniowy",
     4
    ],
    [
     "Kształt szablonu",
     4
    ],
    [
     "Zdjęcie",
     2
    ]
   ],
   "max": 5,
   "unit": "/5"
  },
  "sections": [
   {
    "h": "Silhouette Studio Basic: Twój format",
    "p": [
     "Basic otwiera DXF, SVG wymaga płatnej Designer Edition. Dlatego obrysuj tutaj: PNG staje się plikiem cięcia dla darmowego programu.",
     "W Studio Plik → Otwórz DXF: kontury, nie wypełnienia. Sprawdź rozmiar względem podanej szerokości, inaczej ustaw szerokość raz z zablokowaną proporcją. Wielokolorowe tnij warstwa po warstwie albo pliki ZIP po kolei. Materiał/ostrze w panelu Wyślij, tnij próbnie na odpadzie – cienkie kreski napisu widać dopiero przy wybieraniu."
    ]
   },
   {
    "h": "Czy wytnie się w Twoim rozmiarze? Kontrola wstępna",
    "p": [
     "Idealnie na ekranie, linie włosowe przy 60 mm: kontrola wstępna liczy w rozmiarze końcowym – kontury, węzły, najmniejszy detal w mm, ostrzeżenie cienkich linii.",
     "Ostrzeżenie znaczy decyduj: większe, grubsze, skreśl detal albo wybieraj ostrożnie. Wiele węzłów? Podnieś wygładzanie/kropki. Kontury zamknięte, wnętrza O/A osobne pętle."
    ]
   },
   {
    "h": "Daj każdej warstwie zadanie",
    "p": [
     "Kolor nie mówi maszynie, co robić: Wytnij, Graweruj albo Rysuj stoi w nazwie warstwy DXF. W programie lasera moc/prędkość ustawia się według nazwy zamiast zgadywania.",
     "Maks. osiem kolorów celowo: DXF używa stałej palety 255, więcej kolorów daje prawie równe warstwy, które programy źle mapują. Osobno lepiej ZIP na kolor."
    ]
   },
   {
    "h": "Szczelina cięcia i luźne pasowania",
    "p": [
     "Szczelina cięcia to materiał, który wiązka lub frez usuwa po drodze. Rowek równy szerokości czopa kończy szerszy – złącze się chwieje. Przesuń o pół szczeliny: ścieżki na zewnątrz, dziury do środka.",
     "Lasery biurkowe usuwają z grubsza 0,1–0,3 mm w cienkiej sklejce/akrylu, CNC całą średnicę frezu. Wytnij złącze próbne, zmierz, przesuń w programie lasera/CAM. Dla folii zwykle pomijalne."
    ]
   },
   {
    "h": "Zdjęcia: szablon tutaj, grawer gdzie indziej",
    "p": [
     "Zdjęcia mają tony, nie kontury – DXF z nich to uproszczenie. Mono z progiem, aż motyw się czyta: dwutonowy szablon na szyld albo spray. Kropki/wygładzanie wysoko, inaczej skóra stanie się konfetti.",
     "Grawer cieniowany? Nie wymuszaj przez DXF: program lasera graweruje raster piksel po pikselu. Ścieżki cięcia tutaj, cieniowanie tam."
    ]
   },
   {
    "h": "Laser, CNC, plazma – i granice",
    "p": [
     "Zamknięte kontury na nazwanych warstwach importują się czysto do LightBurn: linia/wypełnienie/rysowanie według nazw ról, podgląd przed pracą. CNC dostaje dokładne profile i dziury na ścieżki narzędzia.",
     "Ale geometria, nie wytwarzanie: najazdy, przebicia, mostki trzymające i przesunięcie narzędzia należą do CAM – przy plazmie przebicie decyduje o krawędzi. Masz już wektor? <a href=\"/svg-to-dxf-converter/\">SVG na DXF</a>. Cricut? <a href=\"/png-to-svg-for-cricut/\">PNG na SVG do Cricut</a>. Oczyść najpierw: <a href=\"/black-and-white-image-to-svg-converter/\">czarno-biały</a> albo <a href=\"/outline-image-to-svg-converter/\">kontury</a>."
    ]
   },
   {
    "h": "Rozwiązywanie problemów",
    "p": [
     "Zwykle źródło albo jedno ustawienie – dopasuj objaw zamiast obrysowywać losowo:"
    ],
    "table": {
     "cap": "Problemy DXF i naprawy",
     "cols": [
      "Objaw",
      "Przyczyna",
      "Naprawa"
     ],
     "rows": [
      [
       "Pudełko wokół projektu",
       "Tło obrysowane",
       "Usuwanie tła / przezroczysty PNG"
      ],
      [
       "Brakuje cienkich linii",
       "Próg wysoki / za drobne",
       "Obniż próg, sprawdź najmniejszy detal"
      ],
      [
       "Kształty połączone",
       "Za mało kolorów",
       "Dodaj warstwę koloru albo odwróć próg"
      ],
      [
       "Poszarpane, wolne",
       "Za dużo węzłów",
       "Wygładzanie/kropki w górę"
      ],
      [
       "Zły rozmiar",
       "Skala importu",
       "Sprawdź jednostki, ustaw szerokość"
      ],
      [
       "Środki szablonu wypadają",
       "Wyspy jak środek O",
       "Mostki albo krój szablonowy"
      ],
      [
       "Brakuje bieli",
       "Biel na przezroczystym",
       "Ciemne tło albo odwróć"
      ]
     ]
    }
   }
  ],
  "faq": [
   [
    "Basic bez Designer Edition?",
    "Tak, o to chodzi: Basic otwiera DXF, SVG to funkcja Designer. Otwórz, sprawdź rozmiar, tnij."
   ],
   [
    "Jaki rozmiar dostanie DXF?",
    "Twoją szerokość w mm/cm, jednostki zadeklarowane, wysokość proporcjonalna. Inaczej ustaw szerokość w programie, proporcja zablokowana."
   ],
   [
    "Zamknięte kontury, także dziury liter?",
    "Tak, zamknięte polilinie; środki O/A osobne pętle dla plotera i CAM."
   ],
   [
    "Zdjęcie na DXF?",
    "Jako dwutonowy szablon tak. Grawer cieniowany: raster w programie lasera."
   ],
   [
    "Warstwy kolorów i ZIP?",
    "Warstwa na kolor, maks. osiem, rola w nazwie. Połączona, na kolor albo partia jako ZIP."
   ],
   [
    "Jakie formaty?",
    "PNG, JPG, WebP. PNG najczystszy, przezroczystość respektowana; JPG wymaga więcej usuwania kropek."
   ],
   [
    "Za darmo, wysyłka?",
    "Za darmo, bez rejestracji, obrys w przeglądarce – bezpieczne dla logotypów klientów."
   ]
  ]
 }
};
