module.exports = {
  "bulk-png-to-svg": {
    lead: "Wrzuć cały folder grafik na naklejki naraz i zamień go w uporządkowane pliki do plotera, zamiast obrysowywać je pojedynczo. Jedne ustawienia obejmują całą partię, raport wstępny pokazuje każdy plik przed pobraniem, a końcowy ZIP daje osobny folder na każdy projekt.",
    desc: "Darmowy konwerter PNG na SVG w partii: wiele obrazów naraz, raport wstępny dla każdego pliku, ZIP z folderami SVG, SVG w warstwach i DXF.",
    def: "Konwerter partiami przetwarza wiele płaskich obrazów w jednym przebiegu, z tymi samymi ustawieniami, a potem sprawdza każdy wynik, zanim cokolwiek pobierzesz. Przydaje się, gdy zamówienie na naklejki to czterdzieści imion, logo na słoiki i wzory na kubki, które mają mieć tę samą szerokość gotową, a otwieranie każdego obrazu osobno zjada cały wieczór. Oryginały nigdzie nie wychodzą: obrysowanie dzieje się w Twojej przeglądarce.",
    how: [
      ["Wrzuć całą partię", "Przeciągnij naraz wiele obrazów PNG, JPG, WebP, GIF, BMP lub AVIF. Pliki SVG są pomijane z podanym powodem, bo są już wektorowe i nie trzeba ich obrysowywać od nowa.", "PNG · JPG · WebP · GIF · BMP · AVIF", "pal"],
      ["Ustaw raz dla wszystkich", "Wybierz 2 do 12 kolorów, wygładzanie, usuwanie drobinek, układanie lub wycinanie, usuwanie tła i znaczniki pasowania. Te ustawienia obejmują każdy obraz w partii.", "2–12 kolorów · jedna szerokość", "wire"],
      ["Przeczytaj raport wstępny", "Przed pobraniem tabela pokazuje status, warstwy, ścieżki, węzły i najmniejszy element w mm dla każdego pliku oraz ostrzeżenia warte poprawki.", "Kontrola przed cięciem", "compare:Stacked|Knockout"],
      ["Pobierz ZIP z folderami", "Każdy projekt dostaje własny folder: płaską SVG, SVG w warstwach, DXF oraz pliki SVG i DXF na każdą warstwę. Nazwy oryginałów zostają, więc zamówienie łatwo odnaleźć.", "ZIP · SVG · DXF", "file:SVG|bulk"]
    ],
    why: ["Dlaczego partia tutaj, a nie czterdzieści powtórek tych samych ustawień", [
      ["Jedna decyzja, wiele plików", "Kolory, szerokość gotowa i tło ustawiasz raz, więc naklejki z imionami z jednego zamówienia nie różnią się rozmiarem między sobą."],
      ["Problemy widać, zanim zmarnujesz folię", "Raport wstępny oznacza za małe litery albo nadmiar ścieżek, gdy jeszcze możesz poprawić obraz źródłowy."],
      ["ZIP gotowy do przekazania", "Folder na projekt i zachowane nazwy plików sprawiają, że Ty albo pomoc w sklepie znajdziecie plik klienta bez zgadywania."]
    ]],
    pdef: "Cztery kroki od folderu grafik klienta do ZIP gotowego do cięcia. Najbardziej opłaca się krok z czytaniem raportu, a nie samo pobieranie.",
    steps: [
      ["Zbierz obrazy jednego zamówienia", "Najpierw włóż wszystkie grafiki jednego zlecenia do jednego folderu, potem wrzuć je razem. Brak plików pod ręką? Przykładowa partia trzech projektów pokazuje, jak to wygląda.", "Grupuj według zamówienia, nie mieszaj klientów."],
      ["Wybierz wspólne ustawienia", "Ustaw liczbę kolorów, wygładzanie i usuwanie drobinek, włącz usuwanie tła, gdy przezroczyste lub białe tło nie ma się wycinać, i wybierz układanie albo wycinanie.", "Naklejki z folii zwykle wychodzą czysto przy 2 do 5 kolorach."],
      ["Sprawdź raport, popraw oznaczone", "Zobacz status każdego pliku, liczbę warstw, ścieżek i węzłów oraz najmniejszy element. Ostrzeżenie znaczy, że plik wymaga uwagi przed cięciem, a nie że na pewno się nie uda.", "Litery poniżej 1,6 mm łatwo odrywają się przy wybieraniu."],
      ["Pobierz i tnij folderami", "ZIP daje folder na projekt z płaską SVG, SVG w warstwach, DXF i plikami na warstwę. Otwórz folder i tnij kolor po kolorze.", "Silhouette Studio Basic nie otwiera SVG; tam użyj DXF."]
    ],
    cdef: "Jedna szerokość gotowa obejmuje całą partię, więc dobierz ją najpierw do najwęższego produktu. Tabela poniżej to wskazówki doboru szerokości do typowych prac z naklejkami, a nie granice maszyny.",
    table: {
      cap: "Wskazówki szerokości gotowej według produktu (sprawdź swoją powierzchnię)",
      cols: ["Produkt", "Typowa szerokość gotowa", "Uwaga do partii"],
      rows: [
        ["Etykiety na słoiki i butelki", "4,0–6,0 cm", "Mały tekst szybko daje ostrzeżenia; uprość go najpierw"],
        ["Naklejki z imionami na bidony", "7,0–9,0 cm", "Jedna szerokość dla wszystkich imion, by zestaw wyglądał równo"],
        ["Naklejki na szybę samochodu", "12,0–18,0 cm", "Wybierz wycinanie, by naklejka leżała płasko na szkle"],
        ["Logo na pudełka wysyłkowe", "6,0–10,0 cm", "Sprawdź najmniejszy element w najbardziej szczegółowym logo"]
      ]
    },
    bars: {
      title: "Wygodna wielkość partii według rodzaju zlecenia",
      cap: "Tylko wskazówka, nie zmierzona granica: nie ma sztucznego limitu liczby plików, ale pamięć przeglądarki jest praktycznym ograniczeniem, więc bardzo duże partie wygodniej dzielić na dwie.",
      rows: [["Imiona jednej klasy", 24], ["Zamówienie naklejek na bidony", 20], ["Zestaw logo sklepu", 8], ["Wzory sezonowe", 15]],
      max: 30,
      unit: "obrazów"
    },
    sections: [
      { h: "Zamówienie naklejek z imionami: praca, do której to narzędzie powstało", p: [
        "Sklep z naklejkami rzadko dostaje jeden projekt. Przychodzi lista imion na bidony, etykiety na słoiki z przetworami albo to samo logo w kilku wersjach kolorystycznych. Obrysowywanie ich pojedynczo oznacza ustawianie szerokości, kolorów i tła w kółko, a jeden plik z zapomnianym ustawieniem wyjdzie w innym rozmiarze niż reszta.",
        "Tutaj wrzucasz wszystko, ustawiasz raz i każdy obraz dostaje to samo traktowanie. Wspólna szerokość gotowa jest tu najważniejsza: zestaw imion wygląda jak zestaw, bo naprawdę powstał w jednej szerokości, a nie dlatego, że czterdzieści razy z rzędu byłeś uważny."
      ]},
      { h: "Wspólne ustawienia: co jest dzielone, a co nie", p: [
        "Liczba kolorów od 2 do 12, wygładzanie, usuwanie drobinek, układanie lub wycinanie, usuwanie tła, znaczniki pasowania i jedna szerokość gotowa w calach, cm lub mm obejmują całą partię. To celowe: spójność jest powodem robienia partii. Jeśli jeden obraz wymaga innego traktowania, wyjmij go i puść osobno, na przykład przez <a href='/layered-svg-maker/'>kreator SVG w warstwach</a>, gdy potrzebujesz dokładniejszej kontroli warstw.",
        "Wybierz układanie, gdy górna warstwa może leżeć na dolnej, jak flex na koszulce. Wybierz wycinanie, gdy naklejka ma leżeć płasko, jak na szybie samochodu albo bidonie, żeby nie było krawędzi warstw, o które łatwo zahaczyć przy myciu."
      ]},
      { h: "Raport wstępny: przeczytaj przed pobraniem", p: [
        "Tabela wstępna to część, która oszczędza folię. Dla każdego pliku pokazuje status, liczbę warstw, ścieżek i węzłów oraz najmniejszy element w mm przy wybranej szerokości gotowej. Pliki pominięte lub nieudane są wypisane z powodem, więc nic nie znika po cichu z Twojej partii.",
        "Ostrzeżenia warte uwagi: element poniżej 1,6 mm, linia cieńsza niż 0,8 mm, ponad 5 000 ścieżek, ścieżki otwarte i ścieżki podwójne. Ostrzeżenie to nie zakaz; znaczy, że projekt może być trudny do wybierania albo wolny do cięcia. Popraw obraz źródłowy albo świadomie to zaakceptuj, zanim ploter ruszy."
      ]},
      { h: "Przyjmowane formaty i dlaczego SVG jest pomijana", p: [
        "PNG, JPG, WebP, GIF, BMP i AVIF można wrzucać razem, więc mieszany folder od klienta nie wymaga wcześniejszej zmiany formatów. Obrazy z przezroczystym tłem wychodzą najczyściej przy włączonym usuwaniu tła, bo przezroczystość nie zamienia się w wycinany prostokąt.",
        "Plik SVG jest pomijany z podanym powodem. To nie błąd: SVG jest już wektorowa, a ponowne obrysowanie tylko zepsułoby czyste ścieżki. Jeśli Twoja SVG ma zostać rozdzielona na warstwy kolorów, użyj <a href='/layered-svg-maker/'>kreatora SVG w warstwach</a>; jeśli masz jeden obraz, <a href='/'>konwerter PNG na SVG</a> na stronie głównej będzie szybszy."
      ]},
      { h: "W środku ZIP: folder na każdy projekt", p: [
        "Każdy projekt dostaje własny folder: płaską SVG do prostego cięcia, SVG w warstwach z jedną grupą na kolor, DXF dla programów, które nie otwierają SVG, oraz pliki SVG i DXF na każdą warstwę, gdy tniesz kolor po kolorze. Przy pracy z Cricut poradnik <a href='/png-to-svg-for-cricut/'>PNG na SVG dla Cricut</a> wyjaśnia, jak plik w warstwach otwiera się w Design Space.",
        "Nazwy plików oryginałów zostają, więc imię klienta z obrazu zostaje na jego folderze. Gdy dwie nazwy się zderzą, drugi plik dostaje końcówkę -2, a plik _report.txt w ZIP mapuje, która nazwa stała się czym, żeby żaden projekt nie został po cichu nadpisany."
      ]},
      { h: "Ile naraz? Pamięć przeglądarki, nie sztuczny limit", p: [
        "Nie ma sztucznego limitu liczby obrazów ani znaku wodnego, rejestracji czy wysyłania plików: wszystko przetwarza się w Twojej przeglądarce, więc pliki klientów nie opuszczają Twojego komputera. Praktyczną granicą jest pamięć przeglądarki, zależna od rozmiaru obrazów i komputera.",
        "Partia kilkudziesięciu zwykłych obrazów zwykle idzie płynnie. Jeśli przeglądarka zwalnia, podziel pracę według zamówienia albo produktu i puść dwie partie; te same ustawienia łatwo powtórzyć. Bardzo duże, szczegółowe obrazy zajmują więcej pamięci niż proste etykiety, więc licz rozmiar, nie tylko liczbę plików."
      ]},
      { h: "Gdy jeden plik w partii sprawia problem", p: [
        "Jeden uszkodzony obraz nie psuje całego przebiegu. Pojawia się w raporcie jako pominięty lub nieudany, z powodem, a reszta powstaje normalnie. Popraw ten plik i puść go jeszcze raz, sam albo z następną partią.",
        "Najczęstsze problemy to tekst za mały przy szerokości gotowej, logo JPG o poszarpanych krawędziach i tło, które nie jest w pełni przezroczyste. Zwiększ szerokość, uprość tekst albo poproś klienta o PNG z przezroczystym tłem. Gdy potrzebujesz samego DXF z jednego projektu, <a href='/png-to-dxf-converter/'>konwerter PNG na DXF</a> jest krótszą drogą."
      ]}
    ],
    faq: [
      ["Ile obrazów mogę przekonwertować naraz?", "Nie ma sztucznego limitu. Praktyczną granicą jest pamięć przeglądarki, więc bardzo dużą partię albo bardzo szczegółowe obrazy wygodniej podzielić na dwa przebiegi."],
      ["Jakie formaty przyjmuje jedna partia?", "PNG, JPG, WebP, GIF, BMP i AVIF można mieszać w jednym wrzuceniu. Pliki SVG są pomijane z podanym powodem, bo są już wektorowe."],
      ["Czy wszystkie obrazy dostają te same ustawienia?", "Tak: kolory, wygładzanie, usuwanie drobinek, układanie lub wycinanie, usuwanie tła, znaczniki pasowania i jedna szerokość gotowa są wspólne dla całej partii. Obraz wymagający innego traktowania puść osobno."],
      ["Co pokazuje raport wstępny?", "Status, warstwy, ścieżki, węzły i najmniejszy element w mm dla każdego pliku, z ostrzeżeniami o elemencie poniżej 1,6 mm, linii poniżej 0,8 mm, ponad 5 000 ścieżek, ścieżkach otwartych lub podwójnych oraz powodami pominięcia lub niepowodzenia."],
      ["Co jest w pobranym ZIP?", "Folder na każdy projekt: płaska SVG, SVG w warstwach, DXF oraz SVG i DXF na każdą warstwę. Nazwy oryginałów zostają; zderzające się nazwy dostają -2 i są mapowane w _report.txt."],
      ["Czy moje obrazy są wysyłane na serwer?", "Nie. Obrysowanie dzieje się w Twojej przeglądarce, bez rejestracji i bez znaku wodnego, więc pliki klientów zostają na Twoim komputerze."],
      ["Czy mogę najpierw spróbować bez własnych plików?", "Tak, przykładowa partia trzech projektów pokazuje ustawienia, raport wstępny i strukturę ZIP, zanim użyjesz prawdziwych grafik klientów."]
    ]
  }
};
