/* ==========================================================================
   Re:QUIZ — Test wiedzy Re:Zero (300 pytań tekstowych: Fabuła, Cytaty, Lore)
   ========================================================================== */

(() => {
  "use strict";

  // =========================================================================
  // KONFIGURACJA LINKÓW I PAMIĘCI
  // =========================================================================
  const SITE_LINKS = {
    main: "https://niekapi.github.io/Re-Counter/",
    rankings: "https://niekapi.github.io/Re-list/",
    quiz: "https://niekapi.github.io/Re-quiz/",
    cut: "https://niekapi.github.io/Re-cut/",
    if: "https://niekapi.github.io/Re-iF/",
    dle: "https://niekapi.github.io/Re-DLE/"
  };

  const STORAGE_KEYS = {
    stats: "requiz_stats_v2",
    audioVol: "recounter_audio_vol_v1",
    audioPaused: "recounter_audio_paused_v1",
    audioTrack: "recounter_audio_track_v1",
    audioTime: "recounter_audio_time_v1",
    audioTs: "recounter_audio_ts_v1"
  };

  const PLAYLIST = [
    { file: "assets/audio/Memento.mp3", title: "Memento", subtitle: "nonoc · Re:Zero S2 ED1" },
    { file: "assets/audio/Greatest_Battle.mp3", title: "Takt of Heroes", subtitle: "Re:Zero Battle OST" },
    { file: "assets/audio/Reweave.mp3", title: "Reweave", subtitle: "Konomi Suzuki · Re:Zero S3 OP" },
    { file: "assets/audio/NOX_LUX.mp3", title: "NOX LUX", subtitle: "MYTH & ROID · Re:Zero S3 ED" },
    { file: "assets/audio/Rondo_of_Love_and_Darkness.mp3", title: "Rondo of Love & Darkness", subtitle: "Kenichiro Suehiro · Re:Zero S1 OST" }
  ];

  // =========================================================================
  // BAZA 300 PYTAŃ TEKSTOWYCH (S1: 95, S2: 85, S3: 65, S4: 55)
  // Kategorie: "plot" (Fabuła), "quote" (Cytaty), "lore" (Świat & Magia)
  // Poziomy trudności: "easy" (Łatwe), "medium" (Średnie), "hard" (Trudne)
  // =========================================================================
  const QUESTIONS = [
    // =======================================================================
    // SEZON 1 — FABUŁA (40)
    // =======================================================================
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jakim fałszywym imieniem przedstawiła się Emilia Subaru podczas pierwszego spotkania w stolicy?",
      options: ["Satella", "Theresia", "Priscilla", "Beatrice"],
      answer: 0,
      hint: "Użyła imienia najbardziej znienawidzonej istoty w całym świecie, żeby zniechęcić obcego chłopaka.",
      explain: "Emilia przedstawiła się jako Satella, czyli Wiedźma Zazdrości, licząc na to, że przestraszy Subaru i nie wciągnie go w swoje kłopoty."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Co Subaru kupił w sklepie spożywczym w Japonii tuż przed przeniesieniem do innego świata?",
      options: ["Zupkę błyskawiczną i paczkę chrupek kukurydzianych", "Zestaw onigiri i puszkę gorącej kawy", "Tomik mangi oraz kanapkę z pastą jajeczną", "Pudełko bento i butelkę zielonej herbaty"],
      answer: 0,
      hint: "Niósł reklamówkę z przekąskami, które później próbował nawet pokazać handlarzowi owoców.",
      explain: "Tuż przed przeniesieniem Subaru wyszedł wieczorem z konbini z reklamówką zawierającą kubek ramenu instant oraz chrupki kukurydziane."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jakie owoce sprzedawał uliczny handlarz Kadomon, przy którego straganie wielokrotnie odradzał się Subaru w 1. odcinku?",
      options: ["Jabłka zwane ringa", "Gruszki z Kararagi", "Pomarańcze z Luguniki", "Winogrona z okolic Arlam"],
      answer: 0,
      hint: "Subaru dziwił się, że wyglądają zupełnie jak znane mu owoce, ale mają lekko zmienioną nazwę.",
      explain: "Kadomon sprzedawał jabłka nazywane w tym świecie „ringa” (w angielskim przekładzie „appas”) — to przy jego straganie znajdował się pierwszy punkt zapisu Subaru."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jak nazywa się młoda złodziejka ze slumsów stolicy, która ukradła insygnium Emilii w 1. odcinku?",
      options: ["Felt", "Petra", "Mimi", "Rem"],
      answer: 0,
      hint: "Mieszkała pod opieką olbrzyma Roma i nie znosiła szlachty ze stolicy.",
      explain: "Felt uciekła z klejnotem Emilii do magazynu łupów starego Roma, uruchamiając cały pierwszy wątek fabularny, a później sama została piątą kandydatką do tronu."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Kto uratował Subaru przed trzema zbirami w zaułku podczas jego pierwszej pętli w 1. odcinku?",
      options: ["Emilia wraz z Puckiem", "Reinhard van Astrea", "Julius Juukulius", "Wilhelm van Astrea"],
      answer: 0,
      hint: "To właśnie wtedy Subaru pierwszy raz zobaczył srebrnowłosą półelfkę i jej magię lodu.",
      explain: "Emilia wkroczyła do zaułka w poszukiwaniu skradzionego insygnium i z pomocą Pucka przegoniła oprychów, po czym Subaru postanowił jej pomóc."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Kto zjawił się w ostatniej chwili w magazynie łupów i ocalił Subaru oraz Emilię przed Elsą w czwartej pętli?",
      options: ["Reinhard van Astrea", "Roswaal L. Mathers", "Julius Juukulius", "Crusch Karsten"],
      answer: 0,
      hint: "Subaru wcześniej poprosił go o pomoc na ulicy i przekazał mu wiadomość o zagrożeniu.",
      explain: "Reinhard przybył do magazynu łupów w krytycznym momencie i jednym potężnym cięciem zmusił Elsę Granhiert do ucieczki."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jaką nagrodę wybrał Subaru od Roswaala w 4. odcinku za pomoc Emilii w odzyskaniu insygnium?",
      options: ["Posadę lokaja w posiadłości Roswaala", "Sakiewkę świętych złotych monet i powóz", "Prywatne szkolenie szermiercze u Reinharda", "Dostęp do zbiorów Zakazanej Biblioteki"],
      answer: 0,
      hint: "Nie chciał pieniędzy — zależało mu na dachu nad głową i możliwości zostania blisko Emilii.",
      explain: "Subaru poprosił o zatrudnienie jako służący w rezydencji Roswaala, gdzie trafił pod skrzydła bliźniaczek Ram i Rem."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Która z bliźniaczek w posiadłości Roswaala ma niebieskie włosy i świetnie radzi sobie w pracach domowych?",
      options: ["Rem, młodsza z bliźniaczek", "Ram, starsza z bliźniaczek", "Rem, starsza z bliźniaczek", "Ram, młodsza z bliźniaczek"],
      answer: 0,
      hint: "Jej starsza siostra ma różowe włosy i najczęściej zrzuca na nią gotowanie oraz sprzątanie.",
      explain: "Niebieskowłosa Rem jest młodszą bliźniaczką i wzorową pokojówką, podczas gdy starsza, różowowłosa Ram zajmuje się głównie obsługą Roswaala."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "W jakich okolicznościach Subaru po raz pierwszy trafił do Zakazanej Biblioteki Beatrice?",
      options: ["Szukał łazienki i otworzył losowe drzwi na korytarzu", "Został tam wysłany przez Rem po stare księgi", "Poszedł za Puckiem w głąb wschodniego skrzydła", "Schował się za pierwszymi drzwiami przed Roswaalem"],
      answer: 0,
      hint: "Korytarze rezydencji kryją przestrzenną pułapkę, która potrafi spłatać figla nowemu służącemu.",
      explain: "Subaru chciał po prostu znaleźć toaletę, lecz przez magię przestrzeni Beatrice za każdym razem otwierał drzwi prosto do jej biblioteki."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jak nazywa się wioska położona w pobliżu posiadłości Roswaala, którą Subaru odwiedzał razem z Rem?",
      options: ["Arlam", "Lugunica", "Kararagi", "Lifaus"],
      answer: 0,
      hint: "Mieszkały tam dzieci, z którymi Subaru ćwiczył poranną gimnastykę, w tym mała Petra.",
      explain: "Wioska Arlam leży w domenach margrabiego Roswaala — to tam Subaru zakupił zapasy z Rem i tam zaczęła się sprawa klątwy Mabeastów."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Kogo Subaru zaprosił na pierwszą randkę do wioski w 5. odcinku, składając obietnicę, której w tamtej pętli nie zdążył spełnić?",
      options: ["Emilię", "Rem", "Ram", "Beatrice"],
      answer: 0,
      hint: "Obiecali sobie, że następnego ranka pójdą wspólnie na spacer, ale Subaru nie obudził się żywy.",
      explain: "Subaru umówił się z Emilią na randkę w wiosce Arlam, lecz tej samej nocy zmarł we śnie wskutek klątwy Mabeasta."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Ile razy Subaru zginął w pierwszym wątku fabularnym w stolicy, zanim przeżył starcie w magazynie łupów?",
      options: ["3 razy", "2 razy", "4 razy", "5 razy"],
      answer: 0,
      hint: "Dwa pierwsze zgony nastąpiły w magazynie łupów, a trzeci w ciemnym zaułku.",
      explain: "Subaru zginął dokładnie 3 razy: dwukrotnie z ręki Elsy w magazynie łupów i raz zadźgany w zaułku przez zbirów. Dopiero czwarta pętla zakończyła się ocaleniem dzięki Reinhardowi."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Skąd wzięła się śmiertelna klątwa, przez którą Subaru umierał we śnie w posiadłości Roswaala?",
      options: ["Z ugryzienia małego szczeniaka w wiosce Arlam", "Z zatrutej herbaty podanej w jadalni rezydencji", "Z dotknięcia księgi w Zakazanej Bibliotece", "Z uszkodzonego kryształu z maną w jego pokoju"],
      answer: 0,
      hint: "Pozornie niewinny incydent zdarzył się podczas zakupów z Rem poza posiadłością.",
      explain: "Mały szczeniak w wiosce Arlam był zakamuflowanym Mabeastem (Ulgarmem), który ukąszeniem nałożył na Subaru śmiertelną klątwę."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Rem była początkowo tak podejrzliwa i wrogo nastawiona do Subaru w posiadłości Roswaala?",
      options: ["Wyczuwała od niego silny zapach Wiedźmy kojarzony z Kultem", "Podejrzewała, że współpracuje ze złodziejami ze stolicy", "Zauważyła, że potajemnie czytał prywatne listy Roswaala", "Beatrice ostrzegła ją przed dziwną energią jego Bramy"],
      answer: 0,
      hint: "Po każdym kolejnym Powrocie przez Śmierć ta niewidzialna cecha Subaru stawała się jeszcze wyraźniejsza.",
      explain: "Kult Wiedźmy zniszczył wioskę oni i pozbawił Ram rogu, dlatego Rem wyczuwająca zapach Wiedźmy od Subaru uznała go za szpiega Kultu."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Jak zginął Subaru pod koniec swojej drugiej pętli w posiadłości Roswaala?",
      options: ["Osłabiony klątwą został zabity na korytarzu przez Rem", "Zmarł samotnie we śnie po wypiciu lekarstwa Beatrice", "Został zaatakowany w lesie przez watahę Mabeastów", "Spadł z tarasu rezydencji podczas ucieczki przed Ram"],
      answer: 0,
      hint: "Tym razem postanowił nie spać i wyszedł ze swojego pokoju, słysząc w ciemności szczęk łańcucha.",
      explain: "Gdy osłabiony klątwą Subaru wyczołgał się na korytarz w poszukiwaniu pomocy, Rem zaatakowała go morgensternem i zabiła jako rzekomego szpiega Kultu."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Subaru rzucił się z klifu w 7. odcinku 1. sezonu?",
      options: ["Chciał cofnąć czas, by ocalić Rem oraz całą posiadłość", "Stracił równowagę, uciekając przed wściekłą Ram w lesie", "Został zepchnięty przez zaklęcie wiatru rzucone przez Roswaala", "Próbował uciec przed watahą Ulgarmów otaczającą urwisko"],
      answer: 0,
      hint: "Chwilę wcześniej Beatrice chroniła go przed Ram, która obwiniała go o śmierć siostry.",
      explain: "Subaru świadomie poświęcił życie, aby wrócić do punktu zapisu i ocalić Rem oraz wszystkich mieszkańców posiadłości zamiast uciekać."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru zwabił na siebie stado Ulgarmów w lesie za wioską Arlam, by ocalić Rem i dzieci?",
      options: ["Wzmocnił swój zapach Wiedźmy, próbując wyjawić tajemnicę RBD", "Rozpalił ognisko z magicznych kamieni na polanie", "Rzucił zaklęcie Shamac, by oślepić przywódcę watahy", "Rozlał wokół siebie flakonik z silnym eliksirem many"],
      answer: 0,
      hint: "Zaryzykował natychmiastową karę za złamanie tabu, wiedząc, jak reagują na to potwory.",
      explain: "Subaru celowo wypowiedział zakazane słowa o Powrocie przez Śmierć, aby wzmożony zapach Wiedźmy ściągnął na niego wszystkie Mabeasty w lesie."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Kto zjawił się z nieba w 11. odcinku i jednym atakiem zmiótł wielkiego przywódcę stada Ulgarmów?",
      options: ["Roswaal L. Mathers", "Reinhard van Astrea", "Puck w pełnej formie", "Wilhelm van Astrea"],
      answer: 0,
      hint: "Wrócił ze swojej podróży dokładnie wtedy, gdy wyczerpany Subaru ledwo trzymał się na nogach.",
      explain: "Roswaal z lekkością unicestwił potężnego bossa Ulgarmów potężną magią ognia, kończąc nocną walkę w lesie Arlam."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru dostał się do sali tronowej na ceremonię Wyboru Królewskiego mimo sprzeciwu Emilii?",
      options: ["Priscilla Barielle zabrała go dla rozrywki jako swojego tragarza", "Przekupił pałacowych strażników japońskim telefonem", "Wkradł się do zamku w stroju służącego domu Karstenów", "Felix Argyle wprowadził go bocznym wejściem dla medyków"],
      answer: 0,
      hint: "Zanim zaprosiła go do powozu, kazała mu kupić dla siebie owoc na ulicy.",
      explain: "Priscilla uznała zuchwałość Subaru za zabawną i wprowadziła go prosto na ceremonię w pałacu jako swojego pomocnika."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Który rycerz stoczył z Subaru brutalny pojedynek na drewniane miecze po ceremonii Wyboru Królewskiego?",
      options: ["Julius Juukulius", "Reinhard van Astrea", "Wilhelm van Astrea", "Marcos Gildark"],
      answer: 0,
      hint: "Służy w obozie Anastazji Hoshin i słynie jako wzór rycerskiej etykiety.",
      explain: "Julius boleśnie pokonał Subaru na arenie, w rzeczywistości ratując go przed znacznie gorszą zemstą znieważonych rycerzy zakonu."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego w 16. odcinku żadna z kandydatek w stolicy nie chciała wysłać wojska na pomoc posiadłości Roswaala?",
      options: ["Subaru kierował się emocjami i nie oferował nic w zamian", "Królewski dekret zakazywał wyprowadzania wojsk ze stolicy", "Rada Mędrców nałożyła blokadę na ziemie rodu Mathersów", "Wszystkie obozy przygotowywały się do wojny z sąsiednim krajem"],
      answer: 0,
      hint: "Crusch i Anastazja wprost wytknęły mu, że zamiast negocjować, miota się z żądzą zemsty.",
      explain: "Subaru przychodził do kandydatek bez żadnych konkretnych atutów i w furii — dopiero gdy opanował emocje i zaoferował informacje o Wielorybie oraz koncesję na kamienie, zdobył sojusz."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru nakłonił kupca Otto Suwena do natychmiastowej jazdy powozem w stronę posiadłości Roswaala?",
      options: ["Wykupił jego niesprzedany zapas oleju i opłacił podróż", "Zagroził mu ujawnieniem długów przed gildią kupiecką", "Obiecał mu stały kontrakt handlowy z obozem Crusch", "Pomógł mu wyleczyć rannego smoka ziemnego u Felixa"],
      answer: 0,
      hint: "Otto siedział załamany w karczmie, narzekając, że zbankrutuje przez zalegający ładunek.",
      explain: "Subaru wykorzystał sytuację zdesperowanego kupca i odkupił cały jego ładunek oleju, zyskując szybki transport na trakt prowadzący ku rezydencji."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Kogo Wilhelm van Astrea pomścił, zadając śmiertelny cios Białemu Wielorybowi?",
      options: ["Swoją żonę Theresię van Astrea", "Swoją panią Crusch Karsten", "Swojego syna Heinkela Astrea", "Swojego mistrza miecza z młodości"],
      answer: 0,
      hint: "Poprzednia Święta Miecza zginęła czternaście lat wcześniej podczas nieudanej wyprawy.",
      explain: "Theresia zginęła w dawnej ekspedycji na Białego Wieloryba, a Wilhelm przez 14 lat żył pragnieniem pomszczenia jej śmierci."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób połączone siły Crusch, Anastazji i Subaru unieruchomiły Białego Wieloryba przed finałowym ciosem?",
      options: ["Zwalili na niego gigantyczne Drzewo Flügela", "Zamrozili jego płetwy zmasowaną magią lodu", "Spętali go stalowymi łańcuchami najemników", "Zwabili go w wąski wąwóz i zasypali skałami"],
      answer: 0,
      hint: "Wykorzystali ogromną przeszkodę stojącą od czterystu lat przy trakcie Lifaus.",
      explain: "Po podłożeniu ładunków i potężnych atakach w pień Wielkie Drzewo Flügela runęło wprost na Białego Wieloryba, przyszpilając go do ziemi."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Rem nie pojechała z Subaru na finałową walkę przeciwko Petelgeuse po pokonaniu Białego Wieloryba?",
      options: ["Odniosła ciężkie rany i wróciła z ranną Crusch do stolicy", "Została na polu bitwy, by pilnować zwłok Białego Wieloryba", "Wyruszyła przodem na smoku, by ostrzec mieszkańców Arlam", "Została w tyle, by odnaleźć zaginiony wóz kupiecki Otto"],
      answer: 0,
      hint: "Wyczerpana walką musiała wrócić z głównym konwojem rannych zamiast pędzić dalej na rezydencję.",
      explain: "Po brutalnej walce z Wielorybem ciężko ranna Rem została przydzielona do powrotnego konwoju rannych prowadzonego przez Crusch w stronę stolicy."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Co wydarzyło się z Subaru w 23. odcinku podczas zasadzki Kultu Wiedźmy w lesie?",
      options: ["Petelgeuse opętał jego ciało, a towarzysze musieli go zabić", "Został pochłonięty przez zabłąkaną mgłę Białego Wieloryba", "Zamarzł na śmierć po wybuchu ukrytej pułapki z kryształów", "Zginął w eksplozji powozu wiozącego dzieci z wioski Arlam"],
      answer: 0,
      hint: "Subaru sam błagał Juliusa i Felixa, żeby go powstrzymali, zanim skrzywdzi przyjaciół.",
      explain: "Subaru okazał się kompatybilnym naczyniem dla ducha Petelgeuse, dlatego błagał Felixa i Juliusa o miłosierną śmierć, zanim straci kontrolę."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Jakie zagrożenie Subaru odkrył ukryte w powozie ewakuującym Emilię i dzieci z wioski Arlam w finale 1. sezonu?",
      options: ["Skrzynię wybuchowych kamieni ognia podłożonych przez Kult", "Ostatniego z Palców Petelgeuse przebranego za woźnicę", "Uśpionego szczeniaka Mabeasta ukrytego pod ławką", "Przeklętą Ewangelię wysysającą manę z otoczenia"],
      answer: 0,
      hint: "Subaru musiał w ostatniej chwili zabrać ładunek i wyrzucić go w bezpieczne miejsce z pomocą Patrasche.",
      explain: "Kult ukrył w powozie niestabilne kamienie ognia, które Subaru wyrzucił z pomocą Patrasche prosto w gigantyczne zwłoki Białego Wieloryba, tłumiąc wybuch."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "W jakiej dokładnej kolejności zginął Subaru podczas pierwszych trzech pętli w 1. Arcu w stolicy?",
      options: ["Magazyn łupów z Emilią, magazyn łupów w negocjacjach, zaułek ze zbirami", "Zaułek ze zbirami, magazyn łupów z Emilią, magazyn łupów w negocjacjach", "Magazyn łupów z Emilią, zaułek ze zbirami, magazyn łupów w negocjacjach", "Magazyn łupów w negocjacjach, zaułek ze zbirami, magazyn łupów z Emilią"],
      answer: 0,
      hint: "W trzeciej pętli próbował całkowicie ominąć magazyn łupów, ale wpadł na trzech znajomych oprychów.",
      explain: "Pierwszy raz Subaru zginął z Emilią w magazynie łupów, drugi raz po samotnych negocjacjach z Felt, Romem i Elsą, a trzeci raz w zaułku od noża zbirów."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Ile świętych złotych monet Elsa zaproponowała Felt w magazynie łupów za skradzione insygnium Emilii?",
      options: ["20 świętych złotych monet", "10 świętych złotych monet", "30 świętych złotych monet", "50 świętych złotych monet"],
      answer: 0,
      hint: "Felt liczyła początkowo na połowę tej sumy, a Subaru próbował ją przebić swoim telefonem.",
      explain: "Elsa bez wahania wyłożyła na stół 20 świętych złotych monet — ogromną fortunę w najwyższej walucie Królestwa Luguniki."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Ile razy łącznie Subaru zginął w drugim Arcu rozgrywającym się w posiadłości Roswaala i wiosce Arlam?",
      options: ["4 razy", "3 razy", "5 razy", "6 razy"],
      answer: 0,
      hint: "Kolejno: we śnie od klątwy, na korytarzu, w lesie oraz po skoku z urwiska.",
      explain: "W 2. Arcu Subaru umarł 4 razy: z powodu klątwy we śnie, na korytarzu z ręki Rem, w lesie z rąk Rem i Ram oraz z własnej woli po skoku z klifu."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Kto faktycznie zadał Subaru ostateczny cios kończący jego cierpienia w lesie podczas trzeciej pętli w 2. Arcu?",
      options: ["Ram za pomocą magii wiatru", "Rem jednym uderzeniem morgensterna", "Roswaal zaklęciem ognia z dystansu", "Sfora Ulgarmów zwabiona zapachem krwi"],
      answer: 0,
      hint: "Zrobiła to z ukrycia między drzewami, nie mogąc patrzeć, jak młodsza siostra go torturuje.",
      explain: "Choć to Rem torturowała i przesłuchiwała Subaru w lesie, to Ram podcięła mu gardło zaklęciem wiatru, by skrócić jego męki."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Co zrobił przerażony Otto Suwen w 17. odcinku podczas ucieczki powozem przed Białym Wielorybem?",
      options: ["W panice po ryku bestii wypchnął Subaru z jadącego powozu", "Odciął uprząż smoka ziemnego i zbiegł w głąb lasu", "Zawrócił powóz na trakt w stronę posterunku straży", "Zrzucił beczki z olejem prosto pod nogi ścigającej bestii"],
      answer: 0,
      hint: "Chwilę później sam Otto zniknął w mgle Wieloryba, a Subaru został ranny na trakcie.",
      explain: "Ryk Białego Wieloryba wywołał u Otto atak szaleńczej paniki, przez co wypchnął Subaru z wozu — zanim w późniejszych pętlach stali się przyjaciółmi."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Co zszokowało Subaru w 17. odcinku, gdy zajrzał do listu wysłanego z posiadłości Roswaala po ataku Wieloryba?",
      options: ["Kartka była całkowicie pusta, bo mgła wymazała istnienie Rem", "List był podpisany imieniem Petelgeuse zamiast Emilii", "Treść listu głosiła, że rezydencja nigdy nie istniała", "Na papierze pozostała jedynie pieczęć rodu Karstenów"],
      answer: 0,
      hint: "List pisała osoba, o której pamiętał w tamtej chwili już wyłącznie sam Subaru.",
      explain: "Ponieważ Biały Wieloryb wymazał Rem z istnienia i pamięci świata, napisany przez nią wcześniej list zamienił się w czystą, niezapisaną kartkę."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego Emilia zginęła nagle na oczach Subaru w posiadłości Roswaala w 17. odcinku, jeszcze przed atakiem Kultu?",
      options: ["Subaru złamał tabu RBD i Cień Wiedźmy zmiażdżył jej serce", "Jeden z ukrytych Palców Kultu przebił ją Niewidzialną Ręką", "Jej Brama pękła wskutek przeciążenia maną po kłótni", "Zatruła się pułapką zostawioną przez zabójców w rezydencji"],
      answer: 0,
      hint: "Kiedy kara za wyjawienie sekretu nie powstrzymała Subaru, uderzyła w osobę, którą kochał najbardziej.",
      explain: "Zdeterminowany Subaru nie ugiął się przed bólem ściskającym jego serce i wypowiedział prawdę o Powrocie przez Śmierć, więc kara Wiedźmy natychmiast zabiła Emilię."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Subaru zdobył zaufanie przewodniczącego gildii kupieckiej, Russella Fellowa, przed polowaniem na Wieloryba?",
      options: ["Zaoferował swój telefon jako Meteor i prawa do złóż kamieni", "Przekazał mu w zastaw insygnium Emilii i gwarancję Roswaala", "Obiecał mu po koronacji zniesienie ceł z państwem Kararagi", "Ujawnił mu poufne raporty wywiadowcze z obozu Priscilli"],
      answer: 0,
      hint: "Dla mieszkańców Luguniki urządzenie robiące zdjęcia i grające muzykę było bezcennym, starożytnym artefaktem.",
      explain: "Russell Fellow był oczarowany japońskim telefonem Subaru oraz prawami do wydobycia magicznych kamieni w posiadłościach Mathersów, co przypieczętowało sojusz."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Subaru zwabił Białego Wieloryba dokładnie pod spadające Drzewo Flügela w 21. odcinku?",
      options: ["Wysoko w powietrzu wzmocnił swój zapach Wiedźmy, prowokując bestię", "Uruchomił głośny dzwonek telefonu zawieszonego w koronie drzewa", "Wystrzelił w niebo racę z magicznego kamienia ognia", "Wjechał na Patrasche na szczyt pnia z pochodnią w dłoni"],
      answer: 0,
      hint: "Rem wyrzuciła go w stronę chmur za pomocą słupa lodu, by znalazł się prosto przed pyskiem potwora.",
      explain: "Wystrzelony w powietrze przez Rem Subaru wywołał u siebie silny zapach Wiedźmy przez próbę złamania tabu RBD, zmuszając Wieloryba do pikowania prosto w pułapkę."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Co podczas negocjacji w 19. odcinku przekonało Crusch Karsten, że Subaru mówi prawdę o godzinie pojawienia się Wieloryba?",
      options: ["Jej Błogosławieństwo potwierdziło, że nie kłamie w żadnym słowie", "Zwiadowcy wysłani na trakt potwierdzili pojawienie się gęstej mgły", "Felix sprawdził tętno Subaru za pomocą magii wody i uznał je za spokojne", "Wilhelm rozpoznał w opisie Subaru dawny wzorzec ataków bestii"],
      answer: 0,
      hint: "Nie mogła pojąć, skąd chłopak ma taką wiedzę, ale jej wrodzona moc nie mogła się mylić.",
      explain: "Dzięki Błogosławieństwu Wskazania Wiatru Crusch widziała, że Subaru ani przez chwilę nie blefuje i jest absolutnie pewien czasu pojawienia się bestii."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Julius Juukulius zdołał widzieć i przecinać Niewidzialne Ręce Petelgeuse podczas wspólnej walki?",
      options: ["Połączył swoje zmysły ze wzrokiem Subaru zaklęciem Nect i duchem Ia", "Użył zaklęcia światła Yang, które ujawniło kontury czarnych ramion", "Zastosował eliksir wyostrzający wzrok przygotowany przez Felixa", "Śledził ruchy ramion dzięki wibracjom wiatru od ducha Aro"],
      answer: 0,
      hint: "Walczył własnym ciałem, lecz polegał wyłącznie na tym, co przed sobą widział Subaru.",
      explain: "Zaklęcie synchronizacji zmysłów Nect rzucone przez quasi-ducha ognia Ia pozwoliło Juliusowi widzieć Niewidzialne Ręce oczami Subaru, a więź ducha chroniła też Subaru przed opętaniem."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Jak Subaru wyrzucił duszę Petelgeuse ze swojego ciała podczas finałowego starcia w 25. odcinku?",
      options: ["Złamał tabu Powrotu przez Śmierć, przywołując Cień Satelli", "Przeciążył własną Bramę zaklęciem Shamac na krótkim dystansie", "Pozwolił duchowi Ia spalić intruza wewnątrz własnego umysłu", "Wykorzystał kryształ many Emilii, by rozproszyć obecność ducha"],
      answer: 0,
      hint: "Petelgeuse był zachwycony spotkaniem z ukochaną Wiedźmą, dopóki ta go brutalnie nie odrzuciła.",
      explain: "Subaru wykrzyczał zakazane słowa o RBD — Satella pojawiła się w przestrzeni umysłu i bezceremonialnie wyrzuciła intruza z ciała Subaru."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób zginęło ostatnie, płonące ciało Petelgeuse w finale 1. sezonu podczas pościgu powozem?",
      options: ["Sięgnął po wyrzuconą Ewangelię poza osłonę wiatru i wpadł pod koło", "Spadł z urwiska, gdy Patrasche zrzuciła go z dachu pędzącego wozu", "Został przebity mieczem przez Juliusa na krawędzi skalnego wąwozu", "Eksplodował razem ze skrzynią kamieni ognia przy zwłokach Wieloryba"],
      answer: 0,
      hint: "Subaru wcześniej podpalił go z pomocą ducha Ia, zapisał w księdze słowo „Koniec” i wyrzucił ją z wozu.",
      explain: "Gdy Subaru podpalił Petelgeuse duchem ognia Ia, dopisał „Koniec” w jego Ewangelii i wyrzucił ją z wozu, fanatyk wysunął się poza barierę ochrony przed wiatrem smoka ziemnego i został zmiażdżony pod kołem powozu."
    },

    // =======================================================================
    // SEZON 1 — CYTATY (22)
    // =======================================================================
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Zacznijmy tutaj. Od jednego… nie, od zera!”",
      q: "Kto wypowiedział te kultowe słowa w 18. odcinku 1. sezonu?",
      options: ["Rem", "Emilia", "Crusch Karsten", "Beatrice"],
      answer: 0,
      hint: "Rozmowa odbywa się na placu w stolicy tuż po tym, jak Subaru zaproponował wspólną ucieczkę do Kararagi.",
      explain: "Rem odrzuciła propozycję ucieczki, bo wierzyła w bohatera, który się nie poddaje — i pomogła Subaru podnieść się „Od zera”."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Kocham Emilię.”",
      q: "Kto wypowiedział te dwa najbardziej dyskutowane słowa w 18. odcinku 1. sezonu?",
      options: ["Subaru Natsuki", "Puck", "Roswaal L. Mathers", "Julius Juukulius"],
      answer: 0,
      hint: "Padły w rozmowie z Rem, która chwilę wcześniej wyznała mu swoje uczucia.",
      explain: "Szczerość Subaru wobec Rem oraz jej odpowiedź stworzyły jedną z najbardziej pamiętnych scen w historii serii."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Mój mózg… DRŻY!”",
      q: "Której postaci to charakterystyczny, maniakalny okrzyk z 1. sezonu?",
      options: ["Petelgeuse Romanee-Conti", "Roswaal L. Mathers", "Wilhelm van Astrea", "Reinhard van Astrea"],
      answer: 0,
      hint: "Często towarzyszyło mu nienaturalne wyginanie szyi i gryzienie własnych palców.",
      explain: "„Mój mózg drży!” (Nou ga furueru!) to znak rozpoznawczy szalonego Arcybiskupa Lenistwa, Petelgeuse Romanee-Conti."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Jakie cudowne wnętrzności…”",
      q: "Która postać z 1. sezonu ma makabryczną obsesję wyrażaną takimi słowami?",
      options: ["Elsa Granhiert", "Petelgeuse Romanee-Conti", "Priscilla Barielle", "Rem"],
      answer: 0,
      hint: "Pierwsza śmiertelna przeciwniczka, na którą Subaru trafił w magazynie łupów.",
      explain: "Elsa Granhiert, znana jako Łowczyni Wnętrzności, miała chorą fascynację ciepłem i widokiem ludzkich wnętrzności."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„…jak przypuszczam.”",
      q: "Która postać kończy tym charakterystycznym zwrotem niemal każdą swoją wypowiedź?",
      options: ["Beatrice", "Emilia", "Felt", "Anastasia Hoshin"],
      answer: 0,
      hint: "Mieszkała samotnie w Zakazanej Bibliotece w posiadłości Roswaala.",
      explain: "Maniera „jak przypuszczam” (w oryginale „kashira”, po angielsku „I suppose”) to znak rozpoznawczy Beatrice."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Czy lubisz kwiaty?”",
      q: "Kto zadał to pamiętne pytanie młodemu Wilhelmowi w retrospekcji z 20. odcinka?",
      options: ["Theresia van Astrea", "Crusch Karsten", "Emilia", "Priscilla Barielle"],
      answer: 0,
      hint: "Spotykali się regularnie pośród ruin obrośniętych kwiatami, zanim Wilhelm poznał jej tytuł.",
      explain: "Theresia nienawidziła zabijania i kochała kwiaty — to proste pytanie stało się symbolem jej historii miłosnej z Wilhelmem."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Śpij razem z moją córką.”",
      q: "Kto wypowiedział to lodowate zdanie na końcu 15. odcinka, zanim zamroził Subaru?",
      options: ["Puck", "Roswaal L. Mathers", "Wilhelm van Astrea", "Beatrice"],
      answer: 0,
      hint: "W tej scenie jego sylwetka jest gigantyczna i spowita zamiecią niszczącą okolicę.",
      explain: "Po śmierci Emilii Puck przybrał prawdziwą formę Bestii Końca i w mroźnej furii obwinił Subaru za niedotrzymanie obietnicy."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Świat został stworzony wyłącznie dla mojej wygody.”",
      q: "Która z kandydatek na królową wyznaje taką bezczelnie pewną siebie filozofię?",
      options: ["Priscilla Barielle", "Anastasia Hoshin", "Crusch Karsten", "Felt"],
      answer: 0,
      hint: "Zażądała od Subaru upokarzającego gestu w zamian za rozważenie jego prośby o pomoc.",
      explain: "Priscilla Barielle jest przekonana, że cały świat obraca się wokół jej zachcianek — i zadziwiająco często los faktycznie jej sprzyja."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„To naprawdę, ale to naprawdę… niechlujne i opieszałe!”",
      q: "Która postać 1. sezonu obsesyjnie potępia brak „pilności” u swoich przeciwników?",
      options: ["Petelgeuse Romanee-Conti", "Wilhelm van Astrea", "Roswaal L. Mathers", "Reinhard van Astrea"],
      answer: 0,
      hint: "Często sprawdza w swojej czarnej księdze, czy wszystko przebiega zgodnie z zapisem.",
      explain: "Petelgeuse obsesyjnie wielbi „pilność” i piętnuje cudze „lenistwo”, mimo że sam jest Arcybiskupem właśnie grzechu Lenistwa."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Jestem Natsuki Subaru, samozwańczy rycerz Emilii!”",
      q: "W jakim miejscu Subaru wygłosił tę kompromitującą deklarację, która rozzłościła Zakon Rycerzy?",
      options: ["W Sali Tronowej podczas ceremonii Wyboru Królewskiego", "Na dziedzińcu posiadłości domu Karstenów w stolicy", "Na głównym placu handlowym pod pomnikiem Smoka", "W siedzibie gildii kupieckiej podczas spotkania z Anastazją"],
      answer: 0,
      hint: "Zaraz po tej scenie Julius wyzwał go na pojedynek treningowy.",
      explain: "Subaru wybuchł w Sali Tronowej w 13. odcinku, chcąc bronić honoru Emilii, ale jednocześnie obraził cały Zakon Królewskich Rycerzy."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Jedno 'dziękuję' znaczy o wiele więcej niż tysiąc 'przepraszam'.”",
      q: "W jakiej scenie 1. sezonu ta myśl pomogła załamanemu Subaru przełamać poczucie winy?",
      options: ["Podczas rozmowy na kolanach Emilii w 8. odcinku", "Podczas negocjacji z Crusch przed bitwą z Wielorybem", "Podczas rozmowy z Reinhardem po walce z Elsą", "Podczas wspólnej kolacji z Rem i Ram w 4. odcinku"],
      answer: 0,
      hint: "W tej cichej scenie w rezydencji wyczerpany pętlami Subaru wreszcie pozwolił sobie na płacz.",
      explain: "Emilia przytuliła skrajnie wyczerpanego Subaru w 8. odcinku, a on zamiast kolejnych pustych przeprosin szczerze jej podziękował."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Rozwalę ten cały kraj od fundamentów i zrobię wszystko po swojemu!”",
      q: "Która z kandydatek na królową w tak buntowniczy sposób zapowiedziała swoje rządy w Sali Tronowej?",
      options: ["Felt", "Priscilla Barielle", "Crusch Karsten", "Anastasia Hoshin"],
      answer: 0,
      hint: "Początkowo w ogóle nie chciała brać udziału w Wyborze Królewskim, dopóki Reinhard jej nie przyprowadził.",
      explain: "Wychowana w slumsach Felt otwarcie gardziła szlachtą i zapowiedziała zburzenie całego skostniałego porządku Luguniki."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Moje imię to Emilia. Po prostu Emilia.”",
      q: "W którym momencie 1. sezonu Emilia po raz pierwszy zdradziła Subaru swoje prawdziwe imię?",
      options: ["Pod koniec 3. odcinka po pokonaniu Elsy w magazynie łupów", "Podczas pierwszej kolacji w posiadłości Roswaala w 4. odcinku", "W połowie 1. odcinka przy straganie z owocami Kadomona", "Przed wejściem do Sali Tronowej w 12. odcinku"],
      answer: 0,
      hint: "W trzech wcześniejszych pętlach Subaru zginął, zanim zdążył je usłyszeć.",
      explain: "Dopiero po szczęśliwym zakończeniu czwartej pętli w magazynie łupów Emilia z uśmiechem wyjawiła Subaru, że naprawdę ma na imię Emilia."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Nie ma na świecie nic bardziej upokarzającego niż bezsilność, gdy płacze ktoś ci bliski.”",
      q: "O czyjej relacji z 1. sezonu opowiada retrospekcja z 11. odcinka o dwóch siostrach i pożarze wioski?",
      options: ["Rem i Ram", "Emilii i Pucka", "Felt i starego Roma", "Crusch i Felixa"],
      answer: 0,
      hint: "W tamtej nocy starsza siostra straciła coś niezwykle cennego, a młodsza odczuła na chwilę ulgę, której nigdy sobie nie wybaczyła.",
      explain: "Retrospekcja w 11. odcinku pokazuje kompleksy młodszej Rem wobec genialnej Ram oraz noc ataku Kultu, po której Rem żyła w poczuciu winy."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Nienawidzę samego siebie!”",
      q: "W którym przełomowym odcinku 1. sezonu Subaru wyrzucił z siebie bolesne wyznanie wszystkich swoich wad przed Rem?",
      options: ["W 18. odcinku", "W 7. odcinku", "W 13. odcinku", "W 23. odcinku"],
      answer: 0,
      hint: "Jeden z najsłynniejszych odcinków anime, niemal w całości zbudowany na jednej rozmowie na placu.",
      explain: "W 18. odcinku („From Zero”) Subaru obnażył swoje tchórzostwo, pychę i bezsilność, a Rem odpowiedziała mu, wyliczając wszystkie powody, dla których go kocha."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Mój miecz istnieje wyłącznie po to, by chronić jej uśmiech.”",
      q: "Który szermierz w 1. sezonie odłożył dumę i poślubił kobietę silniejszą od siebie, by zdjąć z niej ciężar walki?",
      options: ["Wilhelm van Astrea", "Julius Juukulius", "Reinhard van Astrea", "Ricardo Welkin"],
      answer: 0,
      hint: "W młodości był nazywany Demonem Miecza i walczył w Wojnie Półludzi.",
      explain: "Wilhelm pokochał Theresię van Astrea, a po pokonaniu jej w pojedynku zabrał z jej dłoni miecz, by nie musiała więcej walczyć jako Święta Miecza."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Czy jesteś… Pychą?!”",
      q: "Dlaczego Petelgeuse zadał Subaru to pytanie podczas ich spotkania w jaskini w 15. odcinku?",
      options: ["Wyczuł od niego silny zapach Wiedźmy, a fotel Pychy był wolny", "Subaru podał się za wysłannika Kultu, by zyskać na czasie", "W Ewangelii Petelgeuse widniało imię nowego Arcybiskupa", "Petelgeuse rozpoznał jego strój jako szatę dawnego przywódcy"],
      answer: 0,
      hint: "Wśród sześciu Arcybiskupów Kultu Wiedźmy jedno stanowisko od lat pozostawało nieobsadzone.",
      explain: "Petelgeuse wyczuł intensywny zapach Wiedźmy od Subaru i początkowo podejrzewał, że ten jest nowo wybranym Arcybiskupem Pychy."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Zabiłem Białego Wieloryba. Teraz wreszcie mogę ci powiedzieć, że cię kocham.”",
      q: "W jakich okolicznościach Wilhelm van Astrea wypowiedział to wzruszające wyznanie w 21. odcinku?",
      options: ["Stojąc nad pokonanym ciałem Białego Wieloryba pod Drzewem Flügela", "Klęcząc przed pomnikiem poległych na zamku w stolicy Luguniki", "Czuwając przy rannej Crusch Karsten w obozie polowym po bitwie", "Oddając hołd przed portretem żony w rezydencji rodu Astrea"],
      answer: 0,
      hint: "Czekał na tę chwilę czternaście długich lat od feralnej wyprawy.",
      explain: "Tuż po zadaniu ostatecznego ciosu Białemu Wielorybowi Wilhelm wyszeptał słowa miłości, których przed laty nie zdążył wypowiedzieć Theresii."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Niebieski oni był głupcem. Gdyby był naprawdę silny, nie musiałby poświęcać samego siebie.”",
      q: "Kto tak surowo ocenił morał japońskiej bajki o czerwonym i niebieskim oni opowiedzianej przez Subaru w 6. odcinku?",
      options: ["Ram", "Rem", "Beatrice", "Roswaal L. Mathers"],
      answer: 0,
      hint: "Starsza z bliźniaczek patrzyła na opowieść zupełnie inaczej niż jej wrażliwa młodsza siostra.",
      explain: "Ram bez wahania nazwała niebieskiego oni głupcem — w przeciwieństwie do Rem, która mocno utożsamiała się z jego poświęceniem dla przyjaciela."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Jeśli umrzesz przed świtem, mój kontrakt straci sens. Nie ruszaj się stąd, jak przypuszczam.”",
      q: "Kogo i dlaczego Beatrice broniła w 7. odcinku, stając nawet naprzeciw Ram i Roswaala?",
      options: ["Subaru, z którym zawarła kontrakt ochrony do poranka", "Rem, którą zamierzała wyleczyć z tajemniczej klątwy", "Emilii, na której prośbę zamknęła przejścia w bibliotece", "Pucka, którego kryształ stracił niemal całą zgromadzoną manę"],
      answer: 0,
      hint: "Złożyła obietnicę przerażonemu chłopakowi, który obawiał się nieznanego mordercy w posiadłości.",
      explain: "Mimo opryskliwego charakteru Beatrice potraktowała swój kontrakt z Subaru śmiertelnie poważnie i broniła go przed wściekłą Ram oraz Roswaalem."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Dziękuję ci, Subaru… że mnie uratowałeś.”",
      q: "Dlaczego Emilia ze łzami wzruszenia wypowiedziała te słowa na końcu 25. odcinka po rozbrojeniu bomb?",
      options: ["Subaru wyznał jej miłość i zapewnił, że nie traktuje jej jak zwykłej lalki", "Subaru wręczył jej odzyskane insygnium oraz podziękowania od Crusch", "Puck potwierdził, że wszyscy mieszkańcy wioski Arlam dotarli do stolicy", "Julius publicznie przeprosił Subaru i mianował go swoim towarzyszem"],
      answer: 0,
      hint: "Po wszystkich koszmarach 3. Arcu po raz pierwszy mogła usłyszeć jego szczere wyznanie bez kłótni.",
      explain: "Gdy Subaru uratował powóz przed wybuchem i szczerze wyznał jej swoje uczucia, Emilia ze łzami wzruszenia podziękowała mu za wszystko, co dla niej zrobił."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Nie zasługujesz na miano rycerza, skoro obrażasz ludzi, którzy oddają życie za to królestwo.”",
      q: "Jaki był prawdziwy, ukryty powód, dla którego Julius pobił Subaru na arenie po tej konfrontacji w 13. odcinku?",
      options: ["Chronił go przed samosądem innych rozgniewanych rycerzy zakonu", "Wypełniał tajny rozkaz Anastazji, by osłabić obóz Emilii", "Chciał sprawdzić, czy Subaru ukrywa przed wszystkimi wielką moc", "Dostał polecenie od Marcosa, by wyrzucić Subaru z pałacu"],
      answer: 0,
      hint: "Sam Julius poniósł za ten pojedynek surową karę — został zawieszony w obowiązkach przez przełożonych.",
      explain: "Julius wiedział, że inni znieważeni rycerze mogliby zabić Subaru po kryjomu, więc sam wymierzył mu oficjalną lekcję na arenie, przyjmując na siebie karę aresztu domowego."
    },

    // =======================================================================
    // SEZON 1 — LORE & MAGIA (33)
    // =======================================================================
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się królestwo, w którym toczy się główna akcja 1. sezonu Re:Zero?",
      options: ["Królestwo Luguniki", "Imperium Vollachia", "Miasto-państwo Kararagi", "Święte Królestwo Gusteko"],
      answer: 0,
      hint: "Państwo zawarło przed czterystu laty przymierze z Boskim Smokiem Volcanicą.",
      explain: "Smocze Królestwo Lugunica to główne miejsce akcji pierwszych sezonów i arena Wyboru Królewskiego."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Do jakiej rasy półludzi należy Emilia?",
      options: ["Jest półelfką", "Jest półoni", "Jest zwierzoczłekiem", "Jest sztucznym duchem"],
      answer: 0,
      hint: "Przez ten sam wygląd, co słynna Wiedźma Zazdrości, wielu mieszkańców patrzy na nią z uprzedzeniem.",
      explain: "Emilia jest srebrnowłosą półelfką o ametystowych oczach, co w Lugunice wywołuje wobec niej silną nieufność z powodu skojarzeń z Satellą."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jaką istotą jest Puck, latający towarzysz Emilii przypominający małego kota?",
      options: ["Wielkim Duchem Ognia", "Chowańcem rodu Mathersów", "Oswojonym Mabeastem lodu", "Duchem Opiekuńczym Lasu"],
      answer: 0,
      hint: "Mimo uroczego wyglądu potrafi w pełnej formie zamrozić cały świat jako Bestia Końca.",
      explain: "Puck to Wielki Duch Ognia — w systemie magii Re:Zero żywioł ognia odpowiada za zarządzanie temperaturą, w tym za lód i mróz."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Ile kandydatek rywalizuje o koronę w Wyborze Królewskim w Lugunice?",
      options: ["5 kandydatek", "3 kandydatki", "4 kandydatki", "6 kandydatek"],
      answer: 0,
      hint: "To Emilia, Felt, Crusch Karsten, Anastasia Hoshin oraz Priscilla Barielle.",
      explain: "Smocze Insygnia wytypowały dokładnie pięć kandydatek mogących ubiegać się o tron po wymarciu rodziny królewskiej."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się moc Subaru, która po jego śmierci cofa czas do wcześniejszego punktu zapisu?",
      options: ["Powrót przez Śmierć", "Pętla Czasu Smoka", "Błogosławieństwo Feniksa", "Klątwa Wiecznego Powrotu"],
      answer: 0,
      hint: "Jeśli spróbuje komukolwiek o niej powiedzieć, jego serce ściska niewidzialna czarna dłoń.",
      explain: "Powrót przez Śmierć (Return by Death, RBD) to tajemnicza moc cofająca Subaru w czasie po każdym zgonie, obłożona ścisłym tabu."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jakich kolorów jest charakterystyczny dres, w którym Subaru trafił do świata Re:Zero?",
      options: ["Czarno-pomarańczowo-biały", "Granatowo-czerwono-biały", "Czerwono-czarno-szary", "Zielono-czarno-żółty"],
      answer: 0,
      hint: "Emilia śmiała się z jego nietypowego stroju, a Rem potrafiła go starannie pocerować.",
      explain: "Czarny dres z pomarańczowymi i białymi wstawkami stał się ikonicznym znakiem rozpoznawczym Subaru."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się olbrzym ze slumsów stolicy, który prowadził magazyn łupów i opiekował się Felt?",
      options: ["Stary Rom", "Kadomon Risch", "Ricardo Welkin", "Russell Fellow"],
      answer: 0,
      hint: "W obronie Felt przed Elsą stanął do walki z ciężką maczugą.",
      explain: "Stary Rom (Kromwell) traktował Felt jak wnuczkę, prowadził paserski magazyn łupów i później dołączył razem z nią do obozu Reinharda."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jaką bronią posługuje się Rem podczas walki?",
      options: ["Morgensternem na łańcuchu", "Parą zakrzywionych sztyletów", "Halabardą wykutą z lodu", "Długim biczem z kolcami"],
      answer: 0,
      hint: "Dźwięk tej broni dał tytuł 6. odcinkowi pierwszego sezonu.",
      explain: "Rem walczy ciężkim morgensternem (gwiazdą zaranną) na łańcuchu, łącząc go z ogromną siłą fizyczną rasy oni."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się czarny smok ziemny, który sam wybrał Subaru przed polowaniem na Białego Wieloryba?",
      options: ["Patrasche", "Frufoo", "Volcanica", "Diana"],
      answer: 0,
      hint: "Jej imię nawiązuje do wiernego psa ze znanej powieści „Pies z Flandrii”.",
      explain: "Patrasche to dumna i niezwykle lojalna smoczyca rasy Diana, którą Crusch podarowała Subaru i która wielokrotnie ocaliła mu życie."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jaką mocą bojową posługiwał się Petelgeuse Romanee-Conti w 1. sezonie?",
      options: ["Niewidzialną Ręką", "Zatrzymywaniem Czasu", "Płomieniem Zazdrości", "Klątwą Odbicia Bólu"],
      answer: 0,
      hint: "Poza Subaru nikt z jego towarzyszy nie był w stanie dostrzec tych ataków gołym okiem.",
      explain: "Niewidzialna Ręka (Unseen Hand) to manifestacja Authority Lenistwa — niewidoczne czarne ramiona zdolne zmiażdżyć przeciwnika z dystansu."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jak Kult Wiedźmy nazywał dziesięcioro wyznawców służących jako zapasowe ciała dla duszy Petelgeuse?",
      options: ["Palce", "Cienie", "Naczynia", "Klucze"],
      answer: 0,
      hint: "Ich liczba odpowiada liczbie części dłoni człowieka.",
      explain: "Petelgeuse dysponował dziesięciorgiem „Palców” (Fingers), w których ciała mógł przenosić swoją duszę po zniszczeniu poprzedniego nosiciela."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się jedyne zaklęcie magii Yin, którego Subaru nauczył się w 1. sezonie?",
      options: ["Shamac", "Huma", "Goa", "Fura"],
      answer: 0,
      hint: "Wytwarza czarną mgłę odcinającą przeciwnika od zmysłów na krótką chwilę.",
      explain: "Shamac to podstawowe zaklęcie żywiołu Yin — mimo bardzo słabej Bramy Subaru wykorzystywał je, by zyskać cenne sekundy na ucieczkę lub atak."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Dlaczego Ram nie dysponuje już taką siłą bojową i wytrzymałością jak w dzieciństwie?",
      options: ["Straciła swój róg oni podczas ataku Kultu na wioskę", "Oddała większość swojej many w kontrakcie z Beatrice", "Jej Brama została uszkodzona podczas treningu z Roswaalem", "Urodziła się z wrodzoną wadą blokującą pobór many"],
      answer: 0,
      hint: "U rasy oni ten element na czole działa jak naturalny przekaźnik energii magicznej.",
      explain: "Po odcięciu rogu przez Kult Wiedźmy Ram straciła zdolność samodzielnego czerpania ogromnych ilości many i musi regularnie otrzymywać ją od Roswaala."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Który bohater słynie w całym królestwie Luguniki jako najlepszy uzdrowiciel magii wody?",
      options: ["Felix Argyle", "Beatrice", "Roswaal L. Mathers", "Julius Juukulius"],
      answer: 0,
      hint: "Służy jako rycerz w obozie Crusch Karsten i ma kocie uszy.",
      explain: "Felix Argyle (Ferris) nosi tytuł „Błękitnego” — najpotężniejszego maga leczącego w Lugunice, zdolnego cofać nawet niemal śmiertelne obrażenia."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jaki przerażający efekt miała „Mgła Eliminacji” wypuszczana przez Białego Wieloryba?",
      options: ["Wymazywała ofiarę z istnienia oraz z pamięci całego świata", "Pozbawiała trafionych całej many i zamieniała ich w posągi", "Przenosiła uwięzionych wojowników w losowe miejsce królestwa", "Zarażała ofiary nieuleczalną klątwą wysysającą siły we śnie"],
      answer: 0,
      hint: "Po takim trafieniu znikały nawet rzeczy osobiste ofiary, a o jej życiu pamiętał wyłącznie Subaru.",
      explain: "Mgła Eliminacji kasowała samo istnienie ofiary z pamięci ludzi i zapisów świata — tylko Subaru był odporny na jej wpływ."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "W jakich godzinach Puck mógł zazwyczaj przebywać w świecie fizycznym poza kryształem Emilii?",
      options: ["Od 9:00 rano do 17:00 po południu", "Od 6:00 rano do 18:00 wieczorem", "Od zmierzchu aż do pierwszego brzasku", "Od południa aż do wybicia północy"],
      answer: 0,
      hint: "Subaru żartował, że Wielki Duch pracuje na typowym dziennym etacie.",
      explain: "Kontrakt Emilii ograniczał manifestację Pucka do godzin 9:00–17:00, aby nie przeciążać zapasów many."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Na czym polega unikalne Boskie Błogosławieństwo posiadane przez Crusch Karsten?",
      options: ["Czyta wiatr emocji i bezbłędnie wyczuwa każde kłamstwo", "Przewiduje kierunek nadchodzących ataków na polu bitwy", "Rozumie mowę wszystkich zwierząt oraz smoków ziemnych", "Wyczuwa źródła klątw i mrocznej magii w najbliższej okolicy"],
      answer: 0,
      hint: "Wykorzystała je podczas rozmowy z Subaru przed zawarciem sojuszu przeciwko Wielorybowi.",
      explain: "Błogosławieństwo Wskazania Wiatru pozwala Crusch dostrzegać niewidzialny „wiatr” emocji i natychmiast odróżniać prawdę od fałszu."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się oddział najemników-zwierzoludzi wynajęty przez Anastazję Hoshin?",
      options: ["Żelazny Kieł", "Szkarłatny Pazur", "Srebrny Wilk", "Czarna Gwardia"],
      answer: 0,
      hint: "Dowodzi nim wilkołak Ricardo Welkin wraz z trojaczkami Pearlbaton.",
      explain: "Żelazny Kieł (Iron Fang) to elitarna kompania najemnicza z Kararagi, która odegrała ogromną rolę w polowaniu na Białego Wieloryba i rozbiciu Kultu."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Który żywioł magii w świecie Re:Zero odpowiada za tworzenie lodu oraz obniżanie temperatury?",
      options: ["Magia Ognia", "Magia Wody", "Magia Wiatru", "Magia Yin"],
      answer: 0,
      hint: "W tym świecie decyduje zasada kontroli energii cieplnej, a nie stan skupienia wody.",
      explain: "W Re:Zero Magia Ognia steruje temperaturą — zarówno wytwarzaniem płomieni, jak i odbieraniem ciepła, czyli zamrażaniem."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Który z sześciu żywiołów magii w Re:Zero odpowiada głównie za zaklęcia uzdrawiające?",
      options: ["Magia Wody", "Magia Yang", "Magia Ziemi", "Magia Wiatru"],
      answer: 0,
      hint: "Nie bez powodu najlepszy uzdrowiciel w królestwie nosi przydomek „Błękitny”.",
      explain: "Magia Wody odpowiada za manipulację cieczami oraz za niemal wszystkie zaawansowane techniki lecznicze."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się magiczny organ w ciele mieszkańców świata Re:Zero regulujący przepływ many?",
      options: ["Brama", "Rdzeń", "Pieczęć", "Naczynie"],
      answer: 0,
      hint: "Puck ostrzegał Subaru, że ten organ jest u niego słaby i niedojrzały jak u niemowlęcia.",
      explain: "Brama (Gate) umożliwia wymianę many między ciałem a otoczeniem — jej przeciążenie prowadzi do bólu, a nawet trwałego pęknięcia."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jakimi trzema krótkimi przezwiskami Subaru nazwał trójkę ulicznych zbirów spotkanych w zaułku w 1. odcinku?",
      options: ["Ton, Chin i Kan", "Gaston, Rom i Rick", "Mimi, Hetaro i Tivey", "Ken, Ren i Dan"],
      answer: 0,
      hint: "Subaru sam nadał im te krótkie przezwiska podczas spotkań w zaułku w 1. odcinku.",
      explain: "Trójka oprychów ze stolicy (Gaston, Rachins i Camberley) zyskała u Subaru przezwiska Ton, Chin i Kan."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jakie cztery wielkie państwa dzielą między sobą główny kontynent w świecie Re:Zero?",
      options: ["Lugunica, Imperium Vollachia, Kararagi i Święte Królestwo Gusteko", "Lugunica, Imperium Vollachia, Kararagi i Księstwo Lifaus", "Lugunica, Kararagi, Święte Królestwo Gusteko i Kraina Arlam", "Lugunica, Imperium Vollachia, Republika Astrea i Gusteko"],
      answer: 0,
      hint: "Anastasia pochodzi z kupieckiego zachodu, a na północy leży mroźna teokracja.",
      explain: "Kontynent tworzą cztery wielkie państwa: Smocze Królestwo Lugunica, południowe Imperium Vollachia, zachodnie miasta-państwa Kararagi oraz mroźne Święte Królestwo Gusteko."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "W jakiej kolejności od najsłabszego do najsilniejszego stopniuje się zaklęcia w systemie magii Re:Zero?",
      options: ["Bazowe → El → Ul → Al", "Bazowe → Ul → El → Al", "El → Bazowe → Ul → Al", "Bazowe → El → Al → Ul"],
      answer: 0,
      hint: "Przykładowo seria zaklęć lodu zaczyna się od Huma, a kończy na Al Huma.",
      explain: "System mocy zaklęć w Re:Zero ma cztery szczeble: forma podstawowa, następnie El, Ul oraz najpotężniejszy poziom Al."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się czarna księga noszona przez wyznawców Kultu Wiedźmy, której tekst potrafi odczytać tylko jej właściciel?",
      options: ["Ewangelia", "Kronika Zazdrości", "Księga Umarłych", "Tablica Przymierza"],
      answer: 0,
      hint: "Dla wszystkich innych osób zapisane w niej strony wyglądają jak nieczytelne bazgroły.",
      explain: "Ewangelia (Gospel) to czarna księga dyktująca członkom Kultu Wiedźmy dokładne kroki prowadzące ku zapisanej dla nich przyszłości."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się legendarny miecz należący do Reinharda van Astrea, którego nie może dobyć przeciw niegodnemu wrogowi?",
      options: ["Smoczy Miecz Reid", "Szkarłatny Miecz Yang", "Królewski Miecz Volcanica", "Święty Miecz Astrea"],
      answer: 0,
      hint: "W 1. sezonie nawet Elsa Granhiert nie wystarczyła, by ostrze pozwoliło się wyciągnąć z pochwy.",
      explain: "Smoczy Miecz Reid (Dragon Sword Reid) sam ocenia, czy przeciwnik jest godzien jego mocy — dlatego Reinhard w większości walk sięga po zwykłą broń."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Na czym polega zaklęcie Przekroczenia Drzwi, za pomocą którego Beatrice chroni swoją bibliotekę?",
      options: ["Łączy losowe drzwi w posiadłości z kieszenią przestrzeni biblioteki", "Tworzy niezniszczalną barierę blokującą wejście bez zgody Roswaala", "Teleportuje każdego intruza z powrotem przed główną bramę dworu", "Pozwala otworzyć przejście do dowolnego domu w stolicy Luguniki"],
      answer: 0,
      hint: "Właśnie przez to Subaru przez długi czas nie potrafił trafić do właściwego pokoju w korytarzu.",
      explain: "Przekroczenie Drzwi (Door Crossing) to zaawansowana magia przestrzeni żywiołu Yin, łącząca dowolne drzwi rezydencji z odizolowaną Zakazaną Biblioteką."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Do którego z sześciu żywiołów magii należy zarówno zaklęcie Shamac Subaru, jak i magia przestrzeni Beatrice?",
      options: ["Żywioł Yin", "Żywioł Yang", "Żywioł Wiatru", "Żywioł Ziemi"],
      answer: 0,
      hint: "Ten żywioł odpowiada za osłabianie zmysłów, klątwy oraz zakrzywianie przestrzeni.",
      explain: "Magia Yin (mroku) skupia się na odbieraniu zmysłów, manipulacji przestrzenią, grawitacją oraz efektach osłabiających przeciwnika."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jakim przydomkiem nazywano Wilhelma van Astrea w młodości podczas Wojny Półludzi?",
      options: ["Demon Miecza", "Święty Miecza", "Biały Lew Luguniki", "Szkarłatny Rycerz"],
      answer: 0,
      hint: "W przeciwieństwie do swojej żony Theresii, Wilhelm nie posiadał żadnego Boskiego Błogosławieństwa.",
      explain: "Wilhelm zdobył przydomek Demona Miecza (Sword Demon) wyłącznie własnym morderczym treningiem i talentem, bez pomocy Błogosławieństw."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się trakt łączący stolicę Luguniki z ziemiami Mathersów, przy którym stoczono bitwę z Białym Wielorybem?",
      options: ["Trakt Lifaus", "Trakt Kararagi", "Trakt Arlam", "Trakt Volcaniki"],
      answer: 0,
      hint: "To przy tej samej drodze rośnie gigantyczne Drzewo Flügela.",
      explain: "Trakt Lifaus (Lifaus Highway) to główna droga między stolicą a domeną Roswaala — właśnie tam polowano na Białego Wieloryba pod Drzewem Flügela."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jakim wrodzonym Boskim Błogosławieństwem dysponują smoki ziemne, dzięki któremu pasażerowie powozu nie czują oporu pędu?",
      options: ["Błogosławieństwem Unikania Wiatru", "Błogosławieństwem Lekkości Ziemi", "Błogosławieństwem Nieskończonego Biegu", "Błogosławieństwem Ciszy Traktu"],
      answer: 0,
      hint: "Brak tej ochrony po wychyleniu się z pędzącego powozu okazał się zgubny dla Petelgeuse.",
      explain: "Smoki ziemne posiadają Błogosławieństwo Unikania Wiatru (Wind Evasion), które znosi opór powietrza wokół nich i ciągniętego przez nie powozu."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się melodia ustawiona jako dzwonek w japońskim telefonie Subaru, pochodząca z anime „Pies z Flandrii”?",
      options: ["Yoake no Michi", "Styx Helix", "Redo", "Stay Alive"],
      answer: 0,
      hint: "Z tej samej historii pochodzi imię wiernej smoczycy ziemnej Subaru.",
      explain: "Dzwonkiem telefonu Subaru jest „Yoake no Michi” z „Psa z Flandrii” — tej samej klasycznej opowieści, z której zaczerpnął imię dla Patrasche."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się smok ziemny należący do kupca Otto Suwena, z którym rozmawiał podczas podróży w 1. sezonie?",
      options: ["Frufoo", "Patrasche", "Diana", "Volcanica"],
      answer: 0,
      hint: "Wycofał się ze strachu, wyczuwając obecność Białego Wieloryba na trakcie.",
      explain: "Smok ziemny Otto nosi imię Frufoo (w niektórych tłumaczeniach Verhoe) — wiernie ciągnął wóz kupiecki na trakcie Lifaus i instynktownie wyczuwał zbliżające się zagrożenie."
    },

    // =======================================================================
    // SEZON 2 — FABUŁA (35)
    // =======================================================================
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Kto na samym początku 2. sezonu zadał zszokowanemu Subaru pytanie „Kim jest Rem?”?",
      options: ["Emilia", "Ram", "Beatrice", "Roswaal L. Mathers"],
      answer: 0,
      hint: "Padło to w powozie zaledwie chwilę po pozornym szczęśliwym zakończeniu z finału 1. sezonu.",
      explain: "Po ataku Arcybiskupa Obżarstwa na konwój imię i wspomnienia Rem zniknęły z pamięci całego świata — nawet Emilii oraz samej Ram."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Jak nazywa się starsza siostra Garfiela, która powróciła jako pokojówka do posiadłości Roswaala w 2. sezonie?",
      options: ["Frederica Baumann", "Petra Leyte", "Meili Portroute", "Ryuzu Bilma"],
      answer: 0,
      hint: "Ma długie blond włosy, ostre kły i przed laty szkoliła Ram oraz Rem.",
      explain: "Frederica Baumann wróciła do rezydencji Roswaala pod nieobecność części służby i skierowała Subaru oraz Emilię ku Sanktuarium."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Która dawna przeciwniczka z 1. sezonu niespodziewanie wróciła, by zaatakować posiadłość Roswaala w 2. sezonie?",
      options: ["Elsa Granhiert", "Petelgeuse Romanee-Conti", "Priscilla Barielle", "Felt"],
      answer: 0,
      hint: "Znów posługiwała się zakrzywionymi nożami i nie ukrywała obsesji na punkcie wnętrzności.",
      explain: "Elsa Granhiert razem z młodą zabójczynią Meili przeprowadziła krwawy szturm na rezydencję, w której przebywały Frederica, Petra, Rem i Beatrice."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Która mieszkanka wioski Arlam dołączyła do służby w posiadłości Roswaala jako nowa pokojówka w 2. sezonie?",
      options: ["Petra Leyte", "Meili Portroute", "Mimi Pearlbaton", "Ryuzu Shima"],
      answer: 0,
      hint: "Podkochiwała się w Subaru i podarowała mu ręcznie uszytą chusteczkę.",
      explain: "Petra Leyte z dumą rozpoczęła pracę jako pokojówka w posiadłości Roswaala i dzielnie wspierała towarzyszy podczas kryzysu."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Jaki oficjalny tytuł otrzymał Subaru od Emilii podczas ceremonii w finałowym odcinku 2. sezonu?",
      options: ["Został oficjalnie pasowany na Rycerza Emilii", "Został mianowany zastępcą margrabiego Mathersa", "Otrzymał tytuł Honorowego Strażnika Sanktuarium", "Został wpisany do Zakonu Królewskich Rycerzy"],
      answer: 0,
      hint: "Od tamtego momentu nikt nie mógł już nazywać go „samozwańczym”, tak jak w Sali Tronowej.",
      explain: "Po uratowaniu Sanktuarium i posiadłości Emilia oficjalnie pasowała Subaru na swojego rycerza podczas uroczystości w rezydencji Miload."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Który potężny Mabeast pożarł Subaru żywcem w zaśnieżonym Sanktuarium w 8. odcinku 2. sezonu?",
      options: ["Wielki Królik", "Biały Wieloryb", "Czarny Wąż", "Guiltylowe"],
      answer: 0,
      hint: "Z pozoru wyglądał jak niegroźne, białe, puszyste zwierzątko — dopóki nie pojawiły się tysiące jego kopii.",
      explain: "Wielki Królik (Great Rabbit) rzucił się całą hordą na Subaru w zaśnieżonym Sanktuarium, zadając mu jedną z najbardziej makabrycznych śmierci w całej serii."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Która dwójka Arcybiskupów zaatakowała konwój Crusch i Rem na samym początku 2. sezonu?",
      options: ["Regulus Corneas i Ley Batenkaitos", "Petelgeuse Romanee-Conti i Pandora", "Regulus Corneas i Hektor", "Ley Batenkaitos i Elsa Granhiert"],
      answer: 0,
      hint: "Byli to kolejno Arcybiskup Chciwości oraz Arcybiskup Obżarstwa.",
      explain: "Atak Regulusa i Leya na konwój pozbawił Crusch wspomnień, a Rem pogrążył w głębokiej śpiączce i wymazał ją z pamięci całego świata."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Jak naprawdę nazywali się rodzice Subaru, z którymi pożegnał się podczas Pierwszej Próby?",
      options: ["Kenichi i Naoko", "Takeshi i Haruka", "Kazuo i Yumi", "Hiroshi i Aiko"],
      answer: 0,
      hint: "Ojciec uwielbiał głośne żarty i zapasy z synem, a mama dzieliła z nim słabość do majonezu.",
      explain: "Kenichi i Naoko Natsuki pomogli Subaru podczas Pierwszej Próby pogodzić się z dawnymi kompleksami i poczuciem winy wobec rodziny."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Co faktycznie robił niebieski kryształ Pyroxene podarowany Emilii przez Fredericę przed wyjazdem do Sanktuarium?",
      options: ["Po zetknięciu z barierą teleportował posiadacza wprost do Grobowca", "Chronił posiadacza przed miazmą oraz atakami Mabeastów w lesie", "Pozwalał mieszańcom opuścić barierę Sanktuarium na jeden dzień", "Odsyłał posiadacza bezpiecznie z powrotem do rezydencji Roswaala"],
      answer: 0,
      hint: "Roswaal celowo kazał dać go Emilii, lecz przy przekraczaniu granicy trzymał go akurat Subaru.",
      explain: "Roswaal zaprogramował kryształ Pyroxene tak, by przy kontakcie z barierą przeniósł Emilię prosto do Grobowca na Próbę — zamiast tego trafił tam sam Subaru i spotkał Echidnę."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Kto okazał się prawdziwym zleceniodawcą ataku Elsy Granhiert na posiadłość Roswaala w 2. sezonie?",
      options: ["Roswaal L. Mathers", "Garfiel Tinsel", "Echidna z Zamku Snów", "Regulus Corneas"],
      answer: 0,
      hint: "Wszystkie posunięcia tej osoby dyktowała jej czarna księga przewidująca przyszłość.",
      explain: "Roswaal sam wynajął Elsę i wywołał śnieżycę nad Sanktuarium, aby przyparty do muru Subaru poszedł jedyną ścieżką zapisaną w jego Ewangelii."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Kto uderzył załamanego Subaru w twarz po Herbaciarni Wiedźm i pomógł mu rozbić plan Roswaala?",
      options: ["Otto Suwen", "Garfiel Tinsel", "Frederica Baumann", "Ram"],
      answer: 0,
      hint: "Jako jedyny nie został zapisany w Ewangelii Roswaala, przez co całkowicie pokrzyżował intrygę margrabiego.",
      explain: "Pod koniec 13. odcinka Otto wyrwał Subaru z otępienia i jako „zmienna spoza księgi” pomógł mu ułożyć plan uratowania obu lokacji naraz."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Garfiel Tinsel tak zaciekle sprzeciwiał się zdjęciu bariery otaczającej Sanktuarium?",
      options: ["Bał się świata zewnętrznego po wizji katastrofy swojej matki", "Złożył magiczną przysięgę wierności wobec Roswaala", "Obawiał się, że bez bariery zginą wszystkie kopie Ryuzu", "Chciał zachować pełną władzę nad mieszkańcami wioski"],
      answer: 0,
      hint: "W dzieciństwie wszedł do Grobowca i zobaczył bolesne wspomnienie z dnia, gdy opuściła ich mama.",
      explain: "Garfiel w dzieciństwie ujrzał w Grobowcu lawinę niszczącą powóz matki i wmówił sobie, że świat poza Sanktuarium przynosi wyłącznie cierpienie."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Emilia przeżyła tak głębokie załamanie psychiczne w środku 2. sezonu?",
      options: ["Porażki w Pierwszej Próbie i zniknięcie Pucka odebrały jej oparcie", "Echidna rzuciła na jej umysł klątwę nieustannej rozpaczy", "Garfiel uwięził ją w piwnicy pod Grobowcem na kilka dni", "Roswaal zdradził jej sekret o istnieniu Powrotu przez Śmierć"],
      answer: 0,
      hint: "W mrocznej pętli z 11. odcinka tuląc umierającego Subaru powtarzała w amoku, że wszyscy ją zostawili.",
      explain: "Pozbawiona wsparcia Pucka i przytłoczona bolesnymi niepowodzeniami w Pierwszej Próbie Emilia zupełnie straciła wiarę w siebie."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Co Subaru i Otto zostawili na ścianach Grobowca w Sanktuarium, aby wesprzeć Emilię podczas Prób?",
      options: ["Wspierające napisy i rysunki przypominające, że nie jest sama", "Szkic mapy pokazującej najkrótszą drogę przez las do rezydencji", "Kryształy naładowane maną przygotowane wcześniej przez Beatrice", "Zapieczętowany list z instrukcją rozwiązania Pierwszej Próby"],
      answer: 0,
      hint: "Emilia roześmiała się ze wzruszenia, kiedy zauważyła je po wejściu do komnaty.",
      explain: "Napisy takie jak „Wierzymy w ciebie” i „Jesteś kochana” przypominały Emilii, że nawet w samotności Próby ma przy sobie przyjaciół."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru zakończył kłótnię z Emilią w Grobowcu i przekonał ją, by mu zaufała?",
      options: ["Wykrzyczał jej swoje uczucia i po raz pierwszy ją pocałował", "Złożył przed nią przysięgę na insygnium Królewskiego Wyboru", "Wezwał Pucka z kryształu na krótką pożegnalną rozmowę", "Obiecał jej, że przejdzie za nią wszystkie trzy Próby sam"],
      answer: 0,
      hint: "Odcinek 15. nosi tytuł „A Reason to Believe”, a Emilia po tym wydarzeniu miała bardzo naiwne obawy.",
      explain: "Szczera kłótnia w Grobowcu i pierwszy pocałunek rozbiły mur nieufności między nimi i dały Emilii siłę do pokonania Pierwszej Próby."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Kto pokonał Elsę Granhiert w płonącej posiadłości Roswaala pod koniec 2. sezonu?",
      options: ["Garfiel Tinsel", "Otto Suwen", "Ram", "Frederica Baumann"],
      answer: 0,
      hint: "Stoczył z nią brutalne starcie na pazury i pięści, po czym przygniótł ją gigantycznym łbem martwego Mabeasta.",
      explain: "Garfiel z ogromnym trudem powstrzymał regenerującą się Elsę, przygniatając ją cielskiem pokonanego Guiltylowe w płonącym korytarzu."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Jaką niespodziewaną mocą Subaru po raz pierwszy uderzył Garfiela w twarz w 16. odcinku?",
      options: ["Własną Niewidzialną Opatrznością", "Ulepszonym zaklęciem El Shamac", "Błogosławieństwem Duchów Ziemi", "Skondensowanym pociskiem ognia"],
      answer: 0,
      hint: "Wykorzystał uśpiony Czynnik Lenistwa po Petelgeuse, choć sam doznał przy tym potwornego bólu.",
      explain: "Subaru przebudził własną, krótką i bolesną manifestację Authority Lenistwa — Niewidzialną Opatrzność (Invisible Providence), zaskakując Garfiela."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Co stało się z Bramą many Subaru podczas jego starcia z Garfielem w 16. odcinku?",
      options: ["Została trwale rozbita po rzuceniu ostatniego Shamaca", "Została tymczasowo zablokowana przez barierę Sanktuarium", "Otworzyła się na stałe i zwiększyła jego zasoby many", "Została wyleczona dzięki nagłej ingerencji ducha Pucka"],
      answer: 0,
      hint: "Od tego momentu Subaru nie potrafi już samodzielnie rzucić nawet najprostszego zaklęcia.",
      explain: "Przeciążona od 1. sezonu Brama Subaru całkowicie pękła po użyciu Shamaca, przez co odtąd potrzebuje Beatrice do usuwania nadmiaru many."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Jak nazywała się ciotka Emilii, która opiekowała się nią w dzieciństwie w Wielkim Lesie Elior?",
      options: ["Fortuna", "Minerva", "Ryuzu", "Carmilla"],
      answer: 0,
      hint: "Była siostrą ojca Emilii i łączyła ją głęboka więź z dawnym, jeszcze poczytalnym Geuse’em.",
      explain: "Fortuna wychowywała małą Emilię w Lesie Elior i poświęciła życie, próbując ochronić ją przed atakiem Kultu Wiedźmy i Pandory."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego dawny, dobry Geuse wchłonął Czynnik Wiedźmy Lenistwa, mimo że wiedział o braku kompatybilności?",
      options: ["Chciał zdobyć siłę do obrony Fortuny i Emilii przed Regulusem", "Został zmuszony do tego przez Echidnę podczas paktu w lesie", "Zamierzał otworzyć tajemniczą pieczęć ukrytą w Lesie Elior", "Pragnął przejąć kontrolę nad całą frakcją Kultu Wiedźmy"],
      answer: 0,
      hint: "W akcie całkowitej desperacji otworzył czarne pudełko wykonane z kości Mędrca.",
      explain: "Geuse poświęcił swój zdrowy rozsądek z miłości do Fortuny i Emilii, by odeprzeć Regulusa i Pandorę — co niestety skończyło się jego obłędem."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Kto przed czterystu laty zaatakował Sanktuarium Echidny i brutalnie pobił młodego Roswaala A. Mathersa?",
      options: ["Hektor", "Regulus Corneas", "Biały Wieloryb", "Petelgeuse Romanee-Conti"],
      answer: 0,
      hint: "Nosił tytuł Czarnoksiężnika Melancholii i mówił w charakterystyczny, przeciągły sposób.",
      explain: "Atak Hektora zmusił Echidnę oraz Ryuzu do uruchomienia bariery, a Roswaal przejął po swoim pogromcy część jego maniery mowy i wyglądu."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru, Emilia i Beatrice wspólnie pokonali Wielkiego Królika w finale 2. sezonu?",
      options: ["Zapieczętowali całą hordę w innym wymiarze zaklęciem Al Shamac", "Zamrozili wszystkie króliki w jednym gigantycznym lodowcu", "Spalili cały las wokół Sanktuarium potężną magią ognia", "Uwięzili wszystkie osobniki pod barierą kryształu Ryuzu"],
      answer: 0,
      hint: "Do tego jednego zaklęcia Beatrice zużyła cały swój czterystuletni zapas many.",
      explain: "Emilia uwięziła wszystkie króliki w wielkiej kuli lodu i ziemi, po czym Subaru z Beatrice wysłali całą hordę naraz w pustkę wymiarową przez Al Shamac."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Co stało się z Ewangelią Roswaala podczas dramatycznego starcia z Ram i Puckiem w 23. odcinku?",
      options: ["Ram wrzuciła ją w ogień i spaliła na oczach Roswaala", "Beatrice wykradła ją i zniszczyła zaklęciem przestrzeni", "Echidna odebrała ją margrabiemu podczas rozmowy we śnie", "Garfiel rozerwał ją na strzępy w swojej tygrysiej formie"],
      answer: 0,
      hint: "Uczyniła to z miłości do margrabiego, chcąc uwolnić go od czterystuletniej obsesji.",
      explain: "Spalenie księgi przez Ram przełamało ślepe posłuszeństwo Roswaala wobec zapisanej przyszłości i przypieczętowało jego porażkę w zakładzie z Subaru."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Jaką okrutną manipulację zastosowała Pandora w Lesie Elior, doprowadzając bezpośrednio do śmierci Fortuny?",
      options: ["Zmieniła postrzeganie oszalałego Geuse tak, by sam zaatakował Fortunę", "Zmusiła Regulusa do zniszczenia całej osady elfów jednym ciosem", "Przejęła kontrolę nad ciałem małej Emilii i zamroziła jej ciotkę", "Użyła pieczęci z lasu, by odwrócić zaklęcie lodu Fortuny przeciw niej"],
      answer: 0,
      hint: "To właśnie ten koszmarny błąd ostatecznie zdruzgotał umysł Geuse i zmienił go w szalonego Petelgeuse.",
      explain: "Pandora sprawiła, że Geuse widział ją w miejscu Fortuny — przez co własnymi rękami śmiertelnie ranił ukochaną, tracąc resztki poczytalności."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Co zrobiła mała Emilia w rozpaczy zaraz po śmierci Fortuny w Lesie Elior sto lat przed główną akcją?",
      options: ["Wyzwoliła burzę lodu, zamrażając siebie oraz cały Las Elior", "Otworzyła tajemniczą pieczęć w głębi lasu, by ożywić ciotkę", "Zawarła w tamtej chwili pierwszy kontrakt z Echidną w lesie", "Uciekła w góry, gdzie odnalazł ją później Roswaal Mathers"],
      answer: 0,
      hint: "Przez to zdarzenie spędziła w lodowym uśpieniu niemal sto lat, zanim obudził ją Puck.",
      explain: "Niekontrolowana erupcja magii lodu Emilii uwięziła cały Las Elior wraz z elfami w wiecznej zmarzlinie, odcinając Pandorę od pieczęci."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Która z czterech świadomych kopii Ryuzu Meyer złamała niegdyś zakaz, weszła do Grobowca i poznała wspomnienia oryginału?",
      options: ["Ryuzu Shima", "Ryuzu Bilma", "Ryuzu Arma", "Ryuzu Delma"],
      answer: 0,
      hint: "Weszła tam przed laty, aby ratować małego Garfiela, i odtąd nosiła zakazane wspomnienia pierwowzoru.",
      explain: "Ryuzu Shima weszła do Grobowca za małym Garfielem, zyskując prawdziwe wspomnienia oryginalnej Ryuzu Meyer i pomagając później Subaru."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Czyją postać i głos przybrała Carmilla na Herbaciarni Wiedźm w 12. odcinku, aby dotrzeć do załamanego Subaru?",
      options: ["Rem", "Emilii", "Naoko Natsuki", "Beatrice"],
      answer: 0,
      hint: "Wykorzystała moc „Beztwarzowej Panny Młodej”, odbijając osobę, za którą Subaru ogromnie tęsknił.",
      explain: "Carmilla przyjęła postać Rem, by wyrwać Subaru z odrętwienia po Drugiej Próbie — lecz sama przerwała iluzję, by jej moc go nie udusiła."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Co stało się z młodą zabójczynią Meili Portroute po bitwie w płonącej posiadłości Roswaala pod koniec 2. sezonu?",
      options: ["Została pojmana żywcem przez obóz Emilii i zabrana jako więzień", "Zginęła pod gruzami płonącego korytarza razem z Elsą Granhiert", "Uciekła w głąb lasu na grzbiecie ocalałego Mabeasta Guiltylowe", "Została uwięziona przez Roswaala w krysztale w Sanktuarium"],
      answer: 0,
      hint: "W przeciwieństwie do Elsy, obóz Emilii nie pozwolił, by zginęła w pożarze.",
      explain: "Subaru i towarzysze oszczędzili Meili i zabrali ją ze sobą jako jeńca, uznając, że była jedynie narzędziem w rękach zleceniodawców."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego w 9. odcinku 2. sezonu Cień Wiedźmy Zazdrości pojawił się w Sanktuarium w ciele Emilii tuż po wyjściu Subaru z Grobowca?",
      options: ["Subaru złamał tabu RBD przed Echidną w Zamku Snów", "Emilia przypadkiem przerwała pieczęć podczas Pierwszej Próby", "Garfiel uszkodził kryształ zasilający barierę Sanktuarium", "Roswaal odprawił zakazany rytuał przyzwania w lesie"],
      answer: 0,
      hint: "Wewnątrz Zamku Snów kara Wiedźmy nie mogła sięgnąć Subaru, więc wściekły Cień wylał się na świat fizyczny.",
      explain: "Wyznanie prawdy o Powrocie przez Śmierć Echidnie w Zamku Snów sprowokowało furię Wiedźmy Zazdrości, która natychmiast pochłonęła Sanktuarium."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego nad Sanktuarium niespodziewanie spadł gęsty śnieg, który sprowadził Wielkiego Królika?",
      options: ["Roswaal celowo zmienił pogodę potężną magią, by przyciągnąć bestię", "Puck stracił kontrolę nad swoim kryształem w kieszeni Emilii", "Bariera Sanktuarium pękła i wpuściła mróz z północy królestwa", "Echidna obniżyła temperaturę, aby przyspieszyć nadejście Prób"],
      answer: 0,
      hint: "Wielki Królik instynktownie kieruje się w stronę miejsc o ogromnym stężeniu many.",
      explain: "Roswaal użył potężnej magii do wywołania sztucznej śnieżycy — ogromne stężenie many natychmiast zwabiło do Sanktuarium Wielkiego Królika."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Co zobaczyła Emilia podczas Drugiej Próby („Niemożliwej Teraźniejszości”) w 22. odcinku 2. sezonu?",
      options: ["Szczęśliwe, spokojne życie w Lesie Elior z żyjącymi Fortuną i Geuse’em", "Alternatywną rzeczywistość, w której została już królową Luguniki", "Świat, w którym nigdy nie spotkała Subaru ani Roswaala", "Zamarznięty Las Elior, w którym wszystkie elfy zostały już uwolnione"],
      answer: 0,
      hint: "Była to kusząca wizja świata, w którym tragedia sprzed stu lat nigdy nie miała miejsca.",
      explain: "Druga Próba pokazała Emilii szczęśliwe życie u boku żyjącej Fortuny i poczytalnego Geuse’a — musiała jednak odrzucić tę iluzję, by ruszyć dalej."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Co było treścią Trzeciej Próby w Grobowcu Sanktuarium, którą Emilia przeszła w 22. odcinku?",
      options: ["Wizje nadchodzących katastrof i gorzkich słów z możliwych przyszłości", "Starcie na zaklęcia lodu z projekcją samej Wiedźmy Chciwości", "Konieczność wyrzeczenia się prawa do udziału w Wyborze Królewskim", "Odnalezienie prawdziwego imienia Wiedźmy Zazdrości w ciemności"],
      answer: 0,
      hint: "Trzy Próby Sanktuarium obejmowały kolejno Przeszłość, Teraźniejszość oraz Przyszłość.",
      explain: "W Trzeciej Próbie Emilia usłyszała urywki tragicznych głosów i scen z nadchodzących katastrof, mimo których postanowiła nie cofnąć się przed przyszłością."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego Subaru nie mógł już sam wejść do Grobowca i podejść do kolejnych Prób po 13. odcinku?",
      options: ["Echidna odebrała mu kwalifikację po tym, jak odrzucił jej kontrakt", "Pęknięcie jego Bramy uniemożliwiło mu przekroczenie progu Grobowca", "Cień Satelli zablokował mu dostęp po incydencie w Sanktuarium", "Każdy śmiałek mógł wejść do Grobowca najwyżej dwa razy w życiu"],
      answer: 0,
      hint: "Stwierdziła chłodno, że skoro nie zamierza z nią współpracować, nie ma już tu czego szukać.",
      explain: "Po tym, jak Subaru odrzucił propozycję kontraktu Echidny na wielkiej Herbaciarni, Wiedźma odebrała mu prawo do podchodzenia do Prób."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Kto przerwał śmiertelnie groźną iluzję Carmilli na Herbaciarni w 12. odcinku, gdy Subaru przestał już oddychać?",
      options: ["Sama Carmilla, wyłączając moc, gdy zobaczyła, że Subaru się dusi", "Minerva, która uderzyła Subaru pięścią, by przywrócić mu oddech", "Typhon, która odepchnęła Carmillę z dala od stołu herbacianego", "Sekhmet, która przerwała iluzję swoją Niewidzialną Ręką"],
      answer: 0,
      hint: "Subaru zorientował się, że to nie jest prawdziwa Rem, gdy zauważył nienaturalne bicie własnego serca.",
      explain: "Carmilla sama wyłączyła działanie „Beztwarzowej Panny Młodej”, kiedy uświadomiła sobie, że Subaru dusi się od jej obecności — chciała go pocieszyć, a nie zabić."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Puck ostatecznie umożliwił Emilii odzyskanie zapieczętowanych wspomnień z Lasu Elior?",
      options: ["Świadomie zerwał swój kontrakt z Emilią, zdejmując tym samym pieczęć", "Przekazał wszystkie jej wspomnienia Subaru podczas snu w Grobowcu", "Użył kryształu Pyroxene, aby rozbić zaklęcie rzucone przez Pandorę", "Poprosił Beatrice o usunięcie blokady z umysłu Emilii magią Yin"],
      answer: 0,
      hint: "Przez to aż do znalezienia odpowiednio czystego kryształu nie mógł już manifestować się u jej boku.",
      explain: "Puck celowo rozwiązał kontrakt z Emilią, wiedząc, że tylko zdjęcie pieczęci z jej pamięci pozwoli jej dorosnąć i samodzielnie zdać Próby."
    },

    // =======================================================================
    // SEZON 2 — CYTATY (20)
    // =======================================================================
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Wybierz mnie!”",
      q: "Komu Subaru rzucił te słynne dwa słowa w płonącej Zakazanej Bibliotece w 24. odcinku?",
      options: ["Beatrice", "Emilii", "Echidnie", "Ram"],
      answer: 0,
      hint: "Po czterystu latach czekania w samotności wreszcie chwyciła wyciągniętą dłoń.",
      explain: "Subaru nie skłamał, że jest „Tą Osobą” — zamiast tego poprosił Beatrice, by sama zdecydowała i wybrała właśnie jego."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Czy masz ochotę na filiżankę herbaty? Zaparzona jest z moich własnych płynów ustrojowych.”",
      q: "Która Wiedźma przywitała w tak osobliwy sposób Subaru w Zamku Snów?",
      options: ["Echidna", "Minerva", "Carmilla", "Typhon"],
      answer: 0,
      hint: "Subaru po usłyszeniu tego wyjaśnienia natychmiast wypluł łyk napoju.",
      explain: "Herbata Echidny, Wiedźmy Chciwości, posłużyła przy okazji do ustabilizowania uśpionego Czynnika Lenistwa w ciele Subaru."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Nazywam się Emilia. Po prostu Emilia!”",
      q: "W którym przełomowym momencie 2. sezonu Emilia wykrzyczała to z nową siłą i bez wstydu?",
      options: ["Gdy zdała Pierwszą Próbę i stanęła naprzeciw Echidny w Grobowcu", "Gdy po raz pierwszy skonfrontowała się z Garfielem na skraju lasu", "Gdy oficjalnie pasowała Subaru na swojego rycerza na balu", "Gdy odrzuciła propozycję Roswaala dotyczącą wycofania się z Wyboru"],
      answer: 0,
      hint: "Odzyskała wtedy bolesne wspomnienia z Lasu Elior i przestała uciekać od własnej przeszłości.",
      explain: "Po pokonaniu Pierwszej Próby w 19. odcinku Emilia stanęła przed chłodną Echidną i z dumą potwierdziła własną tożsamość."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Jeśli nie potrafisz kochać samej siebie, pozwól, że ja będę cię kochał za dwoje!”",
      q: "Do kogo Subaru skierował te słowa podczas burzliwej rozmowy w Grobowcu w 15. odcinku?",
      options: ["Do Emilii", "Do Beatrice", "Do Ram", "Do Frederiki"],
      answer: 0,
      hint: "Chwilę po tej kłótni doszło do ich pierwszego pocałunku.",
      explain: "W odcinku „A Reason to Believe” Subaru przestał chronić Emilię kłamstwami i szczerością odbudował jej wiarę w samą siebie."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Dbaj o siebie, synu… nawet jeśli świat bywa ciężki, nigdy nie zapominaj, że jesteś naszym skarbem.”",
      q: "Z kim Subaru odbył wzruszającą rozmowę podczas Pierwszej Próby w odcinku „Parent and Child”?",
      options: ["Z Kenichim i Naoko Natsuki", "Z Wilhelmem i Theresią van Astrea", "Z Roswaalem i Echidną", "Z Fortuną i Geuse’em"],
      answer: 0,
      hint: "Ojciec wcześniej rzucił go na materac zapaśniczym chwytem, zanim porozmawiali poważnie.",
      explain: "Pożegnanie z rodzicami Kenichim i Naoko pozwoliło Subaru wyjść z cienia dawnych kompleksów i zaakceptować samego siebie."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Nikt nie potrafi podnieść kamienia Quaina w pojedynkę.”",
      q: "Do której postaci należy to charakterystyczne powiedzenie, będące też tytułem 16. odcinka 2. sezonu?",
      options: ["Do Garfiela Tinsela", "Do Otto Suwena", "Do Roswaala L. Mathersa", "Do starego Roma"],
      answer: 0,
      hint: "Uwielbiał wplatać w swoje wypowiedzi stare przysłowia i szczerzyć przy tym ostre kły.",
      explain: "Garfiel często cytował powiedzenie o kamieniu Quaina — a walka z Subaru i Otto uzmysłowiła mu, że sam także potrzebuje przyjaciół."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Wśród osób, które chcesz ocalić… uwzględnij wreszcie także samego siebie.”",
      q: "Kto skierował do zapłakanego Subaru tę zaskakująco ciepłą prośbę na wielkiej Herbaciarni Wiedźm?",
      options: ["Satella", "Echidna", "Sekhmet", "Daphne"],
      answer: 0,
      hint: "Pojawiła się pod koniec 13. odcinka, przypominając mu, że jego własne życie również ma wartość.",
      explain: "Satella (Wiedźma Zazdrości) błagała Subaru, by przestał traktować swoje życie jak jednorazowe narzędzie i kochał także samego siebie."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Dlaczego nie jesteś Tą Osobą?! Zabij mnie… proszę, po prostu mnie zabij!”",
      q: "Kto w rozpaczy błagał Subaru o śmierć w mrocznym 11. odcinku 2. sezonu?",
      options: ["Beatrice", "Emilia", "Frederica Baumann", "Ryuzu Shima"],
      answer: 0,
      hint: "Rozmowa odbyła się w Zakazanej Bibliotece tuż przed wtargnięciem Elsy.",
      explain: "Wycieńczona czterystuletnim oczekiwaniem Beatrice pragnęła końca swojego kontraktu, zanim w finałowej pętli Subaru ją uratował."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Przyjmij mój zakład — jeśli wygram, przestaniesz działać za naszymi plecami i staniesz po naszej stronie.”",
      q: "Z kim Subaru zawarł pamiętny zakład z 14. odcinka zatytułowanego „Straight Bet”?",
      options: ["Z Roswaalem", "Z Echidną", "Z Garfielem", "Z Regulusem"],
      answer: 0,
      hint: "Stawką była duszna przymusowa lojalność — Subaru musiał uratować jednocześnie Sanktuarium i posiadłość w jednej pętli.",
      explain: "Subaru wyzwał Roswaala na uczciwy zakład i dzięki pomocy Otto, Garfiela, Ram, Emilii oraz Beatrice całkowicie pokrzyżował zapis Ewangelii."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Od czego w końcu są przyjaciele, Natsuki-san? Nie musisz wszystkiego dźwigać sam!”",
      q: "Który bohater wyprowadził Subaru z załamania i zyskał jego pełne zaufanie w środku 2. sezonu?",
      options: ["Otto Suwen", "Garfiel Tinsel", "Julius Juukulius", "Felix Argyle"],
      answer: 0,
      hint: "Wcześniej w 1. sezonie spanikował przy Wielorybie, ale w Sanktuarium okazał się niezastąpionym sojusznikiem.",
      explain: "Otto Suwen udowodnił, że jest najwierniejszym przyjacielem Subaru i stał się kluczową kartą, której nie przewidywała księga Roswaala."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Moim jedynym pragnieniem jest zaspokojenie bezgranicznej ciekawości.”",
      q: "Która z Wiedźm Grzechu wygłosiła długi monolog z propozycją kontraktu opartego na takiej właśnie filozofii?",
      options: ["Echidna", "Minerva", "Carmilla", "Satella"],
      answer: 0,
      hint: "Nie cofnęłaby się przed żadną liczbą śmierci Subaru, byle tylko zebrać wszystkie możliwe dane o świecie.",
      explain: "Echidna (Wiedźma Chciwości) pragnęła wykorzystać Powrót przez Śmierć Subaru jako niewyczerpane źródło wiedzy, nie zważając na jego cierpienie."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Jeśli ta przeklęta księga trzyma cię w przeszłości od czterystu lat, to sama ją zniszczę!”",
      q: "Która postać stawiła czoła Roswaalowi u boku Pucka, by uwolnić go od obsesji Ewangelii?",
      options: ["Ram", "Beatrice", "Emilia", "Frederica Baumann"],
      answer: 0,
      hint: "Mimo potwornego bólu wynikającego z braku rogu nie cofnęła się przed otwartą walką z margrabią.",
      explain: "Ram kochała Roswaala na tyle mocno, by przeciwstawić się jego woli i spalić jego Ewangelię na jego oczach."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Moja miłość jest jak puste naczynie — chcę tylko zobaczyć, kogo wybierzesz po czterystu latach.”",
      q: "Czego dotyczyło okrutne wyznanie Echidny na temat polecenia wydanego Beatrice przed czterystu laty?",
      options: ["„Ta Osoba” nigdy nie istniała, a całe czekanie było eksperymentem Echidny", "„Tą Osobą” od początku miał być pierwszy margrabia Roswaal A.", "„Tą Osobą” miał zostać dopiero przyszły król Luguniki", "„Ta Osoba” zginęła sto lat wcześniej podczas ataku na Las Elior"],
      answer: 0,
      hint: "Echidna była ciekawa, kogo sztuczny duch zdoła samodzielnie zaakceptować jako swojego partnera.",
      explain: "Echidna nie wskazała żadnej konkretnej osoby — zostawiła Beatrice z otwartym rozkazem z czystej, bezdusznej ciekawości."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Nienawidzę cię, córko Wiedźmy! Twoje samo istnienie doprowadza mnie do szału!”",
      q: "Która Wiedźma okazała Emilii niespodziewaną, lodowatą wrogość podczas jej Pierwszej Próby w Grobowcu?",
      options: ["Echidna", "Minerva", "Carmilla", "Daphne"],
      answer: 0,
      hint: "Dla Subaru była uprzejma i ciekawa, lecz w stosunku do Emilii nie ukrywała jawnej pogardy.",
      explain: "Echidna żywiła wobec Emilii głęboką, chłodną niechęć — ostro kontrastującą z uprzejmą maską, którą zakładała przed Subaru."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Twoje oczy nie były tutaj. Arcybiskup Chciwości nigdy nie przybył do tego lasu.”",
      q: "Kto wypowiedział słowa, które dosłownie wymazały obecność Regulusa Corneasa z Lasu Elior?",
      options: ["Pandora", "Echidna", "Satella", "Fortuna"],
      answer: 0,
      hint: "Szła boso w białej sukni i potrafiła przepisywać wydarzenia wedle własnego kaprysu.",
      explain: "Pandora, Wiedźma Próżności, jednym krótkim stwierdzeniem odesłała Regulusa do jego posiadłości, cofając wszystkie skutki jego ataku."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Grzesznik? Jeśli nie jesteś zły, to przecież wcale nie będzie bolało!”",
      q: "Która Wiedźma o dziecięcym wyglądzie osądzała w tak makabryczny sposób Subaru na Herbaciarni?",
      options: ["Typhon", "Daphne", "Carmilla", "Pandora"],
      answer: 0,
      hint: "Jednym dotknięciem rozkruszyła rękę Subaru jak kruche szkło, ponieważ czuł wyrzuty sumienia.",
      explain: "Typhon, Wiedźma Pychy, kierowała się okrutną dziecięcą logiką: każdy, kto czuł w głębi serca winę, był dla niej „złym człowiekiem”."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Jedz, żeby nie umrzeć z głodu — a jeśli nie masz siły walczyć, sam stań się posiłkiem.”",
      q: "Która Wiedźma wyznawała taką bezwzględną filozofię łańcucha pokarmowego?",
      options: ["Daphne", "Sekhmet", "Minerva", "Typhon"],
      answer: 0,
      hint: "W Zamku Snów pojawiała się przykuta do wielkiej trumny niesionej przez kamienną stonogę.",
      explain: "Daphne, Wiedźma Obżarstwa, uważała głód za największą tragedię świata — z tej pokrętnej idei stworzyła Trzy Wielkie Mabeasty."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Jestem zbyt zmęczona nawet na to, żeby oddychać… więc po prostu zniknij mi z oczu.”",
      q: "Do której wyjątkowo potężnej Wiedźmy pasuje tak skrajnie flegmatyczne podejście na Herbaciarni?",
      options: ["Sekhmet", "Carmilla", "Echidna", "Minerva"],
      answer: 0,
      hint: "Miała długie purpurowe włosy i jednym leniwym ruchem potrafiła uciszyć spór innych Wiedźm.",
      explain: "Sekhmet, Wiedźma Lenistwa, mimo pozornego wyczerpania była najpotężniejszą bojowo spośród wszystkich sześciu Wiedźm poza Satellą."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Przestań się bezmyślnie ranić! Jeśli jeszcze raz zrobisz sobie krzywdę, znów ci przyłożę!”",
      q: "Która Wiedźma reagowała gniewem na ludzkie cierpienie i leczyła rany Subaru ciosami pięści?",
      options: ["Minerva", "Typhon", "Carmilla", "Sekhmet"],
      answer: 0,
      hint: "Jej leczenie miało jednak straszną cenę — wysysało manę z innego zakątka świata, wywołując tam katastrofy.",
      explain: "Minerva, Wiedźma Gniewu, nie mogła znieść widoku czyjegoś bólu i natychmiast przywracała rany do porządku uderzeniami pięści."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Jakież to przygnębiające… czy zawsze musicie zmuszać mnie do wysiłku?”",
      q: "Kto przed czterystu laty posługiwał się tak przeciągłą, melancholijną manierą mowy, którą później przejął Roswaal?",
      options: ["Hektor", "Geuse", "Regulus Corneas", "Echidna"],
      answer: 0,
      hint: "Zaatakował Sanktuarium Echidny, przygniatając rywali niewidzialną siłą grawitacji.",
      explain: "Hektor, Czarnoksiężnik Melancholii, upokorzył młodego Roswaala A. Mathersa — a ten na pamiątkę porażki przyswoił sobie jego sposób mówienia."
    },

    // =======================================================================
    // SEZON 2 — LORE & MAGIA (30)
    // =======================================================================
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Ile głównych Wiedźm Grzechu, łącznie z Wiedźmą Zazdrości, istniało przed czterystu laty?",
      options: ["7 Wiedźm Grzechu", "5 Wiedźm Grzechu", "6 Wiedźm Grzechu", "9 Wiedźm Grzechu"],
      answer: 0,
      hint: "Ich tytuły odpowiadają klasycznej liście siedmiu grzechów głównych.",
      explain: "Siedem głównych Wiedźm Grzechu to: Satella (Zazdrość), Echidna (Chciwość), Minerva (Gniew), Sekhmet (Lenistwo), Typhon (Pycha), Carmilla (Pożądanie) i Daphne (Obżarstwo)."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Jakiego koloru włosy ma Echidna, Wiedźma Chciwości?",
      options: ["Śnieżnobiałe", "Kruczoczarne", "Purpurowe", "Złociste"],
      answer: 0,
      hint: "Tworzą mocny kontrast z jej czarną suknią oraz czarną spinką w kształcie motyla.",
      explain: "Echidna ma śnieżnobiałe włosy i białe rzęsy zestawione z całkowicie czarnym strojem."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "W jakiego drapieżnika potrafi zamienić się Garfiel Tinsel podczas walki?",
      options: ["W gigantycznego złotego tygrysa", "W srebrnego wilka śnieżnego", "W czarnego lwa o złotych oczach", "W opancerzonego niedźwiedzia"],
      answer: 0,
      hint: "Odziedziczył tę krew bestioczłowieka razem ze swoją starszą siostrą Fredericą.",
      explain: "Garfiel potrafi przejść w częściową lub pełną przemianę w potężnego złotego tygrysa o niszczycielskiej sile fizycznej."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się wymiar snu stworzony przez duszę Echidny, w którym gościła Subaru na herbatę?",
      options: ["Zamek Snów", "Ogród Cieni", "Zakazana Biblioteka", "Grobowiec Czasu"],
      answer: 0,
      hint: "Miał postać bezkresnej zielonej łąki z białym stołem herbacianym pośrodku.",
      explain: "W Zamku Snów (Castle of Dreams) Echidna gromadziła dusze pozostałych Wiedźm Grzechu i rozmawiała z gośćmi Grobowca."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Czego dotyczyła Pierwsza Próba w Grobowcu Sanktuarium?",
      options: ["Stawienia czoła własnej przeszłości", "Przeżycia niemożliwej teraźniejszości", "Zobaczenia nadchodzącej przyszłości", "Pokonania projekcji dawnego rywala"],
      answer: 0,
      hint: "Dla Subaru był to powrót do domu w Japonii, a dla Emilii — do Lasu Elior.",
      explain: "Trzy Próby Sanktuarium obejmują kolejno: Przeszłość, Niemożliwą Teraźniejszość oraz Przyszłość."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Kto został ujawniony w 2. sezonie jako prawdziwa twórczyni i „Matka” sztucznego ducha Beatrice?",
      options: ["Echidna", "Satella", "Fortuna", "Ryuzu Meyer"],
      answer: 0,
      hint: "To ona powierzyła Beatrice Zakazaną Bibliotekę i nakazała jej czekać na „Tę Osobę”.",
      explain: "Echidna stworzyła Beatrice 400 lat temu, by strzegła zbioru jej wiedzy w Zakazanej Bibliotece."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Jaki przydomek nosi Garfiel Tinsel wśród mieszkańców Sanktuarium?",
      options: ["Tarcza Sanktuarium", "Kieł Sanktuarium", "Strażnik Grobowca", "Pięść Lasu"],
      answer: 0,
      hint: "Symbolizuje rolę obrońcy pilnującego bezpieczeństwa mieszkańców za barierą.",
      explain: "Garfiel nosił miano Tarczy Sanktuarium — początkowo nie dopuszczając nikogo z zewnątrz, a później stając się wiernym obrońcą obozu Emilii."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Czym w świecie Re:Zero jest potwór zwany Guiltylowe, którego Meili nasłała na rezydencję Roswaala?",
      options: ["Potężnym Mabeastem o ciele lwa i wężowym ogonie", "Starodawnym duchem ziemi pilnującym lasu Arlam", "Młodszym bratem Białego Wieloryba z rodziny ryb", "Zaczarowanym strażnikiem stworzonym przez Echidnę"],
      answer: 0,
      hint: "Jego martwe cielsko posłużyło Garfielowi do przygniecenia Elsy w płonącej rezydencji.",
      explain: "Guiltylowe to niezwykle groźny, wielki jak koń Mabeast o lwim ciele i ogonie węża, kierowany przez Meili podczas szturmu na posiadłość."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Na czym polega przerażająca właściwość Wielkiego Królika, przez którą tak trudno go pokonać?",
      options: ["Mnoży się bez końca, dopóki żyje choćby jeden osobnik", "Wymazuje wspomnienia o każdym, kto zostanie ugryziony", "Dzieli obrażenia ze wszystkimi ludźmi w promieniu mili", "Rozpyla truciznę zamieniającą całą okolicę w pustkowie"],
      answer: 0,
      hint: "Dlatego zwykłe zabijanie pojedynczych osobników mieczem czy magią nigdy nie wystarcza.",
      explain: "Wszystkie kopie Wielkiego Królika mają wspólną świadomość i potrafią dzielić się w nieskończoność — trzeba wyeliminować całą hordę w jednym momencie."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Która z Wiedźm Grzechu leczyła cudze rany, zadając poszkodowanym potężne ciosy pięścią?",
      options: ["Minerva", "Daphne", "Typhon", "Carmilla"],
      answer: 0,
      hint: "Jej moc miała jednak tragiczny efekt uboczny — wysysała manę z odległych stron świata, wywołując klęski żywiołowe.",
      explain: "Minerva, Wiedźma Gniewu, nienawidziła ludzkiego bólu i natychmiast goiła rany ciosami, lecz jej leczenie rodziło katastrofy w losowych zakątkach świata."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Która z Wiedźm Grzechu stworzyła Trzy Wielkie Mabeasty, w tym Białego Wieloryba i Wielkiego Królika?",
      options: ["Daphne", "Echidna", "Sekhmet", "Pandora"],
      answer: 0,
      hint: "Na Herbaciarni miała przewiązane oczy i była skuta łańcuchami przy trumnie.",
      explain: "Daphne, Wiedźma Obżarstwa, stworzyła Trzy Wielkie Mabeasty z przewrotnej idei, aby na świecie nigdy nie zabrakło „pożywienia”."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Dlaczego barierę Sanktuarium mogli swobodnie opuszczać ludzie czystej krwi, a nie mogli mieszańcy?",
      options: ["Bariera oparta na duszy półelfki Ryuzu zatrzymywała mieszańców", "Osoby mieszanej krwi traciły przy granicy całą zgromadzoną manę", "Roswaal rzucił zaklęcie ograniczające wyjście wyłącznie półludziom", "Bariera reagowała jedynie na osoby mające kontakt z magią ognia"],
      answer: 0,
      hint: "Z tego powodu Subaru i Otto mogli wyjeżdżać do posiadłości, podczas gdy Emilia i Garfiel zostawali w środku.",
      explain: "Bariera Sanktuarium została zbudowana z oryginalnej Ryuzu Meyer tak, by reagować na mieszaną krew — pierwotnie jako schronienie, a z czasem jako więzienie."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jakim Boskim Błogosławieństwem dysponuje Otto Suwen?",
      options: ["Błogosławieństwem Języka Dusz", "Błogosławieństwem Wskazania Wiatru", "Błogosławieństwem Duchów Ziemi", "Błogosławieństwem Kontroli Mabeastów"],
      answer: 0,
      hint: "W dzieciństwie omal nie doprowadziło go ono do obłędu przez zgiełk głosów wszystkich stworzeń wokół.",
      explain: "Błogosławieństwo Języka Dusz pozwala Otto rozumieć i rozmawiać ze zwierzętami, owadami oraz smokami ziemnymi."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "W jaki sposób Roswaal przeżył aż czterysta lat od czasów Echidny i powstania Sanktuarium?",
      options: ["Przenosił swoją duszę w ciała kolejnych potomków rodu Mathersów", "Zawarł z Echidną kontrakt zapewniający mu wieczną młodość ciała", "Korzystał z Czynnika Wiedźmy zatrzymującego starzenie organizmu", "Używał klonów własnego ciała tworzonych w laboratorium Sanktuarium"],
      answer: 0,
      hint: "Litera „L” w jego pełnym imieniu oznacza już dwunaste pokolenie tej samej linii.",
      explain: "Pierwszy margrabia, Roswaal A. Mathers, posługiwał się zakazaną magią transferu duszy, przejmując ciała kolejnych swoich potomków aż do Roswaala L."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jaką funkcję pełniły świadome kopie Ryuzu Meyer w Sanktuarium?",
      options: ["Zarządzały Sanktuarium i podtrzymywały działanie bariery z kryształu", "Pełniły rolę bojowej straży chroniącej Grobowiec przed Kultem", "Pisały nowe strony Ewangelii dla kolejnych pokoleń rodu Mathersów", "Przechowywały po jednej czwartej wspomnień samej Echidny"],
      answer: 0,
      hint: "Tylko cztery z wielu kopii posiadały własną osobowość i zmieniały się w roli reprezentantek.",
      explain: "Oryginalna Ryuzu została uwięziona w krysztale zasilającym barierę, a jej cztery świadome klony (Arma, Bilma, Delma i Shima) administrowały Sanktuarium."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jakie Boskie Błogosławieństwo posiada Garfiel Tinsel, wzmacniające jego siłę i regenerację?",
      options: ["Błogosławieństwo Duchów Ziemi", "Błogosławieństwo Złotego Tygrysa", "Błogosławieństwo Niezniszczalnej Skóry", "Błogosławieństwo Płomiennej Krwi"],
      answer: 0,
      hint: "Działa w pełni, dopóki jego stopy dotykają bezpośrednio podłoża.",
      explain: "Błogosławieństwo Duchów Ziemi pozwala Garfielowi czerpać energię z ziemi pod stopami, zapewniając potężną siłę, obronę i szybkie leczenie ran."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Na czym polega działanie „Beztwarzowej Panny Młodej” — mocy Carmilli, Wiedźmy Pożądania?",
      options: ["Sprawia, że ofiara widzi ukochaną osobę i zapomina nawet o oddychaniu", "Odbiera przeciwnikowi wszystkie zmysły poza słuchem i dotykiem", "Zmusza każdego obserwatora do wyjawienia swoich najgłębszych sekretów", "Pozwala przejmować kontrolę nad ciałem i magią dowolnej osoby"],
      answer: 0,
      hint: "Nawet Subaru na Herbaciarni niemal udusił się z braku tchu, kiedy na nią patrzył.",
      explain: "Authority Carmilli tak całkowicie pochłania uwagę i uczucia obserwatora, że jego ciało zapomina o podstawowych odruchach, takich jak oddychanie i bicie serca."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Na czym polegała Druga Próba Sanktuarium („Niemożliwa Teraźniejszość”), którą przeszedł Subaru w 12. odcinku?",
      options: ["Pokazywała wizje tego, co działo się z jego bliskimi po jego zgonach", "Zmuszała go do pokonania własnego odbicia bez użycia zaklęć", "Odbierała mu na chwilę wszystkie wspomnienia z innego świata", "Ukazywała możliwe przyszłości, w których nigdy nie spotkał Emilii"],
      answer: 0,
      hint: "Zobaczył tam między innymi załamaną Emilię, Rem, Beatrice oraz wściekłego Pucka po swoich wcześniejszych pętlach.",
      explain: "Druga Próba zburzyła w Subaru nawyk traktowania własnej śmierci jako łatwego resetu, pokazując ból, jaki zostawiał za sobą w poprzednich światach."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Dlaczego Elsa Granhiert potrafiła w 2. sezonie przetrwać śmiertelne rany i niemal natychmiast wracać do walki?",
      options: ["Była przeklętą istotą o zdolności niemal natychmiastowej regeneracji", "Nosiła pod płaszczem ukryty kamień leczący stworzony przez Echidnę", "Posiadała Boskie Błogosławieństwo odziedziczone w królestwie Gusteko", "Zawarła kontrakt z duchem wody zasilającym jej ciało maną"],
      answer: 0,
      hint: "W opisie lore określana jest mianem „przeklętej lalki” o wampirycznej wytrzymałości.",
      explain: "Elsa była przeklętą istotą (Cursed Doll) zdolną zasklepiać nawet rozerwane ciało — aż do wyczerpania regeneracji w płonącej posiadłości."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jakie stwierdzenie na temat oficjalnego nazwiska Emilii w kanonie Re:Zero jest prawdziwe?",
      options: ["Nie posiada żadnego nazwiska i przedstawia się wyłącznie jako Emilia", "Nosi rodowe nazwisko Mathers jako oficjalna podopieczna Roswaala", "Używa nazwiska Elior na cześć wielkiego lasu zamieszkanego przez elfy", "Odziedziczyła nazwisko Fortuna po ciotce, która ją wychowała"],
      answer: 0,
      hint: "Sama podkreśliła to z dumą w Grobowcu słowami: „Nazywam się Emilia. Po prostu Emilia!”",
      explain: "W przeciwieństwie do arystokratycznych kandydatek, Emilia (podobnie jak Felt) nie posiada nazwiska rodowego."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jak działa Authority Typhon, Wiedźmy Pychy, na osoby, których dotyka?",
      options: ["Kruszy ciało każdego, kto w głębi sumienia czuje poczucie winy", "Spala na popiół każdego, kto skłamał choć raz w jej obecności", "Odbiera ofierze wszystkie posiadane Błogosławieństwa na zawsze", "Zatrzymuje upływ czasu wokół ciała ofiary aż do jej uduszenia"],
      answer: 0,
      hint: "Gdyby osądzana osoba była absolutnie przekonana o własnej niewinności, dotyk nie zrobiłby jej krzywdy.",
      explain: "Moc Typhon opiera się na własnym poczuciu winy ofiary — Subaru rozpadł się bez bólu jak szkło, bo sam uważał się za grzesznika."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Która spośród pozostałych sześciu Wiedźm Grzechu poza Satellą uchodziła za najpotężniejszą w otwartej walce?",
      options: ["Sekhmet", "Echidna", "Minerva", "Daphne"],
      answer: 0,
      hint: "Jej potężna moc pozwalała jej rzekomo pokonać pozostałe pięć Wiedźm naraz w ułamku chwili.",
      explain: "Sekhmet, Wiedźma Lenistwa, dysponowała przytłaczającą mocą Niewidzialnych Rąk i jako jedyna poza Satellą potrafiła stawić czoła samemu Boskiemu Smokowi."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jakie dwa dawne, archaiczne grzechy spoza głównej siódemki reprezentują Pandora oraz Hektor?",
      options: ["Pandora reprezentuje Próżność, a Hektor Melancholię", "Pandora reprezentuje Fałsz, a Hektor Rozpacz", "Pandora reprezentuje Pychę, a Hektor Lenistwo", "Pandora reprezentuje Chaos, a Hektor Samotność"],
      answer: 0,
      hint: "W dawnej tradycji te dwa grzechy funkcjonowały przed skróceniem listy grzechów głównych do siedmiu.",
      explain: "Pandora jest Wiedźmą Próżności (Vainglory), natomiast Hektor nosi miano Czarnoksiężnika Melancholii (Melancholy)."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Czym różniły się czarne księgi Roswaala i Beatrice od zwykłych Ewangelii wyznawców Kultu Wiedźmy?",
      options: ["Były znacznie wierniejszymi kopiami Księgi Mądrości Echidny", "Mogły być odczytywane przez każdego maga żywiołu Yin", "Zapisywały wyłącznie przeszłość zamiast przyszłych wydarzeń", "Powstały dopiero sto lat temu podczas ataku na Las Elior"],
      answer: 0,
      hint: "Właśnie z tego powodu plan Roswaala działał z niesamowitą precyzją, dopóki nie pojawił się nieprzewidziany Otto.",
      explain: "Oryginałem była Księga Mądrości (Tome of Wisdom) Echidny — dwie kopie podarowane Roswaalowi i Beatrice przewyższały precyzją zwykłe Ewangelie Kultu."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jakiego rodzaju mocą posługuje się Meili Portroute, aby wydawać rozkazy hordom Mabeastów?",
      options: ["Boskim Błogosławieństwem Kontroli Mabeastów", "Authority Obżarstwa odziedziczonym po Daphne", "Zakazanym zaklęciem hipnozy żywiołu Yin", "Kontraktem z ukrytym Wielkim Duchem Lasu"],
      answer: 0,
      hint: "Jest to wrodzony dar nadany przez świat, a nie Czynnik Wiedźmy.",
      explain: "Meili nie ma Authority — posługuje się rzadkim Boskim Błogosławieństwem Kontroli Mabeastów, dzięki któremu sterowała Ulgarmami i Guiltylowe."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się trzeci Wielki Mabeast stworzony przez Daphne obok Białego Wieloryba i Wielkiego Królika?",
      options: ["Czarny Wąż", "Szkarłatny Smok", "Szary Lew", "Złoty Skorpion"],
      answer: 0,
      hint: "To właśnie tego roznoszącego zarazy potwora przywołała Pandora do Lasu Elior.",
      explain: "Trzy Wielkie Mabeasty stworzone przez Daphne to Biały Wieloryb, Wielki Królik oraz roznoszący śmiertelne choroby Czarny Wąż (Black Serpent)."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Dlaczego na mocy nowego kontraktu z końca 2. sezonu Beatrice może pobierać manę wyłącznie od Subaru?",
      options: ["To warunek ich paktu, który chroni Subaru przed zatruciem maną", "Pożar biblioteki pozbawił ją zdolności wchłaniania many z powietrza", "Roswaal nałożył na nią ograniczenie w zamian za zwolnienie z długu", "Takie ograniczenie dotyczy każdego sztucznego ducha po 400 latach"],
      answer: 0,
      hint: "Po rozbiciu Bramy Subaru gromadzi w ciele nadwyżkę many, którą trzeba regularnie odprowadzać.",
      explain: "Ich kontrakt tworzy wzajemną zależność: Beatrice usuwa nadmiar many z ciała Subaru, ratując go przed zatruciem, ale nie może już pobierać many z otoczenia ani od innych."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Z czego według relacji z 2. sezonu wykonana była czarna skrzynka, w której Geuse przechowywał Czynnik Lenistwa?",
      options: ["Z kości Mędrca Flügela", "Z rogu Boskiego Smoka Volcaniki", "Z czarnego kryształu z Zamku Snów", "Z popiołów pierwszego domu Mathersów"],
      answer: 0,
      hint: "Geuse przepraszał tego dawnego sojusznika, zanim otworzył skrzynkę w Lesie Elior.",
      explain: "Pudełko skrywające Czynnik Wiedźmy Lenistwa było wykonane z kości Mędrca Flügela — Geuse złamał dane mu słowo, by bronić Fortuny i Emilii."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jaki był prawdziwy, ukryty cel, dla którego Echidna zbudowała przed czterystu laty laboratorium w Sanktuarium?",
      options: ["Badania nad nieśmiertelnością poprzez transfer duszy do klonów", "Stworzenie armii półludzi mającej obalić Boskiego Smoka", "Zbudowanie więzienia mającego utrzymać w ukryciu Hektora", "Wyhodowanie nowych kopii Trzech Wielkich Mabeastów Daphne"],
      answer: 0,
      hint: "Kopie Ryuzu Meyer nie powstały wyłącznie po to, by opiekować się spokojną wioską.",
      explain: "Sanktuarium było w rzeczywistości eksperymentalnym ośrodkiem Echidny służącym do badań nad nieśmiertelnością i przenoszeniem duszy w nowe naczynia."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jakie jest pełne imię pierwszego pokolenia margrabiego Mathersa, który był uczniem Echidny przed czterystu laty?",
      options: ["Roswaal A. Mathers", "Roswaal L. Mathers", "Roswaal E. Mathers", "Roswaal M. Mathers"],
      answer: 0,
      hint: "Każde kolejne ciało przejmowane przez margrabiego otrzymywało następną literę alfabetu.",
      explain: "Wszystko zaczęło się od Roswaala A. Mathersa 400 lat temu — obecny margrabia z czasów Subaru to już dwunaste ciało, Roswaal L. Mathers."
    },

    // =======================================================================
    // SEZON 3 — FABUŁA (28)
    // =======================================================================
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Ile czasu minęło w fabule między finałem 2. sezonu w Sanktuarium a wyjazdem do Priestelli w 3. sezonie?",
      options: ["Około 1 roku", "Około 3 miesięcy", "Około 2 tygodni", "Około 3 lat"],
      answer: 0,
      hint: "W trakcie tej przerwy Subaru zdążył opanować parkour oraz walkę biczem.",
      explain: "Po pokonaniu Wielkiego Królika minął rok względnego spokoju w posiadłości Miload, zanim nadeszło zaproszenie do Wodnego Miasta Priestella."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Która z kandydatek zaprosiła obóz Emilii do Wodnego Miasta Priestella na początku 3. sezonu?",
      options: ["Anastasia Hoshin", "Priscilla Barielle", "Crusch Karsten", "Felt"],
      answer: 0,
      hint: "Jej zaproszenie przywiózł osobiście młodszy brat Juliusa, Joshua Juukulius.",
      explain: "Anastasia zaprosiła obóz Emilii do Priestelli pod pretekstem możliwości zakupu wyjątkowo czystego kryształu magicznego dla Pucka."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Co zrobił Regulus Corneas z Emilią na początku szturmu Kultu Wiedźmy na Priestellę?",
      options: ["Porwał ją do kościoła, by zmusić ją do zostania swoją żoną", "Uwięził ją w zalanej wieży kontrolnej na obrzeżach miasta", "Przekazał ją Capelli jako zakładniczkę w ratuszu miejskim", "Zamknął ją w podziemnym schronie razem z mieszkańcami"],
      answer: 0,
      hint: "Kazał jej założyć białą suknię ślubną i nazwał ją swoją „żoną numer 79”.",
      explain: "Regulus uprowadził Emilię podczas chaosu na placu i przygotował w kościele przymusową ceremonię ślubną, którą przerwali Subaru i Reinhard."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Który Arcybiskup jako pierwszy zaatakował Subaru na placu z wieżą zegarową w premierowym odcinku 3. sezonu?",
      options: ["Sirius Romanee-Conti", "Regulus Corneas", "Capella Emerada Lugunica", "Roy Alphard"],
      answer: 0,
      hint: "Obandażowana postać posługująca się płonącymi łańcuchami i manipulująca emocjami tłumu.",
      explain: "Sirius, Arcybiskupka Gniewu, wywołała serię makabrycznych pętli już na samym początku oblężenia Priestelli."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Jakim szokującym zwrotem akcji zakończyła się bitwa o Priestellę w finałowym, 16. odcinku 3. sezonu?",
      options: ["Obżarstwo zjadło imię Juliusa i niemal nikt go już nie pamiętał", "Regulus uciekł z miasta i zabrał ze sobą Emilię do stolicy", "Capella zalała wszystkie cztery dzielnice Priestelli jednocześnie", "Sirius zdołała uwolnić się z więzienia i porwać Beatrice"],
      answer: 0,
      hint: "Najdoskonalszy Rycerz podzielił w tej scenie tragiczny los zapomnianej Rem.",
      explain: "Roy Alphard pożarł imię Juliusa Juukuliusa, przez co nawet Anastazja i jego najbliżsi przestali go rozpoznawać — pamiętał go jedynie Subaru."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Która trójka bohaterów połączyła siły w kościele w Priestelli, aby wspólnie pokonać Regulusa Corneasa?",
      options: ["Subaru, Emilia oraz Reinhard", "Subaru, Julius oraz Garfiel", "Reinhard, Priscilla oraz Wilhelm", "Emilia, Beatrice oraz Otto"],
      answer: 0,
      hint: "Każde z nich miało niezastąpioną rolę: rozgryzienie zagadki, zneutralizowanie żon oraz czystą siłę fizyczną.",
      explain: "Subaru rozszyfrował sekret Serca Lwa, Emilia zamroziła żony w bezpiecznej stazie, a Reinhard zadał Regulusowi ostateczne ciosy."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "W jaki sposób Subaru podniósł na duchu przerażonych mieszkańców Priestelli w 7. odcinku 3. sezonu?",
      options: ["Wygłosił szczerą przemowę przez miejskie głośniki w wieży", "Pokonał jednego z Arcybiskupów na głównym placu miasta", "Wystrzelił nad kanałami znak świetlny wzywający posiłki", "Odczytał królewski edykt podpisany przez wszystkie kandydatki"],
      answer: 0,
      hint: "Zamiast udawać niezwyciężonego bohatera, przyznał, że też jest słaby, ale razem przetrwają atak.",
      explain: "Transmisja Subaru przez miejskie megafony przełamała paraliżującą panikę wywołaną wcześniej przez Capellę i zjednoczyła obrońców Priestelli."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Co zrobiła Capella Emerada Lugunica z Crusch Karsten podczas próby odbicia ratusza w Priestelli?",
      options: ["Zainfekowała ją przeklętą smoczą krwią powodującą agonię", "Pożarła jej imię i wymazała pamięć o niej z całego miasta", "Zamieniła ją na stałe w bezbronnego, przerażonego owada", "Przejęła kontrolę nad jej umysłem, zmuszając ją do ataku"],
      answer: 0,
      hint: "Skórę Crusch pokryły czarne żyły, a nawet talent leczniczy Felixa nie potrafił od razu cofnąć tej klątwy.",
      explain: "Capella skaziła Crusch przeklętą smoczą krwią, wywołując u niej straszliwe cierpienie, które wyłączyło ją z dalszych walk."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Kogo niespodziewanie spotkał Garfiel na ulicach Priestelli, co całkowicie rozbiło go emocjonalnie?",
      options: ["Swoją zaginioną matkę, która straciła pamięć i ma nową rodzinę", "Swojego nieznanego ojca służącego w straży miejskiej Priestelli", "Wskrzeszoną Elsę Granhiert prowadzącą oddział Kultu Wiedźmy", "Swoją siostrę Fredericę ranną po tajnej zasadzce w kanałach"],
      answer: 0,
      hint: "Przez lata wierzył, że zginęła w lawinie po opuszczeniu Sanktuarium.",
      explain: "Garfiel rozpoznał swoją matkę (dawniej Reshię Tinsel, obecnie Realę Thompson), która po utracie pamięci założyła szczęśliwą nową rodzinę."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Z jakim legendarnym wskrzeszonym wojownikiem Garfiel stoczył swój najcięższy pojedynek w Priestelli?",
      options: ["Z Ośmioramiennym Kurganem", "Z Regulusem Corneasem", "Z Leyem Batenkaitosem", "Z Royem Alphardem"],
      answer: 0,
      hint: "Był to dawny bohater Imperium Vollachii słynący z walki czterema parami rąk.",
      explain: "Zacięty pojedynek z wskrzeszonym Ośmioramiennym Kurganem pozwolił Garfielowi pokonać dawny strach po walce z Elsą i przekroczyć własne granice."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób bardka Liliana pomogła Priscilli podczas starcia z Sirius w 11. odcinku 3. sezonu?",
      options: ["Jej pieśń i Błogosławieństwo rozbiły mentalny wpływ Sirius na tłum", "Przecięła ogniste łańcuchy Sirius ukrytym magicznym sztyletem", "Otworzyła boczną śluzę, by ugasić płomienie ogarniające plac", "Uleczyła rany Priscilli za pomocą starożytnej pieśni z Kararagi"],
      answer: 0,
      hint: "Przebiła się do uczuć mieszkańców silniej niż paraliżujący szał narzucany przez Gniew.",
      explain: "Śpiew Liliany wzmocniony jej Błogosławieństwem Telepatii przerwał synchronizację emocji Sirius, odcinając ją od żywych tarcz z tłumu."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Kto zadał ostateczny cios wskrzeszonej Theresii van Astrea podczas bitwy o Priestellę?",
      options: ["Reinhard van Astrea", "Wilhelm van Astrea", "Heinkel Astrea", "Julius Juukulius"],
      answer: 0,
      hint: "Ta bolesna konieczność pogłębiła tragiczny rozłam w rodzinie Astrea.",
      explain: "Reinhard pokonał wskrzeszoną babcię, uwalniając ją od klątwy marionetki, lecz Wilhelm nie potrafił początkowo mu tego wybaczyć."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Ile razy łącznie Subaru zginął podczas całego wątku Priestelli w 3. sezonie?",
      options: ["3 razy", "1 raz", "5 razy", "7 razy"],
      answer: 0,
      hint: "Wszystkie jego zgony w tym sezonie nastąpiły już podczas pierwszego starcia na placu z wieżą zegarową.",
      explain: "Subaru zginął w 3. sezonie dokładnie 3 razy — wszystkie trzy razy z powodu mocy Sirius na placu z wieżą zegarową, po czym przeszedł całą resztę oblężenia bez ani jednej śmierci."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Co niezwykłego zrobił Reinhard van Astrea, gdy Regulus wyrzucił go w kosmos aż na Księżyc?",
      options: ["Odbił się od powierzchni Księżyca i zeskoczył z powrotem na pole bitwy", "Przeniósł się na ziemię dzięki zaklęciu przestrzeni rzuconemu przez Beatrice", "Wskrzesił się w Priestelli po świadomym wywołaniu Błogosławieństwa Feniksa", "Zatrzymał lot w chmurach, przecinając atmosferę Smoczym Mieczem Reid"],
      answer: 0,
      hint: "Powrót zajął mu zaledwie kilka minut i całkowicie zszokował pewnego siebie Arcybiskupa.",
      explain: "Regulus użył zatrzymanego czasu, by wystrzelić Reinharda wprost na Księżyc — ale Święty Miecza po prostu wybił się z krateru i wrócił do Priestelli jak meteor."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Co cennego przywiózł do Priestelli Otto Suwen w nadziei, że miejscowy rzemieślnik zdoła to naprawić?",
      options: ["Ocalałe, spalone szczątki Ewangelii Roswaala", "Pęknięty kryształ Pucka z poprzedniego sezonu", "Uszkodzony japoński telefon Subaru z 1. sezonu", "Zapieczętowany dziennik oryginalnej Ryuzu Meyer"],
      answer: 0,
      hint: "Właśnie ten przedmiot stał się celem ataku jednego z braci Obżarstwa w mieście.",
      explain: "Otto uratował spalone resztki Księgi Mądrości Roswaala i przywiózł je do Priestelli do renowacji, co ściągnęło na niego i Felt atak Leya Batenkaitosa."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Z kim zmierzył się Wilhelm van Astrea podczas szturmu na wieże kontrolne Priestelli?",
      options: ["Ze swoją wskrzeszoną żoną Theresią van Astrea", "Ze swoim synem Heinkelem Astreą opętanym przez Gniew", "Z Ośmioramiennym Kurganem strzegącym śluzy głównej", "Z Arcybiskupką Pożądania Capellą w ruinach ratusza"],
      answer: 0,
      hint: "Przeciwniczka walczyła z dawnym kunsztem Świętej Miecza i wyglądała tak młodo jak w dniu ślubu.",
      explain: "Wilhelm stanął do rozdzierającego serce pojedynku ze wskrzeszoną Theresią, aż w decydującym momencie wkroczył Reinhard."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Kogo Sirius zrzuciła z wieży zegarowej w premierowym odcinku 3. sezonu, wywołując pierwszą śmiertelną pętlę?",
      options: ["Chłopca o imieniu Lusbel", "Bardkę Lilianę Masquerade", "Młodszego brata Juliusa, Joshuę", "Najemniczkę Mimi Pearlbaton"],
      answer: 0,
      hint: "Subaru poznał go wcześniej na placu jako przyjaciela małej Tiny.",
      explain: "Sirius spętała małego Lusbela łańcuchami i zrzuciła go z wieży, sprawiając, że cały zahipnotyzowany tłum podzielił jego strach i śmierć."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Który bohater stracił prawą rękę podczas zaciętego starcia z Royem Alphardem w Priestelli?",
      options: ["Ricardo Welkin", "Wilhelm van Astrea", "Garfiel Tinsel", "Otto Suwen"],
      answer: 0,
      hint: "Walczył ramię w ramię z Juliusem, osłaniając swoją panią Anastazję przed Obżarstwem.",
      explain: "Dowódca Żelaznego Kła, Ricardo Welkin, przyjął potężny atak Roya Alpharda, tracąc prawą rękę w obronie sojuszników."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Która z żon Regulusa okazała największą odwagę i pomogła Emilii zrozumieć sytuację uwięzionych kobiet?",
      options: ["Sylphy, żona numer 184", "Tina, córka kupca z Priestelli", "Liliana, słynna bardka miejska", "Reala, gospodyni z dzielnicy portowej"],
      answer: 0,
      hint: "Zaproponowała nawet, by wszystkie żony odebrały sobie życie, aby odebrać Regulusowi moc — na co Emilia się nie zgodziła.",
      explain: "Sylphy (żona numer 184) zdecydowała się zbuntować przeciwko tyranowi, lecz Emilia znalazła sposób, by unieszkodliwić jego moc bez zabijania żadnej z kobiet."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Emilia i Subaru wyłączyli ochronę Małego Królestwa Regulusa, nie zabijając żadnej z jego żon?",
      options: ["Emilia zamroziła żony w stazie, a Subaru zdjął ostatnią więź z Emilii", "Beatrice przeniosła wszystkie żony do kieszeni przestrzeni poza miastem", "Reinhard przeciął niewidzialne nici łączące Regulusa z jego żonami", "Emilia zniszczyła obrączki ślubne, a Reinhard zamroził serce Regulusa"],
      answer: 0,
      hint: "Gdy serca zamrożonych żon chwilowo zamarły, okazało się, że Regulus przerzucił swoje serce na samą Emilię.",
      explain: "Emilia tymczasowo zamroziła żony w lodzie bez ich zabijania, a gdy serce Regulusa przeskoczyło do samej Emilii, Subaru zmiażdżył je wewnątrz niej Niewidzialną Opatrznością."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Jak dokładnie zginął Regulus Corneas po utracie ochrony Małego Królestwa w 12. odcinku 3. sezonu?",
      options: ["Reinhard wbił go głęboko w ziemię, gdzie po wyczerpaniu mocy utonął", "Emilia zamroziła go w bloku lodu, który Reinhard roztrzaskał w pył", "Subaru udusił go Niewidzialną Opatrznością na środku ruin kościoła", "Uwolnione żony zepchnęły go w przepaść otwartej śluzy wodnej"],
      answer: 0,
      hint: "Do ostatniej chwili próbował na ślepo przekopywać się przez błoto i skały, aż natrafił na podziemną wodę.",
      explain: "Po potężnym ciosie Reinharda wbity głęboko pod ziemię Regulus nie był już w stanie dłużej zatrzymywać własnego serca i zginął marnie w zalanym tunelu."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego Heinkel Astrea przerwał naradę obrońców i przyłożył ostrze do szyi Felt w 3. sezonie?",
      options: ["Chciał zablokować udział Reinharda i zyskać wsparcie Priscilli dla żony", "Został opętany przez moc Gniewu Sirius podczas patrolu w dzielnicy", "Zawarł tajny układ z Capellą w zamian za uleczenie swojej żony", "Próbował zmusić Wilhelma do oddania mu dowództwa nad obroną miasta"],
      answer: 0,
      hint: "Jako zastępca dowódcy rycerzy służył Priscilli, desperacko szukając sposobu na obudzenie chorej żony Louanny.",
      explain: "Zgorzkniały Heinkel wykorzystał posłuszeństwo Reinharda wobec rozkazów, aby zatrzymać go z dala od walki i przypodobać się Priscilli."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Co stało się z prawą nogą Subaru po brutalnym starciu z Capellą w ratuszu Priestelli?",
      options: ["Została oderwana, lecz skażona smocza krew sama ją przyrosła i zagoiła", "Została całkowicie zmiażdżona i dopiero Felix zdołał ją złożyć magią wody", "Została zamieniona w smoczą łapę, którą usunęła dopiero Beatrice", "Została poparzona ogniem i osłonięta lodowym opatrunkiem Emilii"],
      answer: 0,
      hint: "W przeciwieństwie do cierpiącej Crusch, organizm Subaru zaskakująco dobrze zniósł kontakt z przeklętą krwią.",
      explain: "Capella oderwała Subaru nogę i skaziła ją swoją smoczą krwią — ku jej zdumieniu kończyna sama się zregenerowała, choć pozostała pokryta czarnymi żyłami."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Jakiej potężnej broni użyła Felt w Priestelli podczas desperackiego starcia z Leyem Batenkaitosem?",
      options: ["Magicznej Laski Meteora stworzonej przez Echidnę", "Smoczego Miecza Reid pożyczonego od Reinharda", "Płonącego Miecza Yang podarowanego przez Priscillę", "Kryształowego berła z ratusza rodu Muse"],
      answer: 0,
      hint: "Artefakt wysysał niemal całą manę użytkownika, aby namierzyć Bramę wroga i wystrzelić nieunikniony promień światła.",
      explain: "Felt użyła potężnej Laski Meteora Echidny z zasobów rodu Astrea, zmuszając zaskoczonego Leya Batenkaitosa do wycofania się."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Aldebaran zdołał powstrzymać i tymczasowo zakopać Capellę podczas starcia w dzielnicy śluz?",
      options: ["Zawalił na nią budynek i zatopił korytarze wodą ze śluzy", "Odcinał jej kończyny serią zaklęć wiatru, aż zabrakło jej many", "Zwabił ją w pułapkę z ognistych kamieni podłożonych przez Otto", "Użył magii Yin, by zamknąć ją w kieszeni przestrzeni pod ratuszem"],
      answer: 0,
      hint: "Wykorzystał otoczenie Wodnego Miasta oraz własną, tajemniczą zdolność wielokrotnego powtarzania krótkich sekwencji walki.",
      explain: "Al stawił Capelli zaciekły opór i doprowadził do zawalenia konstrukcji oraz zalania obszaru, powstrzymując ją przed dalszym sianiem spustoszenia."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Kogo oprócz Juliusa dotknęła moc Obżarstwa w trakcie wydarzeń w Priestelli, przez co zapadł w śpiączkę?",
      options: ["Młodszego brata Juliusa, Joshuę Juukuliusa", "Bogatego kupca Priestelli, Kiritakę Muse", "Zastępcę dowódcy rycerzy, Heinkela Astreę", "Młodszego brata Mimi, Tiveya Pearlbatona"],
      answer: 0,
      hint: "To właśnie on wcześniej dostarczył obozowi Emilii zaproszenie od Anastazji.",
      explain: "Joshua Juukulius padł ofiarą Obżarstwa w Priestelli i podobnie jak Rem zapadł w głęboką śpiączkę, tracąc imię i wspomnienia."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Co wydarzyło się podczas trzeciej śmiertelnej pętli Subaru w premierowym odcinku 3. sezonu na placu z wieżą?",
      options: ["Reinhard przeciął Sirius na pół, co zabiło Subaru i cały tłum naraz", "Regulus rzucił w Subaru garścią piasku, rozrywając go na strzępy", "Sirius podpaliła całą wieżę zegarową razem z Beatrice i Emilią", "Beatrice wyczerpała całą manę i oboje zginęli od łańcuchów Sirius"],
      answer: 0,
      hint: "W tej scenie Subaru po raz pierwszy zrozumiał najgroźniejszą zasadę Authority Gniewu.",
      explain: "Reinhard z łatwością pokonał Sirius jednym cięciem, ale ponieważ jej Authority dzieliła obrażenia z całym placem, wszyscy świadkowie — w tym Subaru — natychmiast zginęli."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Kogo po zakończeniu walk w Priestelli udało się schwytać żywcem i uwięzić jako jeńca obrońców miasta?",
      options: ["Sirius Romanee-Conti", "Capellę Emeradę Lugunicę", "Roya Alpharda", "Leya Batenkaitosa"],
      answer: 0,
      hint: "Została pokonana po przełamaniu jej wpływu na tłum dzięki współpracy Priscilli i Liliany.",
      explain: "Spośród pięciu Arcybiskupów atakujących Priestellę Regulus zginął, Capella i bracia Obżarstwa uciekli, a Sirius jako jedyna została pojmana żywcem."
    },

    // =======================================================================
    // SEZON 3 — CYTATY (15)
    // =======================================================================
    {
      season: 3,
      cat: "quote",
      diff: "easy",
      quote: "„Naruszasz moje prawa! Jak śmiesz wtrącać się w życie tak skromnego i spełnionego człowieka jak ja?!”",
      q: "Który Arcybiskup słynie z niekończących się, obłudnych tyrad o naruszaniu „swoich praw”?",
      options: ["Regulus Corneas", "Sirius Romanee-Conti", "Ley Batenkaitos", "Roy Alphard"],
      answer: 0,
      hint: "Uważał się za wzór łagodności i skromności, a chwilę później wpadał w morderczą furię z najbłahszego powodu.",
      explain: "Regulus Corneas, Arcybiskup Chciwości, obsesyjnie powoływał się na „swoje prawa”, jednocześnie brutalnie łamiąc wolność innych."
    },
    {
      season: 3,
      cat: "quote",
      diff: "easy",
      quote: "„Wszystkie śliczne kawałki mięsa na świecie powinny kochać wyłącznie mnie!”",
      q: "Która postać 3. sezonu wyraża w taki sposób swoją wynaturzoną obsesję na punkcie miłości i wyglądu?",
      options: ["Capella Emerada Lugunica", "Sirius Romanee-Conti", "Priscilla Barielle", "Liliana Masquerade"],
      answer: 0,
      hint: "Bez oporów zamieniała mieszkańców miasta w odrażające stworzenia i muchy.",
      explain: "Capella, Arcybiskupka Pożądania, gardziła powierzchownością ludzi i mutowała ich ciała, by udowadniać, jak płytkie są ich uczucia."
    },
    {
      season: 3,
      cat: "quote",
      diff: "easy",
      quote: "„Nie jestem bohaterem. Jestem tylko zwykłym człowiekiem — ale jeśli połączymy siły, damy radę!”",
      q: "W którym kluczowym momencie 3. sezonu Subaru wypowiedział słowa o takim właśnie przesłaniu?",
      options: ["Podczas transmisji przez głośniki do wszystkich mieszkańców Priestelli", "Podczas wtargnięcia z Reinhardem na ślub Regulusa w kościele", "Podczas rozmowy z ranną Crusch po wycofaniu się z ratusza", "Podczas narady pięciu obozów przed podziałem drużyn uderzeniowych"],
      answer: 0,
      hint: "Ta przemowa stanowi serce 7. odcinka trzeciego sezonu.",
      explain: "Szczere wystąpienie Subaru przez miejskie megafony przełamało strach w całym mieście znacznie skuteczniej niż puste hasła o bohaterstwie."
    },
    {
      season: 3,
      cat: "quote",
      diff: "easy",
      quote: "„Nieważne, w jakie łańcuchy go spętacie — wszyscy razem podzielimy się jego bólem i miłością!”",
      q: "Który z Arcybiskupów 3. sezonu głosi fanatyczną ideę zjednoczenia ludzi poprzez wspólne emocje i cierpienie?",
      options: ["Sirius Romanee-Conti", "Capella Emerada Lugunica", "Regulus Corneas", "Roy Alphard"],
      answer: 0,
      hint: "Nosiła to samo nazwisko co dawny Arcybiskup Lenistwa i mówiła o nim jak o ukochanym mężu.",
      explain: "Sirius, Arcybiskupka Gniewu, wypaczyła pojęcie empatii, zmuszając całe tłumy do współodczuwania jej szaleństwa oraz bólu ofiar."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Czy nawet na moim własnym ślubie nie zasługuję na odrobinę ciszy i szacunku?!”",
      q: "Kto wybuchł tym absurdalnym oburzeniem, kiedy do kościoła w Priestelli wtargnęli intruzi?",
      options: ["Regulus Corneas", "Heinkel Astrea", "Kiritaka Muse", "Aldebaran"],
      answer: 0,
      hint: "Sekundę wcześniej próbował zmusić Emilię do wypowiedzenia przysięgi małżeńskiej.",
      explain: "Regulus momentalnie przeszedł z udawanej uprzejmości w furię tyrana, gdy Subaru i Reinhard przerwali jego przymusową ceremonię."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Świat kręci się wyłącznie wokół słońca — żaden marny płomień gniewu nie przyćmi mojego blasku!”",
      q: "Która z kandydatek na królową stawiła czoła Sirius z taką niewzruszoną arogancją i pewnością siebie?",
      options: ["Priscilla Barielle", "Crusch Karsten", "Anastasia Hoshin", "Felt"],
      answer: 0,
      hint: "W walce posługiwała się oślepiającym, płonącym ostrzem materializowanym z powietrza.",
      explain: "Priscilla z pełną wyższością odrzuciła manipulację emocjami Sirius i stanęła z nią do bezpośredniego starcia."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Jestem najwspanialszą tarczą w całym obozie — i tym razem nie cofnę się ani o krok!”",
      q: "Przeciwko któremu przeciwnikowi Garfiel przełamał swoje zwątpienie po spotkaniu z matką?",
      options: ["Przeciwko Ośmioramiennemu Kurganowi", "Przeciwko Regulusowi Corneasowi", "Przeciwko Capelli Emeradzie Lugunice", "Przeciwko Sirius Romanee-Conti"],
      answer: 0,
      hint: "Ten pojedynek w 13. odcinku był jednym z najbardziej widowiskowych starć fizycznych sezonu.",
      explain: "W walce z legendarnym Kurganem Garfiel odrzucił dawne koszmary z rezydencji i udowodnił swoją wartość jako obrońca obozu Emilii."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Ja nie nadaję się na bohatera, bracie — tę robotę i mikrofon zostawiam tobie.”",
      q: "Który rycerz w hełmie przekonał wątpiącego w siebie Subaru, że to właśnie on powinien przemówić do miasta?",
      options: ["Aldebaran", "Julius Juukulius", "Reinhard van Astrea", "Wilhelm van Astrea"],
      answer: 0,
      hint: "Brakuje mu lewej ręki i służy jako rycerz u boku Priscilli Barielle.",
      explain: "Aldebaran (Al) odmówił wzięcia na siebie roli bohatera i skutecznie popchnął Subaru do przejęcia wieży transmisyjnej."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Panie Subaru… czy pamiętasz chociaż moje imię? Bo nikt inny już mnie nie rozpoznaje.”",
      q: "Który bohater przeżył tę wstrząsającą chwilę na samym końcu 16. odcinka 3. sezonu?",
      options: ["Julius Juukulius", "Otto Suwen", "Garfiel Tinsel", "Ricardo Welkin"],
      answer: 0,
      hint: "Właśnie wrócił z ciężkiego starcia z jednym z braci Obżarstwa, po którym jego więzi ze światem zostały zerwane.",
      explain: "Po tym jak Roy Alphard pożarł imię Juliusa, jedynie Subaru był w stanie bez wahania go rozpoznać i zawołać po imieniu."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Nie zamierzam słuchać kazań o miłości od człowieka, który nigdy nie patrzył w oczy żadnej ze swoich żon!”",
      q: "Kto rzucił te gorzkie słowa prosto w twarz Regulusa Corneasa podczas konfrontacji w kościele?",
      options: ["Emilia", "Beatrice", "Priscilla Barielle", "Sylphy"],
      answer: 0,
      hint: "Wypowiedziała je z determinacją, zanim wspólnie z Subaru i Reinhardem rozbiła jego pozorną nieśmiertelność.",
      explain: "Emilia obnażyła pustkę i tchórzostwo Regulusa, który mylił absolutną kontrolę i strach z prawdziwym uczuciem."
    },
    {
      season: 3,
      cat: "quote",
      diff: "hard",
      quote: "„Nie byłam żadną panią Miecza… Byłam tylko zwykłą kobietą, która kochała kwiaty i swojego męża.”",
      q: "Kogo Wilhelm i Reinhard pożegnali w jednej z najbardziej poruszających scen 14. odcinka 3. sezonu?",
      options: ["Wskrzeszoną Theresię van Astrea", "Ciężko ranną Crusch Karsten", "Zaginioną matkę Garfiela, Realę", "Dawną mistrzynię rodu Karstenów"],
      answer: 0,
      hint: "W ostatnich sekundach przed rozpadnięciem się marionetki odzyskała na moment swój prawdziwy uśmiech.",
      explain: "W chwili ostatecznego odejścia Theresia przypomniała Wilhelmowi o ich prawdziwej miłości, zamykając bolesny rozdział sprzed czternastu lat."
    },
    {
      season: 3,
      cat: "quote",
      diff: "hard",
      quote: "„Wyśmienite! Uczta z tak wykwintnych wspomnień i imion zdarza się raz na stulecie!”",
      q: "Który z braci Obżarstwa słynął w Priestelli jako „Smakosz”, starannie dobierający swoje ofiary?",
      options: ["Ley Batenkaitos", "Roy Alphard", "Regulus Corneas", "Petelgeuse Romanee-Conti"],
      answer: 0,
      hint: "W przeciwieństwie do swojego żarłocznego brata, traktował wspomnienia ofiar jak wykwintne dania.",
      explain: "Ley Batenkaitos przyjął styl „Smakosza” (Gourmet), podczas gdy jego brat Roy Alphard pożerał wszystko bez wybrzydzania jako „Bizarre Eating”."
    },
    {
      season: 3,
      cat: "quote",
      diff: "hard",
      quote: "„Nie jestem twoją panią Anastazją — ona śpi bezpiecznie w głębi, a ja jedynie pożyczyłam jej ciało.”",
      q: "Kto ujawnił swoją prawdziwą tożsamość pod sam koniec 3. sezonu, zmieniając sposób mówienia Anastazji?",
      options: ["Sztuczny duch Echidna ukryty w białym szaliku", "Prawdziwa Wiedźma Chciwości z Zamku Snów", "Starożytny duch wody z kanałów Priestelli", "Iluzja stworzona przez Capellę po walce w ratuszu"],
      answer: 0,
      hint: "Wśród fanów nosi żartobliwy przydomek nawiązujący do części garderoby Anastazji.",
      explain: "W finale 3. sezonu okazało się, że biały lisi szalik Anastazji to sztuczny duch o imieniu Echidna, który może przejmować kontrolę nad jej ciałem."
    },
    {
      season: 3,
      cat: "quote",
      diff: "hard",
      quote: "„Zabierasz mi wszystko — najpierw Błogosławieństwo mojej matki, a teraz każesz mi patrzeć, jak rzucasz się w ogień!”",
      q: "Jaki dramatyczny konflikt rodzinny z rodu Astrea wybuchł z pełną siłą podczas kryzysu w Priestelli?",
      options: ["Nienawiść Heinkela wobec Reinharda i jego rozłam z Wilhelmem", "Rywalizacja Wilhelma z Marcosem o tytuł kapitana rycerzy", "Spór Theresii z radą królewską o prawo noszenia Smoczego Miecza", "Kłótnia Felt z Reinhardem o przyszłość rodu Astrea w stolicy"],
      answer: 0,
      hint: "Śmierć Theresii czternaście lat wcześniej na zawsze poróżniła trzy pokolenia tego samego rodu.",
      explain: "Utrata Błogosławieństwa przez Theresię na rzecz pięcioletniego Reinharda oraz choroba żony Heinkela doprowadziły do głębokiej tragedii między Wilhelmem, Heinkelem i Reinhardem."
    },
    {
      season: 3,
      cat: "quote",
      diff: "hard",
      quote: "„Kogo obchodzi twoje imię? Dla mnie liczy się tylko to, jak pysznie smakuje twoje życie!”",
      q: "Który z dwóch braci Obżarstwa walczył w Priestelli z Juliusem i Ricardem, po czym pożarł imię Juliusa?",
      options: ["Roy Alphard", "Ley Batenkaitos", "Regulus Corneas", "Kurgan"],
      answer: 0,
      hint: "Nie wybrzydzał jak jego brat Smakosz — pochłaniał wszystko, co wpadło mu w ręce.",
      explain: "To właśnie Roy Alphard („Bizarre Eating”) stoczył walkę z Juliusem i Ricardem, odciął Ricardowi rękę i zjadł imię Juliusa."
    },

    // =======================================================================
    // SEZON 3 — LORE & MAGIA (22)
    // =======================================================================
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Jakim rodzajem miasta jest Priestella, główna arena wydarzeń 3. sezonu?",
      options: ["Wodnym Miastem Śluz na sztucznym jeziorze z wieżami kontrolnymi", "Górską twierdzą strzegącą południowej granicy z Vollachią", "Stolicą kupiecką założoną na wyspie pośrodku Kararagi", "Podziemnym miastem krasnoludów wykutym w kamiennych grotach"],
      answer: 0,
      hint: "Jej śluzy regulują poziom wody w kanałach, a ich otwarcie pozwala błyskawicznie zalać dzielnice.",
      explain: "Priestella to słynne Wodne Miasto Śluz zbudowane na jeziorze i podzielone kanałami kontrolowanymi przez cztery główne wieże."
    },
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Ilu łącznie Arcybiskupów Kultu Wiedźmy zaatakowało jednocześnie Priestellę w 3. sezonie?",
      options: ["5 Arcybiskupów reprezentujących 4 grzechy", "4 Arcybiskupów reprezentujących 4 grzechy", "3 Arcybiskupów reprezentujących 3 grzechy", "6 Arcybiskupów reprezentujących 6 grzechów"],
      answer: 0,
      hint: "Jeden z grzechów był reprezentowany jednocześnie przez dwóch braci.",
      explain: "Na Priestellę uderzyło pięciu Arcybiskupów: Sirius (Gniew), Regulus (Chciwość), Capella (Pożądanie) oraz bracia Ley i Roy (Obżarstwo)."
    },
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Na jakim instrumencie gra słynna pieśniarka z Priestelli, Liliana Masquerade?",
      options: ["Na ryulirze przypominającej lutnię", "Na srebrnym flecie z Kararagi", "Na małej harfie z kryształu", "Na dwustrunowych skrzypcach"],
      answer: 0,
      hint: "Nigdy nie rozstaje się z tym instrumentem strunowym podczas występów na miejskich placach.",
      explain: "Liliana akompaniuje sobie na ryulirze, wzmacniając pieśń zdolną przełamać mentalną kontrolę Sirius."
    },
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Jaki legendarny tytuł nosiła Theresia van Astrea, zanim przeszedł on na jej wnuka Reinharda?",
      options: ["Święta Miecza", "Demon Miecza", "Strażniczka Smoka", "Królowa Ostrzy"],
      answer: 0,
      hint: "To dziedziczne Błogosławieństwo rodu Astrea — jego nagłe przejście na pięcioletniego wnuka kosztowało ją życie.",
      explain: "Theresia była poprzednią Świętą Miecza (Sword Saint), a w trakcie bitwy z Białym Wielorybem jej Błogosławieństwo przeszło nagle na Reinharda."
    },
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Jakiej nowej broni Subaru nauczył się używać podczas rocznej przerwy między 2. a 3. sezonem?",
      options: ["Długiego bicza", "Krótkiego miecza", "Noży do rzucania", "Łańcucha z hakiem"],
      answer: 0,
      hint: "Łączył tę broń z akrobatyką i parkourem, by chwytać przedmioty i odwracać uwagę wrogów.",
      explain: "Przez rok treningu Subaru opanował parkour oraz walkę biczem, który świetnie sprawdza się jako broń pomocnicza i narzędzie mobilności."
    },
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Jakim płonącym mieczem magicznym posługuje się Priscilla Barielle w walce przeciwko Sirius?",
      options: ["Mieczem Yang", "Smoczym Mieczem Reid", "Ostrzem Feniksa", "Mieczem Białego Smoka"],
      answer: 0,
      hint: "Potrafi go zmaterializować prosto z powietrza w oślepiającym blasku szkarłatnego ognia.",
      explain: "Szkarłatny Miecz Yang (Yang Sword) to legendarna broń z Imperium Vollachii, spalająca wyłącznie to, co wybierze jej właścicielka."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "W czym tkwił sekret pozornej nieśmiertelności Regulusa Corneasa, czyli jego Authority Serce Lwa?",
      options: ["Ukrywał swoje zatrzymane serce w sercach żon, pozostając poza czasem", "Przenosił wszystkie otrzymywane obrażenia w głąb kanałów Priestelli", "Kradł Błogosławieństwa każdemu wojownikowi, który go zaatakował", "Zasilał swoją barierę energią pobraną z czterech wież kontrolnych"],
      answer: 0,
      hint: "Subaru rozgryzł ten mechanizm dzięki swojej wiedzy o astronomii i gwieździe Regulus w gwiazdozbiorze Lwa.",
      explain: "Authority Regulusa zatrzymywało czas jego ciała, a śmiertelne obciążenie zatrzymanego serca przerzucał na serca żon należących do jego „Małego Królestwa”."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Na czym polega działanie Authority Gniewu, którą włada Sirius Romanee-Conti?",
      options: ["Synchronizuje emocje, zmysły i rany wszystkich osób w jej zasięgu", "Zamienia każdą iskrę ognia w niegasnącą falę szkarłatnych płomieni", "Odbija każdy atak fizyczny w stronę najbliższego sojusznika wroga", "Zmusza ofiary do posłuszeństwa wyłącznie przez kontakt wzrokowy"],
      answer: 0,
      hint: "Przez to nawet błyskawiczne zabicie Sirius przez Reinharda na placu okazało się katastrofą dla gapiów.",
      explain: "Authority Gniewu łączy serca i ciała obecnych w zasięgu Sirius — kiedy cierpi lub ginie jedna osoba, ten sam ból i skutek dosięga całego tłumu."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Na czym polega główna zdolność Authority Pożądania należącej do Capelli Emerady Luguniki?",
      options: ["Na dowolnej zmianie własnej postaci oraz mutowaniu ciał innych istot", "Na narzucaniu ludziom iluzji przypominających ich największe pragnienia", "Na odbieraniu ofiarom wspomnień i głosu poprzez kontakt fizyczny", "Na przyzywaniu oraz kontrolowaniu smoków ziemnych z całej okolicy"],
      answer: 0,
      hint: "Podczas bitwy w ratuszu potrafiła zamienić się nawet w wielkiego czarnego smoka, a ludzi w muchy.",
      explain: "Authority Pożądania (Zmiana i Przemiana) pozwala Capelli swobodnie kształtować własne ciało oraz brutalnie deformować ciała innych."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Dzięki jakiej zdolności Reinhard van Astrea błyskawicznie wrócił do życia po śmiertelnym ciosie Regulusa?",
      options: ["Dzięki Błogosławieństwu Feniksa, a potem otrzymał jego kolejną wersję", "Dzięki ukrytej miksturze leczniczej przygotowanej przez Felixa Argyle’a", "Dzięki temu, że Smoczy Miecz Reid przejął za niego śmiertelny cios", "Dzięki własnej odmianie Authority cofającej czas jego organizmu"],
      answer: 0,
      hint: "Nawet przekonany o swoim triumfie Regulus zaniemówił, gdy pokonany rycerz po prostu wstał z ziemi.",
      explain: "Jednorazowe Błogosławieństwo Feniksa natychmiast wskrzesiło Reinharda — a świat zaraz potem przyznał mu jego następną wersję (Błogosławieństwo Feniksa: Kolejne)."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Jakie Boskie Błogosławieństwo posiada Liliana Masquerade, czyniące z niej idealną kontrę na Sirius?",
      options: ["Błogosławieństwo Telepatii", "Błogosławieństwo Ciszy", "Błogosławieństwo Harmonii", "Błogosławieństwo Czystego Głosu"],
      answer: 0,
      hint: "Pozwala jej przekazywać emocje i obrazy bezpośrednio do serc słuchaczy poprzez muzykę i śpiew.",
      explain: "Błogosławieństwo Telepatii Liliany przenosi uczucia z jej pieśni wprost do umysłów słuchaczy, rozbijając emocjonalne zniewolenie Sirius."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się nowa technika walki Emilii z 3. sezonu, pozwalająca jej formować z lodu miecze, młoty i lodowych wojowników?",
      options: ["Sztuka Tworzenia Lodu (Ice Brand Arts)", "Sztuka Mroźnego Ognia (Frost Flame Arts)", "Sztuka Kryształowej Pieczęci (Crystal Seal Arts)", "Sztuka Wiecznej Zmarzliny (Permafrost Arts)"],
      answer: 0,
      hint: "Użyła jej widowiskowo przeciwko Regulusowi, tworząc lodową broń oraz kopie bojowe wokół siebie.",
      explain: "Ice Brand Arts (Sztuka Tworzenia Lodu) to autorska technika Emilii opracowana podczas rocznej przerwy po 2. sezonie."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Która legendarna postać sprzed czterystu lat założyła Wodne Miasto Priestella, projektując je pierwotnie jako wielką pułapkę?",
      options: ["Hoshin z Pustkowi", "Roswaal A. Mathers", "Pierwszy król rodu Lugunica", "Mędrzec Flügel"],
      answer: 0,
      hint: "Od jego imienia swoje nazwisko przyjęła później ambitna kupczyni Anastasia.",
      explain: "Hoshin z Pustkowi wzniósł Priestellę przed 400 laty — nie tylko jako ośrodek handlu, lecz także jako gigantyczną wodną pułapkę na potężne zagrożenia."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się zamożny kupiec z Priestelli, sponsor Liliany i strażnik ukrytej tajemnicy miasta?",
      options: ["Kiritaka Muse", "Russell Fellow", "Joshua Juukulius", "Marcos Gildark"],
      answer: 0,
      hint: "To właśnie od niego obóz Emilii miał kupić wyjątkowo czysty magiczny kryształ dla Pucka.",
      explain: "Kiritaka Muse to przywódca wpływowego rodu kupieckiego Muse, strzegący sekretu ukrytego pod Priestellą i opiekujący się strażą Białych Smoczych Łusek."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się dwójka braci dzielących tytuł Arcybiskupa Obżarstwa, którzy pojawili się w Priestelli?",
      options: ["Ley Batenkaitos oraz Roy Alphard", "Ley Batenkaitos oraz Regulus Corneas", "Roy Alphard oraz Kurgan", "Ley Alphard oraz Roy Batenkaitos"],
      answer: 0,
      hint: "Jeden z nich zaatakował Rem w 2. sezonie, a drugi pozbawił imienia Juliusa w 3. sezonie.",
      explain: "Obżarstwo w Priestelli reprezentowali bracia Ley Batenkaitos (Smakosz) oraz Roy Alphard (Bizarre Eating)."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Czyje szczątki sprzed czterystu lat były ukryte w tajnym skarbcu pod Priestellą i stanowiły jedno z żądań Kultu?",
      options: ["Kości Typhon, Wiedźmy Pychy", "Serce Satelli, Wiedźmy Zazdrości", "Ciało Echidny, Wiedźmy Chciwości", "Szczątki Daphne, Wiedźmy Obżarstwa"],
      answer: 0,
      hint: "Cały system śluz Priestelli posłużył przed wiekami właśnie do utopienia tej Wiedźmy.",
      explain: "Priestella została użyta 400 lat temu do utopienia Typhon, Wiedźmy Pychy, a jej szczątki spoczywały odtąd w tajnej krypcie strzeżonej przez ród Muse."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Czym okazał się charakterystyczny biały lisi szalik Anastazji Hoshin ujawniony pod koniec 3. sezonu?",
      options: ["Sztucznym duchem o imieniu Echidna stworzonym przed wiekami", "Uwięzionym Wielkim Duchem Wiatru z zachodniego Kararagi", "Magicznym artefaktem skrywającym kopię wspomnień Hoshina", "Klonem ducha Pucka wyhodowanym przez gildię kupiecką"],
      answer: 0,
      hint: "Nosi dokładnie takie samo imię jak Wiedźma Chciwości, która go stworzyła, choć nie jest jej duszą.",
      explain: "Szalik Anastazji to sztuczny duch o imieniu Echidna (zwany przez fanów „Scarfdoną”), który po wyczerpaniu Anastazji potrafi przejmować kontrolę nad jej ciałem."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Z jakiego niezwykłego materiału został wykonany bicz Subaru, którym posługiwał się w 3. sezonie?",
      options: ["Ze skóry pokonanego Mabeasta Guiltylowe z rezydencji Roswaala", "Ze ścięgien Białego Wieloryba zabitego pod Drzewem Flügela", "Z ognistej liny podarowanej przez kupców z Imperium Vollachii", "Z zaczarowanego włosia smoków ziemnych z hodowli Karstenów"],
      answer: 0,
      hint: "Jego nieformalna nazwa „Guiltywhip” wprost nawiązuje do wielkiego potwora z finału 2. sezonu.",
      explain: "Bicz Subaru (Guiltywhip) wykonano ze skóry Mabeasta Guiltylowe, który zaatakował rezydencję Roswaala pod koniec 2. sezonu."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Jakie dokładnie cztery żądania ogłosił Kult Wiedźmy po przejęciu wieży transmisyjnej w Priestelli?",
      options: ["Szczątki Wiedźmy, Sztucznego Ducha, Księgę Mądrości i brak ingerencji w ślub", "Szczątki Wiedźmy, insygnium Emilii, Smoczy Miecz i otwarcie wszystkich śluz", "Księgę Mądrości, głowę Reinharda, skarbiec rodu Muse i uwolnienie Meili", "Sztucznego Ducha, wszystkie kandydatki, mapę Sanktuarium i kryształ Pucka"],
      answer: 0,
      hint: "Jedno z żądań dotyczyło osobistego kaprysu Regulusa, a pozostałe trzech potężnych sekretów miasta i gości.",
      explain: "Kult zażądał wydania szczątków Wiedźmy (Typhon), Sztucznego Ducha, Księgi Mądrości oraz nieprzeszkadzania w ceremonii ślubnej Regulusa."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Jakim drugim potężnym Boskim Błogosławieństwem, poza Świętym Mieczem, dysponowała za życia Theresia van Astrea?",
      options: ["Błogosławieństwem Boga Śmierci uniemożliwiającym leczenie jej ran", "Błogosławieństwem Feniksa pozwalającym raz powrócić z zaświatów", "Błogosławieństwem Wiatru wykrywającym kierunek każdego ciosu", "Błogosławieństwem Czystej Krwi chroniącym przed wszystkimi klątwami"],
      answer: 0,
      hint: "Rany zadane jej ostrzem nie chciały się zagoić nawet pod wpływem silnej magii leczącej — w tym stara rana Wilhelma.",
      explain: "Błogosławieństwo Boga Śmierci sprawiało, że rany zadane przez Theresię nie poddawały się zwykłemu leczeniu i otwierały się na nowo w jej obecności."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się elitarny oddział ochronny z półludzi służący Kiritace Muse w Priestelli?",
      options: ["Białe Smocze Łuski", "Żelazny Kieł", "Srebrne Kły Priestelli", "Straż Czerwonych Śluz"],
      answer: 0,
      hint: "Nazwa grupy nawiązuje do koloru i pancerza mitycznych gadów strzegących królestwa.",
      explain: "Białe Smocze Łuski (White Dragon's Scales) to osobisty oddział najemników-półludzi Kiritaki Muse, który wspierał obronę Priestelli."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się pogrążona w tajemniczym śnie żona Heinkela Astrei i matka Reinharda, o której wspominano w 3. sezonie?",
      options: ["Louanna Astrea", "Theresia Astrea", "Sylphy Astrea", "Reala Astrea"],
      answer: 0,
      hint: "Jej choroba zwana „Śpiącą Królewną” była głównym powodem desperacji i załamania Heinkela.",
      explain: "Louanna Astrea zapadła przed laty w tajemniczy sen, z którego nikt nie potrafił jej obudzić — co pchnęło Heinkela do rozpaczliwych decyzji."
    },

    // =======================================================================
    // SEZON 4 — FABUŁA (24)
    // =======================================================================
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Jaki był główny cel niebezpiecznej wyprawy drużyny Subaru do Wieży Obserwacyjnej Plejad w 4. sezonie?",
      options: ["Znalezienie Mędrca i ratunku dla ofiar Obżarstwa, w tym Rem i Juliusa", "Odnalezienie zaginionego insygnium pozwalającego zakończyć Wybór", "Zniszczenie ostatniej ukrytej twierdzy Kultu Wiedźmy na pustyni", "Odzyskanie nowego kryształu pozwalającego przyzwać Wielkiego Ducha"],
      answer: 0,
      hint: "Informacja o Wieży i legendarnym Mędrcu była ostatnią nadzieją po pyrrusowym zwycięstwie w Priestelli.",
      explain: "Po bitwie o Priestellę drużyna ruszyła na Wydmy Augria w nadziei, że rezydujący w Wieży Plejad Mędrzec zna sposób na cofnięcie skutków mocy Obżarstwa."
    },
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Kto zainicjował i poprowadził wyprawę przez Wydmy Augria do Wieży Plejad w ciele Anastazji?",
      options: ["Sztuczny duch Echidna z jej białego szalika", "Prawdziwa Wiedźma Chciwości z Zamku Snów", "Roswaal L. Mathers wspomagany przez Ram", "Julius Juukulius szukający ratunku dla brata"],
      answer: 0,
      hint: "Prawdziwa Anastazja zapadła w letarg po wyczerpaniu w Priestelli, więc kontrolę przejęła jej towarzyszka.",
      explain: "Sztuczny duch Echidna (zwany przez fanów Scarfdoną) posiadał wiedzę o Wieży Plejad i zwerbował obóz Emilii do wspólnej ekspedycji."
    },
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Co drużyna zrobiła ze śpiącą Rem na czas wyprawy przez pustynię do Wieży Plejad?",
      options: ["Zabrali jej uśpione ciało ze sobą powozem aż do samej Wieży", "Zostawili ją pod opieką uzdrowiciela Felixa w stolicy Luguniki", "Ukryli ją w bezpiecznej komnacie w posiadłości rodu Miload", "Powierzyli opiekę nad nią Frederice oraz Petrze w wiosce Arlam"],
      answer: 0,
      hint: "Subaru chciał mieć ją natychmiast pod ręką na wypadek znalezienia lekarstwa na miejscu.",
      explain: "Uśpiona Rem odbyła całą podróż przez Wydmy Augria razem z drużyną i spoczywała w komnacie wewnątrz Wieży Plejad."
    },
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "W jaki sposób strażniczka Wieży Plejad, Shaula, powitała zbliżającą się przez pustynię drużynę Subaru?",
      options: ["Ostrzelała ich z ogromnej odległości promieniami ze szczytu", "Nasłała na powóz burzę piaskową blokującą wejście na wydmy", "Otoczyła wieżę barierą ognia, wymagając złożenia przysięgi", "Wyszła im naprzeciw w postaci skorpiona na granicy pustyni"],
      answer: 0,
      hint: "W jednej z pierwszych pętli snajperski strzał z wieży natychmiast uśmiercił Subaru.",
      explain: "Shaula bez ostrzeżenia zestrzeliwała intruzów na Wydmach Augria ze szczytu Wieży — aż stanęła twarzą w twarz z Subaru i wzięła go za swojego Mistrza."
    },
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Dlaczego młoda zabójczyni Meili Portroute została zabrana na wyprawę do Wieży Plejad?",
      options: ["Jej Błogosławieństwo pozwalało przeprowadzić wóz wśród Mabeastów", "Jako jedyna potrafiła odczytywać starożytne mapy Wydm Augria", "Sztuczny duch Echidna uznał ją za klucz do otwarcia drzwi Wieży", "Emilia nie chciała zostawiać jej bez nadzoru w rezydencji Miload"],
      answer: 0,
      hint: "Pustynia wokół Wieży aż roiła się od śmiertelnie groźnych bestii.",
      explain: "Błogosławieństwo Kontroli Mabeastów Meili było niezbędne, by odstraszać i omijać stada pustynnych potworów zamieszkujących Wydmy Augria."
    },
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Kogo Emilia musiała przekonać i przetrwać podczas finałowej próby na szczycie Wieży Plejad?",
      options: ["Boskiego Smoka Volcanicę", "Pierwszego Świętego Miecza Reida", "Wiedźmę Chciwości Echidnę", "Wielkiego Mędrca Flügela"],
      answer: 0,
      hint: "To legendarny smok, który przed czterystu laty zawarł przymierze z Królestwem Luguniki.",
      explain: "Na najwyższym piętrze Wieży Emilia stanęła przed półprzytomnym Boskim Smokiem Volcanicą, zdając ostatnią próbę i przejmując kontrolę nad Wieżą."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Kto rozwiązał zagadkę z nazwami gwiazd podczas Pierwszej Próby w Wieży Plejad?",
      options: ["Subaru Natsuki dzięki znajomości ziemskiej astronomii", "Beatrice dzięki dawnym notatkom z Zakazanej Biblioteki", "Julius Juukulius dzięki edukacji w Zakonie Rycerzy", "Sztuczny duch Echidna dzięki wspomnieniom sprzed wieków"],
      answer: 0,
      hint: "Rozwiązanie wymagało wiedzy o konstelacjach z naszego świata, w tym gromadzie noszącej japońskie imię bohatera.",
      explain: "Tylko ktoś pochodzący z Ziemi i znający nazwy tamtejszych gwiazdozbiorów (w tym Plejad) mógł rozwiązać zagadkę zostawioną przez Flügela."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Jaki dramatyczny zwrot akcji dotknął Subaru w trakcie pobytu w Wieży Plejad po zejściu do biblioteki?",
      options: ["Stracił wszystkie wspomnienia z tego świata, pamiętając tylko Japonię", "Zamienił się ciałami z zapomnianym przez świat Juliusem", "Utracił możliwość cofania czasu aż do zdjęcia pieczęci Wieży", "Zapomniał własnego imienia, pamiętając jedynie imiona towarzyszy"],
      answer: 0,
      hint: "Obudził się z przekonaniem, że sekundę wcześniej wyszedł ze sklepu spożywczego w swoim rodzinnym mieście.",
      explain: "Amnezja pozbawiła Subaru wszystkich wspomnień z innego świata, sprawiając, że przestał ufać Emilii, Beatrice i reszcie drużyny w Wieży."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Kogo amnezyjny Subaru spotkał w białym Korytarzu Wspomnień, odkrywając źródło swojej utraty pamięci?",
      options: ["Louis Arneb, najmłodszą z rodzeństwa Obżarstwa", "Satellę w jej prawdziwej ludzkiej postaci", "Mędrca Flügela ukrytego poza biegiem czasu", "Echidnę uwięzioną w kryształowym skarbcu"],
      answer: 0,
      hint: "Długowłosa blondynka zafascynowała się tym, jak niezwykłe życie prowadził Subaru.",
      explain: "Louis Arneb — trzecia z rodzeństwa Arcybiskupów Obżarstwa — zjadła wspomnienia Subaru i zamarzyła, by osobiście przeżyć jego życie."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Kto okazał się osobą, która w jednej z wczesnych pętli amnezji zepchnęła Subaru ze schodów Wieży Plejad?",
      options: ["Meili Portroute kierowana żalem po śmierci Elsy", "Shaula przekonana, że złamał zasady Wieży", "Julius Juukulius opętany przez miazmę z podziemi", "Ram podejrzewająca go o szpiegowanie dla Kultu"],
      answer: 0,
      hint: "Chwilę później w innej mrocznej pętli to właśnie jej los pchnął Subaru na skraj obłędu.",
      explain: "Meili początkowo obróciła się przeciw amnezyjnemu Subaru z żalu po utracie Elsy i zepchnęła go ze schodów — zanim ostatecznie doszło między nimi do pojednania."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Z jakim Arcybiskupem stoczyła swój spektakularny pojedynek Ram podczas szturmu na Wieżę Plejad?",
      options: ["Z Leyem Batenkaitosem", "Z Royem Alphardem", "Z Regulusem Corneasem", "Z Sirius Romanee-Conti"],
      answer: 0,
      hint: "Walczyła w obronie swojej śpiącej siostry, zyskując dzięki Subaru możliwość przekroczenia dawnych ograniczeń ciała.",
      explain: "Dzięki temu, że Cor Leonis Subaru przejęło wyniszczające obciążenie jej ciała, Ram uwolniła ogromną część dawnej potęgi oni i pokonała Leya Batenkaitosa."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Co wydarzyło się w podziemnym tunelu pod Wydmami Augria, gdy drużyna próbowała ominąć ostrzał Shauli?",
      options: ["Gęsta miazma Wiedźmy doprowadziła grupę do paranoi i bratobójczej walki", "Wielki pustynny Mabeast zasypał wyjście i odciął im dopływ powietrza", "Pułapka przestrzenna przeniosła całą grupę z powrotem do Priestelli", "Sztuczny duch Echidna stracił przytomność i uwięził ich w ciemności"],
      answer: 0,
      hint: "W tej makabrycznej pętli nawet wierna Patrasche i Ram straciły nad sobą kontrolę.",
      explain: "Niewyobrażalnie gęsta miazma w podziemnym przejściu odebrała wszystkim zdrowy rozsądek, wywołując krwawą walkę między Subaru, Ram, Anastazją i Patrasche."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Co stało się z sześcioma quasi-duchami Juliusa podczas jego przełomowego rewanżu w Drugiej Próbie Wieży Plejad?",
      options: ["Wszystkie sześć ewoluowało w pełnoprawne, potężne duchy", "Złączyły się tymczasowo w jednego Wielkiego Ducha Światła", "Zostały zniszczone przez cięcie Reida i odrodziły się po próbie", "Przeszły chwilowo pod komendę Beatrice, by wspomóc obronę Wieży"],
      answer: 0,
      hint: "Dokonało się to w chwili, gdy zapomniany rycerz odrzucił sztywny dogmat i całkowicie zaufał własnej drodze.",
      explain: "Przełamując kryzys tożsamości po utracie imienia, Julius doprowadził wszystkie sześć swoich quasi-duchów do ewolucji w pełne duchy, zwyciężając w Drugiej Próbie."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Co stało się ze strażniczką Shaulą po tym, jak drużyna ukończyła próby i przejęła kontrolę nad Wieżą Plejad?",
      options: ["Jej ludzka postać rozpadła się w pył, pozostawiając malutkiego skorpiona", "Opuściła Wieżę Plejad i wyruszyła z obozem Emilii do stolicy Luguniki", "Zapadła w czterystuletni sen w Zielonej Komnacie obok Boskiego Smoka", "Zamieniła się w Księgę Umarłych na najwyższej półce biblioteki Taygeta"],
      answer: 0,
      hint: "Było to jedno z najbardziej słodko-gorzkich pożegnań finału 4. sezonu.",
      explain: "Po zakończeniu swojej wielowiekowej misji i złamaniu rygoru Wieży ludzka powłoka Shauli rozwiała się, pozostawiając w dłoni Subaru maleńkiego, nieszkodliwego skorpiona."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób amnezyjny Subaru odzyskał jedność ze swoim „dawnym Natsuki Subaru” w kulminacji 4. sezonu?",
      options: ["Po przeczytaniu własnych Ksiąg Umarłych zaakceptował siebie i połączył obie osobowości", "Boski Smok Volcanica oczyścił jego umysł swoim oddechem po zdaniu Trzeciej Próby", "Beatrice wygnała klątwę Obżarstwa zaklęciem Yin w bibliotece Taygeta", "Emilia zabiła projekcję Louis Arneb wewnątrz Korytarza Wspomnień"],
      answer: 0,
      hint: "Przestał zazdrościć legendzie „poprzedniego Subaru”, gdy na własnej skórze zobaczył ogrom jego cierpienia.",
      explain: "Przeżywszy własne zgony przez Księgi Umarłych i otrzymując wsparcie towarzyszy, amnezyjny Subaru połączył się ze swoimi wspomnieniami w jednego „Natsuki Subaru”."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Jakie dramatyczne wydarzenie nastąpiło na sam koniec wątku Wieży Plejad po pojawieniu się Cienia Zazdrości?",
      options: ["Cień teleportował Subaru z Wieży, a Rem obudziła się bez wspomnień", "Cień zniszczył całą Wieżę Plejad, grzebiąc Volcanikę pod piaskiem", "Rem odzyskała wszystkie wspomnienia i zatrzymała Cień mocą oni", "Cała ekspedycja została przeniesiona z powrotem pod bramy Priestelli"],
      answer: 0,
      hint: "Po latach oczekiwania niebieskowłosa dziewczyna wreszcie otworzyła oczy — ale zadała bolesne pytanie „Kim jesteś?”.",
      explain: "Po nagłym ataku Cienia Zazdrości na Wieżę Subaru został przeniesiony w nieznany las, gdzie w końcu obudziła się Rem — niestety bez pamięci o nim."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "Jak w mrocznej pętli „Murder Becomes a Habit” doszło do śmierci Meili w korytarzach Wieży Plejad?",
      options: ["Sam pogrążony w paranoi i manipulowany Subaru udusił ją własnymi rękami", "Louis Arneb zabiła ją z ukrycia, podszywając się za pomocą iluzji pod Ram", "Shaula przebiła ją promieniem, gdy Meili próbowała uciec z Wieży nocą", "Reid Astrea ściął ją jednym ciosem pałeczek za przerwanie Drugiej Próby"],
      answer: 0,
      hint: "Po tym czynie zrozpaczony Subaru ukrył jej ciało i przeczytał jej Księgę Umarłych, co jeszcze mocniej rozbiło jego psychikę.",
      explain: "Pod wpływem potwornej paranoi i ingerencji Louis Arneb w swoim umyśle amnezyjny Subaru sam udusił Meili, a lektura jej Księgi Umarłych sprawiła, że słyszał jej głos we własnej głowie."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "Jakie były dokładne założenia trzech głównych Prób w Wieży Obserwacyjnej Plejad?",
      options: ["Zagadka gwiazd, starcie z Reidem Astreą oraz egzamin przed Volcanicą", "Próba przeszłości, próba niemożliwej teraźniejszości oraz próba przyszłości", "Pokonanie Shauli, lektura Księgi Umarłych oraz starcie z Obżarstwem", "Przetrwanie Czasu Piasku, walka z Mabeastami oraz zdjęcie pieczęci"],
      answer: 0,
      hint: "Pierwsza sprawdzała wiedzę o niebie, druga kunszt w walce, a trzecia determinację wobec Boskiego Smoka.",
      explain: "Kolejne próby Wieży to: zagadka gwiazd (Taygeta), pojedynek z Pierwszym Świętym Miecza Reidem Astreą (Electra) oraz egzamin przed Boskim Smokiem Volcanicą (Maia)."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Louis Arneb załamała się psychicznie podczas konfrontacji z Subaru w Korytarzu Wspomnień?",
      options: ["Wszczepiła część siebie w Subaru i osobiście przeżyła koszmar jego zgonów", "Przeczytała własną Księgę Umarłych i odkryła, że nigdy nie miała ciała", "Została zraniona przez Niewidzialną Opatrzność wewnątrz Korytarza", "Straciła łączność z braćmi po tym, jak Ram pokonała Leya w Wieży"],
      answer: 0,
      hint: "Zazdrosna o jego „wspaniałe życie” chciała sama stać się Natsuki Subaru — nie mając pojęcia, jaką cenę płaci za każdą pętlę.",
      explain: "Klon Louis Arneb ukryty w umyśle Subaru doświadczył Powrotu przez Śmierć na własnej skórze i kompletnie załamał się pod ciężarem tego koszmaru."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "Kogo Roy Alphard próbował przejąć i wykorzystać podczas finałowego oblężenia Wieży Plejad, komplikując Drugą Próbę?",
      options: ["Ciało projekcji Pierwszego Świętego Miecza Reida Astrei", "Uśpione ciało Rem ukryte w Zielonej Komnacie", "Przemienioną w wielkiego skorpiona strażniczkę Shaulę", "Ciało Anastazji Hoshin po osłabieniu ducha Echidny"],
      answer: 0,
      hint: "Nawet po pożarciu wspomnień i przejęciu tej powłoki potężna wola dawnego szermierza okazała się zbyt silna dla Obżarstwa.",
      explain: "Roy Alphard spróbował przejąć ciało Reida Astrei, lecz przytłaczająca dusza Pierwszego Świętego Miecza oparła się temu i podczas rewanżu z Juliusem ostatecznie odzyskała kontrolę."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "Jak zareagował półprzytomny Boski Smok Volcanica, gdy na szczycie Wieży stanęła przed nim Emilia?",
      options: ["Początkowo wziął ją za Satellę i powtarzał dawne, urwane przysięgi", "Natychmiast rozpoznał w niej nową królową i złożył jej hołd", "Zażądał od niej oddania insygnium Królewskiego Wyboru w zamian za pomoc", "Odmówił walki, dopóki na szczycie Wieży nie zjawi się Reinhard van Astrea"],
      answer: 0,
      hint: "Upływ czterystu lat sprawił, że wielki smok pogrążył się w głębokim letargu przypominającym demencję.",
      explain: "Z powodu wieku i letargu Volcanica pomylił srebrnowłosą Emilię z Satellą, zanim jej determinacja i przejście próby sprawiły, że uznał ją za nową władczynię Wieży."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "Jaki niepokojący napis pojawił się w Wieży podczas pętli amnezji Subaru, wzbudzając jego paniczny strach przed samym sobą?",
      options: ["„Natsuki Subaru był tutaj”", "„Flügel tu wrócił”", "„Nie ufaj nikomu z Wieży”", "„Zabij wszystkich przed świtem”"],
      answer: 0,
      hint: "Forma tego zdania bezpośrednio nawiązywała do słynnego napisu wyrytego przed wiekami na Drzewie Flügela.",
      explain: "Odkrycie napisu „Natsuki Subaru był tutaj” — łudząco podobnego do „Flügel był tutaj” — doprowadziło amnezyjnego Subaru na skraj paranoi."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "Jaki warunek trzeba było spełnić w walce z Reidem Astreą na piętrze Electra, aby zaliczyć Drugą Próbę Wieży?",
      options: ["Zmusić Pierwszego Świętego Miecza do cofnięcia się choć o krok lub poddania", "Wytrwać w otwartym pojedynku na miecze przez pełne dziesięć minut", "Wytrącić mu z dłoni obie drewniane pałeczki bez użycia magii duchów", "Trafić go zaklęciem poziomu Al zanim dobędzie prawdziwego ostrza"],
      answer: 0,
      hint: "Nie wymagano nawet fizycznego zabicia legendarnego szermierza — samo zachwianie jego pozycją było już prawie niemożliwe.",
      explain: "Egzamin Drugiej Próby polegał na pokonaniu Reida albo zmuszeniu go do uznania przeciwnika — w praktyce nawet zmuszenie go do kroku w tył było zadaniem niemal niemożliwym."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Subaru udaremnił w kluczowej pętli plan Meili, zamiast doprowadzić do powtórki krwawego incydentu?",
      options: ["Szczerze z nią porozmawiał i obiecał, że nie zostawi jej samej jak inni", "Zlecił Beatrice uśpienie jej magią Yin aż do zakończenia wszystkich prób", "Pozwolił Juliusowi odebrać jej kontrolę nad Mabeastami z zewnątrz Wieży", "Zabrał jej Księgę Umarłych Elsy, zanim zdążyła ją otworzyć w bibliotece"],
      answer: 0,
      hint: "Zamiast paranoi i przemocy wybrał empatię, której nauczył się po lekturze jej bolesnych wspomnień.",
      explain: "Gdy Subaru zrozumiał samotność i ból Meili po stracie Elsy, zdobył jej zaufanie szczerością — dzięki czemu stała się ona cenną sojuszniczką podczas obrony Wieży."
    },

    // =======================================================================
    // SEZON 4 — CYTATY (12)
    // =======================================================================
    {
      season: 4,
      cat: "quote",
      diff: "easy",
      quote: "„Mistrzu! Czekałam na ciebie czterysta lat, Mistrzu!”",
      q: "Kto bez cienia wątpliwości rzucił się Subaru na szyję tym okrzykiem w Wieży Plejad?",
      options: ["Shaula", "Beatrice", "Louis Arneb", "Meili Portroute"],
      answer: 0,
      hint: "Jeszcze chwilę wcześniej próbowała zestrzelić całą jego drużynę ze szczytu Wieży.",
      explain: "Shaula rozpoznała w Subaru zapach Wiedźmy i natychmiast uznała go za swojego dawnego stwórcę, Mędrca Flügela."
    },
    {
      season: 4,
      cat: "quote",
      diff: "easy",
      quote: "„Kim ty właściwie jesteś, Natsuki Subaru?!”",
      q: "Kto zadał to pełne paniki pytanie po przebudzeniu się w Wieży Plejad bez pamięci o poprzednich miesiącach?",
      options: ["Sam amnezyjny Subaru myślący o swoim poprzednim ja", "Zapomniany przez wszystkich Julius Juukulius", "Rozgniewany Reid Astrea na początku Drugiej Próby", "Zdezorientowana Emilia po wyjściu z biblioteki Taygeta"],
      answer: 0,
      hint: "Nie mógł zrozumieć, dlaczego wszyscy wokół darzą go tak bezgranicznym zaufaniem.",
      explain: "Pozbawiony wspomnień Subaru czuł się przytłoczony legendą „Natsuki Subaru”, na której wszyscy w Wieży polegali."
    },
    {
      season: 4,
      cat: "quote",
      diff: "easy",
      quote: "„Kim… jesteś?”",
      q: "Kto wypowiedział to rozdzierające serce pytanie na samym końcu wątku Wieży Plejad, budząc się po długiej śpiączce?",
      options: ["Rem", "Anastasia Hoshin", "Crusch Karsten", "Shaula"],
      answer: 0,
      hint: "Subaru odpowiedział jej mimo bólu uśmiechem, przedstawiając się jako jej bohater.",
      explain: "W finałowej scenie Arcu 6 Rem wreszcie obudziła się ze śpiączki, lecz bez żadnych wspomnień o Subaru i ich wspólnej przeszłości."
    },
    {
      season: 4,
      cat: "quote",
      diff: "medium",
      quote: "„Śmierć, śmierć i jeszcze raz śmierć — raz za razem! Jak w ogóle możesz z czymś takim żyć?!”",
      q: "Który przeciwnik w 4. sezonie całkowicie załamał się po osobistym doświadczeniu Powrotu przez Śmierć?",
      options: ["Louis Arneb", "Ley Batenkaitos", "Roy Alphard", "Reid Astrea"],
      answer: 0,
      hint: "Początkowo zazdrościła Subaru niezwykłego życia, zanim na własnej skórze poznała jego największy koszmar.",
      explain: "Po doświadczeniu ułamka bólu śmierci Subaru Louis Arneb wpadła w histeryczną panikę i odrzuciła samą myśl o ponownym przeżywaniu jego losu."
    },
    {
      season: 4,
      cat: "quote",
      diff: "medium",
      quote: "„Myślisz, że zwykły gówniarz z mieczem mnie draśnie? Pokażę ci, czym jest prawdziwy Niebiański Miecz!”",
      q: "Do której brutalnie aroganckiej postaci z Drugiej Próby pasuje ten wulgarny, pełen pychy ton?",
      options: ["Do Reida Astrei", "Do Leya Batenkaitosa", "Do Wilhelma van Astrea", "Do Roya Alpharda"],
      answer: 0,
      hint: "Potrafił upokorzyć najlepszego rycerza królestwa, walcząc wyłącznie parą drewnianych pałeczek.",
      explain: "W przeciwieństwie do szlachetnych legend, prawdziwy Reid Astrea okazał się wulgarnym, okrutnym, lecz niewyobrażalnie genialnym szermierzem."
    },
    {
      season: 4,
      cat: "quote",
      diff: "medium",
      quote: "„Nieważne, czy ktoś pamięta moje imię — dopóki mój miecz i moje duchy są ze mną, pozostanę rycerzem!”",
      q: "Czyją przemianę i wewnętrzne zwycięstwo podczas rewanżu na piętrze Electra oddają te słowa?",
      options: ["Juliusa Juukuliusa", "Subaru Natsukiego", "Reinharda van Astrea", "Garfiela Tinsela"],
      answer: 0,
      hint: "Po utracie imienia w Priestelli musiał odnaleźć sens swojego rycerskiego honoru na nowo.",
      explain: "Julius zaakceptował własne słabości oraz więź ze swoimi duchami, co pozwoliło im ewoluować i przyniosło mu zwycięstwo w Drugiej Próbie."
    },
    {
      season: 4,
      cat: "quote",
      diff: "medium",
      quote: "„Oddaj mi moją siostrę — i nie waż się już nigdy wymawiać jej imienia swoimi brudnymi ustami!”",
      q: "Kto rzucił te słowa w obliczu Leya Batenkaitosa podczas wielkiej bitwy wewnątrz Wieży Plejad?",
      options: ["Ram", "Emilia", "Beatrice", "Meili Portroute"],
      answer: 0,
      hint: "Mimo że wciąż nie pamiętała szczegółów ich dzieciństwa, jej instynkt starszej siostry okazał się silniejszy niż klątwa Obżarstwa.",
      explain: "Ram stanęła do pojedynku z Leyem Batenkaitosem w obronie śpiącej Rem, wspierana przez Cor Leonis Subaru."
    },
    {
      season: 4,
      cat: "quote",
      diff: "medium",
      quote: "„Jestem Natsuki Subaru — słaby i żałosny, ale nigdy nie przestanę walczyć o tych, których kocham!”",
      q: "Jaki kluczowy przełom w wątku Wieży Plejad przypieczętowały słowa o takim właśnie wydźwięku?",
      options: ["Zjednoczenie amnezyjnego Subaru z jego dawną tożsamością i wspomnieniami", "Przekonanie Boskiego Smoka Volcaniki na szczycie Wieży przez Emilię", "Zawarcie nowego paktu między Subaru a strażniczką Shaulą na piętrze Alcyone", "Zakończenie sporu między Subaru a sztucznym duchem Echidną na wydmach"],
      answer: 0,
      hint: "Był to moment, w którym bohater w pełni zaakceptował wszystkie swoje słabości i ruszył na pomoc przyjaciołom.",
      explain: "Odzyskanie wiary w samego siebie pozwoliło obu wersjom Subaru połączyć się w jednego człowieka i odwrócić losy oblężenia Wieży."
    },
    {
      season: 4,
      cat: "quote",
      diff: "hard",
      quote: "„Morderstwo staje się nawykiem… jak przerażająco łatwo byłoby po prostu skręcić kolejne karki.”",
      q: "Co pchnęło amnezyjnego Subaru do tak przerażających myśli podczas kryzysu w Wieży Plejad?",
      options: ["Poczucie winy po zabiciu Meili i lektura jej Księgi Umarłych", "Wpływ gęstej miazmy z podziemnego korytarza pod Wydmami Augria", "Bezpośrednie opętanie jego ciała przez duszę Reida Astrei", "Rozkaz zapisany w starej Ewangelii znalezionej w bibliotece Taygeta"],
      answer: 0,
      hint: "Rozdział opisujący tę spiralę obłędu nosi słynny tytuł „Murder Becomes a Habit”.",
      explain: "Po uduszeniu Meili i przeczytaniu jej Księgi Umarłych umysł Subaru zlał się z jej wspomnieniami, a jej głos w głowie kusił go, by pozbył się reszty towarzyszy."
    },
    {
      season: 4,
      cat: "quote",
      diff: "hard",
      quote: "„Czekałam… tak strasznie długo czekałam, Mistrzu. Nie zapomnij o mnie, dobrze?”",
      q: "W jakich okolicznościach Shaula pożegnała się z Subaru pod koniec wątku Wieży Plejad?",
      options: ["Gdy po przejściu prób jej ludzkie ciało rozpadało się w złoty pył", "Gdy została uwięziona przez Volcanikę na najniższym piętrze Merope", "Gdy wyruszyła samotnie w głąb pustyni, by zatrzymać hordę Mabeastów", "Gdy oddała całe swoje życie, by natychmiast obudzić śpiącą Rem"],
      answer: 0,
      hint: "Choć przez czterysta lat służyła głównie wspomnieniu Flügela, pod koniec naprawdę pokochała samego Subaru.",
      explain: "W chwili gdy zasady Wieży dobiegły końca, ludzka postać Shauli zniknęła w ramionach Subaru, pozostawiając jedynie małego skorpiona."
    },
    {
      season: 4,
      cat: "quote",
      diff: "hard",
      quote: "„Satello… czy znów przybywasz z mroku, by wystawić naszą przysięgę na próbę?”",
      q: "Która potężna istota z Wieży Plejad wypowiedziała podobne, pogrążone w półśnie słowa na widok Emilii?",
      options: ["Boski Smok Volcanica", "Pierwszy Święty Miecza Reid Astrea", "Strażniczka Wieży Shaula", "Duch Zielonej Komnaty"],
      answer: 0,
      hint: "Wiek i czterysta lat czuwania na szczycie Wieży mocno zatarły jego pamięć.",
      explain: "Półprzytomny Volcanica na piętrze Maia pomylił srebrnowłosą Emilię z Wiedźmą Zazdrości Satellą, zanim ta udowodniła mu, kim naprawdę jest."
    },
    {
      season: 4,
      cat: "quote",
      diff: "hard",
      quote: "„Jestem twoim bohaterem.”",
      q: "Komu Subaru odpowiedział tymi poruszającymi słowami w finałowej scenie 4. sezonu, słysząc pytanie „Kim jesteś?”?",
      options: ["Świeżo obudzonej, pozbawionej wspomnień Rem", "Zdezorientowanej Anastazji po przebudzeniu z letargu", "Przerażonej Louis Arneb po opuszczeniu Korytarza", "Emilii po zejściu ze szczytu Wieży Plejad"],
      answer: 0,
      hint: "Było to nawiązanie do jej własnej mowy z 18. odcinka 1. sezonu, gdy nazwała go swoim bohaterem.",
      explain: "Gdy Rem wreszcie obudziła się ze śpiączki bez żadnych wspomnień o nim, Subaru mimo bólu uśmiechnął się i przedstawił jako jej bohater."
    },

    // =======================================================================
    // SEZON 4 — LORE & MAGIA (19)
    // =======================================================================
    {
      season: 4,
      cat: "lore",
      diff: "easy",
      q: "W jakiego kolosalnego potwora przemienia się Shaula, gdy ktoś złamie zasady Wieży Obserwacyjnej Plejad?",
      options: ["W gigantycznego Karmazynowego Skorpiona", "W czarnego pustynnego smoka o sześciu skrzydłach", "W olbrzymiego piaskowego węża z Wydm Augria", "W stalowego golema z kości dawnych Mabeastów"],
      answer: 0,
      hint: "Jej prawdziwa forma bojowa wprost nawiązuje do konstelacji, z której pochodzi jej imię.",
      explain: "Po złamaniu regulaminu Wieży Shaula traci ludzką świadomość i przemienia się w zabójczego, gigantycznego Karmazynowego Skorpiona."
    },
    {
      season: 4,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się legendarny Mędrzec sprzed czterystu lat, który wzniósł Wieżę Obserwacyjną Plejad i stworzył Shaulę?",
      options: ["Flügel", "Hoshin", "Reid", "Volcanica"],
      answer: 0,
      hint: "Zasadził również gigantyczne drzewo przy trakcie Lifaus znane z bitwy z Białym Wielorybem.",
      explain: "Wielki Mędrzec Flügel zbudował Wieżę Plejad 400 lat temu i pozostawił w niej zagadki zdradzające tajemniczy związek z ziemską wiedzą Subaru."
    },
    {
      season: 4,
      cat: "lore",
      diff: "easy",
      q: "Jaką śmiertelnie niebezpieczną pustynię pełną Mabeastów i anomalii trzeba pokonać, aby dotrzeć do Wieży Plejad?",
      options: ["Wydmy Augria", "Pustynię Kararagi", "Piaski Vollachii", "Równinę Lifaus"],
      answer: 0,
      hint: "Panuje tam osobliwe zjawisko zwane „Czasem Piasku”, przez które podróżni krążą w kółko.",
      explain: "Wydmy Augria (Augria Sand Dunes) otaczają Wieżę Plejad barierą miazmy i zniekształceń przestrzeni, od czterystu lat blokując niemal wszystkich śmiałków."
    },
    {
      season: 4,
      cat: "lore",
      diff: "easy",
      q: "Co niezwykłego znajduje się na półkach wielkiej biblioteki Taygeta w Wieży Obserwacyjnej Plejad?",
      options: ["Księgi Umarłych z pełnymi wspomnieniami życia zmarłych osób", "Wszystkie oryginalne Ewangelie rozesłane kiedyś do Kultu Wiedźmy", "Księgi opisujące każde Boskie Błogosławieństwo na świecie", "Starożytne zwoje z zaklęciami pozwalającymi wrócić na Ziemię"],
      answer: 0,
      hint: "Na grzbiecie każdego tomu widnieje imię osoby, która odeszła z tego świata.",
      explain: "Księgi Umarłych w bibliotece Taygeta przechowują pełny zapis wspomnień dusz przechodzących przez Od Lagna — czytelnik dosłownie przeżywa cudze życie."
    },
    {
      season: 4,
      cat: "lore",
      diff: "easy",
      q: "Kto jest strażnikiem Drugiej Próby Wieży Plejad i potrafi ciąć nawet magię zwykłymi pałeczkami do jedzenia?",
      options: ["Reid Astrea", "Wilhelm van Astrea", "Hektor", "Flügel"],
      answer: 0,
      hint: "Rudowłosy przodek Reinharda noszący przepaskę na oku i słynący z niewyobrażalnej arogancji.",
      explain: "Reid Astrea, Pierwszy Święty Miecza sprzed 400 lat, władał techniką cięcia pojęć i zaklęć — potrafiąc pokonywać mistrzów miecza nawet pałeczkami."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się biała, bezkresna przestrzeń cyklu dusz, w której mieszkała Louis Arneb?",
      options: ["Korytarz Wspomnień", "Zamek Snów", "Ogród Cieni", "Brama Plejad"],
      answer: 0,
      hint: "To tam ze zmarłych dusz zmywane są wspomnienia przed ponownym obiegiem w świecie.",
      explain: "Korytarz Wspomnień (Hall of Memories) stanowi serce cyklu dusz w Re:Zero i bezpośrednie źródło działania Authority Obżarstwa."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się własna forma Authority Chciwości, którą przebudził Subaru w 4. sezonie?",
      options: ["Cor Leonis", "Małe Królestwo", "Niewidzialna Opatrzność", "Niebiański Miecz"],
      answer: 0,
      hint: "Łacińska nazwa oznacza dokładnie „Serce Lwa” i nawiązuje do gwiazdy Regulus.",
      explain: "Cor Leonis pozwala Subaru wyczuwać położenie i stan sojuszników oraz przejmować na siebie ich ból i zmęczenie — będąc przeciwieństwem samolubnej mocy Regulusa."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się „serce świata” i źródło całej many w Re:Zero, które nadaje Błogosławieństwa i oczyszcza dusze?",
      options: ["Od Lagna", "Volcanica", "Taygeta", "Alcyone"],
      answer: 0,
      hint: "To fundamentalny mechanizm samego świata, nad którym stoją wyłącznie Czynniki Wiedźm.",
      explain: "Od Lagna jest sercem świata Re:Zero, odpowiedzialnym za obieg many, przyznawanie Boskich Błogosławieństw oraz oczyszczanie dusz zmarłych."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Która legendarna trójka bohaterów sprzed czterystu lat wspólnie zapieczętowała Wiedźmę Zazdrości Satellę?",
      options: ["Flügel, Reid Astrea oraz Boski Smok Volcanica", "Roswaal A. Mathers, Echidna oraz Hoshin z Pustkowi", "Hoshin z Pustkowi, Wilhelm van Astrea oraz Volcanica", "Flügel, Pandora oraz Czarnoksiężnik Hektor"],
      answer: 0,
      hint: "Ślady całej tej trójki splatają się bezpośrednio w historii Wieży Obserwacyjnej Plejad.",
      explain: "Mędrzec Flügel, Pierwszy Święty Miecza Reid Astrea oraz Boski Smok Volcanica to słynna Trójka Bohaterów, która zamknęła pieczęć Satelli."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Na czym polega zjawisko „Czasu Piasku” panujące na Wydmach Augria wokół Wieży Plejad?",
      options: ["Miazma i zakrzywienia przestrzeni prowadzą podróżnych w kółko poza wąskim oknem", "Piasek pustyni cofa każdego wędrowca w czasie dokładnie o dwadzieścia cztery godziny", "Wydmy znikają pod powierzchnią jeziora co każdą pełnię księżyca", "Wiatr pustynny usypia każdego podróżnika, który nie posiada Boskiego Błogosławieństwa"],
      answer: 0,
      hint: "Tylko w określonych momentach miazma lekko się rozrzedza, odsłaniając właściwą drogę ku Wieży.",
      explain: "„Czas Piasku” (Sand Time) to anomalia miazmy i przestrzeni na Wydmach Augria, przez którą bez odpowiedniego wyczucia czasu nie sposób dotrzeć do Wieży."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Jakie jest pełne trio rodzeństwa dzielącego Czynnik Wiedźmy Obżarstwa, poznane do końca 4. sezonu?",
      options: ["Ley Batenkaitos, Roy Alphard oraz Louis Arneb", "Ley Batenkaitos, Roy Alphard oraz Shaula", "Ley Batenkaitos, Regulus Corneas oraz Louis Arneb", "Roy Alphard, Louis Arneb oraz Capella Lugunica"],
      answer: 0,
      hint: "Dwaj starsi bracia atakowali Priestellę, natomiast najmłodsza siostra nie posiadała własnego fizycznego ciała.",
      explain: "Obżarstwo dzielą między sobą bracia Ley Batenkaitos i Roy Alphard oraz ich najmłodsza siostra, Louis Arneb, rezydująca w Korytarzu Wspomnień."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Jaką szczególną właściwość ma Zielona Komnata znajdująca się na piętrze Alcyone w Wieży Plejad?",
      options: ["Zamieszkuje ją duch leczący rany i regenerujący siły przebywających w środku", "Pozwala bezpiecznie rozmawiać z duszami zmarłych bez czytania Ksiąg", "Blokuje całkowicie działanie wszystkich Czynników Wiedźm w całej Wieży", "Służy jako portal łączący Wieżę Plejad ze stolicą Królestwa Luguniki"],
      answer: 0,
      hint: "To właśnie w tym pomieszczeniu drużyna umieściła śpiącą Rem i opatrywała rannych towarzyszy.",
      explain: "Zielona Komnata (Green Room) na piętrze Alcyone jest domem tajemniczego ducha uzdrawiającego, który koi ból i leczy rany odwiedzających."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Skąd w astronomii pochodzi nazwa Wieży Plejad oraz jej poszczególnych pięter, takich jak Taygeta i Electra?",
      options: ["Od gromady gwiazd Plejad noszącej w języku japońskim nazwę Subaru", "Od siedmiu starożytnych Wiedźm Grzechu sprzed czterystu lat", "Od siedmiu założycielskich rodów szlacheckich Królestwa Luguniki", "Od siedmiu Wielkich Duchów, które pomagały zbudować Wieżę"],
      answer: 0,
      hint: "To jedna z najsilniejszych wskazówek łączących pochodzenie Mędrca Flügela z głównym bohaterem.",
      explain: "Japońskie słowo „Subaru” oznacza gromadę otwartą Plejad — a poszczególne piętra Wieży (Taygeta, Electra, Maia, Alcyone, Merope) noszą nazwy jej gwiazd."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Do jakiej prawdziwej gwiazdy nawiązuje imię Shauli, subtelnie zdradzając jej prawdziwą postać bojową?",
      options: ["Do gwiazdy Shaula stanowiącej żądło w ogonie gwiazdozbioru Skorpiona", "Do najjaśniejszej gwiazdy w centrum gromady Plejad w gwiazdozbiorze Byka", "Do czerwonego olbrzyma leżącego na ramieniu gwiazdozbioru Oriona", "Do gwiazdy polarnej wskazującej drogę przez pustynię w nocy"],
      answer: 0,
      hint: "W języku arabskim nazwa tej gwiazdy oznacza „uniesiony ogon”.",
      explain: "Shaula (Lambda Scorpii) to jasna gwiazda w żądle Skorpiona — stąd jej prawdziwa, niszczycielska forma Karmazynowego Skorpiona."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Które ze stwierdzeń poprawnie wymienia cztery główne zasady Wieży Plejad pilnowane przez Shaulę?",
      options: ["Nie opuszczać Wieży przed próbami, nie łamać zasad prób, szanować bibliotekę, nie niszczyć Wieży", "Nie używać magii ognia, nie budzić Volcaniki, nie czytać cudzych ksiąg, nie wchodzić nocą", "Nie wnosić broni, nie wymawiać imienia Satelli, nie schodzić do piwnic, nie kłamać przed Shaulą", "Nie walczyć między sobą, nie wnosić Mabeastów, nie palić pochodni, nie przekraczać piętra Electra"],
      answer: 0,
      hint: "Złamanie którejkolwiek z nich natychmiast wyzwalało bezmyślną przemianę Shauli w potwora.",
      explain: "Cztery zasady Wieży zakazują opuszczania jej przed końcem prób, naruszania reguł egzaminów, znieważania biblioteki oraz celowego niszczenia konstrukcji Wieży."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się drugie stadium działania Cor Leonis, które Subaru rozwinął w kulminacji oblężenia Wieży Plejad?",
      options: ["Rozdzielanie ciężaru i zmęczenia nie tylko na siebie, lecz między zjednoczonych sojuszników", "Zatrzymywanie czasu własnego ciała na kilka sekund bez użycia zewnętrznego serca", "Przesyłanie własnych wspomnień bezpośrednio do umysłów wszystkich członków drużyny", "Odbijanie otrzymanych obrażeń fizycznych z powrotem w stronę atakującego przeciwnika"],
      answer: 0,
      hint: "Pozwoliło mu to m.in. utrzymać przy życiu i wesprzeć Ram w starciu z Obżarstwem bez natychmiastowego zabicia siebie.",
      explain: "Drugie stadium Cor Leonis (Druga Zmiana) pozwala Subaru równoważyć i dzielić obciążenie między chętnych sojuszników, nie skupiając całego bólu wyłącznie na sobie."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się ukryte, zerowe piętro Wieży Plejad, o którym Shaula początkowo nie wspominała drużynie?",
      options: ["Merope", "Taygeta", "Electra", "Alcyone"],
      answer: 0,
      hint: "W greckiej mitologii nosi imię „zaginionej Plejady”, która poślubiła śmiertelnika.",
      explain: "Piętro zerowe Merope to najgłębsza, ukryta kondygnacja Wieży Plejad, spowita tajemnicą i potężną miazmą."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Które trzy piętra Wieży Plejad odpowiadają kolejno za Bibliotekę Taygeta, Drugą Próbę z Reidem oraz Trzecią Próbę z Volcanicą?",
      options: ["Taygeta, Electra oraz Maia", "Alcyone, Merope oraz Taygeta", "Celaeno, Asterope oraz Electra", "Merope, Alcyone oraz Asterope"],
      answer: 0,
      hint: "Na samym szczycie, gdzie spoczywa Boski Smok, znajduje się piętro o najkrótszej nazwie.",
      explain: "Trzy główne piętra prób Wieży Plejad to Taygeta (Pierwsza Próba i Księgi Umarłych), Electra (Druga Próba z Reidem) oraz najwyższe piętro Maia (Trzecia Próba z Volcanicą)."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się ciężki, opancerzony smok ziemny przypominający triceratopsa, który pomagał ciągnąć wóz ekspedycji przez Wydmy Augria?",
      options: ["Gyan", "Frufoo", "Patrasche", "Volcanica"],
      answer: 0,
      hint: "Wraz z Patrasche tworzył parę smoków ziemnych, które dotarły z drużyną aż pod samą Wieżę Plejad.",
      explain: "Gyan to potężny, masywny smok ziemny zaprzężony u boku Patrasche do ciężkiego powozu ekspedycji przemierzającej Wydmy Augria."
    }
  ];

  // =========================================================================
  // STAN I REKORDY
  // =========================================================================
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // ignoruj
    }
  }

  let stats = loadJson(STORAGE_KEYS.stats, {
    bestScore: 0,
    bestAccuracy: 0,
    gamesPlayed: 0,
    totalCorrect: 0,
    bestStreak: 0,
    bestSurvival: 0
  });

  // Ustawienia lobby
  let selectedScope = 2; // Domyślnie S1–S2 (zero spoilerów z S3–S4!)
  let selectedDiff = "all"; // "all" | "easy" | "medium" | "hard"
  let selectedLength = "10"; // "5" | "10" | "20" | "30" | "survival"
  let selectedMode = "all"; // "all" | "plot" | "quote" | "lore"

  let run = null;
  let isExportingPng = false;
  let toastTimeout = null;

  // =========================================================================
  // CACHE ELEMENTÓW DOM
  // =========================================================================
  const el = {
    quizSetup: document.getElementById("quiz-setup"),
    quizArena: document.getElementById("quiz-arena"),
    quizResults: document.getElementById("quiz-results"),

    statBestScore: document.getElementById("stat-best-score"),
    statBestAccuracy: document.getElementById("stat-best-accuracy"),
    statGamesPlayed: document.getElementById("stat-games-played"),
    statTotalCorrect: document.getElementById("stat-total-correct"),
    statBestStreak: document.getElementById("stat-best-streak"),
    statBestSurvival: document.getElementById("stat-best-survival"),

    tagCountAll: document.getElementById("tag-count-all"),
    tagCountPlot: document.getElementById("tag-count-plot"),
    tagCountQuote: document.getElementById("tag-count-quote"),
    tagCountLore: document.getElementById("tag-count-lore"),

    scopeGroup: document.getElementById("scope-group"),
    diffGroup: document.getElementById("diff-group"),
    lengthGroup: document.getElementById("length-group"),
    modeGrid: document.getElementById("mode-grid"),
    startPoolInfo: document.getElementById("start-pool-info"),
    btnStartQuiz: document.getElementById("btn-start-quiz"),

    hudCounter: document.getElementById("hud-counter"),
    hudBadge: document.getElementById("hud-badge"),
    hudDiff: document.getElementById("hud-diff"),
    hudStreak: document.getElementById("hud-streak"),
    hudScore: document.getElementById("hud-score"),
    btnQuitQuiz: document.getElementById("btn-quit-quiz"),
    quizProgressFill: document.getElementById("quiz-progress-fill"),

    qKicker: document.getElementById("q-kicker"),
    qQuoteBox: document.getElementById("q-quote-box"),
    qPrompt: document.getElementById("q-prompt"),
    qHintBar: document.getElementById("q-hint-bar"),
    btnUseHint: document.getElementById("btn-use-hint"),
    qHintText: document.getElementById("q-hint-text"),
    qOptions: document.getElementById("q-options"),
    qFeedback: document.getElementById("q-feedback"),
    qFeedbackVerdict: document.getElementById("q-feedback-verdict"),
    qFeedbackExplain: document.getElementById("q-feedback-explain"),
    btnNextQuestion: document.getElementById("btn-next-question"),
    btnNextLabel: document.getElementById("btn-next-label"),

    resModeMeta: document.getElementById("res-mode-meta"),
    resRankTitle: document.getElementById("res-rank-title"),
    resRankSub: document.getElementById("res-rank-sub"),
    resTotalScore: document.getElementById("res-total-score"),
    resNewRecord: document.getElementById("res-new-record"),
    resCorrectCount: document.getElementById("res-correct-count"),
    resAccuracy: document.getElementById("res-accuracy"),
    resMaxStreak: document.getElementById("res-max-streak"),
    resHintsUsed: document.getElementById("res-hints-used"),
    resReviewCount: document.getElementById("res-review-count"),
    resultsReviewList: document.getElementById("results-review-list"),
    btnExportQuizPng: document.getElementById("btn-export-quiz-png"),
    btnPlayAgain: document.getElementById("btn-play-again"),
    btnBackSetup: document.getElementById("btn-back-setup"),

    audioBar: document.getElementById("audio-bar"),
    audioToggle: document.getElementById("audio-toggle"),
    audioTrackBtn: document.getElementById("audio-track-btn"),
    audioTrackName: document.getElementById("audio-track-name"),
    audioTrackIdx: document.getElementById("audio-track-idx"),
    audioNext: document.getElementById("audio-next"),
    audioVolume: document.getElementById("audio-volume"),
    audioProgressTrack: document.getElementById("audio-progress-track"),
    audioProgressFill: document.getElementById("audio-progress-fill"),
    audioProgressThumb: document.getElementById("audio-progress-thumb"),
    audioProgressTooltip: document.getElementById("audio-progress-tooltip"),
    bgAudio: document.getElementById("bg-audio"),
    toast: document.getElementById("toast")
  };

  function setText(node, text) {
    if (node) node.textContent = text;
  }

  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add("is-visible");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.toast.classList.remove("is-visible"), 2800);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function encodeAssetPath(path) {
    return path.split("/").map(encodeURIComponent).join("/");
  }

  // =========================================================================
  // LOGIKA KATEGORII I BUDOWANIA KOLEJKI PYTAŃ
  // =========================================================================
  const MODE_LABELS = {
    all: "Pełny Test Wiedzy",
    plot: "Fabuła & Pętle",
    quote: "Kto to powiedział?",
    lore: "Świat, Magia & Wiedźmy"
  };

  const CAT_TAG = {
    plot: "FABUŁA",
    quote: "CYTAT",
    lore: "LORE"
  };

  const CAT_KICKER = {
    plot: "PYTANIE FABULARNE",
    quote: "KULTOWY CYTAT Z RE:ZERO",
    lore: "ZASADY ŚWIATA I MAGII"
  };

  const DIFF_LABELS = {
    all: "Mieszany",
    easy: "Łatwe",
    medium: "Średnie",
    hard: "Trudne"
  };

  const DIFF_POINTS = {
    easy: 100,
    medium: 120,
    hard: 150
  };

  function getScopeLabel(scope) {
    if (scope === 1) return "Tylko S1";
    if (scope === 2) return "S1–S2";
    if (scope === 3) return "S1–S3";
    return "Całość S1–S4";
  }

  function getFilteredPool(mode, scope, diff) {
    return QUESTIONS.filter(
      (q) =>
        q.season <= scope &&
        (mode === "all" || q.cat === mode) &&
        (!diff || diff === "all" || q.diff === diff)
    );
  }

  function prepareQuestion(raw) {
    const indexed = raw.options.map((text, idx) => ({ text, isCorrect: idx === raw.answer }));
    const shuffled = shuffle(indexed);
    const diff = raw.diff || "medium";
    return {
      season: raw.season,
      cat: raw.cat,
      diff,
      badge: `S${raw.season} · ${CAT_TAG[raw.cat] || "QUIZ"}`,
      kicker: CAT_KICKER[raw.cat] || "PYTANIE Z RE:ZERO",
      quote: raw.quote || "",
      prompt: raw.q,
      options: shuffled.map((o) => o.text),
      correctIndex: shuffled.findIndex((o) => o.isCorrect),
      hint: raw.hint,
      explain: raw.explain
    };
  }

  // =========================================================================
  // LOBBY UI & STATYSTYKI
  // =========================================================================
  function renderLobbyStats() {
    setText(el.statBestScore, `${stats.bestScore} pkt`);
    setText(el.statBestAccuracy, stats.bestAccuracy > 0 ? `Najlepsza celność: ${stats.bestAccuracy}%` : "Najlepsza celność: —");
    setText(el.statGamesPlayed, String(stats.gamesPlayed));
    setText(el.statTotalCorrect, `${stats.totalCorrect} poprawnych odpowiedzi`);
    setText(el.statBestStreak, String(stats.bestStreak));
    setText(el.statBestSurvival, String(stats.bestSurvival));
  }

  function updateLobbySummary() {
    const countAll = getFilteredPool("all", selectedScope, selectedDiff).length;
    const countPlot = getFilteredPool("plot", selectedScope, selectedDiff).length;
    const countQuote = getFilteredPool("quote", selectedScope, selectedDiff).length;
    const countLore = getFilteredPool("lore", selectedScope, selectedDiff).length;

    setText(el.tagCountAll, `${countAll} PYTAŃ`);
    setText(el.tagCountPlot, `${countPlot} PYTAŃ`);
    setText(el.tagCountQuote, `${countQuote} PYTAŃ`);
    setText(el.tagCountLore, `${countLore} PYTAŃ`);

    const activePoolSize = getFilteredPool(selectedMode, selectedScope, selectedDiff).length;
    const isSurvival = selectedLength === "survival";
    const requested = isSurvival ? activePoolSize : Math.min(parseInt(selectedLength, 10) || 10, activePoolSize);
    const lenText = isSurvival ? `Przetrwanie (do ${activePoolSize} pytań, 1 błąd = RBD)` : `${requested} z ${activePoolSize} dostępnych pytań`;
    const diffText = selectedDiff === "all" ? "" : ` · Poziom: ${DIFF_LABELS[selectedDiff]}`;

    setText(
      el.startPoolInfo,
      `${MODE_LABELS[selectedMode]} · Zakres: ${getScopeLabel(selectedScope)}${diffText} · ${lenText}`
    );
  }

  function showScreen(screenName) {
    el.quizSetup.hidden = screenName !== "setup";
    el.quizArena.hidden = screenName !== "arena";
    el.quizResults.hidden = screenName !== "results";
  }

  // =========================================================================
  // SILNIK ROZGRYWKI
  // =========================================================================
  function startQuiz() {
    const pool = shuffle(getFilteredPool(selectedMode, selectedScope, selectedDiff));
    if (pool.length === 0) {
      showToast("Brak pytań w wybranej kategorii, zakresie i poziomie trudności.");
      return;
    }

    const isSurvival = selectedLength === "survival";
    const limit = isSurvival ? pool.length : Math.min(parseInt(selectedLength, 10) || 10, pool.length);
    const questions = pool.slice(0, limit).map(prepareQuestion);

    run = {
      mode: selectedMode,
      scope: selectedScope,
      diff: selectedDiff,
      isSurvival,
      questions,
      index: 0,
      score: 0,
      correct: 0,
      streak: 0,
      maxStreak: 0,
      hintsUsed: 0,
      answered: false,
      hintUsedOnCurrent: false,
      endedByDeath: false,
      history: []
    };

    showScreen("arena");
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCurrentQuestion() {
    if (!run) return;
    const q = run.questions[run.index];
    run.answered = false;
    run.hintUsedOnCurrent = false;

    const total = run.questions.length;
    setText(
      el.hudCounter,
      run.isSurvival ? `PĘTLA #${run.index + 1} · PRZETRWANIE` : `PYTANIE ${run.index + 1} / ${total}`
    );
    setText(el.hudBadge, q.badge);
    if (el.hudDiff) {
      el.hudDiff.className = `hud-diff is-${q.diff}`;
      setText(el.hudDiff, (DIFF_LABELS[q.diff] || "Średnie").toUpperCase());
    }
    setText(el.hudScore, `${run.score} pkt`);

    if (run.streak >= 2) {
      el.hudStreak.hidden = false;
      setText(el.hudStreak, `SERIA ×${run.streak}`);
    } else {
      el.hudStreak.hidden = true;
    }

    const progressRatio = run.index / total;
    el.quizProgressFill.style.transform = `scaleX(${progressRatio.toFixed(4)})`;

    setText(el.qKicker, q.kicker);
    if (q.quote) {
      el.qQuoteBox.hidden = false;
      el.qQuoteBox.textContent = q.quote;
    } else {
      el.qQuoteBox.hidden = true;
      el.qQuoteBox.textContent = "";
    }
    setText(el.qPrompt, q.prompt);

    el.btnUseHint.disabled = false;
    el.qHintText.hidden = true;
    el.qHintText.textContent = "";

    el.qFeedback.hidden = true;
    el.qFeedback.classList.remove("is-correct", "is-wrong");

    el.qOptions.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-option-btn";
      btn.dataset.idx = String(idx);
      btn.innerHTML = `
        <span class="q-option-key">${idx + 1}</span>
        <span class="q-option-text"><span class="q-option-main"></span></span>
      `;
      btn.querySelector(".q-option-main").textContent = optText;
      btn.addEventListener("click", () => selectAnswer(idx));
      el.qOptions.appendChild(btn);
    });
  }

  function useHint() {
    if (!run || run.answered || run.hintUsedOnCurrent) return;
    const q = run.questions[run.index];
    run.hintUsedOnCurrent = true;
    run.hintsUsed += 1;

    el.btnUseHint.disabled = true;
    el.qHintText.textContent = q.hint;
    el.qHintText.hidden = false;
  }

  function selectAnswer(pickedIdx) {
    if (!run || run.answered) return;
    run.answered = true;

    const q = run.questions[run.index];
    const isCorrect = pickedIdx === q.correctIndex;
    el.btnUseHint.disabled = true;

    let pointsEarned = 0;
    if (isCorrect) {
      run.correct += 1;
      run.streak += 1;
      if (run.streak > run.maxStreak) run.maxStreak = run.streak;
      const fullBase = DIFF_POINTS[q.diff] || 100;
      const base = run.hintUsedOnCurrent ? Math.round(fullBase / 2) : fullBase;
      const streakBonus = Math.min(50, (run.streak - 1) * 10);
      pointsEarned = base + streakBonus;
      run.score += pointsEarned;
    } else {
      run.streak = 0;
      if (run.isSurvival) run.endedByDeath = true;
    }

    run.history.push({
      prompt: q.quote ? `${q.quote} — ${q.prompt}` : q.prompt,
      pickedText: q.options[pickedIdx],
      correctText: q.options[q.correctIndex],
      isCorrect,
      points: pointsEarned,
      explain: q.explain
    });

    el.qOptions.querySelectorAll(".q-option-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add("is-correct");
      } else if (idx === pickedIdx && !isCorrect) {
        btn.classList.add("is-wrong");
      } else {
        btn.classList.add("is-dim");
      }
    });

    setText(el.hudScore, `${run.score} pkt`);
    if (run.streak >= 2) {
      el.hudStreak.hidden = false;
      setText(el.hudStreak, `SERIA ×${run.streak}`);
    } else {
      el.hudStreak.hidden = true;
    }

    el.qFeedback.hidden = false;
    el.qFeedback.classList.toggle("is-correct", isCorrect);
    el.qFeedback.classList.toggle("is-wrong", !isCorrect);

    if (isCorrect) {
      setText(el.qFeedbackVerdict, `POPRAWNA ODPOWIEDŹ!  +${pointsEarned} PKT`);
    } else if (run.isSurvival) {
      setText(el.qFeedbackVerdict, "POWRÓT PRZEZ ŚMIERĆ! KONIEC PĘTLI");
    } else {
      setText(el.qFeedbackVerdict, "BŁĘDNA ODPOWIEDŹ");
    }

    setText(el.qFeedbackExplain, q.explain);

    const isLast = run.endedByDeath || run.index >= run.questions.length - 1;
    setText(el.btnNextLabel, isLast ? "Zobacz podsumowanie" : "Następne pytanie");
    el.quizProgressFill.style.transform = `scaleX(${((run.index + 1) / run.questions.length).toFixed(4)})`;
  }

  function advanceQuestion() {
    if (!run || !run.answered) return;
    if (run.endedByDeath || run.index >= run.questions.length - 1) {
      finishQuiz();
      return;
    }
    run.index += 1;
    renderCurrentQuestion();
  }

  function getRankForResult(accuracy, survivalCorrect, isSurvival) {
    if (isSurvival) {
      if (survivalCorrect >= 20) return { title: "Święty Miecza", sub: "Ponad 20 pytań bez ani jednego błędu — absolutna dominacja!" };
      if (survivalCorrect >= 12) return { title: "Wielki Mędrzec", sub: "Imponująca seria przetrwania bez Powrotu przez Śmierć." };
      if (survivalCorrect >= 6) return { title: "Rycerz Emilii", sub: "Solidna pętla! Jeszcze chwila i pobijesz własny rekord." };
      return { title: "Powrót przez Śmierć", sub: "Pętla urwana wcześnie — wróć do punktu zapisu i spróbuj ponownie!" };
    }
    if (accuracy >= 95) return { title: "Święty Miecza", sub: "Perfekcyjna pamięć — nawet Reinhard kiwa z uznaniem." };
    if (accuracy >= 80) return { title: "Wielki Mędrzec", sub: "Znakomity wynik! Znasz detale, o których większość zapomina." };
    if (accuracy >= 60) return { title: "Rycerz Emilii", sub: "Solidna znajomość Re:Zero — spokojnie możesz wyzwać kolegę." };
    if (accuracy >= 40) return { title: "Podróżnik z Luguniki", sub: "Nieźle, ale kilka pętli przyda się jeszcze odświeżyć." };
    return { title: "Powrót przez Śmierć", sub: "Czas na powtórkę z pętli! Wróć silniejszy w kolejnym podejściu." };
  }

  function finishQuiz() {
    if (!run) return;
    const answeredTotal = run.history.length;
    const accuracy = answeredTotal > 0 ? Math.round((run.correct / answeredTotal) * 100) : 0;
    const rank = getRankForResult(accuracy, run.correct, run.isSurvival);

    let isNewRecord = false;
    stats.gamesPlayed += 1;
    stats.totalCorrect += run.correct;
    if (run.score > stats.bestScore) {
      stats.bestScore = run.score;
      isNewRecord = true;
    }
    if (accuracy > stats.bestAccuracy) stats.bestAccuracy = accuracy;
    if (run.maxStreak > stats.bestStreak) stats.bestStreak = run.maxStreak;
    if (run.isSurvival && run.correct > stats.bestSurvival) {
      stats.bestSurvival = run.correct;
      isNewRecord = true;
    }
    saveJson(STORAGE_KEYS.stats, stats);
    renderLobbyStats();

    run.finalSummary = {
      rankTitle: rank.title,
      rankSub: rank.sub,
      accuracy,
      answeredTotal,
      isNewRecord
    };

    const diffMeta = run.diff && run.diff !== "all" ? ` · ${(DIFF_LABELS[run.diff] || "").toUpperCase()}` : "";
    const modeMeta = `${MODE_LABELS[run.mode].toUpperCase()} · ZAKRES ${getScopeLabel(run.scope).toUpperCase()}${diffMeta}${run.isSurvival ? " · PRZETRWANIE (RBD)" : ""}`;
    setText(el.resModeMeta, modeMeta);
    setText(el.resRankTitle, rank.title);
    setText(el.resRankSub, rank.sub);
    setText(el.resTotalScore, `${run.score} pkt`);
    el.resNewRecord.hidden = !isNewRecord;

    setText(el.resCorrectCount, `${run.correct} / ${answeredTotal}`);
    setText(el.resAccuracy, `${accuracy}%`);
    setText(el.resMaxStreak, String(run.maxStreak));
    setText(el.resHintsUsed, String(run.hintsUsed));
    setText(el.resReviewCount, `${answeredTotal} pytań`);

    el.resultsReviewList.innerHTML = "";
    const frag = document.createDocumentFragment();
    run.history.forEach((h, i) => {
      const row = document.createElement("div");
      row.className = `review-item ${h.isCorrect ? "is-ok" : "is-bad"}`;

      const num = document.createElement("span");
      num.className = "review-num";
      num.textContent = String(i + 1);

      const body = document.createElement("div");
      body.className = "review-body";

      const qDiv = document.createElement("div");
      qDiv.className = "review-question";
      qDiv.textContent = h.prompt;

      const ansDiv = document.createElement("div");
      ansDiv.className = "review-answers";
      if (h.isCorrect) {
        const okSpan = document.createElement("span");
        okSpan.className = "ans-ok";
        okSpan.textContent = `✓ ${h.correctText}`;
        ansDiv.appendChild(okSpan);
      } else {
        const badSpan = document.createElement("span");
        badSpan.className = "ans-bad";
        badSpan.textContent = `✗ ${h.pickedText}`;
        const sep = document.createTextNode("  →  ");
        const okSpan = document.createElement("span");
        okSpan.className = "ans-ok";
        okSpan.textContent = `✓ ${h.correctText}`;
        ansDiv.appendChild(badSpan);
        ansDiv.appendChild(sep);
        ansDiv.appendChild(okSpan);
      }

      body.appendChild(qDiv);
      body.appendChild(ansDiv);

      const pts = document.createElement("span");
      pts.className = "review-pts";
      pts.textContent = h.points > 0 ? `+${h.points} pkt` : "0 pkt";

      row.appendChild(num);
      row.appendChild(body);
      row.appendChild(pts);
      frag.appendChild(row);
    });
    el.resultsReviewList.appendChild(frag);

    showScreen("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // EKSPORT KARTY WYNIKU DO PNG (1200x630)
  // =========================================================================
  function loadImageSafe(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function exportQuizResultPng() {
    if (!run || !run.finalSummary || isExportingPng) return;
    isExportingPng = true;
    showToast("Generowanie karty wyniku PNG...");

    try {
      const W = 1200;
      const H = 630;
      const PAD = 52;
      const logoImg = await loadImageSafe("assets/img/logo-quiz.png");

      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#0c0d18");
      bg.addColorStop(1, "#06060a");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const glow = ctx.createRadialGradient(W - 180, 140, 20, W - 180, 140, 420);
      glow.addColorStop(0, "rgba(135, 124, 232, 0.22)");
      glow.addColorStop(1, "rgba(135, 124, 232, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "#877ce8";
      ctx.fillRect(0, 0, W, 4);
      ctx.strokeStyle = "rgba(247, 248, 252, 0.18)";
      ctx.lineWidth = 1;
      ctx.strokeRect(20.5, 20.5, W - 41, H - 41);

      if (logoImg) {
        const lh = 56;
        const lw = Math.round(lh * (logoImg.naturalWidth / logoImg.naturalHeight));
        ctx.drawImage(logoImg, PAD, PAD - 4, lw, lh);
      } else {
        ctx.fillStyle = "#f7f8fc";
        ctx.font = '700 40px "Cormorant Garamond", Georgia, serif';
        ctx.fillText("Re:QUIZ", PAD, PAD + 40);
      }

      const dateStr = new Date().toLocaleDateString("pl-PL");
      ctx.textAlign = "right";
      ctx.fillStyle = "#b4b9cc";
      ctx.font = '600 14px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(`${MODE_LABELS[run.mode].toUpperCase()}  ·  ${getScopeLabel(run.scope).toUpperCase()}`, W - PAD, PAD + 18);
      ctx.fillStyle = "#797f96";
      ctx.font = '600 13px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(`${run.isSurvival ? "TRYB PRZETRWANIA (RBD)  ·  " : ""}${dateStr}`, W - PAD, PAD + 40);
      ctx.textAlign = "left";

      ctx.fillStyle = "#877ce8";
      ctx.font = '700 13px "JetBrains Mono", Consolas, monospace';
      ctx.fillText("ZDOBYTA RANGA", PAD, 198);

      ctx.fillStyle = "#f7f8fc";
      ctx.font = '700 64px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(run.finalSummary.rankTitle, PAD, 266);

      ctx.fillStyle = "#b4b9cc";
      ctx.font = '400 19px "Inter", "Segoe UI", sans-serif';
      ctx.fillText(run.finalSummary.rankSub, PAD, 306, W - PAD * 2 - 260);

      const boxW = 240;
      const boxH = 128;
      const boxX = W - PAD - boxW;
      const boxY = 186;
      ctx.fillStyle = "rgba(135, 124, 232, 0.14)";
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.strokeStyle = "rgba(135, 124, 232, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(boxX + 0.5, boxY + 0.5, boxW - 1, boxH - 1);

      ctx.textAlign = "center";
      ctx.fillStyle = "#b4b9cc";
      ctx.font = '600 12px "JetBrains Mono", Consolas, monospace';
      ctx.fillText("WYNIK KOŃCOWY", boxX + boxW / 2, boxY + 34);
      ctx.fillStyle = "#f7f8fc";
      ctx.font = '700 44px "JetBrains Mono", Consolas, monospace';
      ctx.fillText(`${run.score} pkt`, boxX + boxW / 2, boxY + 88);
      ctx.textAlign = "left";

      const metrics = [
        { label: "POPRAWNE", val: `${run.correct} / ${run.finalSummary.answeredTotal}` },
        { label: "CELNOŚĆ", val: `${run.finalSummary.accuracy}%` },
        { label: "NAJLEPSZA SERIA", val: `×${run.maxStreak}` },
        { label: "PODPOWIEDZI", val: String(run.hintsUsed) }
      ];
      const mY = 382;
      const mH = 114;
      const mGap = 16;
      const mW = (W - PAD * 2 - mGap * 3) / 4;

      metrics.forEach((m, idx) => {
        const mx = PAD + idx * (mW + mGap);
        ctx.fillStyle = "rgba(9, 10, 16, 0.92)";
        ctx.fillRect(mx, mY, mW, mH);
        ctx.strokeStyle = "rgba(247, 248, 252, 0.18)";
        ctx.lineWidth = 1;
        ctx.strokeRect(mx + 0.5, mY + 0.5, mW - 1, mH - 1);

        ctx.fillStyle = "#797f96";
        ctx.font = '600 12px "JetBrains Mono", Consolas, monospace';
        ctx.fillText(m.label, mx + 20, mY + 36);

        ctx.fillStyle = "#f7f8fc";
        ctx.font = '700 32px "JetBrains Mono", Consolas, monospace';
        ctx.fillText(m.val, mx + 20, mY + 82);
      });

      ctx.fillStyle = "#6e748b";
      ctx.font = '600 13px "JetBrains Mono", Consolas, monospace';
      ctx.fillText("RE:ZERO · ZAKŁAD 2026", PAD, H - 46);
      ctx.textAlign = "right";
      ctx.fillText("Re:QUIZ · niekapi.github.io/Re-Quiz", W - PAD, H - 46);

      try {
        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = "rezero-quiz-wynik.png";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        showToast("Pobrano kartę wyniku: rezero-quiz-wynik.png");
      } catch (_) {
        showToast("Przeglądarka blokuje zapis PNG z dysku (file://) — na GitHub Pages pobierze się normalnie!");
      }
    } finally {
      isExportingPng = false;
    }
  }

  // =========================================================================
  // WSPÓLNE KOMPONENTY: PRZEJŚCIE STRON, MENU, TŁO WIDEO, AUDIO Z PRZEWIJANIEM
  // =========================================================================
  let isPageTransitioning = false;

  function saveAudioHandoff() {
    if (!el.bgAudio) return;
    try {
      if (Number.isFinite(el.bgAudio.currentTime) && el.bgAudio.currentTime > 0.5) {
        localStorage.setItem(STORAGE_KEYS.audioTime, el.bgAudio.currentTime.toFixed(2));
        localStorage.setItem(STORAGE_KEYS.audioTs, String(Date.now()));
      }
    } catch (_) {
      // ignoruj
    }
  }

  function initPageTransition() {
    const overlay = document.getElementById("page-transition");
    if (!overlay) return;

    const clearOverlay = () => {
      isPageTransitioning = false;
      overlay.classList.remove("is-leaving", "is-entering");
      if (el.bgAudio && el.audioVolume) {
        const v = parseInt(el.audioVolume.value, 10);
        el.bgAudio.volume = (Number.isNaN(v) ? 35 : v) / 100;
      }
    };

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        overlay.classList.remove("is-entering");
      }, 90);
    });

    window.addEventListener("pageshow", (evt) => {
      if (evt.persisted) clearOverlay();
    });
    window.addEventListener("pagehide", saveAudioHandoff);
  }

  function navigateWithTransition(href, labelText) {
    if (!href || isPageTransitioning) return;
    saveAudioHandoff();

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = document.getElementById("page-transition");
    if (!overlay || prefersReduced) {
      window.location.href = href;
      return;
    }

    isPageTransitioning = true;
    const labelEl = document.getElementById("page-transition-label");
    if (labelEl && labelText) labelEl.textContent = labelText;

    if (el.bgAudio && !el.bgAudio.paused) {
      el.bgAudio.volume = el.bgAudio.volume * 0.45;
    }

    overlay.classList.remove("is-entering");
    overlay.classList.add("is-leaving");

    window.setTimeout(() => {
      window.location.href = href;
    }, 560);
  }

  function initSideDrawer() {
    const trigger = document.getElementById("nav-trigger");
    const drawer = document.getElementById("side-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");
    const linkMain = document.getElementById("nav-link-main");
    const linkRankings = document.getElementById("nav-link-rankings");
    const linkQuiz = document.getElementById("nav-link-quiz");
    const linkCut = document.getElementById("nav-link-cut");
    const linkIf = document.getElementById("nav-link-if");
    const linkDle = document.getElementById("nav-link-dle");

    if (!trigger || !drawer || !backdrop) return;

    if (window.location.protocol !== "file:") {
      if (linkMain && SITE_LINKS.main) linkMain.href = SITE_LINKS.main;
      if (linkRankings && SITE_LINKS.rankings) linkRankings.href = SITE_LINKS.rankings;
      if (linkQuiz && SITE_LINKS.quiz) linkQuiz.href = SITE_LINKS.quiz;
      if (linkCut && SITE_LINKS.cut) linkCut.href = SITE_LINKS.cut;
      if (linkIf && SITE_LINKS.if) linkIf.href = SITE_LINKS.if;
      if (linkDle && SITE_LINKS.dle) linkDle.href = SITE_LINKS.dle;
    }

    function setOpen(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
      backdrop.setAttribute("aria-hidden", String(!isOpen));
    }

    [linkMain, linkRankings, linkQuiz, linkCut, linkIf, linkDle].forEach((link) => {
      if (!link) return;
      link.addEventListener("click", (evt) => {
        if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey || evt.button !== 0) return;
        evt.preventDefault();
        setOpen(false);
        if (link.classList.contains("is-current")) return;
        navigateWithTransition(link.href, link.dataset.transitionLabel || "COUNTER");
      });
    });

    trigger.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
    });
  }

  function initBackgroundVideo() {
    const bgVideo = document.getElementById("bg-video");
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!bgVideo || prefersReducedMotion) return;

    bgVideo.muted = true;
    bgVideo.addEventListener("playing", () => document.body.classList.add("has-bg-video"));
    bgVideo.addEventListener("error", () => document.body.classList.remove("has-bg-video"));

    function syncVideoPlayback() {
      if (!document.hidden) {
        const p = bgVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => document.body.classList.remove("has-bg-video"));
        }
      } else {
        bgVideo.pause();
      }
    }

    document.addEventListener("visibilitychange", syncVideoPlayback);
    syncVideoPlayback();
  }

  function initAudioPlayer() {
    if (!el.audioBar || PLAYLIST.length === 0) return;

    const audio = el.bgAudio || new Audio();
    audio.preload = "metadata";

    let trackIndex = 0;
    let userPaused = false;
    let unlockArmed = false;
    let isScrubbing = false;
    let scrubRatio = 0;
    let pendingSeekRatio = null;
    let pendingResumeSec = null;

    try {
      const savedIdx = parseInt(localStorage.getItem(STORAGE_KEYS.audioTrack), 10);
      if (!Number.isNaN(savedIdx) && savedIdx >= 0 && savedIdx < PLAYLIST.length) {
        trackIndex = savedIdx;
      }
      const savedVol = parseInt(localStorage.getItem(STORAGE_KEYS.audioVol), 10);
      if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 100) {
        el.audioVolume.value = String(savedVol);
      }
      userPaused = localStorage.getItem(STORAGE_KEYS.audioPaused) === "1";

      const savedTs = parseInt(localStorage.getItem(STORAGE_KEYS.audioTs), 10);
      const savedTime = parseFloat(localStorage.getItem(STORAGE_KEYS.audioTime));
      if (!Number.isNaN(savedTs) && Date.now() - savedTs < 10000 && Number.isFinite(savedTime) && savedTime > 0.5) {
        pendingResumeSec = savedTime;
      }
      localStorage.removeItem(STORAGE_KEYS.audioTs);
    } catch (_) {
      // ignoruj
    }

    function formatAudioTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return "0:00";
      const total = Math.floor(sec);
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
    }

    const initVol = parseInt(el.audioVolume.value, 10);
    audio.volume = (Number.isNaN(initVol) ? 35 : initVol) / 100;
    audio.autoplay = !userPaused;
    audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);

    function applyProgressVisual(ratio, active) {
      const clamped = Math.min(1, Math.max(0, ratio));
      if (el.audioProgressFill) {
        el.audioProgressFill.classList.toggle("is-active", active);
        el.audioProgressFill.style.transform = `scaleX(${clamped.toFixed(4)})`;
      }
      if (el.audioProgressThumb) {
        el.audioProgressThumb.classList.toggle("is-visible", active);
        el.audioProgressThumb.style.left = `${(clamped * 100).toFixed(2)}%`;
      }
      if (el.audioProgressTrack) {
        el.audioProgressTrack.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
      }
    }

    function updateAudioProgress() {
      if (!el.audioProgressFill || isScrubbing) return;
      const dur = audio.duration;
      const ratio = Number.isFinite(dur) && dur > 0 ? Math.min(1, Math.max(0, audio.currentTime / dur)) : 0;
      applyProgressVisual(ratio, !audio.paused || ratio > 0);
    }

    function getRatioFromPointer(evt) {
      if (!el.audioProgressTrack) return 0;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return 0;
      return Math.min(1, Math.max(0, (evt.clientX - rect.left) / rect.width));
    }

    function updateScrubTooltip(clientX, ratio) {
      if (!el.audioProgressTrack || !el.audioProgressTooltip) return;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return;
      const x = Math.min(Math.max(clientX - rect.left, 44), Math.max(44, rect.width - 44));
      el.audioProgressTooltip.style.left = `${x.toFixed(1)}px`;
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        el.audioProgressTooltip.textContent = `${formatAudioTime(ratio * dur)} / ${formatAudioTime(dur)}`;
        el.audioProgressTooltip.classList.add("has-time");
      } else {
        el.audioProgressTooltip.classList.remove("has-time");
      }
    }

    function seekToRatio(ratio) {
      const clamped = Math.min(1, Math.max(0, ratio));
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        audio.currentTime = Math.min(Math.max(0, clamped * dur), Math.max(0, dur - 0.1));
        pendingSeekRatio = null;
        applyProgressVisual(clamped, true);
      } else {
        pendingSeekRatio = clamped;
        applyProgressVisual(clamped, true);
      }
    }

    function updateAudioUI() {
      const track = PLAYLIST[trackIndex];
      const playing = !audio.paused && !audio.ended;
      el.audioBar.classList.toggle("is-playing", playing);
      el.audioBar.classList.toggle("is-armed", unlockArmed && !playing && !userPaused);
      setText(el.audioTrackName, track.title);
      setText(el.audioTrackIdx, `${trackIndex + 1}/${PLAYLIST.length}`);
      el.audioTrackBtn.title = playing
        ? `${track.title} (${track.subtitle}) — gra w pętli`
        : unlockArmed && !userPaused
          ? `${track.title} — kliknij dowolne miejsce na stronie lub ▶, aby uruchomić muzykę`
          : `${track.title} (${track.subtitle}) — wstrzymano`;
      updateAudioProgress();
    }

    function loadTrack(index, shouldPlay) {
      trackIndex = ((index % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
      const track = PLAYLIST[trackIndex];
      pendingSeekRatio = null;
      isScrubbing = false;
      if (el.audioProgressTrack) el.audioProgressTrack.classList.remove("is-scrubbing");
      applyProgressVisual(0, false);
      audio.src = encodeAssetPath(track.file);
      try {
        localStorage.setItem(STORAGE_KEYS.audioTrack, String(trackIndex));
      } catch (_) {
        // ignoruj
      }
      updateAudioUI();
      if (shouldPlay) attemptPlay(false);
    }

    function disarmUnlock() {
      if (!unlockArmed) return;
      unlockArmed = false;
      window.removeEventListener("mousedown", handleFirstInteraction, true);
      window.removeEventListener("click", handleFirstInteraction, true);
      window.removeEventListener("touchend", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
    }

    function handleFirstInteraction(evt) {
      if (el.audioBar.contains(evt.target) || (el.audioProgressTrack && el.audioProgressTrack.contains(evt.target))) {
        return;
      }
      if (!userPaused && audio.paused) attemptPlay(false);
    }

    function armUnlock() {
      if (unlockArmed || userPaused) return;
      unlockArmed = true;
      window.addEventListener("mousedown", handleFirstInteraction, true);
      window.addEventListener("click", handleFirstInteraction, true);
      window.addEventListener("touchend", handleFirstInteraction, true);
      window.addEventListener("keydown", handleFirstInteraction, true);
      updateAudioUI();
    }

    function attemptPlay(isAutoAttempt) {
      if (!audio.src) audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise.then(
          () => {
            disarmUnlock();
            updateAudioUI();
          },
          () => {
            if (isAutoAttempt) armUnlock();
            else updateAudioUI();
          }
        );
      } else {
        disarmUnlock();
        updateAudioUI();
      }
    }

    function togglePlay() {
      disarmUnlock();
      if (audio.paused) {
        userPaused = false;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
        } catch (_) {
          // ignoruj
        }
        attemptPlay(false);
      } else {
        userPaused = true;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "1");
        } catch (_) {
          // ignoruj
        }
        audio.pause();
        updateAudioUI();
      }
    }

    function playNextTrack() {
      disarmUnlock();
      userPaused = false;
      try {
        localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
      } catch (_) {
        // ignoruj
      }
      loadTrack(trackIndex + 1, true);
      showToast(`Odtwarzanie: ${PLAYLIST[trackIndex].title} (${trackIndex + 1}/${PLAYLIST.length})`);
    }

    audio.addEventListener("ended", () => loadTrack(trackIndex + 1, true));
    audio.addEventListener("play", updateAudioUI);
    audio.addEventListener("pause", updateAudioUI);
    audio.addEventListener("timeupdate", updateAudioProgress);
    audio.addEventListener("loadedmetadata", () => {
      if (pendingSeekRatio !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(Math.max(0, pendingSeekRatio * audio.duration), Math.max(0, audio.duration - 0.1));
        pendingSeekRatio = null;
        pendingResumeSec = null;
      } else if (pendingResumeSec !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(pendingResumeSec, Math.max(0, audio.duration - 0.5));
        pendingResumeSec = null;
      }
      updateAudioProgress();
    });

    if (el.audioProgressTrack) {
      el.audioProgressTrack.addEventListener("pointerdown", (evt) => {
        if (evt.pointerType === "mouse" && evt.button !== 0) return;
        evt.preventDefault();
        isScrubbing = true;
        scrubRatio = getRatioFromPointer(evt);
        el.audioProgressTrack.classList.add("is-scrubbing");
        try {
          el.audioProgressTrack.setPointerCapture(evt.pointerId);
        } catch (_) {
          // ignoruj
        }
        applyProgressVisual(scrubRatio, true);
        updateScrubTooltip(evt.clientX, scrubRatio);
      });

      el.audioProgressTrack.addEventListener("pointermove", (evt) => {
        const ratio = getRatioFromPointer(evt);
        if (isScrubbing) {
          scrubRatio = ratio;
          applyProgressVisual(scrubRatio, true);
          updateScrubTooltip(evt.clientX, scrubRatio);
        } else if (evt.pointerType === "mouse") {
          el.audioProgressTrack.classList.add("is-hovering");
          updateScrubTooltip(evt.clientX, ratio);
        }
      });

      const finishScrub = (evt) => {
        if (!isScrubbing) return;
        isScrubbing = false;
        el.audioProgressTrack.classList.remove("is-scrubbing");
        try {
          if (el.audioProgressTrack.hasPointerCapture(evt.pointerId)) {
            el.audioProgressTrack.releasePointerCapture(evt.pointerId);
          }
        } catch (_) {
          // ignoruj
        }
        seekToRatio(scrubRatio);
        if (!userPaused && audio.paused) attemptPlay(false);
      };

      el.audioProgressTrack.addEventListener("pointerup", finishScrub);
      el.audioProgressTrack.addEventListener("pointercancel", finishScrub);
      el.audioProgressTrack.addEventListener("pointerleave", () => {
        el.audioProgressTrack.classList.remove("is-hovering");
      });

      el.audioProgressTrack.addEventListener("keydown", (evt) => {
        const dur = audio.duration;
        if (!Number.isFinite(dur) || dur <= 0) return;
        if (evt.key === "ArrowRight") {
          evt.preventDefault();
          seekToRatio((audio.currentTime + 5) / dur);
        } else if (evt.key === "ArrowLeft") {
          evt.preventDefault();
          seekToRatio((audio.currentTime - 5) / dur);
        } else if (evt.key === "Home") {
          evt.preventDefault();
          seekToRatio(0);
        } else if (evt.key === "End") {
          evt.preventDefault();
          seekToRatio(1);
        }
      });
    }

    el.audioToggle.addEventListener("click", togglePlay);
    el.audioTrackBtn.addEventListener("click", togglePlay);
    el.audioNext.addEventListener("click", playNextTrack);
    el.audioVolume.addEventListener("input", () => {
      const vol = parseInt(el.audioVolume.value, 10) || 0;
      audio.volume = vol / 100;
      try {
        localStorage.setItem(STORAGE_KEYS.audioVol, String(vol));
      } catch (_) {
        // ignoruj
      }
    });

    updateAudioUI();
    if (!userPaused) attemptPlay(true);
  }

  // =========================================================================
  // PODPIĘCIE ZDARZEŃ I START
  // =========================================================================
  el.scopeGroup.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedScope = parseInt(btn.dataset.scope, 10) || 2;
      el.scopeGroup.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      updateLobbySummary();
    });
  });

  if (el.diffGroup) {
    el.diffGroup.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDiff = btn.dataset.diff || "all";
        el.diffGroup.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        updateLobbySummary();
      });
    });
  }

  el.lengthGroup.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedLength = btn.dataset.length;
      el.lengthGroup.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      updateLobbySummary();
    });
  });

  el.modeGrid.querySelectorAll(".mode-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedMode = card.dataset.mode;
      el.modeGrid.querySelectorAll(".mode-card").forEach((c) => {
        const active = c === card;
        c.classList.toggle("is-selected", active);
        c.setAttribute("aria-checked", String(active));
      });
      updateLobbySummary();
    });
  });

  el.btnStartQuiz.addEventListener("click", startQuiz);
  el.btnQuitQuiz.addEventListener("click", () => {
    run = null;
    showScreen("setup");
  });
  el.btnUseHint.addEventListener("click", useHint);
  el.btnNextQuestion.addEventListener("click", advanceQuestion);

  el.btnExportQuizPng.addEventListener("click", exportQuizResultPng);
  el.btnPlayAgain.addEventListener("click", startQuiz);
  el.btnBackSetup.addEventListener("click", () => showScreen("setup"));

  document.addEventListener("keydown", (evt) => {
    if (el.quizArena.hidden || !run) return;
    if (evt.target && (evt.target.tagName === "INPUT" || evt.target.tagName === "TEXTAREA")) return;

    if (!run.answered) {
      if (evt.key >= "1" && evt.key <= "4") {
        evt.preventDefault();
        selectAnswer(parseInt(evt.key, 10) - 1);
      } else if (evt.key === "h" || evt.key === "H") {
        evt.preventDefault();
        useHint();
      }
    } else if (evt.key === "Enter" || evt.key === " ") {
      evt.preventDefault();
      advanceQuestion();
    }
  });

  initPageTransition();
  initSideDrawer();
  initBackgroundVideo();
  initAudioPlayer();
  renderLobbyStats();
  updateLobbySummary();
})();
