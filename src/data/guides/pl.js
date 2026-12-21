// Polskie strony poradnikowe/porównawcze, 2026-12-21. Napisane pod polską
// intencję wyszukiwania, nie tłumaczone słowo w słowo.
module.exports = {
  convert: {
    title: 'Jak przekonwertować PNG na SVG: ustawienia bez poszarpanych krawędzi',
    desc: 'Konwersja PNG na SVG krok po kroku: właściwy preset, liczba kolorów i wygładzenie dla logo, ikony i grafiki do plotera oraz błędy, które psują trasowanie.',
    h1: 'Jak przekonwertować PNG na SVG bez poszarpanego trasowania',
    lead: 'PNG to siatka pikseli, SVG to kształty. Konwersja oznacza trasowanie tych pikseli na ścieżki, a ustawienia decydują, czy wynikiem będzie czyste logo, czy tysiąc chwiejnych plam. Ten poradnik prowadzi przez kolejne decyzje po kolei.',
    crumb: 'Jak przekonwertować PNG na SVG',
    cta: { label: 'Otwórz darmowy konwerter PNG na SVG', path: '/' },
    sections: [
      { h: 'Zanim zaczniesz: czy Twój PNG da się trasować?', p: [
        'Płaska grafika trasuje się dobrze: logo, ikony, clipart, podpisy i diagramy w kilku solidnych kolorach. Fotografie i miękkie gradienty trasują się źle, bo plik wektorowy przechowuje tylko płaskie obszary koloru – gradient nieba zamienia się w widoczne pasy. Jeśli obraz jest zdjęciem i ma pozostać fotograficzny, zostaw PNG.',
        'Zacznij od największej wersji, jaką masz. Logo o szerokości 2000 px daje traserowi czyste krawędzie do podążania; to samo logo w 200 px zmusza go do zgadywania, gdzie były krzywe, a zgadywanie widać jako guzki. Jeśli PNG ma białe pudełko wokół grafiki, użyj wersji z przezroczystością, jeśli istnieje – inaczej tło też zostanie strasowane jako kształt.',
      ] },
      { h: 'Pięć kroków', list: [
        'Upuść PNG na konwerter (albo wklej przez Ctrl+V). Nic nie jest wysyłane; trasowanie działa w Twojej przeglądarce.',
        'Wybierz preset pasujący do grafiki: Logo dla płaskich znaków, Ilustracja dla kreskówek, Rysunek liniowy dla szkiców i podpisów, Zdjęcie dla posteryzowanej grafiki fotograficznej.',
        'Ustaw liczbę kolorów na liczbę płaskich kolorów faktycznie obecnych w obrazie. Dwukolorowe logo strasowane w 24 kolorach zyskuje warstwy szumu; kreskówka strasowana w 4 traci cieniowanie.',
        'Reguluj wygładzenie, aż narożniki będą wyglądać dobrze: niższe trzyma narożniki ostre, wyższe zaokrągla pikselowe schodki. Zmieniaj jeden suwak naraz i obserwuj podgląd na żywo.',
        'Porównaj przy powiększeniu 200–400% uchwytem przeciągania, sprawdź liczbę węzłów i rozmiar pliku, a potem pobierz SVG albo skopiuj jego kod.',
      ] },
      { h: 'Ustawienia według typu obrazu', p: [
        'Te punkty startowe pochodzą z presetów konwertera. Traktuj je jako pierwsze przybliżenie, a potem dostrajaj względem podglądu – właściwa liczba to ta, przy której krawędzie przestają się chwiać, a drobne detale przetrwają.',
      ], table: { cap: 'Zalecane ustawienia startowe według typu PNG', cols: ['Typ PNG', 'Preset', 'Kolory', 'Detal', 'Wygładzenie', 'Usuwanie plamek'], rows: [
        ['Logo', 'Logo', '4–8', '70%', '25–30%', '12 px²'],
        ['Ikona', 'Logo', '3–6', '70%', '20%', '12 px²'],
        ['Płaska ilustracja', 'Ilustracja', '12–20', '75%', '45%', '8 px²'],
        ['Rysunek liniowy / szkic', 'Rysunek liniowy (Mono)', '2 (tusz)', '85%', '35%', '4 px²'],
        ['Podpis', 'Mono, próg 160', '2 (tusz)', '85%', '55%', '3 px²'],
        ['Zeskanowany dokument', 'Mono + Odszumianie 1,5', '2 (tusz)', '85%', '40%', '40 px²'],
        ['Fotografia', 'Zdjęcie', '32–48', '55%', '60%', '24 px²'],
      ] } },
      { h: 'Cztery błędy, które psują trasowanie', list: [
        'Za dużo kolorów. Wygładzone krawędzie zawierają odcienie pośrednie; prośba o 64 kolory zamienia je w warstwy halo wokół każdego kształtu. Dopasuj zamiast tego prawdziwą paletę.',
        'Wygładzanie wszystkiego. Wysokie wygładzenie topi ostre narożniki logo i cienkie kreski liter. Logo zwykle chce 20–30%, nie 80%.',
        'Ignorowanie plamek. Kurz, szum w stylu JPEG i ziarnistość papieru stają się setkami drobnych ścieżek, które nadmuchują plik i psują pracę ploterów tnących. Podnoś „Usuwanie plamek”, aż znikną, a potem przestań – za daleko, a kropki i przecinki w literach też znikną.',
        'Trasowanie maleńkiego źródła. Powiększanie favikony 64 px nie wymyśli detali. Spodziewaj się miękkiego wyniku albo najpierw narysuj znak w większym rozmiarze.',
      ] },
      { h: 'Sprawdź wynik przed pobraniem', p: [
        'Przybliż i obejrzyj trzy miejsca: narożniki (ostre tam, gdzie oryginał jest ostry), krzywe (gładkie, nie fasetowane) i otwory (wnętrze liter takich jak O, A i e powinno być puste, nie wypełnione). Potem rzuć okiem na liczby: logo, które potrzebuje tylko kilkuset węzłów, a pokazuje kilka tysięcy, jest przetrasowane – obniż detal albo liczbę kolorów i trasuj jeszcze raz.',
        'Na koniec otwórz pobrany SVG raz w narzędziu, którego faktycznie będziesz używać – Figma, Illustrator, Inkscape, Cricut Design Space albo Twoja strona. To tam wychodzi zły rozmiar albo ukryty prostokąt tła, nie w podglądzie.',
      ] },
      { h: 'Kiedy nie konwertować', p: [
        'Zostaw PNG dla fotografii, zrzutów ekranu z drobnym tekstem i obrazów, których gradienty są sednem. Konwertuj, gdy grafika jest płaska i potrzebujesz jej większej, ostrzejszej, edytowalnej według koloru albo wycinanej przez maszynę. Jeśli nie wiesz, jakiego formatu potrzebuje Twój projekt, porównanie PNG i SVG poniżej prowadzi przez tę decyzję.',
      ] },
    ],
    faq: [
      ['Czy konwersja PNG na SVG poprawia jakość?', 'Nie dodaje detali, których nigdy nie było, ale usuwa pikselację: strasowane kształty skalują się do dowolnego rozmiaru bez rozmycia. Czysty, duży PNG daje czysty SVG; maleńki, rozmyty PNG daje gładki, ale uproszczony.'],
      ['Dlaczego mój SVG jest większy niż PNG?', 'Fotografie i gradienty potrzebują wielu kształtów, co może przeważyć dobrze skompresowany PNG. Zmniejsz liczbę kolorów, obniż detal, podnieś „Usuwanie plamek” albo zaakceptuj, że ten obraz powinien zostać PNG.'],
      ['Czy tekst w moim PNG pozostanie edytowalny?', 'Nie. Litery są trasowane jako kontury, więc skalują się idealnie, ale nie są żywym tekstem. Przepisz ważny tekst w narzędziu projektowym, jeśli będziesz musiał go później edytować.'],
      ['Czy mogę przekonwertować PNG z przezroczystym tłem?', 'Tak. Przezroczyste piksele nigdy nie stają się kształtami, więc SVG zachowuje prześwitujące tło. Dla białego tła włącz w konwerterze „Usuń tło”.'],
      ['Czy to jest darmowe i czy mój plik jest wysyłany?', 'Konwerter jest darmowy, bez rejestracji i bez znaku wodnego, a PNG jest trasowany w całości w Twojej przeglądarce – plik nigdy nie dociera na serwer.'],
    ],
    related: [
      ['PNG czy SVG: którego formatu potrzebujesz?', '/compare/png-vs-svg/'],
      ['Konwerter logo na SVG', '/logo-to-svg-converter/'],
      ['Konwerter obrazu z przezroczystością na SVG', '/transparent-image-to-svg-converter/'],
      ['Jak zmniejszyć liczbę węzłów SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  compare: {
    title: 'PNG czy SVG: różnica i który format wybrać do projektu',
    desc: 'PNG i SVG porównane uczciwie: skalowanie, rozmiar pliku, przezroczystość, edycja i druk. Zobacz, kiedy wygrywa każdy format i kiedy konwersja ma sens.',
    h1: 'PNG czy SVG: którego formatu naprawdę powinieneś używać?',
    lead: 'Żaden format nie jest „lepszy”. PNG przechowuje piksele i jest bezkonkurencyjny dla fotografii; SVG przechowuje kształty i jest bezkonkurencyjny dla logo, ikon i wszystkiego, co musi się skalować. Właściwy wybór zależy od tego, czym jest obraz i gdzie będzie żył.',
    crumb: 'PNG czy SVG',
    cta: { label: 'Przekonwertuj PNG na SVG za darmo', path: '/' },
    sections: [
      { h: 'Różnica w jednym zdaniu', p: [
        'PNG to siatka kolorowych pikseli o stałym rozmiarze: powiększ ją, a piksele rozciągną się w rozmycie. SVG to lista matematycznych kształtów – linii, krzywych i wypełnień – które przeglądarka albo drukarka rysuje od nowa w dowolnym rozmiarze, o jaki poprosisz, więc jest ostry przy 16 px i w rozmiarze billboardu z tego samego pliku.',
      ] },
      { h: 'Obok siebie', table: { cap: 'PNG i SVG porównane pod kątem rzeczy, które decydują o prawdziwych projektach', cols: ['Cecha', 'PNG (rastrowy)', 'SVG (wektorowy)'], rows: [
        ['Skalowanie', 'Rozmywa się albo pikseluje przy powiększeniu', 'Skaluje się do dowolnego rozmiaru bez strat'],
        ['Rozmiar pliku', 'Rośnie z liczbą pikseli i detalem', 'Rośnie ze złożonością kształtów; maleńki dla płaskiej grafiki'],
        ['Fotografie', 'Doskonały – miliony kolorów, gładkie gradienty', 'Słaby – gradienty stają się płaskimi pasami'],
        ['Logo i ikony', 'Potrzebuje nowego eksportu dla każdego rozmiaru', 'Jeden plik na każdy rozmiar, często kilka KB'],
        ['Przezroczystość', 'Tak, kanał alfa', 'Tak, pusta przestrzeń jest po prostu przezroczysta'],
        ['Edycja', 'Edytuj piksele w edytorze rastrowym', 'Edytuj kształty i kolory w Figmie, Illustratorze, Inkscape'],
        ['Stylowanie CSS', 'Niemożliwe', 'Możliwe, gdy SVG jest osadzony w stronie'],
        ['Animacja', 'Tylko jako APNG albo sekwencje klatek', 'Kształty można animować CSS-em albo JavaScriptem'],
        ['Plotery tnące', 'Ostrze nie ma ścieżki, za którą mogłoby podążać', 'Zamknięte ścieżki to dokładnie to, co wycinają Cricut i lasery'],
        ['Druk i oznakowanie', 'Potrzebuje oryginału w wysokiej rozdzielczości', 'Niezależny od rozdzielczości przy każdym rozmiarze druku'],
      ] } },
      { h: 'Kiedy wygrywa PNG', list: [
        'Fotografie i grafika fotopodobna z gradientami, cieniami i fakturą.',
        'Zrzuty ekranu i obrazy z drobnym tekstem, który musi pozostać dokładny co do piksela.',
        'Wszędzie tam, gdzie SVG nie jest akceptowany: wiele platform społecznościowych, klientów poczty i starszego oprogramowania nadal chce PNG albo JPG.',
        'Złożone obrazy, w których trasowanie SVG byłoby większe niż PNG, z którego powstało.',
      ] },
      { h: 'Kiedy wygrywa SVG', list: [
        'Logo, ikony, ilustracje i diagramy – wszystko płaskie, co występuje w kilku rozmiarach.',
        'Strony internetowe: jeden mały plik, ostry na ekranach retina, możliwy do przekolorowania CSS-em.',
        'Druk, oznakowanie, merch i haft, gdzie ta sama grafika jest produkowana w wielu rozmiarach.',
        'Cięcie i grawerowanie: maszyny Cricut, Silhouette, laserowe i foliowe potrzebują ścieżek wektorowych.',
      ] },
      { h: 'Mit rozmiaru pliku', p: [
        '„SVG jest zawsze mniejszy” jest prawdą tylko dla płaskiej grafiki. Proste logo może mieć 3 KB jako SVG i 80 KB jako duży PNG. Strasuj jednak fotografię, a SVG może osiągnąć megabajty drobnych ścieżek, podczas gdy PNG zostaje przy kilkuset kilobajtach. Decyduje złożoność: kształty są tanie, piksele są tanie – wygrywa to, czego Twój obraz ma mniej.',
      ] },
      { h: 'Szybka decyzja', list: [
        'Czy to zdjęcie albo pełne gradientów? Zostaw PNG (albo JPG/WebP).',
        'Czy to płaska grafika używana w więcej niż jednym rozmiarze? Użyj SVG.',
        'Czy maszyna musi to wyciąć albo wygrawerować? SVG, bez dyskusji.',
        'Masz tylko PNG płaskiej grafiki? Przekonwertuj go – trasowanie odbudowuje kształty, a poradnik poniżej pokazuje ustawienia, które trzymają je w czystości.',
      ] },
    ],
    faq: [
      ['Czy SVG ma lepszą jakość niż PNG?', 'Dla płaskiej grafiki tak w praktyce: nigdy się nie pikseluje. Dla fotografii PNG zachowuje detal, który trasowanie SVG spłaszczyłoby w pasy. Jakość zależy od obrazu, nie tylko od formatu.'],
      ['Czy mogę zamienić PNG w prawdziwy SVG?', 'Tak, przez trasowanie: konwerter znajduje każdy obszar koloru i rysuje go od nowa jako ścieżki wektorowe. Samo przemianowanie pliku .png na .svg nie działa – piksele nadal są w środku.'],
      ['Który jest mniejszy, PNG czy SVG?', 'Płaskie logo i ikony są zwykle znacznie mniejsze jako SVG. Fotografie i szczegółowe ilustracje są zwykle mniejsze jako PNG. Sprawdź oba rozmiary plików przed decyzją.'],
      ['Czy przeglądarki i telefony obsługują SVG?', 'Każda nowoczesna przeglądarka wyświetla SVG i jest to standard dla ikon i logo w sieci. Niektóre platformy społecznościowe i klienci poczty nadal go odrzucają – dla nich wyeksportuj PNG.'],
      ['Czy moje logo powinno być PNG czy SVG?', 'Trzymaj oryginał jako SVG, żeby skalował się od favikony po oznakowanie, i eksportuj kopie PNG w rozmiarach, o które proszą konkretne platformy.'],
    ],
    related: [
      ['Jak przekonwertować PNG na SVG', '/guides/how-to-convert-png-to-svg/'],
      ['Konwerter rastrowy na wektorowy', '/raster-to-vector-converter/'],
      ['Konwerter SVG na PNG', '/svg-to-png-converter/'],
      ['Jak zmniejszyć liczbę węzłów SVG', '/guides/how-to-reduce-svg-nodes/'],
    ],
  },
  nodes: {
    title: 'Jak zmniejszyć liczbę węzłów SVG bez psucia kształtu',
    desc: 'Zbyt wiele węzłów sprawia, że SVG są wolne, ogromne i niemożliwe do wycięcia. Pięć sposobów na zmniejszenie liczby węzłów SVG i sprawdzenie, czy nic się nie zepsuło.',
    h1: 'Jak zmniejszyć liczbę węzłów SVG bez psucia kształtu',
    lead: 'Każdy punkt na ścieżce to węzeł. Czyste logo potrzebuje kilkuset; niedbałe trasowanie może dać dziesiątki tysięcy, a plik staje się wolny w renderowaniu, bolesny w edycji i odrzucany przez oprogramowanie tnące. Oto jak bezpiecznie obniżyć tę liczbę.',
    crumb: 'Jak zmniejszyć liczbę węzłów SVG',
    cta: { label: 'Otwórz optymalizator SVG', path: '/svg-optimizer/' },
    sections: [
      { h: 'Dlaczego liczba węzłów ma znaczenie', p: [
        'Węzły to punkty kotwiczące, z których zbudowana jest ścieżka. Przeglądarki muszą obliczyć każdy z nich przy każdym renderowaniu, edytory zwalniają przy ich zaznaczaniu, a Cricut Design Space odrzuca SVG z więcej niż około 5000 ścieżek. Rozmiar pliku podąża za tą samą krzywą: każdy węzeł to liczby w pliku, więc połowa węzłów to z grubsza połowa danych ścieżek.',
        'Celem nie jest najmniejsza możliwa liczba. Usuniesz za dużo, a krzywe staną się fasetowane, narożniki się zaokrąglą i cienkie detale się zapadną. Celem jest najmniejsza liczba węzłów, która nadal wygląda identycznie w rozmiarze, w jakim grafika będzie używana.',
      ] },
      { h: 'Najpierw dowiedz się, gdzie są węzły', p: [
        'Otwórz plik w przeglądarce albo edytorze SVG i sprawdź sumy: ścieżki, węzły i rozmiar pliku. Jedna ścieżka z 20 000 węzłów wskazuje na przetrasowanie. Setki drobnych ścieżek wskazują na szum plamek. Długie liczby dziesiętne wszędzie wskazują na nadmierną precyzję. Każda przyczyna ma inną naprawę, więc diagnozuj, zanim zoptymalizujesz.',
      ] },
      { h: 'Pięć sposobów na zmniejszenie liczby węzłów, po kolei', list: [
        'Przetrasuj z mniejszą liczbą kolorów i niższym detalem. To największa dźwignia dla trasowanej grafiki: każda warstwa koloru i każdy krok detalu dodaje ścieżki. Logo strasowane w 8 kolorach zamiast 32 często traci większość węzłów bez widocznej zmiany.',
        'Podnieś „Usuwanie plamek” i wygładzenie podczas trasowania. Kurz i frędzle wygładzania krawędzi stają się drobnymi ścieżkami; usuwanie ich przy trasowaniu jest czystsze niż kasowanie ich potem.',
        'Uprość istniejące ścieżki. Upraszczanie ścieżek (w Inkscape, Illustratorze albo optymalizatorze) usuwa węzły, które ledwo zmieniają krzywą. Pracuj na kopii i porównuj przy powiększeniu 200%.',
        'Zaokrąglij precyzję liczb. Współrzędne takie jak 123,456789 nie mają widocznego znaczenia; dwa miejsca po przecinku wystarczają na ekran i większość druku. To zmniejsza plik bez usuwania ani jednego węzła.',
        'Usuń to, czego nikt nie widzi: ukryte warstwy, puste grupy, metadane edytora i kształty całkowicie przykryte innymi. Łączenie ścieżek o tym samym wypełnieniu też zmniejsza narzut.',
      ] },
      { h: 'Optymalizator, kompresor czy minifier?', table: { cap: 'Które narzędzie czyszczące co robi z Twoim SVG', cols: ['Narzędzie', 'Usuwa węzły?', 'Zaokrągla liczby?', 'Najlepsze do'], rows: [
        ['Optymalizator SVG', 'Pośrednio, przez czyszczenie', 'Tak, bezpiecznie', 'Codziennego czyszczenia, które zostawia grafikę identyczną'],
        ['Kompresor SVG', 'Agresywnie, z utratą precyzji', 'Tak, mocno', 'Najmniejszego możliwego pliku do sieci'],
        ['Minifier SVG', 'Nie', 'Opcjonalnie', 'Bezstratnego usuwania białych znaków i komentarzy'],
        ['Ponowne trasowanie obrazu źródłowego', 'Tak, u źródła', 'Nie dotyczy', 'Trasowań, które od początku były przetrasowane'],
      ] } },
      { h: 'Sprawdź, czy niczego nie zepsułeś', p: [
        'Porównaj przed i po obok siebie w największym rozmiarze, w jakim grafika będzie używana, a potem jeszcze raz przybliżając najciaśniejszą krzywą i najcieńszą linię. Sprawdź otwory w literach, ostre narożniki i każde miejsce, gdzie spotykają się dwa kształty. Jeśli ma być wycinana, potwierdź, że ścieżki nadal są zamknięte, a liczba ścieżek mieści się w limicie oprogramowania maszyny, zanim zmarnujesz materiał.',
      ] },
    ],
    faq: [
      ['Ile węzłów powinien mieć SVG?', 'Proste logo: kilkaset. Szczegółowa ilustracja: kilka tysięcy. Dziesiątki tysięcy zwykle oznaczają, że ustawienia trasowania były zbyt szczegółowe dla grafiki.'],
      ['Czy zmniejszanie liczby węzłów obniża jakość?', 'Tylko poza punktem, w którym usunięte węzły kształtowały krzywą. Zrobione ostrożnie, grafika wygląda identycznie w normalnych rozmiarach – zawsze porównuj w przybliżeniu, zanim nadpiszesz oryginał.'],
      ['Dlaczego Cricut odrzuca mój SVG?', 'Design Space ma limit ścieżek (około 5000 ścieżek) i ma problem z bardzo złożonymi plikami. Przetrasuj z mniejszą liczbą kolorów i wyższym usuwaniem plamek albo uprość ścieżki, a potem wgraj jeszcze raz.'],
      ['Czy mniej węzłów to zawsze mniejszy plik?', 'Prawie zawsze, bo każdy węzeł to tekst współrzędnych w pliku. Zaokrąglanie precyzji liczb zmniejsza plik jeszcze bardziej bez dotykania kształtu.'],
      ['Czy mogę zmniejszyć liczbę węzłów bez oryginalnego obrazu?', 'Tak. Upraszczanie ścieżek i zaokrąglanie precyzji działają na samym SVG. Ponowne trasowanie potrzebuje obrazu źródłowego, ale zwykle daje najczystszy wynik.'],
    ],
    related: [
      ['Optymalizator SVG', '/svg-optimizer/'],
      ['Kompresor SVG', '/svg-compressor/'],
      ['Jak przekonwertować PNG na SVG', '/guides/how-to-convert-png-to-svg/'],
      ['PNG czy SVG', '/compare/png-vs-svg/'],
    ],
  },
};
