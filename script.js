/* ==========================================================================
   Re:QUIZ — Test wiedzy Re:Zero (220 pytań tekstowych: Fabuła, Cytaty, Lore)
   ========================================================================== */

(() => {
  "use strict";

  // =========================================================================
  // KONFIGURACJA LINKÓW I PAMIĘCI
  // =========================================================================
  const SITE_LINKS = {
    main: "https://niekapi.github.io/Re-Counter/",
    rankings: "https://niekapi.github.io/Re-list/",
    quiz: "https://niekapi.github.io/Re-Quiz/",
    cut: "https://niekapi.github.io/Re-Cut/",
    if: "https://niekapi.github.io/Re-IF/"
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
  // BAZA 220 PYTAŃ TEKSTOWYCH (S1: 80, S2: 70, S3: 40, S4: 30)
  // Kategorie: "plot" (Fabuła), "quote" (Cytaty), "lore" (Świat & Magia)
  // Poziomy trudności: "easy" (Łatwe), "medium" (Średnie), "hard" (Trudne)
  // =========================================================================
  const QUESTIONS = [
    // =======================================================================
    // SEZON 1 — FABUŁA (34)
    // =======================================================================
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jakim fałszywym imieniem przedstawiła się Emilia Subaru przy pierwszym spotkaniu w stolicy?",
      options: ["Satella", "Echidna", "Fortuna", "Minerva"],
      answer: 0,
      hint: "Użyła imienia najbardziej znienawidzonej istoty w całym świecie, żeby go odstraszyć.",
      explain: "Emilia przedstawiła się jako Satella (Wiedźma Zazdrości), bo chciała, by obcy chłopak nie mieszał się w jej sprawy."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Co Subaru kupił w japońskim sklepie spożywczym (konbini) tuż przed przeniesieniem do innego świata?",
      options: ["Zupkę błyskawiczną (cup ramen) i paczkę chrupek", "Onigiri i gorącą kawę w puszce", "Mangę oraz kanapkę z jajkiem", "Zestaw bento i zieloną herbatę"],
      answer: 0,
      hint: "Niósł reklamówkę z przekąskami, które później próbował nawet wymienić u handlarza.",
      explain: "Subaru wyszedł wieczorem z konbini z reklamówką zawierającą zupkę instant i chrupki kukurydziane."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jakie owoce sprzedawał uliczny handlarz Kadomon, przy którego straganie wielokrotnie odradzał się Subaru w 1. odcinku?",
      options: ["Jabłka („appas” / ringa)", "Gruszki z Kararagi", "Pomarańcze z Luguniki", "Winogrona z posiadłości Mathersów"],
      answer: 0,
      hint: "Subaru przez chwilę dziwił się, że nazywają się w tym świecie inaczej niż w Japonii.",
      explain: "Kadomon sprzedawał jabłka zwane „ringa” (appas) — jego stragan był pierwszym punktem zapisu Subaru."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jak nazywa się młoda złodziejka ze slumsów, która ukradła insygnium Emilii w 1. odcinku?",
      options: ["Felt", "Petra", "Meili", "Mimi"],
      answer: 0,
      hint: "Później okazało się, że sama ma kwalifikacje na piątą kandydatkę do tronu.",
      explain: "Felt uciekła z klejnotem Emilii do magazynu łupów starego Roma, uruchamiając cały pierwszy Arc."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Kto uratował Subaru przed trzema zbirami w ciemnym zaułku w pierwszej pętli 1. odcinka?",
      options: ["Emilia (z pomocą Pucka)", "Reinhard van Astrea", "Julius Juukulius", "Wilhelm van Astrea"],
      answer: 0,
      hint: "To właśnie wtedy Subaru po raz pierwszy zobaczył jej srebrne włosy i magię lodu.",
      explain: "Emilia przegoniła oprychów, szukając swojego skradzionego insygnium, a Subaru postanowił się jej odwdzięczyć."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Kto uratował Subaru i Emilię przed Elsą Granhiert podczas udanej, czwartej pętli w magazynie łupów?",
      options: ["Reinhard van Astrea", "Roswaal L. Mathers", "Julius Juukulius", "Crusch Karsten"],
      answer: 0,
      hint: "Subaru wcześniej poprosił go o pomoc na ulicy, zanim pobiegł do slumsów.",
      explain: "Reinhard zjawił się w ostatniej chwili i pojedynczym potężnym cięciem zmusił Elsę do ucieczki."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Jaką nagrodę wybrał Subaru od Roswaala w 4. odcinku za pomoc Emilii w odzyskaniu insygnium?",
      options: ["Zatrudnienie się jako lokaj w posiadłości Roswaala", "Worek złotych monet i powóz do stolicy", "Prywatne lekcje szermierki u Reinharda", "Natychmiastowy ślub z Emilią"],
      answer: 0,
      hint: "Chciał po prostu zostać blisko Emilii i mieć dach nad głową.",
      explain: "Zamiast złota Subaru poprosił o pracę jako służący w rezydencji, gdzie uczył się pod okiem Ram i Rem."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "Która z bliźniaczek w posiadłości Roswaala ma niebieskie włosy i świetnie gotuje, a która różowe i jest słabsza w pracach domowych?",
      options: ["Rem ma niebieskie i gotuje, a Ram różowe", "Ram ma niebieskie i gotuje, a Rem różowe", "Obie mają niebieskie włosy", "Rem ma różowe i gotuje, a Ram niebieskie"],
      answer: 0,
      hint: "Ram najczęściej zrzucała gotowanie na młodszą siostrę i zajmowała się parzeniem herbaty albo obieraniem ziemniaków.",
      explain: "Rem jest perfekcyjną pokojówką o niebieskich włosach, a starsza siostra Ram (różowe włosy) pełni głównie rolę asystentki Roswaala."
    },
    {
      season: 1,
      cat: "plot",
      diff: "easy",
      q: "W jaki zabawny sposób Subaru po raz pierwszy trafił do Zakazanej Biblioteki Beatrice?",
      options: ["Szukał łazienki i otworzył losowe drzwi na korytarzu", "Został wrzucony tam przez Rem za karę", "Puck zwabił go tam obietnicą skarbu", "Próbował uciec przed psem z wioski"],
      answer: 0,
      hint: "W rezydencji Roswaala lepiej uważać, którą klamkę naciskasz, bo magia „Door Crossing” potrafi spłatać figla.",
      explain: "Subaru chciał tylko znaleźć toaletę, a zamiast tego za każdym razem wpadał wprost do biblioteki poirytowanej Beatrice."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Ile razy Subaru zginął w pierwszym Arcu (walka o insygnium Emilii), zanim przeżył w magazynie łupów?",
      options: ["3 razy", "1 raz", "2 razy", "5 razy"],
      answer: 0,
      hint: "Pierwszy zgon nastąpił w magazynie z Emilią, drugi w zaułku, a trzeci znów u Elsy.",
      explain: "Subaru umarł 3 razy — dopiero w czwartej pętli na pomoc w magazynie łupów przybył Reinhard."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Skąd wzięła się śmiertelna klątwa, przez którą Subaru umierał we śnie w posiadłości Roswaala?",
      options: ["Z ugryzienia małego szczeniaka-Mabeasta w wiosce Arlam", "Z zatrutej herbaty podanej przez Beatrice", "Z zaklęcia rzuconego przez Ram w nocy", "Z uszkodzonego kryształu Pucka"],
      answer: 0,
      hint: "Zdarzyło się to podczas pozornie zwykłej wizyty z Rem w pobliskiej wiosce.",
      explain: "Mały piesek w wiosce Arlam był Mabeastem (Ulgarmem), który nałożył na Subaru klątwę wysysającą manę i życie."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Rem była tak podejrzliwa i początkowo wrogo nastawiona do Subaru w 2. Arcu?",
      options: ["Wyczuwała od niego silny „zapach Wiedźmy”, kojarzący jej się z Kultem Wiedźmy", "Myślała, że chce ukraść biżuterię Roswaala", "Zazdrościła mu, że Emilia spędza z nim czas", "Beatrice powiedziała jej, że jest szpiegiem"],
      answer: 0,
      hint: "Po każdym Powrocie przez Śmierć ten niewidzialny zapach stawał się jeszcze intensywniejszy.",
      explain: "Kult Wiedźmy zniszczył wioskę oni i odciął róg Ram — dlatego Rem obsesyjnie nienawidziła każdego, kto pachniał Wiedźmą."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Jak zginął Subaru pod koniec swojej drugiej pętli w posiadłości Roswaala (S1E05–06)?",
      options: ["Osłabiony klątwą, został zabity na korytarzu przez Rem z morgensternem", "Spadł z dachu rezydencji podczas burzy", "Elsa zakradła się w nocy do jego pokoju", "Zamarzł w ogrodzie na zewnątrz"],
      answer: 0,
      hint: "W tej pętli Subaru myślał jeszcze, że mordercą może być ktoś obcy, zanim usłyszał szczęk łańcucha.",
      explain: "Rem dobijała umierającego od klątwy Subaru, sądząc, że jest wysłannikiem Kultu Wiedźmy."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Subaru rzucił się z klifu w 7. odcinku 1. sezonu?",
      options: ["Aby cofnąć czas i ocalić Rem oraz wszystkich w posiadłości", "Bo został zepchnięty przez Elsę", "Chciał przetestować zaklęcie lotu Roswaala", "Został zmuszony przez Petelgeuse"],
      answer: 0,
      hint: "Chwilę wcześniej Beatrice chroniła go przed wściekłą Ram obwiniającą go o śmierć siostry.",
      explain: "Subaru świadomie zrestartował pętlę, podejmując decyzję, że nie ucieknie i ocali wszystkich w rezydencji."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Jak Subaru odwrócił uwagę stada Ulgarmów w lesie za wioską Arlam, by ocalić Rem i dzieci (S1E10)?",
      options: ["Wykorzystał swój „zapach Wiedźmy”, próbując ujawnić prawdę o Powrocie przez Śmierć", "Rzucił w nie worek z ognistymi kamieniami", "Przebrał się w szaty Roswaala", "Zaczął głośno śpiewać piosenkę z Japonii"],
      answer: 0,
      hint: "Wiedział, że po wypowiedzeniu zakazanych słów czarna mgła natychmiast przyciągnie wszystkie potwory w okolicy.",
      explain: "Subaru celowo naraził się na karę Wiedźmy, by jego zapach ściągnął na siebie wszystkie Mabeasty."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Kto zjawił się z nieba w S1E11 i jednym atakiem zmiótł wielkiego przywódcę stada Ulgarmów?",
      options: ["Roswaal L. Mathers", "Reinhard van Astrea", "Puck w pełnej formie", "Wilhelm van Astrea"],
      answer: 0,
      hint: "Wrócił ze swojej podróży dokładnie wtedy, gdy Subaru ledwo stał już na nogach.",
      explain: "Roswaal z lekkością unicestwił potężnego Mabeasta magią ognia, kończąc kryzys w lesie Arlam."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru dostał się do sali tronowej na ceremonię Wyboru Królewskiego bez zaproszenia (S1E12–13)?",
      options: ["Priscilla Barielle zabrała go dla rozrywki jako swojego tragarza", "Przekupił strażników telefonem", "Wkradł się w przebraniu służącego Crusch", "Pomógł mu w tym Felix Argyle"],
      answer: 0,
      hint: "Najpierw zażądała od niego, żeby kupił jej jabłko i nie marudził.",
      explain: "Priscilla uznała zuchwałość Subaru za zabawną i wprowadziła go do zamku mimo zakazu Emilii."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Który z rycerzy stoczył z Subaru brutalny pojedynek na drewniane miecze po ceremonii Wyboru Królewskiego?",
      options: ["Julius Juukulius", "Reinhard van Astrea", "Wilhelm van Astrea", "Felix Argyle"],
      answer: 0,
      hint: "Należy do obozu Anastazji Hoshin i nosi tytuł „Najdoskonalszego Rycerza”.",
      explain: "Julius dotkliwie pobił Subaru na arenie, w rzeczywistości chroniąc go przed samosądem innych rycerzy zakonu."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego w 16. odcinku S1 żadna z kandydatek (Crusch, Priscilla, Anastazja) nie chciała wysłać wojska na ratunek posiadłości Roswaala?",
      options: ["Subaru oferował tylko rozpacz zamiast realnych korzyści i nie panował nad emocjami", "Wszystkie trzy zawarły tajny pakt z Kultem Wiedźmy", "Królewski dekret zabraniał opuszczania stolicy", "Nie wierzyły, że posiadłość w ogóle istnieje"],
      answer: 0,
      hint: "Crusch i Anastazja wprost wytknęły mu, że myśli wyłącznie o zemście, a nie o negocjacjach.",
      explain: "Dopiero gdy Subaru opanował emocje i zaoferował konkretne informacje (czas ataku Wieloryba i złoża kamieni), Crusch i Anastazja zawarły sojusz."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru nakłonił kupca Otto Suwena do natychmiastowej jazdy powozem w stronę posiadłości Roswaala?",
      options: ["Wykupił cały jego ładunek oleju (i opłacił podwózkę), żeby ruszył bez zwłoki", "Zagroził mu mieczem Wilhelma", "Obiecał mu stanowisko ministra u Emilii", "Uratował jego smoka ziemnego przed bandytami"],
      answer: 0,
      hint: "Otto utknął wcześniej w karczmie, narzekając, że zbankrutuje przez niesprzedany towar.",
      explain: "Subaru skorzystał z okazji i wykupił towar zdesperowanego Otto, zyskując transport — choć podróż zakończyła się spotkaniem z Wielorybem."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Kogo Wilhelm van Astrea pomścił, zadając śmiertelny cios Białemu Wielorybowi?",
      options: ["Swoją żonę Theresię van Astrea", "Swojego syna Heinkela", "Swoją panią Crusch Karsten", "Króla Luguniki"],
      answer: 0,
      hint: "Była poprzednią Świętą Miecza i uwielbiała kwiaty.",
      explain: "Theresia zginęła 14 lat wcześniej w nieudanej wyprawie na Białego Wieloryba — Wilhelm czekał na tę zemstę całe lata."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób połączone siły Crusch, Anastazji i Subaru unieruchomiły Białego Wieloryba przed finałowym ciosem?",
      options: ["Zwalili na niego gigantyczne Drzewo Flügela", "Zamrozili go zaklęciem Pucka", "Związali go magicznymi łańcuchami", "Zwabili go w przepaść w górach"],
      answer: 0,
      hint: "Subaru wykorzystał ogromny ładunek wybuchowy i celny atak magiczny w pień.",
      explain: "Wielkie Drzewo Flügela przygniotło Wieloryba do ziemi, pozwalając Wilhelmowi dokończyć walkę."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Rem nie pojechała z Subaru na finałową walkę przeciwko Petelgeuse po pokonaniu Białego Wieloryba (S1E21)?",
      options: ["Była ciężko ranna i eskortowała ranną Crusch z powrotem do stolicy", "Emilia zakazała jej walczyć z Kultem", "Została w tyle, by pilnować zwłok Wieloryba", "Roswaal wezwał ją pilnie do Sanktuarium"],
      answer: 0,
      hint: "To właśnie w drodze powrotnej do stolicy na konwój czyhało kolejne śmiertelne zagrożenie.",
      explain: "Wyczerpana walką Rem została przydzielona do powrotnego konwoju rannych razem z Crusch."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Co stało się z Subaru w 23. odcinku 1. sezonu podczas zasadzki Kultu Wiedźmy w lesie?",
      options: ["Petelgeuse opętał jego ciało, a Felix i Julius musieli go zabić", "Został wymazany przez mgłę Białego Wieloryba", "Zamarzł na śmierć po przyzwaniu Pucka", "Zginął od bomby w powozie Emilii"],
      answer: 0,
      hint: "Subaru sam błagał towarzyszy, żeby go powstrzymali, zanim skrzywdzi przyjaciół.",
      explain: "Subaru okazał się kompatybilnym naczyniem dla duszy Petelgeuse, więc poprosił Juliusa i Felixa o miłosierną śmierć."
    },
    {
      season: 1,
      cat: "plot",
      diff: "medium",
      q: "Co było ukryte w powozie ewakuującym Emilię i dzieci z wioski Arlam w finale 1. sezonu?",
      options: ["Stos wybuchowych kamieni ognia podłożonych przez Kult", "Ukryty ostatni Palec Petelgeuse", "Przeklęty szczeniak Mabeasta", "List z groźbą od Roswaala"],
      answer: 0,
      hint: "Subaru musiał rzucić ładunek w paszczę zwłok Białego Wieloryba.",
      explain: "Kult podłożył w powozie ogniste kamienie — Subaru w ostatniej sekundzie wyrzucił je z pomocą Patrasche."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Ile dokładnie świętych złotych monet Elsa zaproponowała Felt za skradzione insygnium Emilii w magazynie łupów?",
      options: ["20 świętych złotych monet", "5 świętych złotych monet", "50 świętych złotych monet", "100 srebrnych monet"],
      answer: 0,
      hint: "Subaru próbował ją przebić, wyciągając swój japoński telefon z klapką jako „bezwartościowo cenny artefakt”.",
      explain: "Elsa wyłożyła na stół 20 świętych złotych monet — fortunę dla złodziejki ze slumsów."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Co zrobił przerażony Otto Suwen w 17. odcinku S1 podczas ucieczki powozem przed Białym Wielorybem?",
      options: ["Wpadł w panikę z powodu ryku bestii i wypchnął Subaru z jadącego powozu", "Porzucił konie i uciekł pieszo do lasu", "Próbował rzucić zaklęcie wiatru wprost na Wieloryba", "Zawrócił powóz z powrotem do stolicy"],
      answer: 0,
      hint: "Zaraz potem mgła Wieloryba pochłonęła i samego Otto, a Subaru został sam na drodze.",
      explain: "Ryk Białego Wieloryba doprowadził Otto do szału ze strachu, przez co wypchnął Subaru — zanim w lepszych pętlach zostali najlepszymi przyjaciółmi."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego w S1E17 Emilia zginęła nagle na oczach Subaru w posiadłości Roswaala, mimo że Kult Wiedźmy jeszcze nie zaatakował?",
      options: ["Subaru złamał tabu i powiedział jej o Powrocie przez Śmierć, więc Cień Wiedźmy zmiażdżył jej serce", "Elsa zatruła wcześniej herbatę w jej pokoju", "Brama Emilii pękła z powodu przeciążenia maną", "Petelgeuse uderzył ją z ukrycia Niewidzialną Ręką"],
      answer: 0,
      hint: "Gdy kara Wiedźmy nie powstrzymała zdeterminowanego Subaru, uderzyła w osobę, na której najbardziej mu zależało.",
      explain: "Po raz pierwszy kara za złamanie tabu zabiła Emilię zamiast samego Subaru, pokazując mu okrucieństwo tej klątwy."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Subaru uwiarygodnił swój sojusz i zdobył poparcie przewodniczącego gildii kupieckiej, Russella Fellowa (S1E19)?",
      options: ["Zaoferował swój japoński telefon jako unikatowy „Meteor” i prawa do złóż magicznych kamieni", "Obiecał mu miejsce w Radzie Mędrców", "Przekazał mu insygnium Emilii w zastaw", "Zdradził mu sekrety rodziny Astrea"],
      answer: 0,
      hint: "Dla ludzi z Luguniki urządzenie robiące zdjęcia i grające muzykę było bezcennym, starożytnym artefaktem.",
      explain: "Russell Fellow był zafascynowany telefonem-Meteorem oraz koncesją na magiczne kamienie z ziem Roswaala, co przypieczętowało sojusz."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "W jaki dokładnie sposób Subaru zwabił Białego Wieloryba prosto pod ścinane Drzewo Flügela w S1E21?",
      options: ["Wyskoczył z pomocą Rem wysoko w powietrze i wzmocnił swój zapach Wiedźmy, próbując wyjawić RBD", "Wystrzelił w niebo świetlisty sygnał z laski Roswaala", "Zainstalował na szczycie drzewa dzwon z telefonu", "Kazał Patrasche biec na wprost w paszczę bestii"],
      answer: 0,
      hint: "Rem rzuciła go w stronę chmur, żeby ściągnął na siebie furię potwora.",
      explain: "Subaru wywołał u siebie silny zapach Wiedźmy prosto przed pyskiem Wieloryba, zmuszając go do pikowania wprost w pułapkę."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Co zrobiła Crusch Karsten w trakcie negocjacji w S1E19, co przekonało ją, że Subaru mówi prawdę o godzinie pojawienia się Wieloryba?",
      options: ["Jej Błogosławieństwo potwierdziło, że Subaru nie kłamie — mimo że jego pewność brzmiała szalenie", "Zobaczyła raport zwiadowców potwierdzający mgłę nad równiną", "Felix sprawdził bicie serca Subaru magią wody", "Anastazja poręczyła za niego całym swoim majątkiem"],
      answer: 0,
      hint: "Jej unikalna moc wykrywała każdą nieprawdę w słowach rozmówcy.",
      explain: "Dzięki Błogosławieństwu Wiatru Crusch wiedziała, że Subaru jest całkowicie przekonany o dokładnym czasie ataku bestii."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Jakim sposobem Julius Juukulius był w stanie widzieć Niewidzialne Ręce Petelgeuse podczas ich wspólnej walki w S1E24?",
      options: ["Połączył swoje zmysły ze wzrokiem Subaru za pomocą zaklęcia Nect i mini-ducha Ii", "Wypił specjalny eliksir od Felixa Argyle’a", "Zniszczył okulary jednego z Palców Kultu", "Niewidzialne Ręce stały się widoczne po zapadnięciu zmroku"],
      answer: 0,
      hint: "Julius walczył ciałem, ale widział ataki oczami Subaru — co wymagało absolutnego zaufania.",
      explain: "Zaklęcie synchronizacji zmysłów Nect pozwoliło Juliusowi ciąć Niewidzialne Ręce oczami Subaru, a obecność ducha Ii zablokowała opętanie."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Subaru ostatecznie wyrzucił ducha Petelgeuse ze swojego ciała w finałowej walce 25. odcinka S1?",
      options: ["Wywołał karę za złamanie tabu Powrotu przez Śmierć, przywołując Cień Satelli, który wyrzucił Petelgeuse", "Beatrice wygnała go zdalnym zaklęciem z biblioteki", "Emilia zamroziła jego ciało na ułamek sekundy", "Uderzył się w głowę ognistym kamieniem"],
      answer: 0,
      hint: "Petelgeuse był zachwycony spotkaniem z „Wiedźmą”, dopóki nie zdał sobie sprawy, że ona go odtrąca.",
      explain: "Subaru wykrzyczał zakazane słowa o RBD — Satella pojawiła się w jego umyśle i brutalnie wyrzuciła intruza z ciała Subaru."
    },
    {
      season: 1,
      cat: "plot",
      diff: "hard",
      q: "Jak dokładnie zginęło ostatnie ciało Petelgeuse w finale 1. sezonu (S1E25)?",
      options: ["Subaru zapisał „Koniec” w jego Ewangelii, podpalił go ognistym kamieniem i strącił z pędzącego powozu o skały", "Wilhelm przebił go mieczem przed wejściem do wioski", "Emilia zamroziła go w bloku lodu razem z jego księgą", "Został rozdeptany przez rozwścieczoną Patrasche"],
      answer: 0,
      hint: "Petelgeuse do ostatniej chwili desperacko wspinał się na uciekający powóz, by sięgnąć po Ewangelię.",
      explain: "Po podpaleniu ognistym kamieniem ciało Petelgeuse roztrzaskało się o skalną ścianę podczas pościgu powozem."
    },

    // =======================================================================
    // SEZON 1 — CYTATY (18)
    // =======================================================================
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Zacznijmy tutaj. Od jednego… nie, od zera!”",
      q: "Kto wypowiedział te kultowe słowa w 18. odcinku 1. sezonu?",
      options: ["Rem", "Emilia", "Crusch Karsten", "Beatrice"],
      answer: 0,
      hint: "Scena rozgrywa się na placu w stolicy tuż po tym, jak Subaru zaproponował wspólną ucieczkę.",
      explain: "Rem odrzuciła propozycję ucieczki, bo kochała bohatera, który nigdy się nie poddaje — i odbudowała Subaru „Od zera”."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Kocham Emilię.”",
      q: "Kto wypowiedział te najsłynniejsze i najbardziej dyskutowane dwa słowa w 18. odcinku S1?",
      options: ["Subaru Natsuki", "Puck", "Roswaal L. Mathers", "Julius Juukulius"],
      answer: 0,
      hint: "Padły dokładnie w rozmowie z Rem, która chwilę wcześniej wyznała mu swoje uczucia.",
      explain: "Szczerość Subaru i bezwarunkowe wsparcie Rem stworzyły jedną z najbardziej pamiętnych scen w historii anime."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Mój mózg… DRŻY!”",
      q: "Której postaci to słynne, maniakalne powiedzonko z 1. sezonu?",
      options: ["Petelgeuse Romanee-Conti", "Roswaal L. Mathers", "Elsa Granhiert", "Subaru Natsuki"],
      answer: 0,
      hint: "Zwykle wykrzykiwał to, wyginając szyję pod nienaturalnym kątem i gryząc własne palce.",
      explain: "„Mój mózg drży!” (Nou ga furueru!) to znak rozpoznawczy szalonego Arcybiskupa Lenistwa, Petelgeuse."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Jakie cudowne wnętrzności…”",
      q: "Która z postaci ma obsesję wyrażaną podobnymi słowami w 1. sezonie?",
      options: ["Elsa Granhiert", "Petelgeuse Romanee-Conti", "Priscilla Barielle", "Rem"],
      answer: 0,
      hint: "Pierwsza zabójczyni, z którą Subaru zetknął się w magazynie łupów.",
      explain: "Elsa Granhiert, znana jako Łowczyni Wnętrzności (Bowel Hunter), była zafascynowana ciepłem ludzkich wnętrzności."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Jak przypuszczam!” (Kashira / I suppose)",
      q: "Która postać kończy tym charakterystycznym zwrotem niemal każde swoje zdanie?",
      options: ["Beatrice", "Emilia", "Felt", "Anastasia Hoshin"],
      answer: 0,
      hint: "Mieszkała samotnie w Zakazanej Bibliotece w posiadłości Roswaala.",
      explain: "Maniera „jak przypuszczam” (kashira) to nieodłączny znak rozpoznawczy Beatrice."
    },
    {
      season: 1,
      cat: "quote",
      diff: "easy",
      quote: "„Czy lubisz kwiaty?”",
      q: "Kto zadał to pamiętne pytanie młodemu Wilhelmowi w retrospekcji z 20. odcinka S1?",
      options: ["Theresia van Astrea", "Crusch Karsten", "Emilia", "Priscilla Barielle"],
      answer: 0,
      hint: "Spotykali się regularnie w ruinach pośród pola kwiatów, zanim Wilhelm poznał jej prawdziwy tytuł.",
      explain: "Theresia nie znosiła zabijania i kochała kwiaty — to pytanie stało się symbolem jej miłości z Wilhelmem."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Śpij razem z moją córką.”",
      q: "Kto wypowiedział to lodowate zdanie na końcu 15. odcinka S1, zanim zamroził Subaru?",
      options: ["Puck (Bestia Końca)", "Roswaal L. Mathers", "Wilhelm van Astrea", "Beatrice"],
      answer: 0,
      hint: "W tej scenie jego postać jest gigantyczna i spowita zamiecią śnieżną.",
      explain: "Po śmierci Emilii Puck przybrał swoją prawdziwą formę Bestii Końca i obwinił Subaru o jej zgon."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Świat został stworzony wyłącznie dla mojej wygody.”",
      q: "Która z kandydatek na królową wyznaje taką bezczelnie pewną siebie filozofię?",
      options: ["Priscilla Barielle", "Anastasia Hoshin", "Crusch Karsten", "Felt"],
      answer: 0,
      hint: "Kazała Subaru polizać jej stopę w zamian za pomoc.",
      explain: "Priscilla Barielle jest przekonana, że cały wszechświat sprzyja jej woli — i co gorsza, szczęście faktycznie jej dopisuje."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Kochałem swoją żonę. Tak bardzo, że nigdy nie zdołałem jej tego powiedzieć na czas.”",
      q: "O czyjej historii miłosnej z 20. odcinka 1. sezonu mowa?",
      options: ["Wilhelma i Theresii van Astrea", "Roswaala i Echidny", "Subaru i Emilii", "Roma i Felt"],
      answer: 0,
      hint: "„Czy lubisz kwiaty?” — to było pytanie, od którego zaczęła się ich znajomość.",
      explain: "Wątek Wilhelma i Theresii z 20. odcinka pokazuje, jak miłość do żony pchnęła Demona Miecza do polowania na Wieloryba."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Jesteś bardzo leniwy, prawda?”",
      q: "Jakie słowo jest główną obsesją Petelgeuse, którą zarzuca niemal każdemu przeciwnikowi?",
      options: ["Lenistwo (Taida)", "Chciwość (Gouyoku)", "Pycha (Gouman)", "Zazdrość (Shitto)"],
      answer: 0,
      hint: "To dokładnie nazwa grzechu, którego jest Arcybiskupem.",
      explain: "Petelgeuse obsesyjnie potępia „lenistwo” i wielbi „pilność”, choć sam reprezentuje grzech Lenistwa."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Jestem Natsuki Subaru, samozwańczy rycerz Emilii!”",
      q: "Gdzie Subaru wygłosił tę kompromitującą deklarację, która rozzłościła cały Zakon Rycerzy?",
      options: ["W Sali Tronowej podczas oficjalnej ceremonii Wyboru Królewskiego (S1E13)", "Na balu w posiadłości Crusch Karsten", "Na rynku w stolicy przed posągiem Smoka", "W siedzibie gildii kupieckiej Anastazji"],
      answer: 0,
      hint: "Zaraz po tym wystąpieniu Julius wyzwał go na pojedynek.",
      explain: "Subaru wybuchł w Sali Tronowej w obronie Emilii, lecz publicznie obraził Zakon Królewskich Rycerzy."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Powiedz mi chociaż swoje prawdziwe imię — chcę cię tak wołać.”",
      q: "W którym momencie 1. sezonu Emilia w końcu wyjawiła Subaru, że naprawdę ma na imię Emilia (a nie Satella)?",
      options: ["Na końcu 3. odcinka, tuż po pokonaniu Elsy w magazynie łupów", "Dopiero w 8. odcinku podczas nauki czytania w rezydencji", "W połowie 1. odcinka przy straganie z jabłkami", "Na schodach pałacu królewskiego w 13. odcinku"],
      answer: 0,
      hint: "W trzech poprzednich pętlach Subaru zginął, zanim zdążył usłyszeć jej prawdziwe imię.",
      explain: "Dopiero po ocaleniu jej w 4. pętli Emilia z uśmiechem przedstawiła się Subaru prawdziwym imieniem."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Jedno 'dziękuję' znaczy znacznie więcej niż tysiąc 'przepraszam'.”",
      q: "Kto przekonał Subaru do tej zasady, zamykając jego poczucie winy w 2. Arcu?",
      options: ["Emilia (i Subaru podczas szczerej rozmowy na jej kolanach w S1E08)", "Crusch Karsten przed bitwą z Wielorybem", "Reinhard van Astrea po walce z Elsą", "Roswaal podczas kolacji"],
      answer: 0,
      hint: "W tej wzruszającej scenie w rezydencji Subaru po raz pierwszy mógł się po prostu wypłakać.",
      explain: "Emilia przytuliła wyczerpanego pętlami Subaru, a on zamiast kolejnych przeprosin w końcu jej szczerze podziękował."
    },
    {
      season: 1,
      cat: "quote",
      diff: "medium",
      quote: "„Rozwalę ten cały zepsuty ustrój i zrobię wszystko po swojemu!”",
      q: "Która z kandydatek na królową w tak buntowniczy sposób zapowiedziała swoje rządy w Sali Tronowej?",
      options: ["Felt", "Priscilla Barielle", "Crusch Karsten", "Anastasia Hoshin"],
      answer: 0,
      hint: "Wcale nie chciała brać udziału w Wyborze Królewskim, dopóki Reinhard jej nie przyprowadził.",
      explain: "Wychowana w slumsach Felt gardziła arystokracją i zapowiedziała wywrócenie systemu do góry nogami."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Czy jesteś… Pychą?!”",
      q: "Dlaczego Petelgeuse zapytał o to przerażonego Subaru podczas spotkania w jaskini w S1E15?",
      options: ["Wyczuł od Subaru wyjątkowo silny zapach Wiedźmy, a miejsce Arcybiskupa Pychy było puste", "Subaru przedstawił mu się fałszywym tytułem", "W jego Ewangelii było zapisane słowo „Pycha”", "Pomylił Subaru ze swoim dawnym nauczycielem"],
      answer: 0,
      hint: "W Kulcie Wiedźmy brakowało jednego z sześciu Arcybiskupów Grzechu.",
      explain: "Petelgeuse początkowo sądził, że pachnący Wiedźmą Subaru może być nowo wybranym Arcybiskupem Pychy."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Jeśli umrzesz teraz, zginiesz z przekonaniem, że cały świat cię nienawidzi. Pozwól mi chociaż posłuchać.”",
      q: "Która z postaci w 1. sezonie była dla Subaru w 2. Arcu bezpieczną przystanią, zawierając z nim kontrakt ochrony do poranka?",
      options: ["Beatrice (w Zakazanej Bibliotece)", "Crusch Karsten w swojej posiadłości", "Anastasia Hoshin w gospodzie", "Priscilla Barielle w swoim pałacu"],
      answer: 0,
      hint: "Zgodziła się go chronić, kiedy był pewien, że w rezydencji czai się morderca.",
      explain: "Mimo ostrego języka Beatrice dotrzymała kontraktu z Subaru i w 7. odcinku stanęła nawet naprzeciw Ram i Roswaala."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Jestem potworem zrodzonym z zazdrości, lenistwa i tchórzostwa — nienawidzę samego siebie!”",
      q: "W którym przełomowym odcinku 1. sezonu Subaru wyrzucił z siebie to brutalnie szczere wyznanie przed Rem?",
      options: ["W 18. odcinku („From Zero”)", "W 7. odcinku przed skokiem z klifu", "W 13. odcinku po pojedynku z Juliusem", "W 23. odcinku w lesie Kultu"],
      answer: 0,
      hint: "Jeden z najwyżej ocenianych odcinków całej serii — niemal w całości oparty na jednej rozmowie.",
      explain: "W 18. odcinku Subaru obnażył wszystkie swoje wady, a Rem odpowiedziała mu, wyliczając wszystko, za co go kocha."
    },
    {
      season: 1,
      cat: "quote",
      diff: "hard",
      quote: "„Zabiłem Białego Wieloryba. Teraz wreszcie mogę ci powiedzieć, że cię kocham.”",
      q: "Nad czym stał Wilhelm van Astrea, wypowiadając te poruszające słowa w S1E21?",
      options: ["Nad powalonym ciałem Białego Wieloryba pod Drzewem Flügela", "Nad grobem Theresii w stolicy Luguniki", "Nad ranną Crusch po zakończeniu bitwy", "Nad mieczem podarowanym przez Reinharda"],
      answer: 0,
      hint: "Czekał na tę chwilę aż 14 długich lat.",
      explain: "Gdy Wieloryb w końcu padł, Wilhelm dokończył swoją spóźnioną deklarację miłości wobec zmarłej żony."
    },

    // =======================================================================
    // SEZON 1 — LORE & MAGIA (28)
    // =======================================================================
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się królestwo, w którym toczy się główna akcja 1. sezonu Re:Zero?",
      options: ["Królestwo Luguniki (Smocze Królestwo)", "Imperium Vollachia", "Miasto-państwo Kararagi", "Święte Królestwo Gusteko"],
      answer: 0,
      hint: "Kraj zawarł przed 400 laty przymierze z Boskim Smokiem Volcanicą.",
      explain: "Smocze Królestwo Lugunica to główne miejsce akcji S1–S3, w którym odbywa się Wybór Królewski."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jaką rasą półludzi jest Emilia?",
      options: ["Półelfką (srebrnowłosą półelfką)", "Półoni", "Zwierzoczłekiem", "Sztucznym duchem"],
      answer: 0,
      hint: "Przez ten sam wygląd co Wiedźma Zazdrości ludzie często patrzą na nią ze strachem.",
      explain: "Emilia jest srebrnowłosą półelfką o ametystowych oczach, przez co wielu mieszkańców niesłusznie utożsamia ją z Satellą."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jakiego rodzaju istotą jest Puck — latający, futrzany towarzysz Emilii?",
      options: ["Wielkim Duchem Ognia", "Zwykłym magicznym kotem z lasu", "Mabeastem oswojonym przez Roswaala", "Zaczarowanym człowiekiem z innego świata"],
      answer: 0,
      hint: "Mimo słodkiego wyglądu potrafi zamrozić cały świat jako Bestia Końca.",
      explain: "Puck jest Wielkim Duchem Ognia, którego moc pozwala manipulować temperaturą na niewyobrażalną skalę."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Ile kandydatek rywalizuje o tron w Wyborze Królewskim w Lugunice?",
      options: ["5 kandydatek", "3 kandydatki", "4 kandydatki", "7 kandydatek"],
      answer: 0,
      hint: "Emilia, Felt, Crusch, Anastasia i Priscilla.",
      explain: "Smocze Insygnia wytypowały dokładnie pięć kandydatek mających prawo ubiegać się o koronę Luguniki."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się umiejętność Subaru, dzięki której po śmierci cofa się w czasie do wcześniejszego punktu zapisu?",
      options: ["Powrót przez Śmierć (Return by Death)", "Niewidzialna Opatrzność", "Błogosławieństwo Feniksa", "Pętla Czasu Flügela"],
      answer: 0,
      hint: "Jeśli spróbuje komukolwiek o niej powiedzieć, jego serce ściska mroczna dłoń.",
      explain: "Powrót przez Śmierć (RBD) to klątwa i zarazem największa broń Subaru, objęta ścisłym tabu."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jakich kolorów jest charakterystyczny dres, w którym Subaru trafił do innego świata?",
      options: ["Czarno-pomarańczowo-biały", "Niebiesko-biały", "Czerwono-czarny", "Zielono-szary"],
      answer: 0,
      hint: "Emilia żartowała z jego dziwnego stroju, a Rem potrafiła go nawet cerować.",
      explain: "Czarny dres z pomarańczowo-białymi akcentami stał się kultowym strojem Subaru w całym anime."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się olbrzym, który prowadził magazyn łupów w slumsach stolicy i opiekował się Felt jak dziadek?",
      options: ["Stary Rom", "Kadomon", "Ricardo Welkin", "Russell Fellow"],
      answer: 0,
      hint: "Walczył ciężką maczugą, broniąc Felt przed Elsą.",
      explain: "Stary Rom (Kromwell) był jedyną rodziną Felt w slumsach i później wspierał ją u boku Reinharda."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jaką bronią posługuje się Rem podczas walki?",
      options: ["Morgensternem (gwiazdą zaranną) na łańcuchu", "Dwoma zakrzywionymi sztyletami", "Krótką włócznią z kryształu", "Magicznym łukiem wody"],
      answer: 0,
      hint: "Jej charakterystyczny dźwięk dał tytuł 6. odcinkowi („The Sound of Chains”).",
      explain: "Rem walczy ciężkim morgensternem na łańcuchu, łącząc go z ogromną siłą fizyczną rasy oni."
    },
    {
      season: 1,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się czarny smok ziemny, który sam wybrał Subaru przed polowaniem na Białego Wieloryba?",
      options: ["Patrasche", "Volcanica", "Gyan", "Batenkaitos"],
      answer: 0,
      hint: "Jej imię pochodzi od wiernego psa ze znanej powieści „Pies z Flandrii”.",
      explain: "Patrasche to niezwykle dumna i lojalna smoczyca rasy Diana, wielokrotnie ratująca Subaru życie."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jaką mocą (Authority) dysponował Petelgeuse Romanee-Conti w 1. sezonie?",
      options: ["Niewidzialną Ręką (Unseen Hand)", "Zatrzymywaniem czasu", "Kontrolą ognia", "Zmianą kształtu"],
      answer: 0,
      hint: "Nikt poza Subaru nie potrafił jej zobaczyć gołym okiem.",
      explain: "Niewidzialna Ręka to manifestacja Czynnika Wiedźmy Lenistwa — niewidoczne czarne ramiona miażdżące cele."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jaką nazwą Kult Wiedźmy określał wyznawców służących jako zapasowe ciała dla duszy Petelgeuse?",
      options: ["Palce (Fingers)", "Cienie (Shadows)", "Naczynia (Vessels)", "Klucze (Keys)"],
      answer: 0,
      hint: "Było ich dokładnie dziesięcioro.",
      explain: "Petelgeuse posiadał 10 „Palców”, w które przenosił swoją duszę po zniszczeniu aktualnego ciała."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się jedyne zaklęcie magii Yin (mroku), którego Subaru nauczył się w 1. sezonie?",
      options: ["Shamac", "El Huma", "Al Goa", "Minya"],
      answer: 0,
      hint: "Tworzy czarną zasłonę odcinającą wroga od zmysłów.",
      explain: "Shamac to podstawowe zaklęcie żywiołu Yin — mimo uszkodzonej bramy Subaru używał go do dezorientacji przeciwników."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Dlaczego Ram nie ma już takiej samej fizycznej wytrzymałości i mocy bojowej jak w dzieciństwie?",
      options: ["Straciła swój róg oni podczas ataku Kultu Wiedźmy na ich wioskę", "Oddała całą swoją manę Roswaalowi w kontrakcie", "Została przeklęta przez Białego Wieloryba", "Urodziła się bez dostępu do magii wiatru"],
      answer: 0,
      hint: "Bliźniaczki oni rodziły się z jednym rogiem zamiast dwóch, a Ram miała ogromny potencjał.",
      explain: "Utrata rogu odcięła Ram od naturalnego poboru many, przez co wymaga regularnego uzupełniania energii przez Roswaala."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Który z bohaterów słynie w całym królestwie Luguniki jako najlepszy uzdrowiciel magii wody?",
      options: ["Felix Argyle (Ferris)", "Beatrice", "Emilia", "Anastasia Hoshin"],
      answer: 0,
      hint: "Jest rycerzem z obozu Crusch Karsten i ma kocie uszy.",
      explain: "Felix Argyle to najpotężniejszy użytkownik magii leczącej w Lugunice, zdolny niemal cofać skutki śmiertelnych ran."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Co robiła „Mgła Eliminacji” wypuszczana przez Białego Wieloryba podczas walki?",
      options: ["Wymazywała ofiarę z istnienia oraz z pamięci wszystkich ludzi na świecie", "Zamieniała ludzi w kamień", "Odbierała wyłącznie zdolność korzystania z magii", "Przenosiła ofiary do losowego miejsca w królestwie"],
      answer: 0,
      hint: "Po takim trafieniu znikały nawet rzeczy osobiste i wspomnienia o danej osobie.",
      explain: "Mgła Białego Wieloryba kasowała istnienie ofiar z pamięci świata — tylko Subaru zachowywał o nich wspomnienia."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "W jakich godzinach Puck mógł zazwyczaj przebywać w świecie fizycznym poza kryształem Emilii?",
      options: ["Od 9:00 rano do 17:00 po południu", "Wyłącznie od zachodu do wschodu słońca", "Od 6:00 rano do północy", "Przez pełną dobę bez żadnych przerw"],
      answer: 0,
      hint: "Żartowano, że pracuje dokładnie na typowym etacie od dziewiątej do piątej.",
      explain: "Zgodnie z kontraktem Puck manifestował się od 9:00 do 17:00, aby nie przeciążać zapasów many."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jaką wyjątkową umiejętnością (Boskim Błogosławieństwem) dysponuje Crusch Karsten?",
      options: ["Czytaniem Wiatru — bezbłędnie wyczuwa, czy ktoś kłamie", "Odpornością na każdą magię ognia", "Rozmawianiem z dzikimi zwierzętami", "Natychmiastową regeneracją ran"],
      answer: 0,
      hint: "Wykorzystała to m.in. podczas rozmowy negocjacyjnej z Subaru w 19. odcinku.",
      explain: "Błogosławieństwo Wiatru pozwala Crusch widzieć „wiatr emocji” i wykrywać fałsz w słowach rozmówców."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się najemnicza grupa zwierzoludzi (z Ricardo, Mimi, Hetaro i Tiveyem) wynajęta przez Anastazję Hoshin?",
      options: ["Żelazny Kieł (Iron Fang)", "Czerwony Pazur", "Biały Wilk", "Gwardia Kararagi"],
      answer: 0,
      hint: "Odegrała wielką rolę w polowaniu na Białego Wieloryba i ataku na kryjówkę Kultu.",
      explain: "Żelazny Kieł to elitarny oddział najemników dowodzony przez wilkołaka Ricardo Welkina i trojaczki Pearlbaton."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Który żywioł magii w świecie Re:Zero odpowiada za tworzenie lodu oraz obniżanie temperatury (używany przez Emilię i Pucka)?",
      options: ["Magia Ognia (kontrola ciepła i zimna)", "Magia Wody", "Magia Wiatru", "Magia Yin"],
      answer: 0,
      hint: "Wbrew pozorom lód w Re:Zero wcale nie należy do magii wody!",
      explain: "Magia Ognia kontroluje energię cieplną — zarówno jej dodawanie (płomienie), jak i odbieranie (lód)."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Który z głównych żywiołów magii w Re:Zero odpowiada za zaklęcia uzdrawiające?",
      options: ["Magia Wody", "Magia Yang", "Magia Ziemi", "Magia Ognia"],
      answer: 0,
      hint: "Dlatego Felix Argyle nosi tytuł „Błękitnego” (Blue) wśród najlepszych magów królestwa.",
      explain: "Magia Wody w Re:Zero odpowiada przede wszystkim za leczenie ran oraz manipulację cieczami."
    },
    {
      season: 1,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się magiczny organ w ciele istot ze świata Re:Zero, który przepuszcza manę potrzebną do rzucania zaklęć?",
      options: ["Brama (Gate)", "Rdzeń (Core)", "Pieczęć (Seal)", "Naczynie (Vessel)"],
      answer: 0,
      hint: "Puck ostrzegał Subaru, że jego organ jest słaby jak u niemowlęcia.",
      explain: "Brama reguluje przepływ many między ciałem a otoczeniem — jej przeciążenie grozi trwałym uszkodzeniem."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jakie cztery wielkie państwa rządzą głównym kontynentem w świecie Re:Zero?",
      options: ["Lugunica, Imperium Vollachia, Kararagi i Święte Królestwo Gusteko", "Lugunica, Elior, Priestella i Vollachia", "Lugunica, Kararagi, Sanktuarium i Augria", "Lugunica, Vollachia, Arlam i Gusteko"],
      answer: 0,
      hint: "Anastasia pochodzi z Kararagi na zachodzie, a Priscilla i Al mają powiązania z południowym Imperium.",
      explain: "Kontynent dzielą cztery mocarstwa: Smocze Królestwo Lugunica, południowe Imperium Vollachia, kupieckie Kararagi i mroźne Gusteko."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jakie cztery poziomy mocy (przedrostki) mają zaklęcia w systemie magii Re:Zero — od najsłabszego do najsilniejszego?",
      options: ["Brak przedrostka → El → Ul → Al", "Ma → El → Al → Ul", "Brak przedrostka → Ul → El → Ex", "El → Min → Ul → Al"],
      answer: 0,
      hint: "Przykładowo: Huma → El Huma → Ul Huma → Al Huma (albo Shamac → Al Shamac).",
      explain: "System stopniowania zaklęć w Re:Zero idzie w kolejności: bazowe, El, Ul i najpotężniejsze Al."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się czarna księga noszona przez wyznawców Kultu Wiedźmy, dyktująca im dokładne działania?",
      options: ["Ewangelia (Gospel)", "Księga Umarłych", "Kronika Zazdrości", "Tablica Smoka"],
      answer: 0,
      hint: "Tylko właściciel potrafi odczytać zapisany w niej tekst — dla innych wygląda jak bezsensowne gryzmoły.",
      explain: "Ewangelia Kultu to niedoskonała kopia Księgi Mądrości, prowadząca fanatyków ku zapisanej przyszłości."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się legendarny miecz należący do Reinharda van Astrea, którego nie może dobyć przeciw niegodnemu wrogowi?",
      options: ["Smoczy Miecz Reid (Dragon Sword Reid)", "Ostrze Volcaniki", "Szkarłatny Miecz Yang", "Święte Ostrze Astrea"],
      answer: 0,
      hint: "W 1. sezonie nawet Elsa Granhiert nie wystarczyła, by miecz pozwolił się wyciągnąć z pochwy.",
      explain: "Smoczy Miecz Reid sam decyduje, czy przeciwnik jest godny jego mocy — przez co Reinhard w większości walk używa zwykłych mieczy."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Na czym dokładnie polega zaklęcie „Przekroczenia Drzwi” (Door Crossing), którym Beatrice chroni swoją bibliotekę?",
      options: ["Łączy losowe drzwi w posiadłości z kieszenią przestrzeni, w której ukryta jest Zakazana Biblioteka", "Zamienia każde drzwi w ścianę nie do zniszczenia", "Teleportuje intruzów z powrotem przed bramę rezydencji", "Pozwala otwierać przejście do dowolnego miasta w Lugunice"],
      answer: 0,
      hint: "Dlatego Subaru nigdy nie wiedział, które drzwi w korytarzu przeniosą go do Beatrice.",
      explain: "Door Crossing to zaawansowana magia przestrzeni (żywioł Yin) izolująca Zakazaną Bibliotekę od reszty świata."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Do którego z sześciu żywiołów magii należy zaklęcie „Shamac” Subaru oraz magia przestrzeni Beatrice?",
      options: ["Yin (Mrok)", "Yang (Światło)", "Wiatr", "Ziemia"],
      answer: 0,
      hint: "Ten żywioł odpowiada za osłabianie zmysłów, klątwy i zniekształcanie przestrzeni.",
      explain: "Magia Yin skupia się na manipulacji przestrzenią, czasem, grawitacją oraz odbieraniu zmysłów wrogowi."
    },
    {
      season: 1,
      cat: "lore",
      diff: "hard",
      q: "Jakim przydomkiem nazywano Wilhelma van Astrea w młodości podczas Wojny Półludzi?",
      options: ["Demon Miecza (Sword Demon)", "Święty Miecza (Sword Saint)", "Biały Rycerz Luguniki", "Ostrze Karstenów"],
      answer: 0,
      hint: "Tytuł „Świętej Miecza” nosiła jego żona Theresia — Wilhelm zdobył swój przydomek wyłącznie własnym wysiłkiem.",
      explain: "Wilhelm nie posiadał Boskiego Błogosławieństwa, a mimo to kunsztem zasłużył na przerażający przydomek Demona Miecza."
    },

    // =======================================================================
    // SEZON 2 — FABUŁA (28)
    // =======================================================================
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Kto na samym początku 2. sezonu zadał zszokowanemu Subaru pytanie „Kim jest Rem?”?",
      options: ["Emilia", "Ram", "Beatrice", "Roswaal L. Mathers"],
      answer: 0,
      hint: "Stało się to w powozie zaraz po pozornym happy endzie z 1. sezonu.",
      explain: "Atak Obżarstwa wymazał istnienie Rem z pamięci całego świata — nawet Emilii i samej Ram."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Jak nazywa się starsza siostra Garfiela, która zatrudniła się jako pokojówka w posiadłości Roswaala na początku 2. sezonu?",
      options: ["Frederica Baumann", "Petra Leyte", "Meili Portroute", "Fortuna"],
      answer: 0,
      hint: "Ma blond włosy, ostre kły i wcześniej szkoliła Ram oraz Rem.",
      explain: "Frederica wróciła do rezydencji, by pomagać pod nieobecność pozostałych i wspierać Subaru w drodze do Sanktuarium."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Co podarowała Frederica Emilii i Subaru przed ich wyjazdem do Sanktuarium?",
      options: ["Niebieski kryształ (kamień teleportacyjny Pyroxene)", "Złoty klucz do Zakazanej Biblioteki", "List polecający do Crusch Karsten", "Dwa sztylety wykute z kości smoka"],
      answer: 0,
      hint: "W krytycznej chwili miał przenieść posiadacza z powrotem w bezpieczne miejsce.",
      explain: "Kryształ Pyroxene okazał się kluczowym elementem ratującym życie podczas późniejszych wydarzeń w Sanktuarium."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Która dawna przeciwniczka z 1. sezonu niespodziewanie wróciła i zaatakowała posiadłość Roswaala w 2. sezonie?",
      options: ["Elsa Granhiert (Łowczyni Wnętrzności)", "Petelgeuse Romanee-Conti", "Priscilla Barielle", "Felt"],
      answer: 0,
      hint: "Znów używała zakrzywionych noży i miała obsesję na punkcie wnętrzności.",
      explain: "Elsa (w towarzystwie Meili) przeprowadziła krwawy atak na rezydencję, w której zostały Petra, Frederica, Rem i Beatrice."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Kto z wioski Arlam został nową, młodszą pokojówką w rezydencji Roswaala w 2. sezonie?",
      options: ["Petra Leyte", "Meili Portroute", "Mimi Pearlbaton", "Ryuzu Shima"],
      answer: 0,
      hint: "Podkochiwała się w Subaru i wręczyła mu własnoręcznie zrobioną chusteczkę.",
      explain: "Petra z dumą dołączyła do służby u Roswaala i wspierała Subaru mimo niebezpieczeństw czyhających w rezydencji."
    },
    {
      season: 2,
      cat: "plot",
      diff: "easy",
      q: "Jaki oficjalny tytuł otrzymał Subaru od Emilii podczas ceremonii w finałowym odcinku 2. sezonu (S2E25)?",
      options: ["Został oficjalnie pasowany na Rycerza Emilii", "Został mianowany nowym margrabią Mathersów", "Otrzymał tytuł Wielkiego Mędrca Luguniki", "Został dowódcą gwardii Sanktuarium"],
      answer: 0,
      hint: "Tym razem nikt już nie mógł nazywać go „samozwańczym” jak w S1E13.",
      explain: "Po uratowaniu Sanktuarium i posiadłości Emilia oficjalnie pasowała Subaru na swojego rycerza."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Która dwójka Arcybiskupów zaatakowała konwój Crusch i Rem na samym początku 2. sezonu?",
      options: ["Regulus Corneas i Ley Batenkaitos", "Petelgeuse i Pandora", "Elsa i Meili", "Sirius i Regulus Corneas"],
      answer: 0,
      hint: "Arcybiskup Chciwości oraz Arcybiskup Obżarstwa.",
      explain: "Atak Regulusa i Leya odebrał Crusch wspomnienia, a Rem pogrążył w śpiączce i wymazał z pamięci świata."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Jak nazywają się rodzice Subaru, z którymi pożegnał się podczas Pierwszej Próby w S2E04?",
      options: ["Kenichi i Naoko", "Takeshi i Haruka", "Kazuo i Yumi", "Hiroshi i Aiko"],
      answer: 0,
      hint: "Ojciec uwielbiał głośne wygłupy i zapasy z synem, a mama piekła ciasto.",
      explain: "Kenichi i Naoko Natsuki pojawili się w poruszającym odcinku „Parent and Child”, zamykając dawny rozdział życia Subaru."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Kto okazał się głównym zleceniodawcą ataku Elsy na posiadłość Roswaala w 2. sezonie?",
      options: ["Sam Roswaal L. Mathers", "Garfiel Tinsel", "Echidna z Herbaciarni", "Kult Wiedźmy (Regulus)"],
      answer: 0,
      hint: "Wszystko było zapisane w jego czarnej księdze (Ewangelii).",
      explain: "Roswaal sam wynajął Elsę i sprowadził śnieżycę na Sanktuarium, by przyparty do muru Subaru poszedł ścieżką z jego Ewangelii."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Kto uderzył załamanego Subaru w twarz i pomógł mu ułożyć plan uratowania zarówno Sanktuarium, jak i posiadłości?",
      options: ["Otto Suwen", "Garfiel Tinsel", "Julius Juukulius", "Frederica Baumann"],
      answer: 0,
      hint: "Nie było go nawet w Ewangelii Roswaala, co całkowicie pokrzyżowało plany margrabiego.",
      explain: "Otto Suwen jako „zmienna spoza księgi” udowodnił, że jest najwierniejszym przyjacielem Subaru i rozbił plan Roswaala."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Garfiel tak zaciekle sprzeciwiał się zdjęciu bariery Sanktuarium?",
      options: ["Bał się świata zewnętrznego po traumie z odejściem i rzekomą śmiercią swojej matki", "Złożył przysięgę wierności Roswaalowi", "Chciał przejąć władzę nad wszystkimi półludźmi", "Nie wiedział, że bariera w ogóle istnieje"],
      answer: 0,
      hint: "Dopiero przejście Pierwszej Próby w grobowcu pokazało mu prawdę o tym, jak odeszła jego mama.",
      explain: "Garfiel w dzieciństwie zobaczył w grobowcu katastrofę powozu matki i uwierzył, że świat poza barierą przynosi wyłącznie nieszczęście."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego Emilia przeżyła głębokie załamanie psychiczne w środku 2. sezonu (S2E11)?",
      options: ["Wielokrotne porażki w Pierwszej Próbie oraz nagłe zniknięcie Pucka odebrały jej wiarę w siebie", "Echidna rzuciła na nią klątwę rozpaczy", "Garfiel uwięził ją w piwnicy na kilka dni", "Dowiedziała się o Powrocie przez Śmierć Subaru"],
      answer: 0,
      hint: "W mrocznej pętli z S2E11 siedziała załamana w Grobowcu, tuląc umierającego Subaru.",
      explain: "Odizolowana od Pucka i bombardowana bolesnymi wspomnieniami z Prób, Emilia czuła się całkowicie bezradna."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Co Subaru i Otto zostawili na ścianach Grobowca w Sanktuarium, żeby dodać Emilii otuchy podczas Prób?",
      options: ["Wspierające napisy i rysunki („Jesteś kochana”, „Wierzymy w ciebie”)", "Mapę wszystkich pułapek w Sanktuarium", "Kryształy z zapasem many od Beatrice", "List z przeprosinami od Roswaala"],
      answer: 0,
      hint: "Emilia uśmiechnęła się na ich widok, gdy w końcu weszła na Próbę z wiarą w siebie.",
      explain: "Szczere wiadomości na ścianach przypominały Emilii, że nawet w samotności Próby nie jest już sama."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru zakończył kłótnię z Emilią i przekonał ją, by mu zaufała w 15. odcinku S2 („A Reason to Believe”)?",
      options: ["Wykrzyczał jej swoje uczucia i po raz pierwszy ją pocałował", "Złożył przed nią przysięgę na miecz Reinharda", "Wezwał Pucka z kryształu na kilka minut", "Obiecał jej, że sam zda za nią wszystkie Próby"],
      answer: 0,
      hint: "Po tej scenie Emilia żartowała później naiwnie o tym, skąd biorą się dzieci.",
      explain: "Szczera kłótnia i pocałunek przełamały mur między nimi i dały Emilii siłę do stawienia czoła Pierwszej Próbie."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Kto pokonał Elsę Granhiert w płonącej posiadłości Roswaala pod koniec 2. sezonu?",
      options: ["Garfiel Tinsel", "Otto Suwen", "Ram", "Frederica Baumann"],
      answer: 0,
      hint: "Stoczył z nią brutalną walkę na pięści, pazury i bestiokształtną siłę, zanim płomienie pochłonęły budynek.",
      explain: "Garfiel z ogromnym trudem powstrzymał regenerującą się Elsę, przygniatając ją gigantycznym łbem martwej bestii."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Jaką niespodziewaną mocą Subaru po raz pierwszy uderzył Garfiela prosto w twarz w S2E16?",
      options: ["Własną Niewidzialną Ręką (Invisible Providence)", "Zaklęciem El Minya", "Błogosławieństwem Wiatru", "Krysztalnym ostrzem Emilii"],
      answer: 0,
      hint: "Wykorzystał uśpiony Czynnik Lenistwa po Petelgeuse, choć sam doznał przy tym potwornego bólu.",
      explain: "Subaru przebudził własną, słabszą, ale bolesną wersję Niewidzialnej Ręki — całkowicie zaskakując Garfiela."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Co stało się z Bramą many Subaru podczas starcia z Garfielem w S2E16?",
      options: ["Została trwale rozbita po rzuceniu ostatniego Shamaca", "Zwiększyła swoją pojemność dziesięciokrotnie", "Została pochłonięta przez barierę Sanktuarium", "Puck naprawił ją przed odejściem"],
      answer: 0,
      hint: "Od tego momentu Subaru nie potrafi już samodzielnie rzucać nawet prostego Shamaca.",
      explain: "Rozbita Brama sprawiła, że bez pomocy Beatrice w ciele Subaru gromadziłaby się śmiertelna nadwyżka many."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Jak nazywała się ciotka Emilii, która wychowywała ją w Wielkim Lesie Elior?",
      options: ["Fortuna", "Minerva", "Ryuzu", "Theresia"],
      answer: 0,
      hint: "Łączyło ją głębokie uczucie z dawnym, jeszcze poczytalnym Geuse’em.",
      explain: "Fortuna była siostrą ojca Emilii i oddała życie, próbując ochronić ją podczas ataku na Las Elior."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Dlaczego dawny, dobry Geuse wchłonął Czynnik Wiedźmy Lenistwa, wiedząc, że go to zniszczy?",
      options: ["Aby zdobyć moc do obrony Fortuny i małej Emilii przed Regulusem i Pandorą", "Bo Echidna go do tego zmusiła", "Pragnął zostać przywódcą Kultu Wiedźmy", "Chciał otworzyć pieczęć w Lesie Elior"],
      answer: 0,
      hint: "Wyjął czarne pudełko z kości Mędrca w akcie całkowitej desperacji.",
      explain: "Geuse poświęcił własny umysł z miłości do Fortuny i Emilii — manipulacja Pandory doprowadziła go potem do całkowitego obłędu."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Kto 400 lat wcześniej zaatakował Sanktuarium Echidny i pobił młodego Roswaala A. Mathersa?",
      options: ["Hektor (Czarnoksiężnik Melancholii)", "Regulus Corneas", "Biały Wieloryb", "Boski Smok Volcanica"],
      answer: 0,
      hint: "Władał przygniatającą grawitacją i miał charakterystyczny, przeciągły sposób mówienia.",
      explain: "Atak Hektora zmusił Echidnę i Ryuzu do uruchomienia bariery, a Roswaal przejął po nim część jego maniery mowy."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru i Beatrice wspólnie pokonali Wielkiego Królika w finale 2. sezonu?",
      options: ["Zapieczętowali całą hordę w innym wymiarze zaklęciem Al Shamac", "Zamrozili wszystkie osobniki mocą Pucka", "Spalili las wokół Sanktuarium", "Zrzucili na nie kryształ z grobowca"],
      answer: 0,
      hint: "Wykorzystali cały 400-letni zapas many Beatrice w jednym potężnym zaklęciu.",
      explain: "Emilia zebrała króliki lodem w jednym punkcie, a Subaru z Beatrice wysłali je wszystkie naraz w pustkę przez Al Shamac."
    },
    {
      season: 2,
      cat: "plot",
      diff: "medium",
      q: "Co stało się z Ewangelią (Księgą Mądrości) Roswaala podczas starcia Ram i Pucka w S2E23?",
      options: ["Ram wrzuciła ją w ogień i spaliła na oczach Roswaala", "Subaru wykradł ją i oddał Beatrice", "Echidna zabrała ją z powrotem do Zamku Snów", "Garfiel roztrzaskał ją kamieniem"],
      answer: 0,
      hint: "Ram zrobiła to z miłości do Roswaala, chcąc uwolnić go od 400-letniej obsesji.",
      explain: "Spalenie księgi było punktem zwrotnym, który ostatecznie złamał ślepe posłuszeństwo Roswaala wobec zapisanego losu."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Jaką okrutną sztuczkę zastosowała Pandora w Lesie Elior, doprowadzając do śmierci Fortuny?",
      options: ["Zmanipulowała wzrok szalonego Geuse tak, że zaatakował Fortunę, myśląc, że uderza Pandorę", "Zabiła Fortunę własnym mieczem, gdy ta spała", "Zamroziła całe serce Fortuny zaklęciem lodu", "Kazała Regulusowi zniszczyć chatkę elfów"],
      answer: 0,
      hint: "To właśnie ten koszmar ostatecznie złamał umysł Geuse i zmienił go w szalonego Petelgeuse.",
      explain: "Pod wpływem iluzji Pandory Geuse własnoręcznie przebił ukochaną Fortunę, po czym całkowicie postradał zmysły."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Co zrobiła mała Emilia w rozpaczy zaraz po śmierci Fortuny w Lesie Elior 100 lat temu?",
      options: ["Uwolniła niekontrolowaną burzę lodu, zamrażając siebie i cały Las Elior wraz z elfami", "Otworzyła tajemniczą pieczęć w lesie, by ożywić ciotkę", "Uciekła ze stolicy razem z Roswaalem", "Wchłonęła Czynnik Wiedźmy Próżności"],
      answer: 0,
      hint: "Przez to zdarzenie spędziła w lodzie niemal sto lat, zanim obudził ją Puck.",
      explain: "Wybuch potężnej magii lodu Emilii uwięził w lodzie cały Las Elior i uchronił pieczęć przed Pandorą."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Która z czterech świadomych kopii Ryuzu była tą „buntowniczką”, która przed laty weszła do Grobowca i wyjawiła Subaru prawdę o Sanktuarium?",
      options: ["Ryuzu Shima", "Ryuzu Bilma", "Ryuzu Arma", "Ryuzu Delma"],
      answer: 0,
      hint: "To ona nosiła wspomnienia po oryginalnej Ryuzu i sprzeciwiała się ślepemu czekaniu.",
      explain: "Ryuzu Shima przeszła przed laty do Grobowca, zyskując zakazane wspomnienia i pomagając Subaru zrozumieć sekret bariery."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Czyją postać i głos przybrała Carmilla (Wiedźma Pożądania) na Herbaciarni w S2E12, by dotrzeć do załamanego Subaru?",
      options: ["Rem", "Emilii", "Naoko (matki Subaru)", "Beatrice"],
      answer: 0,
      hint: "Wykorzystała swoją moc „Beztwarzowej Panny Młodej”, odbijając osobę, za którą Subaru tak bardzo tęsknił.",
      explain: "Carmilla przybrała postać Rem, by wyrwać Subaru z otępienia — choć zaraz potem sama przerwała iluzję, by mu nie zaszkodzić."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Co stało się z młodą zabójczynią Meili Portroute po bitwie w płonącej posiadłości Roswaala pod koniec 2. sezonu?",
      options: ["Została schwytana żywcem przez obóz Emilii i zabrana jako więzień", "Zginęła w pożarze razem z Elsą", "Uciekła na grzbiecie wielkiego Mabeasta do Gusteko", "Beatrice uwięziła ją w Zakazanej Bibliotece"],
      answer: 0,
      hint: "W przeciwieństwie do Elsy, nie zginęła podczas ewakuacji rezydencji.",
      explain: "Subaru i przyjaciele oszczędzili Meili i pojmali ją, nie chcąc niepotrzebnej śmierci kolejnego dziecka."
    },
    {
      season: 2,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego w S2E09 Cień Wiedźmy Zazdrości pożarł Sanktuarium w ciele Emilii tuż po wyjściu Subaru z Grobowca?",
      options: ["Subaru złamał tabu w Zamku Snów, wyznając Echidnie prawdę o Powrocie przez Śmierć", "Emilia sama wezwała Satellę podczas Próby", "Garfiel zniszczył kryształ z oryginalną Ryuzu", "Roswaal odprawił zakazany rytuał w lesie"],
      answer: 0,
      hint: "W Zamku Snów kara nie mogła sięgnąć Subaru, więc wściekły Cień wylał się na świat fizyczny.",
      explain: "Wyznanie prawdy Echidnie wyzwoliło furię Wiedźmy Zazdrości, która natychmiast pochłonęła Sanktuarium w fizycznym świecie."
    },

    // =======================================================================
    // SEZON 2 — CYTATY (17)
    // =======================================================================
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Wybierz mnie!” (Choose me!)",
      q: "Komu Subaru rzucił te słynne dwa słowa w płonącej Zakazanej Bibliotece (S2E24)?",
      options: ["Beatrice", "Emilii", "Echidnie", "Ram"],
      answer: 0,
      hint: "Po 400 latach czekania na „Tę Osobę” wreszcie podała mu rękę.",
      explain: "Subaru nie skłamał, że jest „Tą Osobą” — zamiast tego poprosił Beatrice, by sama wybrała właśnie jego."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Czy masz ochotę na filiżankę herbaty? Zaparzona jest z moich własnych płynów ustrojowych.”",
      q: "Która Wiedźma w ten osobliwy sposób przywitała Subaru w Zamku Snów?",
      options: ["Echidna (Wiedźma Chciwości)", "Minerva (Wiedźma Gniewu)", "Carmilla (Wiedźma Pożądania)", "Typhon (Wiedźma Pychy)"],
      answer: 0,
      hint: "Subaru po usłyszeniu tego natychmiast wypluł łyk herbaty.",
      explain: "Herbata Dona z płynów ustrojowych Echidny pomogła ustabilizować Czynnik Lenistwa w ciele Subaru."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Zawsze będziesz moim synem, Subaru — nawet jeśli popełniasz błędy, masz prawo iść dalej.”",
      q: "Która postać wsparła tak Subaru podczas Pierwszej Próby w odcinku „Parent and Child” (S2E04)?",
      options: ["Kenichi Natsuki (ojciec Subaru)", "Roswaal L. Mathers", "Otto Suwen", "Wilhelm van Astrea"],
      answer: 0,
      hint: "Zanim porozmawiali poważnie, rzucił syna na materac zapaśniczym chwytem.",
      explain: "Kenichi i Naoko pomogli Subaru pogodzić się z kompleksami z dawnego życia i ruszyć naprzód."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Nazywam się Emilia. Po prostu Emilia!”",
      q: "Podczas jakiego przełomowego momentu 2. sezonu Emilia wypowiedziała to z nową pewnością siebie?",
      options: ["Kiedy zdała Pierwszą Próbę i stanęła naprzeciw Echidny w Grobowcu (S2E19)", "Podczas pierwszej rozmowy z Garfielem w wiosce", "W trakcie balu pasowania na rycerza", "Gdy wręczała kryształ Frederice"],
      answer: 0,
      hint: "Zamiast uciekać od bólu z Lasu Elior, zaakceptowała całą swoją przeszłość.",
      explain: "Odzyskawszy pamięć o Fortunie i Geuse, Emilia po raz pierwszy bez wstydu przedstawiła się jako „po prostu Emilia”."
    },
    {
      season: 2,
      cat: "quote",
      diff: "easy",
      quote: "„Jeśli nie potrafisz kochać samej siebie, pozwól, że ja będę cię kochał za dwoje!”",
      q: "Komu Subaru powiedział te słowa podczas burzliwej rozmowy w Grobowcu (S2E15)?",
      options: ["Emilii", "Beatrice", "Ram", "Echidnie"],
      answer: 0,
      hint: "Ta scena nosi tytuł odcinka „A Reason to Believe”.",
      explain: "Subaru przestał ukrywać przed Emilią trudne emocje i w szczerej rozmowie odbudował jej wiarę w siebie."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Zrób to ze sobą! Pokochaj także samego siebie!”",
      q: "Kto skierował do zapłakanego Subaru te zaskakująco ciepłe słowa na Herbaciarni Wiedźm (S2E13)?",
      options: ["Satella (Wiedźma Zazdrości)", "Echidna", "Sekhmet", "Daphne"],
      answer: 0,
      hint: "Pojawiła się pod koniec Herbaciarni, przypominając mu, że jego własne życie też ma wartość.",
      explain: "Satella błagała Subaru, by przestał traktować swoje życie jak jednorazowe narzędzie i zaliczył siebie do osób, które chce ocalić."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Dlaczego… dlaczego nie jesteś Tą Osobą?! Zabij mnie… proszę, po prostu mnie zabij!”",
      q: "Kto błagał Subaru o śmierć w mrocznym 11. odcinku 2. sezonu?",
      options: ["Beatrice", "Emilia", "Frederica", "Ryuzu"],
      answer: 0,
      hint: "Stało się to w Zakazanej Bibliotece tuż przed atakiem Elsy.",
      explain: "Wycieńczona 400-letnią samotnością Beatrice pragnęła końca swojego kontraktu, zanim w ostatecznej pętli Subaru ją ocalił."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Nikt nie potrafi podnieść kamienia Quaina w pojedynkę.”",
      q: "Do której postaci należy to ulubione powiedzonko (a także tytuł 16. odcinka S2)?",
      options: ["Garfiela Tinsela", "Otto Suwena", "Roswaala L. Mathersa", "Petelgeuse"],
      answer: 0,
      hint: "Zawsze rzucał dziwne przysłowia i szczerzył kły.",
      explain: "Garfiel uwielbiał stare powiedzenia — a walka z Subaru i Otto pokazała mu, że sam też nie musi dźwigać wszystkiego w pojedynkę."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Stawiam swoją duszę przeciwko twojej w uczciwym zakładzie — jeśli przegrasz, zostaniesz po naszej stronie!”",
      q: "Z kim Subaru zawarł pamiętny „Straight Bet” w 14. odcinku 2. sezonu?",
      options: ["Z Roswaalem L. Mathersem", "Z Echidną", "Z Garfielem Tinselem", "Z Regulusem Corneasem"],
      answer: 0,
      hint: "Zakład dotyczył tego, czy Subaru zdoła uratować jednocześnie Sanktuarium i posiadłość w jednej pętli.",
      explain: "Subaru rzucił Roswaalowi zakład, wygrywając go dzięki wsparciu Otto, Garfiela, Emilii i Beatrice."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Jeśli jeszcze raz spróbujesz dźwigać wszystko sam, przywalę ci mocniej — od czego w końcu są przyjaciele, Natsuki-san?!”",
      q: "Który bohater wyprowadził Subaru z otępienia po Herbaciarni Wiedźm w S2E14?",
      options: ["Otto Suwen", "Garfiel Tinsel", "Reinhard van Astrea", "Felix Argyle"],
      answer: 0,
      hint: "Uderzył Subaru pięścią i zdradził mu, jak wielkim zaufaniem go darzy.",
      explain: "Otto udowodnił, że nie jest tylko komicznym kupcem — stał się filarem, dzięki któremu Subaru wygrał zakład z Roswaalem."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Kocham cię, Roswaalu. I właśnie dlatego spalę tę księgę na twoich oczach!”",
      q: "Która postać wypowiedziała te słowa podczas dramatycznego starcia w S2E23?",
      options: ["Ram", "Echidna", "Beatrice", "Emilia"],
      answer: 0,
      hint: "Walczyła wtedy u boku Pucka, ryzykując własne zdrowie.",
      explain: "Ram kochała Roswaala na tyle mocno, by zniszczyć jego 400-letnią obsesję — Ewangelię — nawet za cenę jego gniewu."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Moim jedynym pragnieniem jest zaspokojenie bezgranicznej ciekawości. Twoja śmierć to po prostu fascynujące dane.”",
      q: "Która z Wiedźm Grzechu kieruje się właśnie taką chłodną, pozbawioną empatii filozofią?",
      options: ["Echidna (Wiedźma Chciwości)", "Minerva (Wiedźma Gniewu)", "Carmilla (Wiedźma Pożądania)", "Satella (Wiedźma Zazdrości)"],
      answer: 0,
      hint: "Wygłosiła słynny czterominutowy monolog z propozycją kontraktu.",
      explain: "Chciwość Echidny polega na nienasyconym głodzie wiedzy za wszelką cenę — nawet za cenę cierpienia innych."
    },
    {
      season: 2,
      cat: "quote",
      diff: "medium",
      quote: "„Po 400 latach wreszcie wiem, że nie musiałam czekać na 'Tę Osobę'. Chciałam tylko, żeby ktoś wybrał właśnie mnie.”",
      q: "Której postaci dotyczy ta wzruszająca przemiana w 24. odcinku 2. sezonu?",
      options: ["Beatrice", "Ryuzu Shimy", "Emilii", "Frederiki"],
      answer: 0,
      hint: "W końcu chwyciła wyciągniętą dłoń Subaru i wyszła z płonącej biblioteki.",
      explain: "Odcinek „Choose Me” zakończył 400-letnią samotność Beatrice i zapoczątkował jej nowy kontrakt z Subaru."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Twoje oczy nie były tutaj. Arcybiskup Chciwości nigdy nie przybył do tego lasu.”",
      q: "Kto wypowiedział słowa, które dosłownie wymazały obecność Regulusa z Lasu Elior?",
      options: ["Pandora (Wiedźma Próżności)", "Echidna (Wiedźma Chciwości)", "Satella (Wiedźma Zazdrości)", "Fortuna"],
      answer: 0,
      hint: "W białej sukience i boso potrafiła przepisywać wydarzenia wedle własnego uznania.",
      explain: "Pandora jedną krótką frazą odesłała Regulusa z powrotem do jego rezydencji, cofając wszystkie zniszczenia, które zadał."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Grzesznik? Jeśli nie jesteś zły, to przecież wcale nie będzie bolało!”",
      q: "Która z dziecięco wyglądających Wiedźm Grzechu osądzała w ten makabryczny sposób Subaru na Herbaciarni?",
      options: ["Typhon (Wiedźma Pychy)", "Daphne (Wiedźma Obżarstwa)", "Carmilla (Wiedźma Pożądania)", "Pandora (Wiedźma Próżności)"],
      answer: 0,
      hint: "Jednym dotknięciem rozkruszyła rękę Subaru jak szkło, bo w głębi duszy czuł się winny.",
      explain: "Typhon miała dziecięcą moralność: każdy, kto czuł wyrzuty sumienia, był dla niej „złym człowiekiem” zasługującym na karę."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Jedz, żeby nie umrzeć z głodu — a jeśli nie masz siły walczyć, sam stań się posiłkiem dla silniejszych.”",
      q: "Która z Wiedźm wyznaje taką bezwzględną logikę łańcucha pokarmowego?",
      options: ["Daphne (Wiedźma Obżarstwa)", "Sekhmet (Wiedźma Lenistwa)", "Minerva (Wiedźma Gniewu)", "Echidna (Wiedźma Chciwości)"],
      answer: 0,
      hint: "To ona stworzyła Trzy Wielkie Mabeasty.",
      explain: "Daphne uważała głód za najgorsze zło, dlatego stworzyła potwory mające zapewniać światu nieskończone „jedzenie”."
    },
    {
      season: 2,
      cat: "quote",
      diff: "hard",
      quote: "„Jestem zbyt zmęczona nawet na to, żeby oddychać… więc po prostu zniknij mi z oczu.”",
      q: "Do której wyjątkowo potężnej Wiedźmy pasuje tak skrajnie flegmatyczne podejście na Herbaciarni?",
      options: ["Sekhmet (Wiedźma Lenistwa)", "Carmilla (Wiedźma Pożądania)", "Echidna (Wiedźma Chciwości)", "Minerva (Wiedźma Gniewu)"],
      answer: 0,
      hint: "Miała długie, purpurowe włosy i w sekundę potrafiłaby zmiażdżyć pozostałe Wiedźmy naraz.",
      explain: "Sekhmet, Wiedźma Lenistwa, mimo pozornego wyczerpania była najpotężniejszą bojowo ze wszystkich sześciu Wiedźm poza Satellą."
    },

    // =======================================================================
    // SEZON 2 — LORE & MAGIA (25)
    // =======================================================================
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Ile głównych Wiedźm Grzechu (łącznie z Wiedźmą Zazdrości) istniało 400 lat temu?",
      options: ["7 Wiedźm Grzechu", "5 Wiedźm Grzechu", "4 Wiedźmy Grzechu", "10 Wiedźm Grzechu"],
      answer: 0,
      hint: "Odpowiadają siedmiu grzechom głównym (poza nimi istniały jeszcze Próżność i Melancholia).",
      explain: "Siedem Wiedźm Grzechu to: Satella (Zazdrość), Echidna (Chciwość), Minerva (Gniew), Sekhmet (Lenistwo), Typhon (Pycha), Carmilla (Pożądanie) i Daphne (Obżarstwo)."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Jakiego koloru włosy ma Echidna, Wiedźma Chciwości?",
      options: ["Śnieżnobiałe", "Kruczoczarne", "Fioletowe", "Złociste"],
      answer: 0,
      hint: "Tworzą mocny kontrast z jej czarną suknią i spinką w kształcie motyla.",
      explain: "Echidna ma charakterystyczne białe włosy, białe rzęsy i czarną suknię, idealnie wpisując się w kontrastową estetykę Re:Zero."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "W jakiego potężnego drapieżnika potrafi zamienić się Garfiel Tinsel podczas walki?",
      options: ["W gigantycznego złotego tygrysa", "W białego wilka śnieżnego", "W czarnego smoka", "W skrzydlatego lwa"],
      answer: 0,
      hint: "Odziedziczył tę krew bestioczłowieka razem ze swoją siostrą Fredericą.",
      explain: "Garfiel może przejść w częściową lub pełną przemianę w potężnego, złotego tygrysa o ogromnej sile fizycznej."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się wymiar snu stworzony przez duszę Echidny, w którym zapraszała Subaru na herbatę?",
      options: ["Zamek Snów (Castle of Dreams)", "Ogród Cieni (Shadow Garden)", "Zakazana Biblioteka", "Pałac Zazdrości"],
      answer: 0,
      hint: "Miał postać zielonej łąki ze stołem herbacianym pośrodku.",
      explain: "W Zamku Snów Echidna zgromadziła dusze pozostałych pięciu Wiedźm Grzechu i rozmawiała z gośćmi Grobowca."
    },
    {
      season: 2,
      cat: "lore",
      diff: "easy",
      q: "Czego dotyczyła Pierwsza Próba w Grobowcu Sanktuarium?",
      options: ["Stawienia czoła własnej przeszłości", "Przeżycia niemożliwej teraźniejszości", "Zobaczenia nadchodzącej przyszłości", "Pokonania projekcji Echidny"],
      answer: 0,
      hint: "Dla Subaru była to wizyta u rodziców, a dla Emilii — powrót do Lasu Elior.",
      explain: "Trzy Próby Sanktuarium to kolejno: Przeszłość, „Niemożliwa Teraźniejszość” oraz Przyszłość."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jaki jest unikalny, przerażający sposób działania Wielkiego Królika (Great Rabbit)?",
      options: ["Mnoży się w nieskończoność — dopóki żyje choć jeden królik, horda się odrodzi", "Wymazuje wspomnienia o swoich ofiarach", "Zamraża cały region swoim oddechem", "Zatruwa ziemię czarnym jadem"],
      answer: 0,
      hint: "Stworzyła go Daphne, Wiedźma Obżarstwa, aby „nikt nigdy nie chodził głodny”.",
      explain: "Każdy królik może się dzielić bez końca, dlatego jedynym sposobem na pokonanie go jest unicestwienie wszystkich naraz."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Która z Wiedźm Grzechu potrafiła leczyć ludzi… zadając im potężne ciosy pięścią?",
      options: ["Minerva (Wiedźma Gniewu)", "Daphne (Wiedźma Obżarstwa)", "Typhon (Wiedźma Pychy)", "Carmilla (Wiedźma Pożądania)"],
      answer: 0,
      hint: "Jej leczenie ma jednak straszną cenę — wysysa manę z innego miejsca świata, wywołując tam katastrofy.",
      explain: "Minerva nie znosiła ludzkiego cierpienia i leczyła uderzeniami, ale jej moc powodowała klęski żywiołowe w losowych miejscach świata."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Która z Wiedźm Grzechu stworzyła Trzy Wielkie Mabeasty (Białego Wieloryba, Wielkiego Królika i Czarnego Węża)?",
      options: ["Daphne (Wiedźma Obżarstwa)", "Echidna (Wiedźma Chciwości)", "Sekhmet (Wiedźma Lenistwa)", "Pandora (Wiedźma Próżności)"],
      answer: 0,
      hint: "Na Herbaciarni miała zasłonięte oczy i była przykuta do trumny na stonodze.",
      explain: "Daphne stworzyła Wielkie Mabeasty z pokrętnej logiki głodu — chciała, by na świecie zawsze było „jedzenie”."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Dlaczego barierę Sanktuarium mogli bez przeszkód opuszczać ludzie „czystej krwi”, a nie mogli mieszańcy (półludzie)?",
      options: ["Bariera została zaprojektowana z duszy półelfki Ryuzu, by zatrzymywać i chronić mieszańców", "Mieszańcy nie potrafili używać magii przejścia", "Roswaal zablokował wyjście wyłącznie dla Garfiela", "Echidna nienawidziła wszystkich ludzi"],
      answer: 0,
      hint: "Dlatego Subaru i Otto mogli wyjeżdżać do posiadłości, a Emilia i Garfiel nie.",
      explain: "Pierwotnie Sanktuarium było schronieniem przed prześladowaniami, ale bariera stała się pułapką dla osób o mieszanej krwi."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jakim Boskim Błogosławieństwem obdarzony jest Otto Suwen?",
      options: ["Błogosławieństwem Języka Dusz (rozmowa ze zwierzętami i stworzeniami)", "Błogosławieństwem Wiatru", "Błogosławieństwem Ochrony przed Magią", "Błogosławieństwem Złotego Handlu"],
      answer: 0,
      hint: "W dzieciństwie doprowadzało go to prawie do szaleństwa przez hałas wszystkich stworzeń wokół.",
      explain: "Błogosławieństwo Języka Dusz pozwoliło Otto dogadywać się z owadami, smokami ziemnymi i zwierzętami, co nieraz ratowało drużynę."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "W jaki sposób Roswaal przeżył aż 400 lat od czasów Echidny i Sanktuarium?",
      options: ["Przenosił swoją duszę w ciała kolejnych potomków z rodu Mathersów", "Zawarł z Echidną kontrakt nieśmiertelności", "Został zamrożony w krysztale jak Emilia", "Korzystał z Czynnika Wiedźmy Chciwości"],
      answer: 0,
      hint: "Dlatego jego pełne imię to Roswaal L. Mathers — aż dwunaste pokolenie (od A do L).",
      explain: "Za pomocą zakazanej magii transferu duszy Roswaal A. Mathers przejmował ciała kolejnych pokoleń swojej rodziny."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jaką rolę spełniały kopie Ryuzu Meyer (Shima, Bilma, Arma, Delma) w Sanktuarium?",
      options: ["Podtrzymywały działanie bariery i administrowały Sanktuarium na podstawie kryształu z oryginałem", "Były armią bojową stworzoną przeciwko Kultowi", "Pilnowały Zakazanej Biblioteki zamiast Beatrice", "Każda z nich strzegła jednego z czterech kluczy do grobowca"],
      answer: 0,
      hint: "Tylko cztery z nich zachowały świadomość jako reprezentantki.",
      explain: "Gdy oryginalna Ryuzu została uwięziona w krysztale zasilającym barierę, jej klony zarządzały Sanktuarium przez 400 lat."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jakie Boskie Błogosławieństwo posiada Garfiel Tinsel, zwiększające jego siłę i regenerację w walce?",
      options: ["Błogosławieństwo Duchów Ziemi (działa, gdy dotyka stopami podłoża)", "Błogosławieństwo Niezniszczalnej Skóry", "Błogosławieństwo Płomieni", "Błogosławieństwo Lwa"],
      answer: 0,
      hint: "Dopóki stoi na ziemi, szybciej leczy rany i dysponuje potężną siłą fizyczną.",
      explain: "Błogosławieństwo Duchów Ziemi daje Garfielowi dostęp do energii podłoża oraz znakomitą odporność i regenerację."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Jaką przerażającą mocą („Beztwarzowa Panna Młoda”) dysponowała Carmilla — Wiedźma Pożądania?",
      options: ["Zmuszała obserwatora do widzenia ukochanej osoby w takim zachwycie, że zapominał nawet o oddychaniu", "Zamieniała ludzi w zwierzęta jednym spojrzeniem", "Odbierała ofiarom zdolność mówienia", "Przejmowała kontrolę nad cudzymi zaklęciami"],
      answer: 0,
      hint: "Sam Subaru niemal udusił się z braku tchu, kiedy rozmawiał z nią na Herbaciarni.",
      explain: "Aura Carmilli tak przytłaczała umysł i zmysły ofiary, że ciało zapominało o podstawowych odruchach życiowych."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Kto został ujawniony w 2. sezonie jako prawdziwa twórczyni i „Matka” sztucznego ducha Beatrice?",
      options: ["Echidna (Wiedźma Chciwości)", "Satella (Wiedźma Zazdrości)", "Fortuna z Lasu Elior", "Originalna Ryuzu Meyer"],
      answer: 0,
      hint: "To ona powierzyła Beatrice Zakazaną Bibliotekę i kazała jej czekać na „Tę Osobę”.",
      explain: "Echidna stworzyła Beatrice 400 lat temu, by strzegła zbioru jej wiedzy — a jej polecenie czekania na „Tę Osobę” było okrutnym eksperymentem."
    },
    {
      season: 2,
      cat: "lore",
      diff: "medium",
      q: "Na czym polegała Druga Próba Sanktuarium („Niemożliwa Teraźniejszość”), którą przeżył Subaru w S2E12?",
      options: ["Pokazywała realistyczne wizje tego, co działo się z jego bliskimi po jego wcześniejszych śmierciach", "Zmuszała go do walki ze wszystkimi Wiedźmami naraz", "Odbierała mu dostęp do wspomnień z Ziemi", "Pokazywała mu przyszłe bitwy za 10 lat"],
      answer: 0,
      hint: "Zobaczył w niej m.in. załamaną Emilię, Rem i Pucka po swoich poprzednich zgonach.",
      explain: "Druga Próba złamała w Subaru nawyk bezmyślnego poświęcania własnego życia, pokazując ból, jaki zostawiał po sobie."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jak działała moc (Authority) Typhon — Wiedźmy Pychy — na osoby, których dotykała?",
      options: ["Bezboleśnie kruszyła ciało każdego, kto w głębi serca czuł poczucie winy i uważał się za grzesznika", "Spalała każdego, kto spojrzał jej w oczy", "Odbierała ofierze Błogosławieństwa na zawsze", "Przenosiła ofiarę w czasie o 10 lat wstecz"],
      answer: 0,
      hint: "Gdyby osoba była całkowicie przekonana o swojej niewinności, moc nie wyrządziłaby jej krzywdy.",
      explain: "Typhon osądzała ludzi według ich własnego sumienia — Subaru rozpadł się, bo sam uważał się za pełnego win."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Która z sześciu pozostałych Wiedźm Grzechu (poza Satellą) była uznawana za najpotężniejszą bojowo i zmiotłaby pozostałe pięć naraz?",
      options: ["Sekhmet (Wiedźma Lenistwa)", "Echidna (Wiedźma Chciwości)", "Minerva (Wiedźma Gniewu)", "Daphne (Wiedźma Obżarstwa)"],
      answer: 0,
      hint: "Wystarczyło jej leniwe machnięcie niewidzialną siłą, by powstrzymać kłótnię na Herbaciarni.",
      explain: "Sekhmet posiadała przerażającą siłę Niewidzialnych Rąk i jako jedyna mogła stawiać czoła nawet Boskiemu Smokowi."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jakie dwa dawne, „niekanoniczne” grzechy reprezentują Pandora oraz Hektor (spoza standardowej siódemki)?",
      options: ["Pandora: Próżność (Vainglory), Hektor: Melancholia (Melancholy)", "Pandora: Kłamstwo, Hektor: Rozpacz", "Pandora: Chaos, Hektor: Grawitacja", "Pandora: Zazdrość, Hektor: Lenistwo"],
      answer: 0,
      hint: "W dawnej tradycji chrześcijańskiej te dwa grzechy istniały przed skróceniem listy do siedmiu.",
      explain: "Pandora jest Wiedźmą Próżności, a Hektor Czarnoksiężnikiem Melancholii — dwoma archaicznymi grzechami spoza głównej siódemki."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Czym różniły się czarne księgi Roswaala i Beatrice od zwykłych Ewangelii wyznawców Kultu Wiedźmy?",
      options: ["Były dużo dokładniejszymi kopiami prawdziwej Księgi Mądrości (Tome of Wisdom) Echidny", "Mogły być czytane przez każdego człowieka w Lugunice", "Zapisywały wyłącznie przeszłość, a nie przyszłość", "Nie dało się ich spalić zwykłym ogniem"],
      answer: 0,
      hint: "Właśnie dlatego Roswaal miał niemal idealny plan wydarzeń, dopóki nie pojawił się „niezapisany” Otto.",
      explain: "Księga Mądrości Echidny była pierwowzorem — kopie Roswaala i Beatrice przewyższały precyzją zwykłe Ewangelie Kultu."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jaką zdolnością posługuje się Meili Portroute, żeby sterować hordami Mabeastów (w tym w wiosce Arlam w S1 i rezydencji w S2)?",
      options: ["Boskim Błogosławieństwem Kontroli Mabeastów (nie jest to Authority!)", "Authority Obżarstwa odziedziczonym po Daphne", "Magią hipnozy żywiołu Yin", "Zaklęciem fletu z północy"],
      answer: 0,
      hint: "To rzadkie, wrodzone Błogosławieństwo nadane przez świat, a nie Czynnik Wiedźmy.",
      explain: "Meili posiada unikalne Boskie Błogosławieństwo pozwalające jej wydawać rozkazy Mabeastom (m.in. Ulgarmom i Guiltylowe)."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jakim trzecim Wielkim Mabeastem — obok Białego Wieloryba i Wielkiego Królika — jest potwór wspomniany w S2 jako dzieło Daphne?",
      options: ["Czarny Wąż (Black Serpent)", "Czerwony Smok", "Szary Lew", "Złoty Skorpion"],
      answer: 0,
      hint: "To ten sam trujący potwór, którego obecność w Lesie Elior przywołała Pandora.",
      explain: "Trzy Wielkie Mabeasty stworzone przez Daphne to Biały Wieloryb, Wielki Królik oraz roznoszący zabójcze zarazy Czarny Wąż."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Jakie jest pełne imię i nazwisko Emilii w kanonie Re:Zero?",
      options: ["Nie ma nazwiska — nazywa się po prostu Emilia", "Emilia Elior", "Emilia Mathers", "Emilia Fortuna"],
      answer: 0,
      hint: "Podczas Ceremonii Wyboru Królewskiego jako jedyna obok Felt nie miała szlacheckiego rodu.",
      explain: "Emilia oficjalnie nie posiada nazwiska — nosi wyłącznie imię, w przeciwieństwie do arystokratycznych kandydatek."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Dlaczego w nowym kontrakcie zawartym pod koniec S2 Beatrice może pobierać manę WYŁĄCZNIE od Subaru?",
      options: ["To ściśle określony warunek ich kontraktu, który jednocześnie ratuje Subaru przed zatruciem maną przez rozbitą Bramę", "Beatrice straciła umiejętność oddychania maną po pożarze biblioteki", "Roswaal rzucił na nią zakaz czerpania energii z zewnątrz", "Takie prawo dotyczy każdego Wielkiego Ducha w Lugunice"],
      answer: 0,
      hint: "Bez codziennego „opróżniania” many przez Beatrice Subaru mógłby umrzeć.",
      explain: "Ich pakt tworzy wzajemną zależność: Beatrice usuwa nadmiar many z rozbitej Bramy Subaru, ale nie może już używać many z otoczenia."
    },
    {
      season: 2,
      cat: "lore",
      diff: "hard",
      q: "Co było powodem, dla którego Emilia w S2E19 nie mogła wcześniej zdać Pierwszej Próby w Grobowcu?",
      options: ["Jej wspomnienia z Lasu Elior zostały wcześniej zapieczętowane przez Pucka, więc uciekała od prawdy o swojej przeszłości", "Nie miała wystarczająco dużo krwi elfa", "Echidna fizycznie blokowała jej wejście magią", "Zapomniała zaklęcia otwierającego drzwi Grobowca"],
      answer: 0,
      hint: "Dopiero po zerwaniu kontraktu przez Pucka jej prawdziwe wspomnienia zaczęły wracać.",
      explain: "Gdy Puck zerwał kontrakt, pieczęć na pamięci Emilii opadła — mogła w końcu spojrzeć w twarz tragedii Lasu Elior i zdać Próbę."
    },

    // =======================================================================
    // SEZON 3 — FABUŁA (17)
    // =======================================================================
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Ile czasu minęło w fabule między finałem 2. sezonu (Sanktuarium) a początkiem 3. sezonu (wyprawą do Priestelli)?",
      options: ["Dokładnie 1 rok", "Tylko 2 tygodnie", "3 miesiące", "5 lat"],
      answer: 0,
      hint: "W tym czasie Subaru zdążył wyszkolić się w parkourze i walce biczem.",
      explain: "Po uwolnieniu Sanktuarium nastąpił rok względnego spokoju w posiadłości Miload, zanim przyszło zaproszenie do Priestelli."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Kto zaprosił obóz Emilii oraz wszystkie pozostałe kandydatki do Wodnego Miasta Priestella na początku 3. sezonu?",
      options: ["Anastasia Hoshin", "Priscilla Barielle", "Crusch Karsten", "Felt"],
      answer: 0,
      hint: "List przywiózł osobiście młodszy brat Juliusa, Joshua Juukulius.",
      explain: "Anastasia zaprosiła obóz Emilii pod pretekstem sprzedaży rzadkiego kryształu magicznego dla Pucka."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Co zrobił Regulus Corneas z Emilią na początku ataku Kultu Wiedźmy w Priestelli?",
      options: ["Porwał ją do kościoła, zamierzając poślubić ją jako swoją kolejną żonę", "Zamknął ją w zalanej wieży kontrolnej", "Wymazał jej imię mocą Obżarstwa", "Odesłał ją powozem do stolicy"],
      answer: 0,
      hint: "Zmusił ją do założenia białej sukni ślubnej i nazywał swoją „żoną numer 79”.",
      explain: "Regulus uprowadził Emilię w trakcie chaosu w mieście, ale Subaru i Reinhard wtargnęli wprost na jego „ślub”."
    },
    {
      season: 3,
      cat: "plot",
      diff: "easy",
      q: "Który Arcybiskup jako pierwszy zaatakował Subaru na placu z wieżą zegarową na początku 3. sezonu?",
      options: ["Sirius Romanee-Conti (Gniew)", "Regulus Corneas (Chciwość)", "Capella Emerada Lugunica (Pożądanie)", "Roy Alphard (Obżarstwo)"],
      answer: 0,
      hint: "Obandażowana postać walcząca ognistymi łańcuchami.",
      explain: "Sirius wywołała serię brutalnych pętli już w premierowym 90-minutowym odcinku 3. sezonu."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Co zrobiła Capella Emerada Lugunica z Crusch podczas próby odbicia ratusza w Priestelli?",
      options: ["Zainfekowała ją przeklętą smoczą krwią", "Zjadła jej imię i wspomnienia", "Zamieniła ją w muchę", "Zmusiła ją do ataku na Felixa"],
      answer: 0,
      hint: "Czarne żyły pokryły skórę Crusch, wywołując potworne cierpienie.",
      explain: "Capella skaziła Crusch smoczą krwią; skaziła też nogę Subaru, która ku jej zdumieniu sama się zregenerowała."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "W jaki sposób Subaru podniósł na duchu przerażonych mieszkańców Priestelli w 7. odcinku S3?",
      options: ["Wygłosił szczerą przemowę przez miejskie głośniki w wieży transmisyjnej", "Zabił Arcybiskupa przed całym tłumem", "Wypuścił nad miasto magiczną flarę Emilii", "Wezwał armię z całej Luguniki"],
      answer: 0,
      hint: "Zamiast udawać herosa, przyznał, że też jest słaby, ale wszyscy razem dadzą radę.",
      explain: "Przemowa Subaru przez megafony Priestelli przełamała terror wywołany transmisją Capelli i zjednoczyła obrońców."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Jaką niespodziewaną osobę spotkał Garfiel na ulicach Priestelli, co całkowicie rozbiło go emocjonalnie?",
      options: ["Swoją zaginioną matkę (Reshię), która straciła pamięć i założyła nową rodzinę", "Swojego ojca służącego w armii Vollachii", "Wskrzeszoną Elsę Granhiert", "Swoją siostrę uwięzioną przez Kult"],
      answer: 0,
      hint: "Przez lata był przekonany, że jego mama zginęła w lawinie po opuszczeniu Sanktuarium.",
      explain: "Garfiel zobaczył, że jego matka żyje i jest szczęśliwa z nowym mężem i dziećmi — i choć go nie poznała, postanowił chronić jej spokój."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Która trójka bohaterów połączyła siły w kościele w Priestelli, żeby pokonać Regulusa Corneasa?",
      options: ["Subaru, Emilia oraz Reinhard van Astrea", "Subaru, Julius oraz Garfiel", "Reinhard, Priscilla oraz Wilhelm", "Emilia, Beatrice oraz Otto"],
      answer: 0,
      hint: "Każde z nich miało kluczową rolę: dedukcję, zneutralizowanie żon i siłę fizyczną.",
      explain: "Subaru rozgryzł zagadkę Serca Lwa, Emilia zatrzymała transfer mocy przez żony, a Reinhard ostatecznie wyeliminował Regulusa."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Z jakim potężnym wskrzeszonym wojownikiem Garfiel stoczył swój najcięższy pojedynek w Priestelli?",
      options: ["Z Ośmioramiennym Kurganem", "Z Regulusem Corneasem", "Z Pierwszym Świętym Miecza", "Z Leyem Batenkaitosem"],
      answer: 0,
      hint: "Legendarny bohater z Imperium Vollachii, słynący z walki czterema parami rąk.",
      explain: "Brutalny pojedynek z Kurganem pozwolił Garfielowi przełamać strach z dawnej walki z Elsą."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Jak bardka Liliana pomogła Priscilli w starciu z Sirius?",
      options: ["Jej pieśń i Błogosławieństwo rozbiły wpływ mocy Gniewu na okoliczny tłum", "Przecięła ogniste łańcuchy Sirius", "Otworzyła śluzy i zalała wieżę", "Rzuciła zaklęcie leczące na Priscillę"],
      answer: 0,
      hint: "Trafiła w emocje słuchaczy silniej niż pranie mózgu Sirius.",
      explain: "Śpiew Liliany zagłuszył synchronizację emocji Sirius, odcinając ją od „żywych tarcz” z tłumu."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Kto zadał ostateczny cios wskrzeszonej Theresii van Astrea podczas bitwy o Priestellę?",
      options: ["Reinhard van Astrea", "Wilhelm van Astrea", "Heinkel Astrea", "Julius Juukulius"],
      answer: 0,
      hint: "Sprawiło to, że Wilhelm długo nie mógł spojrzeć wnukowi w oczy.",
      explain: "Reinhard pokonał wskrzeszoną babcię, kończąc jej bolesny powrót, choć pogłębiło to rozłam w rodzinie Astrea."
    },
    {
      season: 3,
      cat: "plot",
      diff: "medium",
      q: "Jakim szokującym zwrotem akcji zakończył się finał 3. sezonu (S3E16)?",
      options: ["Obżarstwo zjadło imię Juliusa — poza Subaru niemal nikt go już nie pamiętał", "Regulus zdołał uciec z Priestelli", "Emilia straciła wspomnienia z całego roku", "Reinhard został uwięziony w kanale"],
      answer: 0,
      hint: "Julius podzielił w tym momencie gorzki los zapomnianej Rem.",
      explain: "Roy Alphard pożarł imię Juliusa Juukuliusa, co zmotywowało drużynę do wyprawy po lekarstwo po zakończeniu bitwy."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób Emilia i Subaru wyłączyli ochronę „Małego Królestwa” Regulusa, nie zabijając żadnej z jego uwięzionych żon?",
      options: ["Emilia tymczasowo zamroziła żony w lodzie (zatrzymując ich serca w stazie), po czym Subaru namierzył ostatnią więź w samej Emilii", "Beatrice przeniosła wszystkie żony do innego wymiaru", "Reinhard przeciął niewidzialne nici łączące Regulusa z żonami", "Żony same zrzuciły swoje obrączki ślubne"],
      answer: 0,
      hint: "Pomysł ten wymagał ogromnej precyzji Emilii, by żadna z kobiet nie zginęła.",
      explain: "Tymczasowe zatrzymanie funkcji życiowych żon w lodzie odcięło serce Regulusa, a ostatnią „żoną” okazała się sama Emilia."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Co ostatecznie zabiło Regulusa Corneasa po tym, jak stracił ochronę swojej mocy w S3E12?",
      options: ["Reinhard wbił go głęboko pod ziemię do zalanego kanału, gdzie Regulus utonął i roztrzaskał się bez mocy", "Emilia zamroziła go w bloku lodu na placu", "Subaru udusił go Niewidzialną Ręką", "Jego żony rzuciły się na niego ze sztyletami"],
      answer: 0,
      hint: "Próbował desperacko użyć resztek mocy, kopiąc tunel pod miastem, aż natrafił na wodę.",
      explain: "Gdy skończyła mu się wytrzymałość na zatrzymanie własnego serca, Regulus skończył w błocie i wodzie pod ziemią."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Który bohater stracił ramię w zaciętym starciu z braćmi Obżarstwa (Royem Alphardem) w Priestelli?",
      options: ["Ricardo Welkin (dowódca Żelaznego Kła)", "Wilhelm van Astrea", "Garfiel Tinsel", "Otto Suwen"],
      answer: 0,
      hint: "Walczył u boku Juliusa, próbując osłonić swoją panią Anastazję.",
      explain: "Ricardo przyjął potężny cios Roya Alpharda, tracąc prawą rękę podczas obrony sojuszników."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego Heinkel Astrea (ojciec Reinharda) przerwał na moment naradę i zagroził Felt w 3. sezonie?",
      options: ["Chciał powstrzymać Reinharda przed odejściem i ugrać wsparcie Priscilli, kierując się strachem i dawną urazą rodzinną", "Został opętany przez moc Gniewu Sirius", "Był potajemnie członkiem Kultu Wiedźmy", "Chciał przejąć Smoczy Miecz Reid dla siebie"],
      answer: 0,
      hint: "Jako zastępca dowódcy rycerzy służył Priscilli, bo potrzebował jej wpływów w walce o swoją chorą żonę.",
      explain: "Rozgoryczony Heinkel wykorzystał słabość Reinharda wobec rozkazów, pogłębiając rodzinny dramat rodu Astrea."
    },
    {
      season: 3,
      cat: "plot",
      diff: "hard",
      q: "Dlaczego w S3E05–06 noga Subaru skażona smoczą krwią Capelli w tajemniczy sposób się zregenerowała, podczas gdy Crusch wciąż cierpiała?",
      options: ["Czarna smocza krew w ciele Subaru połączyła się z jego Czynnikami Wiedźmy i sama go zagoiła", "Felix uleczył Subaru potajemnym eliksirem z Kararagi", "Puck wyszedł na chwilę z kryształu i oczyścił ranę", "Capella pomyliła fiolki i użyła zwykłej krwi"],
      answer: 0,
      hint: "Ciemne żyły nie zniknęły z jego nogi, ale ból ustąpił, a rana zamknęła się sama.",
      explain: "Organizm Subaru (nasycony Czynnikami Wiedźm) wykazał szokującą odporność na klątwę smoczej krwi Capelli."
    },

    // =======================================================================
    // SEZON 3 — CYTATY (9)
    // =======================================================================
    {
      season: 3,
      cat: "quote",
      diff: "easy",
      quote: "„Naruszasz moje prawa! Jak śmiesz wtrącać się w życie tak skromnego, spełnionego człowieka jak ja?!”",
      q: "Który Arcybiskup słynie z niekończących się, obłudnych monologów o „swoich prawach”?",
      options: ["Regulus Corneas (Chciwość)", "Sirius Romanee-Conti (Gniew)", "Petelgeuse Romanee-Conti (Lenistwo)", "Ley Batenkaitos (Obżarstwo)"],
      answer: 0,
      hint: "W 3. sezonie chciał zmusić Emilię do zostania jego „żoną numer 79”.",
      explain: "Regulus Corneas uważał się za wzór spokoju i pokory, jednocześnie wpadając w morderczą furię z najbłahszego powodu."
    },
    {
      season: 3,
      cat: "quote",
      diff: "easy",
      quote: "„Wszystkie śliczne kawałki mięsa powinny kochać wyłącznie mnie!”",
      q: "Której Arcybiskupce z 3. sezonu pasuje taka makabryczna obsesja na punkcie miłości i wyglądu?",
      options: ["Capelli Emeradzie Lugunice (Pożądanie)", "Sirius Romanee-Conti (Gniew)", "Pandorze (Próżność)", "Carmilli (Pożądanie)"],
      answer: 0,
      hint: "Potrafi zmieniać własne ciało i ciała ofiar w potwory oraz muchy.",
      explain: "Capella gardziła powierzchownością ludzi, zamieniając ofiary w odrażające stworzenia, by „udowodnić”, że miłość zależy od wyglądu."
    },
    {
      season: 3,
      cat: "quote",
      diff: "easy",
      quote: "„Nie jestem bohaterem. Jestem tylko zwykłym gościem — ale razem damy radę to przetrwać!”",
      q: "W jakim kluczowym momencie 3. sezonu Subaru wypowiedział słowa o takim wydźwięku?",
      options: ["Podczas transmisji przez megafony do wszystkich mieszkańców Priestelli", "Podczas ślubu Regulusa i Emilii", "W rozmowie z Reinhardem po walce z Sirius", "W trakcie narady z Priscillą"],
      answer: 0,
      hint: "Odcinek 7. trzeciego sezonu.",
      explain: "Szczera przemowa Subaru przez głośniki miejskie uleczyła panikę mieszkańców skuteczniej niż puste przechwałki."
    },
    {
      season: 3,
      cat: "quote",
      diff: "easy",
      quote: "„Dlaczego… dlaczego nikt nie pamięta mojego imienia? Nawet mój własny brat i pani Anastazja…”",
      q: "Kogo dotyczy ta bolesna scena z samego końca 3. sezonu?",
      options: ["Juliusa Juukuliusa", "Garfiela Tinsela", "Otto Suwena", "Aldebarana (Al-a)"],
      answer: 0,
      hint: "Tylko Subaru rozpoznał go bez wahania po bitwie o Priestellę.",
      explain: "Po starciu z Obżarstwem imię Juliusa zniknęło z pamięci świata, zrywając jego więzi z innymi."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Czy na moim własnym ślubie nie zasługuję na odrobinę ciszy i szacunku?!”",
      q: "Kto wybuchł tym absurdalnym oburzeniem, kiedy Subaru i Reinhard wpadli do kościoła w Priestelli?",
      options: ["Regulus Corneas", "Heinkel Astrea", "Ley Batenkaitos", "Aldebaran"],
      answer: 0,
      hint: "Niewiele wcześniej próbował zmusić Emilię do przysięgi małżeńskiej.",
      explain: "Regulus natychmiast przeszedł od uprzejmego pana młodego do wściekłego tyrana, gdy tylko przerwano mu ceremonię."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Świat sprzyja wyłącznie słońcu — marny cień gniewu nigdy nie przyćmi mojego blasku!”",
      q: "Która z kandydatek na królową walczyła z Sirius z taką arogancją i pewnością siebie?",
      options: ["Priscilla Barielle", "Crusch Karsten", "Anastasia Hoshin", "Felt"],
      answer: 0,
      hint: "Dzierżyła w dłoni płonący, szkarłatny Miecz Yang.",
      explain: "Priscilla z pełną nonszalancją stawiła czoła Arcybiskupce Gniewu, odrzucając jej manipulację emocjami."
    },
    {
      season: 3,
      cat: "quote",
      diff: "medium",
      quote: "„Jestem Garfiel Tinsel — najwspanialsza tarcza w całym obozie Emilii!”",
      q: "Przeciwko któremu potężnemu przeciwnikowi Garfiel wykrzyczał swoją dumę w 3. sezonie?",
      options: ["Przeciwko Ośmioramiennemu Kurganowi", "Przeciwko Regulusowi Corneasowi", "Przeciwko Capelli Emeradzie Lugunice", "Przeciwko Sirius Romanee-Conti"],
      answer: 0,
      hint: "W tej walce przełamał swoje zwątpienie po spotkaniu z matką i wspomnieniu Elsy.",
      explain: "Starcie z Kurganem było chrztem bojowym, w którym Garfiel potwierdził, że naprawdę dorósł do miana „wspaniałego”."
    },
    {
      season: 3,
      cat: "quote",
      diff: "hard",
      quote: "„Nie byłam żadną panią Miecza… Byłam tylko zwykłą kobietą, która kochała kwiaty i swojego męża.”",
      q: "Kogo pożegnali Wilhelm i Reinhard w jednej z najbardziej wzruszających scen 3. sezonu (S3E14)?",
      options: ["Wskrzeszoną Theresię van Astrea", "Crusch Karsten", "Reshię (matkę Garfiela)", "Królową Luguniki"],
      answer: 0,
      hint: "W ostatnich sekundach przed rozpadnięciem się marionetki odzyskała na chwilę swój dawny uśmiech.",
      explain: "W chwili odejścia Theresia przypomniała Wilhelmowi o ich prawdziwej miłości — zanim rozpadła się w proch."
    },
    {
      season: 3,
      cat: "quote",
      diff: "hard",
      quote: "„Ja nie nadaję się na bohatera, bracie — tę robotę zostawiam tobie.”",
      q: "Który rycerz w hełmie powiedział to Subaru w Priestelli tuż przed jego przemową do miasta?",
      options: ["Aldebaran (Al)", "Julius Juukulius", "Reinhard van Astrea", "Wilhelm van Astrea"],
      answer: 0,
      hint: "Brakuje mu lewej ręki i służy w obozie Priscilli Barielle.",
      explain: "Al popchnął wątpiącego w siebie Subaru do wygłoszenia przemowy, samemu pozostając w cieniu."
    },

    // =======================================================================
    // SEZON 3 — LORE & MAGIA (14)
    // =======================================================================
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Jakim miastem jest Priestella — główna arena wydarzeń 3. sezonu?",
      options: ["Wodnym Miastem Śluz zbudowanym na sztucznym jeziorze z czterema wieżami kontrolnymi", "Górską fortecą na granicy z Vollachią", "Podziemnym miastem krasnoludów i elfów", "Stolicą kupiecką państwa Kararagi"],
      answer: 0,
      hint: "Jej śluzy można otworzyć, by zalać niżej położone dzielnice.",
      explain: "Priestella słynie z kanałów i potężnych śluz regulujących poziom wody — co Kult bezwzględnie wykorzystał."
    },
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Ile grzechów (frakcji Arcybiskupów Kultu Wiedźmy) zaatakowało jednocześnie Priestellę w 3. sezonie?",
      options: ["4 grzechy (Gniew, Chciwość, Pożądanie i Obżarstwo — łącznie 5 Arcybiskupów)", "Tylko 2 grzechy (Gniew i Chciwość)", "Wszystkie 7 grzechów głównych naraz", "3 grzechy (Lenistwo, Pycha i Zazdrość)"],
      answer: 0,
      hint: "Obżarstwo było reprezentowane jednocześnie przez dwóch braci — Leya i Roya.",
      explain: "Na miasto uderzyli Sirius (Gniew), Regulus (Chciwość), Capella (Pożądanie) oraz Ley i Roy (Obżarstwo)."
    },
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Na jakim instrumencie gra słynna pieśniarka z Priestelli, Liliana Masquerade?",
      options: ["Na ryulirze (instrumencie strunowym przypominającym lutnię)", "Na magicznym flecie z kości", "Na wielkim bębnie wojennym", "Na harfie z kryształu"],
      answer: 0,
      hint: "Zawsze nosi ten instrument ze sobą, śpiewając pieśni na placach miasta.",
      explain: "Ryulira Liliany w połączeniu z jej Błogosławieństwem rozbiła mentalną kontrolę Sirius nad mieszkańcami."
    },
    {
      season: 3,
      cat: "lore",
      diff: "easy",
      q: "Jakim legendarnym tytułem szczyciła się Theresia van Astrea, zanim przeszedł on na jej wnuka Reinharda?",
      options: ["Święta Miecza (Sword Saint)", "Demon Miecza (Sword Demon)", "Strażniczka Smoka", "Królowa Ostrzy"],
      answer: 0,
      hint: "To Błogosławieństwo dziedziczone w rodzie Astrea — jej odebranie w trakcie bitwy z Wielorybem kosztowało ją życie.",
      explain: "Błogosławieństwo Świętego Miecza przeszło z Theresii prosto na pięcioletniego Reinharda podczas wyprawy na Wieloryba."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "W czym dokładnie tkwił sekret „nieśmiertelności” Regulusa Corneasa (Serce Lwa)?",
      options: ["Ukrywał swoje zatrzymane serce w sercach swoich żon, pozostając poza biegiem czasu", "Regenerował rany wodą z kanałów Priestelli", "Kradł Błogosławieństwa przeciwnikom", "Miał ukryty kryształ duszy w wieży kontrolnej"],
      answer: 0,
      hint: "Subaru rozgryzł tę zagadkę dzięki swojej wiedzy o gwiazdozbiorze Lwa i gwieździe Regulus.",
      explain: "Dopóki żony z jego „Małego Królestwa” były blisko, mógł przenosić na nie bicie swojego serca i ignorować wszelkie obrażenia."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Jak działa Authority Gniewu, którą posługuje się Sirius Romanee-Conti?",
      options: ["Łączy i dzieli emocje, ból oraz rany między wszystkimi osobami w jej zasięgu", "Spala wszystko wokół czarnym ogniem bez limitu", "Zmusza wrogów do natychmiastowego snu", "Odbija każdy fizyczny cios w stronę atakującego"],
      answer: 0,
      hint: "Dlatego nawet Reinhard, zabijając ją na placu, nieumyślnie zabił wszystkich gapiów.",
      explain: "Synchronizacja zmysłów i obrażeń sprawiała, że atak na Sirius krzywdził jednocześnie cały zgromadzony tłum."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Jaką zdolnością wyróżnia się Capella Emerada Lugunica (Arcybiskupka Pożądania)?",
      options: ["Dowolnym zmienianiem własnej postaci oraz przemienianiem ciał innych istot", "Tworzeniem niezniszczalnych barier z kryształu", "Odbieraniem wspomnień jednym dotykiem", "Kontrolowaniem Mabeastów z całej krainy"],
      answer: 0,
      hint: "W ratuszu zamieniła się nawet w gigantycznego czarnego smoka.",
      explain: "Authority Pożądania pozwala Capelli na natychmiastową metamorfozę własnego ciała i brutalną mutację jej ofiar."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "W jaki sposób Subaru używał w 3. sezonie swojej nowej broni — bicza?",
      options: ["Do manewrowania, chwytania obiektów i odwracania uwagi, łącząc to z parkourem", "Jako magicznej różdżki rzucającej ogniste zaklęcia", "Do przecinania zbroi jednym ciosem", "Wyłącznie do sterowania Patrasche"],
      answer: 0,
      hint: "Trenował go przez cały rok przerwy między 2. a 3. sezonem.",
      explain: "W rocznym przeskoku po S2 Subaru ostro trenował akrobatykę i posługiwanie się biczem, by być bardziej mobilny w walce."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Jaką potężną bronią magiczną posługuje się Priscilla Barielle w walce z Sirius w Priestelli?",
      options: ["Płonącym Szkarłatnym Mieczem Yang (Yang Sword)", "Smoczym Mieczem Reid", "Lodową włócznią Emilii", "Srebrnym wachlarzem żywiołu Yin"],
      answer: 0,
      hint: "Potrafi go zmaterializować wprost z powietrza w towarzystwie oślepiającego blasku ognia.",
      explain: "Szkarłatny Miecz Yang to legendarna broń z Imperium Vollachii, spalająca wyłącznie to, co zechce jej posiadaczka."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "W jaki sposób Reinhard van Astrea natychmiast wrócił do życia po śmiertelnym ciosie Regulusa w 3. sezonie?",
      options: ["Dzięki jednorazowemu Błogosławieństwu Feniksa (a potem poprosił świat o „Kolejne”!)", "Felix uleczył go na odległość przez kanał", "Odbił cios swoim mieczem w ostatniej milisekundzie", "Posiada własną wersję Powrotu przez Śmierć"],
      answer: 0,
      hint: "Nawet Arcybiskup Chciwości był w szoku, widząc go wstającego z ziemi bez zadrapania.",
      explain: "Błogosławieństwo Feniksa jednorazowo wskrzesza Reinharda po śmierci — a świat niemal natychmiast nadaje mu jego kolejną wersję."
    },
    {
      season: 3,
      cat: "lore",
      diff: "medium",
      q: "Jakim Boskim Błogosławieństwem dysponowała Liliana Masquerade, które okazało się idealną kontrą na Sirius?",
      options: ["Błogosławieństwem Telepatii (przekazywania uczuć przez muzykę i śpiew)", "Błogosławieństwem Nieskończonej Many", "Błogosławieństwem Ciszy", "Błogosławieństwem Odporności na Ogień"],
      answer: 0,
      hint: "Jej pieśń zagłuszyła paraliżujące emocje strachu i gniewu w głowach mieszkańców.",
      explain: "Błogosławieństwo Liliany wzmacnia emocjonalny przekaz jej pieśni, rozbijając więź narzucaną przez Sirius."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się dwójka braci dzielących tytuł Arcybiskupa Obżarstwa, z którymi walczono w Priestelli?",
      options: ["Ley Batenkaitos oraz Roy Alphard", "Ley Batenkaitos oraz Regulus Corneas", "Roy Alphard oraz Petelgeuse", "Ley Alphard oraz Kurgan"],
      answer: 0,
      hint: "Ley słynie jako „Smakosz” (Gourmet), a Roy jako „Bizarre Eating” (pożerający wszystko bez wybrzydzania).",
      explain: "Obżarstwo dzielą rodzeństwa: w Priestelli walczyli bracia Ley Batenkaitos i Roy Alphard."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Czyje starożytne szczątki sprzed 400 lat były ukryte pod miastem Priestella i znalazły się na liście czterech żądań Kultu?",
      options: ["Kości Typhon (Wiedźmy Pychy), podtrzymujące magiczną zaporę wodną miasta", "Serce Satelli (Wiedźmy Zazdrości)", "Ciało Echidny z Sanktuarium", "Łuski Boskiego Smoka Volcaniki"],
      answer: 0,
      hint: "Właśnie z tego powodu ich usunięcie groziło całkowitym zalaniem miasta.",
      explain: "Szczątki Typhon zostały zatopione pod Priestellą po jej śmierci i stanowiły jeden z celów ataku Kultu Wiedźmy."
    },
    {
      season: 3,
      cat: "lore",
      diff: "hard",
      q: "Czym w rzeczywistości okazał się biały lisi szalik Anastazji Hoshin pod koniec 3. sezonu?",
      options: ["Świadomym sztucznym duchem o imieniu Echidna (zwanym przez fanów „Scarfdoną”)", "Uwięzionym Wielkim Duchem Wiatru", "Zaczarowaną kopią Pucka z Kararagi", "Przebranym Mabeastem wysłanym przez Meili"],
      answer: 0,
      hint: "Ma takie samo imię jak Wiedźma Chciwości, która stworzyła go 400 lat temu!",
      explain: "Sztuczny duch Echidna (szalik Anastazji) przejął kontrolę nad jej ciałem po wyczerpaniu w Priestelli i skierował drużynę dalej."
    },

    // =======================================================================
    // SEZON 4 — FABUŁA (14)
    // =======================================================================
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Jaki był główny cel niebezpiecznej wyprawy drużyny Subaru do Wieży Plejad w 4. sezonie?",
      options: ["Znalezienie Mędrca i sposobu na uratowanie ofiar Obżarstwa (m.in. Rem, Crusch i Juliusa)", "Odnalezienie zaginionej korony królestwa", "Zniszczenie ostatniej siedziby Kultu Wiedźmy", "Uwolnienie Pucka z kryształu"],
      answer: 0,
      hint: "Informacja o Wieży i Mędrcu była ostatnią nadzieją po pyrrusowym zwycięstwie w Priestelli.",
      explain: "Drużyna ruszyła do Wieży Obserwacyjnej Plejad w nadziei, że legendarny Mędrzec zna lekarstwo na skutki mocy Obżarstwa."
    },
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Kto poprowadził wyprawę przez pustynię do Wieży Plejad po bitwie o Priestellę?",
      options: ["„Anastazja” (w rzeczywistości duch z jej szalika — Echidna / Scarfdona)", "Roswaal L. Mathers", "Reinhard van Astrea", "Priscilla Barielle"],
      answer: 0,
      hint: "Prawdziwa Anastazja zapadła w letarg po wyczerpaniu, więc jej ciałem kierował sztuczny duch.",
      explain: "Scarfdona (duch z białego lisiego szalika) wiedziała o Wieży Plejad i zwerbowała obóz Emilii do ekspedycji."
    },
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Co drużyna zrobiła ze śpiącą Rem na czas wyprawy do Wieży Plejad?",
      options: ["Zabrali jej uśpione ciało ze sobą w powozie aż do samej Wieży", "Zostawili ją pod opieką Crusch w stolicy", "Ukryli ją w Zakazanej Bibliotece", "Zostawili ją w wiosce Arlam z Petrą"],
      answer: 0,
      hint: "Subaru chciał mieć ją pod ręką na wypadek, gdyby od razu znaleźli lekarstwo na Obżarstwo.",
      explain: "Śpiąca Rem towarzyszyła im w całej wyprawie przez Wydmy Augria i przebywała w komnacie Wieży Plejad."
    },
    {
      season: 4,
      cat: "plot",
      diff: "easy",
      q: "Jak strażniczka Wieży Plejad, Shaula, „przywitała” drużynę Subaru na Wydmach Augria?",
      options: ["Zaczęła strzelać do nich z ogromnej odległości śmiertelnymi promieniami ze szczytu wieży", "Zasypała wejście do wieży lawiną piasku", "Wysłała na nich tysiąc Wielkich Królików", "Zaproponowała im herbatę na pustyni"],
      answer: 0,
      hint: "W jednej z pierwszych pętli snajperski strzał natychmiast zabił Subaru.",
      explain: "Shaula traktowała każdego intruza na wydmach jak cel snajperski — aż rozpoznała w Subaru swojego „Mistrza”."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Kto rozwiązał zagadkę z nazwami gwiazd na Pierwszej Próbie Wieży Plejad?",
      options: ["Subaru Natsuki (dzięki swojej wiedzy o ziemskiej astronomii i gromadzie Plejad)", "Beatrice przy pomocy dawnych ksiąg Echidny", "Julius Juukulius", "Scarfdona (duch Anastazji)"],
      answer: 0,
      hint: "Zagadka dotyczyła gwiazd, których japońską nazwą jest dosłownie imię głównego bohatera!",
      explain: "Tylko ktoś znający ziemskie nazwy gwiazd Plejad mógł rozwiązać zagadkę zostawioną przez Mędrca Flügela."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Jaki dramatyczny zwrot akcji dotknął Subaru w 7. odcinku 4. sezonu?",
      options: ["Stracił wszystkie wspomnienia z tego świata i myślał, że właśnie wyszedł ze sklepu w Japonii", "Został zamieniony ciałami z Juliusem", "Utracił zdolność Powrotu przez Śmierć", "Został uwięziony w pułapce czasowej na pustyni"],
      answer: 0,
      hint: "Przez amnezję przestał ufać nawet Emilii, Beatrice i przyjaciołom z wieży.",
      explain: "Utrata wspomnień sprawiła, że „nowy” Subaru musiał przeżyć przerażające pętle w wieży bez wiedzy o swoich relacjach."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Kto okazał się odpowiedzialny za tajemnicze morderstwo i spisek w mrocznych korytarzach Wieży Plejad (S4E10)?",
      options: ["Opętana/zmanipulowana Meili (oraz ingerencja Obżarstwa)", "Shaula w trybie skorpiona", "Julius zazdrosny o swoje imię", "Anastazja współpracująca z Kultem"],
      answer: 0,
      hint: "Odcinek nosi złowieszczy tytuł „Murder Becomes a Habit”.",
      explain: "Amnezja Subaru, manipulacja Louis Arneb i śmiertelny incydent z Meili zamieniły wieżę w psychologiczny thriller."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Kogo amnezyjny Subaru spotkał w białym Korytarzu Wspomnień, odkrywając źródło swojej utraty pamięci?",
      options: ["Louis Arneb — trzecią, najmłodszą z rodzeństwa Arcybiskupów Obżarstwa", "Satellę w jej ludzkiej postaci", "Mędrca Flügela", "Echidnę (Omegę)"],
      answer: 0,
      hint: "Dziewczynka o długich blond włosach, która zafascynowała się tym, jak niesamowite życie miał Subaru.",
      explain: "Louis Arneb zjadła wspomnienia Subaru i podzieliła swój Czynnik, chcąc osobiście przeżyć jego życie — aż przeżyła koszmar jego śmierci."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Co przeżył Julius podczas Drugiej Próby Wieży Plejad w starciu z Reidem Astreą?",
      options: ["Został najpierw upokorzony, ale potem przebudził swoją siłę i w rewanżu pokonał Pierwszego Świętego Miecza", "Zrezygnował z bycia rycerzem i opuścił wieżę", "Został uratowany przez nagłe przybycie Reinharda", "Użył Księgi Umarłych, by skopiować styl walki Reida"],
      answer: 0,
      hint: "Odcinek 17. nosi tytuł „Good Loser”.",
      explain: "Przezwyciężając kryzys po utracie imienia, Julius przekroczył własne ograniczenia i pokonał projekcję Reida."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Z jakim Arcybiskupem stoczyła swój spektakularny pojedynek Ram w 18. odcinku 4. sezonu?",
      options: ["Z Leyem Batenkaitosem (Obżarstwo)", "Z Regulusem Corneasem", "Z Capellą Emeradą Lugunicą", "Z Sirius Romanee-Conti"],
      answer: 0,
      hint: "Odcinek nazywa się po prostu „Ram” i pokazuje ją walczącą o siostrę bez dawnych hamulców.",
      explain: "Dzięki więzi Cor Leonis Subaru, Ram mogła uwolnić ogromną część swojego dawnego potencjału i pokonała Leya."
    },
    {
      season: 4,
      cat: "plot",
      diff: "medium",
      q: "Kogo Emilia musiała przekonać podczas ostatniej próby na szczycie Wieży Plejad w finale S4?",
      options: ["Boskiego Smoka Volcanicę", "Pierwszego Świętego Miecza Reida", "Wiedźmę Chciwości Echidnę", "Mędrca Flügela"],
      answer: 0,
      hint: "To legendarny smok, który 400 lat temu zawarł pakt z królestwem Luguniki.",
      explain: "Emilia stanęła przed śpiącym Boskim Smokiem Volcanicą na szczycie wieży, zdając egzamin i przejmując kontrolę nad Wieżą Plejad."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "Jak dokładnie wyglądały trzy kolejne Próby w Wieży Obserwacyjnej Plejad?",
      options: ["1. Zagadka gwiazd, 2. Pojedynek z Reidem Astreą, 3. Starcie / egzamin przed Boskim Smokiem Volcanicą", "1. Próba przeszłości, 2. Próba teraźniejszości, 3. Próba przyszłości", "1. Pokonanie Shauli, 2. Odczytanie Księgi Umarłych, 3. Walka z Obżarstwem", "1. Przejście przez pustynię, 2. Pokonanie Mabeastów, 3. Otwarcie pieczęci Satelli"],
      answer: 0,
      hint: "Pierwsza sprawdzała umysł, druga kunszt walki, a trzecia siłę i determinację przed samym Smokiem.",
      explain: "Zaliczenie wszystkich trzech pięter Wieży pozwoliło drużynie przejąć kontrolę nad zasadami Wieży Plejad."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "W jaki sposób amnezyjny Subaru i „dawny Natsuki Subaru” ostatecznie połączyli się ponownie w 16. odcinku 4. sezonu?",
      options: ["Po przeczytaniu własnych Ksiąg Umarłych i wsparciu przyjaciół zaakceptował swoje słabości, jednocząc obie wersje siebie", "Beatrice użyła zaklęcia pamięci, by cofnąć klątwę Obżarstwa", "Volcanica przywrócił mu wspomnienia swoim oddechem", "Zabił Louis Arneb w walce fizycznej na szczycie wieży"],
      answer: 0,
      hint: "Kluczowy moment odcinka „Natsuki Subaru” — zjednoczenie wspomnień w Korytarzu.",
      explain: "Zamiast zazdrościć „tamtemu Subaru”, amnezyjny Subaru zrozumiał jego cierpienie i połączył się z nim w jedną osobę."
    },
    {
      season: 4,
      cat: "plot",
      diff: "hard",
      q: "Co stało się ze strażniczką Shaulą po tym, jak Emilia zdała finałową próbę na szczycie Wieży Plejad?",
      options: ["Po wygaśnięciu zasad wieży jej ludzka postać rozpadła się, a ona zmieniła się w małego skorpiona", "Opuściła wieżę i dołączyła jako rycerz do obozu Emilii", "Zapadła w 400-letni sen na szczycie wieży obok Volcaniki", "Przeniosła swoją duszę do ciała Louis Arneb"],
      answer: 0,
      hint: "Jedno z najbardziej słodko-gorzkich pożegnań w finale 4. sezonu.",
      explain: "Shaula była magicznym bytem związanym z zasadami Wieży — po przejęciu Wieży przez Emilię pożegnała „Mistrza” i stała się malutkim skorpionem."
    },

    // =======================================================================
    // SEZON 4 — CYTATY (6)
    // =======================================================================
    {
      season: 4,
      cat: "quote",
      diff: "easy",
      quote: "„Mistrzu! Czekałam na ciebie czterysta lat, Mistrzu!”",
      q: "Kto bez cienia wątpliwości zwraca się tak do zdezorientowanego Subaru w Wieży Plejad?",
      options: ["Shaula", "Beatrice", "Louis Arneb", "Emilia"],
      answer: 0,
      hint: "Natychmiast rzuciła mu się na szyję, mimo że wcześniej próbowała go ustrzelić z wieży.",
      explain: "Shaula była święcie przekonana, że Subaru to jej zaginiony sprzed 400 lat Mistrz — głównie przez jego zapach Wiedźmy."
    },
    {
      season: 4,
      cat: "quote",
      diff: "easy",
      quote: "„Mistrzu, nie obchodzi mnie, czy coś pamiętasz — jeśli każesz mi spalić świat, zrobię to z uśmiechem!”",
      q: "Która postać z 4. sezonu okazuje Subaru aż tak ślepe, bezgraniczne oddanie?",
      options: ["Shaula", "Meili Portroute", "Ram", "Beatrice"],
      answer: 0,
      hint: "Przez cztery stulecia samotnie pilnowała Wieży Obserwacyjnej Plejad.",
      explain: "Shaula była gotowa wykonać każdy rozkaz Subaru, bo widziała w nim swojego stwórcę, Mędrca Flügela."
    },
    {
      season: 4,
      cat: "quote",
      diff: "medium",
      quote: "„Kim ty właściwie jesteś, Natsuki Subaru?!”",
      q: "Kto zadał to dramatyczne pytanie po przebudzeniu się bez pamięci w Wieży Plejad?",
      options: ["Sam Subaru z amnezją — pytając o „poprzedniego siebie”", "Julius po utracie imienia", "Reid Astrea podczas Drugiej Próby", "Emilia po przeczytaniu Księgi Umarłych"],
      answer: 0,
      hint: "Odcinek 8. czwartego sezonu nosi tytuł „Who Are You?”.",
      explain: "Pozbawiony wspomnień Subaru czuł się przytłoczony legendą i zaufaniem, jakim wszyscy darzyli „Natsuki Subaru”."
    },
    {
      season: 4,
      cat: "quote",
      diff: "medium",
      quote: "„Zabiłeś mnie… a potem przeżyłem to znowu i znowu! Jak ty możesz z czymś takim żyć?!”",
      q: "Który przeciwnik w 4. sezonie całkowicie załamał się po osobistym doświadczeniu Powrotu przez Śmierć?",
      options: ["Louis Arneb (Obżarstwo)", "Ley Batenkaitos", "Reid Astrea", "Meili Portroute"],
      answer: 0,
      hint: "Młodsza siostra z Korytarza Wspomnień, która zapragnęła przeżyć życie Subaru.",
      explain: "Gdy Louis Arneb doświadczyła choć ułamka cierpienia pętli śmierci Subaru, jej umysł nie wytrzymał tego koszmaru."
    },
    {
      season: 4,
      cat: "quote",
      diff: "medium",
      quote: "„Myślisz, że zwykły gówniarz z mieczem mnie draśnie? Pokażę ci, czym jest prawdziwy Niebiański Miecz!”",
      q: "Do której brutalnie aroganckiej postaci z Drugiej Próby pasuje ten ton?",
      options: ["Reida Astrea (Pierwszego Świętego Miecza)", "Wilhelma van Astrea", "Kurgana", "Leya Batenkaitosa"],
      answer: 0,
      hint: "Potrafił walczyć z Juliusem zwykłymi drewnianymi pałeczkami.",
      explain: "W przeciwieństwie do idealistycznych legend, prawdziwy Reid Astrea był wulgarnym, ale niewyobrażalnie potężnym geniuszem miecza."
    },
    {
      season: 4,
      cat: "quote",
      diff: "hard",
      quote: "„Jestem Natsuki Subaru — słaby, żałosny chłopak, ale nigdy nie przestanę walczyć o tych, których kocham!”",
      q: "W którym przełomowym odcinku 4. sezonu Subaru odzyskał pełną tożsamość i wypowiedział te słowa?",
      options: ["W 16. odcinku („Natsuki Subaru”)", "W 1. odcinku na granicy Wydm Augria", "W 7. odcinku tuż przed utratą pamięci", "W 19. odcinku przed Boskim Smokiem"],
      answer: 0,
      hint: "Tytuł odcinka to po prostu pełne imię i nazwisko głównego bohatera.",
      explain: "Odcinek „Natsuki Subaru” zjednoczył amnezyjnego i dawnego Subaru w absolutnym szczycie rozwoju postaci."
    },

    // =======================================================================
    // SEZON 4 — LORE & MAGIA (10)
    // =======================================================================
    {
      season: 4,
      cat: "lore",
      diff: "easy",
      q: "W jakiego kolosalnego potwora przemienia się Shaula, gdy ktoś złamie zasady Wieży Obserwacyjnej Plejad?",
      options: ["W gigantycznego Karmazynowego Skorpiona", "W czarnego smoka z lodu", "W gigantycznego pająka pustyni", "W stado Wielkich Królików"],
      answer: 0,
      hint: "To jej forma bojowa strażniczki, aktywowana automatycznie po złamaniu regulaminu Wieży.",
      explain: "Po naruszeniu zasad Wieży Plejad Shaula traci ludzką świadomość i zamienia się w zabójczego Karmazynowego Skorpiona."
    },
    {
      season: 4,
      cat: "lore",
      diff: "easy",
      q: "Jak nazywa się legendarny Mędrzec sprzed 400 lat, który wzniósł Wieżę Obserwacyjną Plejad i stworzył Shaulę?",
      options: ["Flügel", "Hoshin", "Reid", "Volcanica"],
      answer: 0,
      hint: "Zasadził też słynne gigantyczne drzewo znane z bitwy z Białym Wielorybem w 1. sezonie.",
      explain: "Mędrzec Flügel był jedną z kluczowych postaci sprzed 400 lat, owianą tajemniczym związkiem z Japonią i Subaru."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Co niezwykłego kryje się na półkach biblioteki Taygeta w Wieży Obserwacyjnej Plejad?",
      options: ["Księgi Umarłych zawierające pełne wspomnienia życia zmarłych osób", "Wszystkie zaginione Ewangelie Kultu Wiedźmy", "Spis wszystkich Błogosławieństw Reinharda", "Zaklęcia pozwalające wrócić na Ziemię"],
      answer: 0,
      hint: "Każdy tom ma wypisane na okładce imię osoby, która odeszła z tego świata.",
      explain: "Księgi Umarłych w Taygecie zapisują całe życie dusz przechodzących przez Od Lagna — ich przeczytanie pozwala dosłownie przeżyć cudze wspomnienia."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Jaką pustynię pełną zniekształceń czasu i Mabeastów trzeba pokonać, aby dotrzeć do Wieży Plejad?",
      options: ["Wydmy Augria (Augria Sand Dunes)", "Pustynię Kararagi", "Piaski Elior", "Równinę Volcaniki"],
      answer: 0,
      hint: "Tytuł 2. odcinka S4 nawiązuje do „Sand Time” — zjawiska panującego na tej pustyni.",
      explain: "Wydmy Augria chronią Wieżę Plejad barierą czasu i przestrzeni, przez którą niemal nikt przez 400 lat nie zdołał się przebić."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Kto jest strażnikiem Drugiej Próby Wieży Plejad i potrafi ciąć nawet pojęcia oraz magię zwykłymi pałeczkami?",
      options: ["Reid Astrea (Pierwszy Święty Miecza)", "Wilhelm van Astrea", "Hektor (Czarnoksiężnik Melancholii)", "Flügel"],
      answer: 0,
      hint: "Przodek Reinharda o rudych włosach, przepasce na oku i potwornie aroganckim charakterze.",
      explain: "Reid Astrea był Pierwszym Świętym Miecza sprzed 400 lat — jego technika miecza pozwalała ciąć nawet światło i niewidzialne więzi."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Jak nazywa się biała przestrzeń, przez którą przechodzą dusze zmarłych w Re:Zero i w której mieszkała Louis Arneb?",
      options: ["Korytarz Wspomnień (Hall of Memories)", "Zamek Snów (Castle of Dreams)", "Ogród Cieni (Shadow Garden)", "Brama Plejad"],
      answer: 0,
      hint: "Tam zmywane są wspomnienia ze zmarłych dusz przed kolejnym cyklem życia.",
      explain: "Korytarz Wspomnień to rdzeń systemu cyklu dusz w świecie Re:Zero, bezpośrednio powiązany z mocą Obżarstwa."
    },
    {
      season: 4,
      cat: "lore",
      diff: "medium",
      q: "Jaką własną formę Authority Chciwości („Cor Leonis”) przebudził Subaru w 4. sezonie?",
      options: ["Zdolność wyczuwania sojuszników oraz przejmowania na siebie ich bólu i zmęczenia", "Zatrzymywanie czasu własnego ciała jak Regulus", "Tworzenie niewidzialnych tarcz wokół całej drużyny", "Kradzież many od przeciwników w walce"],
      answer: 0,
      hint: "Nazwa pochodzi od łacińskiego określenia gwiazdy Regulus — „Serce Lwa”.",
      explain: "Cor Leonis Subaru jest przeciwieństwem samolubnej mocy Regulusa — zamiast zrzucać ciężar na innych, Subaru bierze ich ból na siebie."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Jak nazywa się „serce świata” i źródło całej many w Re:Zero, które rozdaje Boskie Błogosławieństwa i oczyszcza dusze?",
      options: ["Od Lagna", "Volcanica", "Taygeta", "Cor Leonis"],
      answer: 0,
      hint: "To mechanizm samego świata, nad którym stoją jedynie Czynniki Wiedźm (Authority).",
      explain: "Od Lagna jest fundamentalną siłą i źródłem many w świecie Re:Zero, odpowiedzialną za Błogosławieństwa oraz cykl dusz."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Skąd pochodzą nazwy „Wieży Plejad” oraz jej pięter (Taygeta, Electra, Asterope)?",
      options: ["Od gwiazdozbioru Plejad (którego japońska nazwa to właśnie „Subaru”!) i jego siedmiu gwiazd", "Od imion siedmiu Wiedźm Grzechu sprzed 400 lat", "Od starożytnych królów rodu Lugunica", "Od siedmiu wielkich duchów żywiołów"],
      answer: 0,
      hint: "Nie bez powodu cała Wieża została zaprojektowana tak, by jej zagadkę rozwiązał akurat ktoś z Japonii.",
      explain: "Japońskie słowo „Subaru” oznacza gromadę gwiazd Plejad — to jedna z największych wskazówek łączących Subaru z Mędrcem Flügelem."
    },
    {
      season: 4,
      cat: "lore",
      diff: "hard",
      q: "Która legendarna trójka bohaterów sprzed 400 lat wspólnie zapieczętowała Wiedźmę Zazdrości Satellę?",
      options: ["Mędrzec Flügel, Pierwszy Święty Miecza Reid Astrea oraz Boski Smok Volcanica", "Roswaal A. Mathers, Echidna oraz Hoshin z Pustkowi", "Król Luguniki, Wilhelm van Astrea oraz Puck", "Flügel, Hektor oraz Pandora"],
      answer: 0,
      hint: "Cała trójka przewija się bezpośrednio w historii Wieży Obserwacyjnej Plejad.",
      explain: "Flügel (Mędrzec), Reid Astrea (Święty Miecza) i Volcanica (Boski Smok) to słynna Trójka Bohaterów, która zamknęła pieczęć Satelli."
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

    if (!trigger || !drawer || !backdrop) return;

    if (window.location.protocol !== "file:") {
      if (linkMain && SITE_LINKS.main) linkMain.href = SITE_LINKS.main;
      if (linkRankings && SITE_LINKS.rankings) linkRankings.href = SITE_LINKS.rankings;
      if (linkQuiz && SITE_LINKS.quiz) linkQuiz.href = SITE_LINKS.quiz;
      if (linkCut && SITE_LINKS.cut) linkCut.href = SITE_LINKS.cut;
      if (linkIf && SITE_LINKS.if) linkIf.href = SITE_LINKS.if;
    }

    function setOpen(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
      backdrop.setAttribute("aria-hidden", String(!isOpen));
    }

    [linkMain, linkRankings, linkQuiz, linkCut, linkIf].forEach((link) => {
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
