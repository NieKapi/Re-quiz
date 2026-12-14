/* ==========================================================================
   Re:QUIZ — Test wiedzy Re:Zero (80 pytań tekstowych: Fabuła, Cytaty, Lore)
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
    if: "https://niekapi.github.io/Re-if/"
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
  // BAZA 80 PYTAŃ TEKSTOWYCH (S1: 25, S2: 25, S3: 16, S4: 14)
  // Kategorie: "plot" (Fabuła), "quote" (Cytaty), "lore" (Świat & Magia)
  // =========================================================================
  const QUESTIONS = [
    // =======================================================================
    // SEZON 1 — FABUŁA (10)
    // =======================================================================
    {
      season: 1,
      cat: "plot",
      q: "Jakim fałszywym imieniem przedstawiła się Emilia Subaru przy pierwszym spotkaniu w stolicy?",
      options: ["Satella", "Echidna", "Fortuna", "Minerva"],
      answer: 0,
      hint: "Użyła imienia najbardziej znienawidzonej istoty w całym świecie, żeby go odstraszyć.",
      explain: "Emilia przedstawiła się jako Satella (Wiedźma Zazdrości), bo chciała, by obcy chłopak nie mieszał się w jej sprawy."
    },
    {
      season: 1,
      cat: "plot",
      q: "Ile razy Subaru zginął w pierwszym Arcu (walka o insygnium Emilii), zanim przeżył w magazynie łupów?",
      options: ["3 razy", "1 raz", "2 razy", "5 razy"],
      answer: 0,
      hint: "Pierwszy zgon nastąpił w magazynie z Emilią, drugi w zaułku, a trzeci znów u Elsy.",
      explain: "Subaru umarł 3 razy — dopiero w czwartej pętli na pomoc w magazynie łupów przybył Reinhard."
    },
    {
      season: 1,
      cat: "plot",
      q: "Skąd wzięła się śmiertelna klątwa, przez którą Subaru umierał we śnie w posiadłości Roswaala?",
      options: ["Z ugryzienia małego szczeniaka-Mabeasta w wiosce Arlam", "Z zatrutej herbaty podanej przez Beatrice", "Z zaklęcia rzuconego przez Ram w nocy", "Z uszkodzonego kryształu Pucka"],
      answer: 0,
      hint: "Zdarzyło się to podczas pozornie zwykłej wizyty z Rem w pobliskiej wiosce.",
      explain: "Mały piesek w wiosce Arlam był Mabeastem (Ulgarmem), który nałożył na Subaru klątwę wysysającą manę i życie."
    },
    {
      season: 1,
      cat: "plot",
      q: "Dlaczego Subaru rzucił się z klifu w 7. odcinku 1. sezonu?",
      options: ["Aby cofnąć czas i ocalić Rem oraz wszystkich w posiadłości", "Bo został zepchnięty przez Elsę", "Chciał przetestować zaklęcie lotu Roswaala", "Został zmuszony przez Petelgeuse"],
      answer: 0,
      hint: "Chwilę wcześniej Beatrice chroniła go przed wściekłą Ram obwiniającą go o śmierć siostry.",
      explain: "Subaru świadomie zrestartował pętlę, podejmując decyzję, że nie ucieknie i ocali wszystkich w rezydencji."
    },
    {
      season: 1,
      cat: "plot",
      q: "Który z rycerzy stoczył z Subaru brutalny pojedynek na drewniane miecze po ceremonii Wyboru Królewskiego?",
      options: ["Julius Juukulius", "Reinhard van Astrea", "Wilhelm van Astrea", "Felix Argyle"],
      answer: 0,
      hint: "Należy do obozu Anastazji Hoshin i nosi tytuł „Najdoskonalszego Rycerza”.",
      explain: "Julius dotkliwie pobił Subaru na arenie, w rzeczywistości chroniąc go przed samosądem innych rycerzy zakonu."
    },
    {
      season: 1,
      cat: "plot",
      q: "Kogo Wilhelm van Astrea pomścił, zadając śmiertelny cios Białemu Wielorybowi?",
      options: ["Swoją żonę Theresię van Astrea", "Swojego syna Heinkela", "Swoją panią Crusch Karsten", "Króla Luguniki"],
      answer: 0,
      hint: "Była poprzednią Świętą Miecza i uwielbiała kwiaty.",
      explain: "Theresia zginęła 14 lat wcześniej w nieudanej wyprawie na Białego Wieloryba — Wilhelm czekał na tę zemstę całe lata."
    },
    {
      season: 1,
      cat: "plot",
      q: "W jaki sposób połączone siły Crusch, Anastazji i Subaru unieruchomiły Białego Wieloryba przed finałowym ciosem?",
      options: ["Zwalili na niego gigantyczne Drzewo Flügela", "Zamrozili go zaklęciem Pucka", "Związali go magicznymi łańcuchami", "Zwabili go w przepaść w górach"],
      answer: 0,
      hint: "Subaru wykorzystał ogromny ładunek wybuchowy i celny atak magiczny w pień.",
      explain: "Wielkie Drzewo Flügela przygniotło Wieloryba do ziemi, pozwalając Wilhelmowi dokończyć walkę."
    },
    {
      season: 1,
      cat: "plot",
      q: "Co stało się z Subaru w 23. odcinku 1. sezonu podczas zasadzki Kultu Wiedźmy w lesie?",
      options: ["Petelgeuse opętał jego ciało, a Felix i Julius musieli go zabić", "Został wymazany przez mgłę Białego Wieloryba", "Zamarzł na śmierć po przyzwaniu Pucka", "Zginął od bomby w powozie Emilii"],
      answer: 0,
      hint: "Subaru sam błagał towarzyszy, żeby go powstrzymali, zanim skrzywdzi przyjaciół.",
      explain: "Subaru okazał się kompatybilnym naczyniem dla duszy Petelgeuse, więc poprosił Juliusa i Felixa o miłosierną śmierć."
    },
    {
      season: 1,
      cat: "plot",
      q: "Co było ukryte w powozie ewakuującym Emilię i dzieci z wioski Arlam w finale 1. sezonu?",
      options: ["Stos wybuchowych kamieni ognia podłożonych przez Kult", "Ukryty ostatni Palec Petelgeuse", "Przeklęty szczeniak Mabeasta", "List z groźbą od Roswaala"],
      answer: 0,
      hint: "Subaru musiał rzucić ładunek w paszczę zwłok Białego Wieloryba.",
      explain: "Kult podłożył w powozie ogniste kamienie — Subaru w ostatniej sekundzie wyrzucił je z pomocą Patrasche."
    },
    {
      season: 1,
      cat: "plot",
      q: "Dlaczego w 16. odcinku S1 żadna z kandydatek (Crusch, Priscilla, Anastazja) nie chciała wysłać wojska na ratunek posiadłości Roswaala?",
      options: ["Subaru oferował tylko rozpacz zamiast realnych korzyści i nie panował nad emocjami", "Wszystkie trzy zawarły tajny pakt z Kultem Wiedźmy", "Królewski dekret zabraniał opuszczania stolicy", "Nie wierzyły, że posiadłość w ogóle istnieje"],
      answer: 0,
      hint: "Crusch i Anastazja wprost wytknęły mu, że myśli wyłącznie o zemście, a nie o negocjacjach.",
      explain: "Dopiero gdy Subaru opanował emocje i zaoferował konkretne informacje (czas ataku Wieloryba i złoża kamieni), Crusch i Anastazja zawarły sojusz."
    },

    // =======================================================================
    // SEZON 1 — CYTATY (7)
    // =======================================================================
    {
      season: 1,
      cat: "quote",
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
      quote: "„Kochałem swoją żonę. Tak bardzo, że nigdy nie zdołałem jej tego powiedzieć na czas.”",
      q: "O czyjej historii miłosnej z 20. odcinka 1. sezonu mowa?",
      options: ["Wilhelma i Theresii van Astrea", "Roswaala i Echidny", "Subara i Emilii", "Roma i Felt"],
      answer: 0,
      hint: "„Czy lubisz kwiaty?” — to było pytanie, od którego zaczęła się ich znajomość.",
      explain: "Wątek Wilhelma i Theresii z 20. odcinka pokazuje, jak miłość do żony pchnęła Demona Miecza do polowania na Wieloryba."
    },
    {
      season: 1,
      cat: "quote",
      quote: "„Jesteś bardzo leniwy, prawda?”",
      q: "Jakie słowo jest główną obsesją Petelgeuse, którą zarzuca niemal każdemu przeciwnikowi?",
      options: ["Lenistwo (Taida)", "Chciwość (Gouyoku)", "Pycha (Gouman)", "Zazdrość (Shitto)"],
      answer: 0,
      hint: "To dokładnie nazwa grzechu, którego jest Arcybiskupem.",
      explain: "Petelgeuse obsesyjnie potępia „lenistwo” i wielbi „pilność”, choć sam reprezentuje grzech Lenistwa."
    },

    // =======================================================================
    // SEZON 1 — LORE & MAGIA (8)
    // =======================================================================
    {
      season: 1,
      cat: "lore",
      q: "Jaką bronią posługuje się Rem podczas walki?",
      options: ["Morgensternem (gwiazdą zaranną) na łańcuchu", "Dwoma zakrzywionymi sztyletami", "Krótką włócznią z kryształu", "Magicznym łukiem wody"],
      answer: 0,
      hint: "Jej charakterystyczny dźwięk dał tytuł 6. odcinkowi („The Sound of Chains”).",
      explain: "Rem walczy ciężkim morgensternem na łańcuchu, łącząc go z ogromną siłą fizyczną rasy oni."
    },
    {
      season: 1,
      cat: "lore",
      q: "Jak nazywa się czarny smok ziemny, który sam wybrał Subaru przed polowaniem na Białego Wieloryba?",
      options: ["Patrasche", "Volcanica", "Gyan", "Batenkaitos"],
      answer: 0,
      hint: "Jej imię pochodzi od wiernego psa ze znanej powieści „Pies z Flandrii”.",
      explain: "Patrasche to niezwykle dumna i lojalna smoczyca rasy Diana, wielokrotnie ratująca Subaru życie."
    },
    {
      season: 1,
      cat: "lore",
      q: "Jaką mocą (Authority) dysponował Petelgeuse Romanee-Conti w 1. sezonie?",
      options: ["Niewidzialną Ręką (Unseen Hand)", "Zatrzymywaniem czasu", "Kontrolą ognia", "Zmianą kształtu"],
      answer: 0,
      hint: "Nikt poza Subaru nie potrafił jej zobaczyć gołym okiem.",
      explain: "Niewidzialna Ręka to manifestacja Czynnika Wiedźmy Lenistwa — niewidoczne czarne ramiona miażdżące cele."
    },
    {
      season: 1,
      cat: "lore",
      q: "Jaką nazwą Kult Wiedźmy określał wyznawców służących jako zapasowe ciała dla duszy Petelgeuse?",
      options: ["Palce (Fingers)", "Cienie (Shadows)", "Naczynia (Vessels)", "Klucze (Keys)"],
      answer: 0,
      hint: "Było ich dokładnie dziesięcioro.",
      explain: "Petelgeuse posiadał 10 „Palców”, w które przenosił swoją duszę po zniszczeniu aktualnego ciała."
    },
    {
      season: 1,
      cat: "lore",
      q: "Jak nazywa się jedyne zaklęcie magii Yin (mroku), którego Subaru nauczył się w 1. sezonie?",
      options: ["Shamac", "El Huma", "Al Goa", "Minya"],
      answer: 0,
      hint: "Tworzy czarną zasłonę odcinającą wroga od zmysłów.",
      explain: "Shamac to podstawowe zaklęcie żywiołu Yin — mimo uszkodzonej bramy Subaru używał go do dezorientacji przeciwników."
    },
    {
      season: 1,
      cat: "lore",
      q: "Dlaczego Ram nie ma już takiej samej fizycznej wytrzymałości i mocy bojowej jak w dzieciństwie?",
      options: ["Straciła swój róg oni podczas ataku Kultu Wiedźmy na ich wioskę", "Oddała całą swoją manę Roswaalowi w kontrakcie", "Została przeklęta przez Białego Wieloryba", "Urodziła się bez dostępu do magii wiatru"],
      answer: 0,
      hint: "Bliźniaczki oni rodziły się z jednym rogiem zamiast dwóch, a Ram miała ogromny potencjał.",
      explain: "Utrata rogu odcięła Ram od naturalnego poboru many, przez co wymaga regularnego uzupełniania energii przez Roswaala."
    },
    {
      season: 1,
      cat: "lore",
      q: "Który z bohaterów słynie w całym królestwie Luguniki jako najlepszy uzdrowiciel magii wody?",
      options: ["Felix Argyle (Ferris)", "Beatrice", "Emilia", "Anastasia Hoshin"],
      answer: 0,
      hint: "Jest rycerzem z obozu Crusch Karsten i ma kocie uszy.",
      explain: "Felix Argyle to najpotężniejszy użytkownik magii leczącej w Lugunice, zdolny niemal cofać skutki śmiertelnych ran."
    },
    {
      season: 1,
      cat: "lore",
      q: "Co robiła „Mgła Eliminacji” wypuszczana przez Białego Wieloryba podczas walki?",
      options: ["Wymazywała ofiarę z istnienia oraz z pamięci wszystkich ludzi na świecie", "Zamieniała ludzi w kamień", "Odbierała wyłącznie zdolność korzystania z magii", "Przenosiła ofiary do losowego miejsca w królestwie"],
      answer: 0,
      hint: "Po takim trafieniu znikały nawet rzeczy osobiste i wspomnienia o danej osobie.",
      explain: "Mgła Białego Wieloryba kasowała istnienie ofiar z pamięci świata — tylko Subaru zachowywał o nich wspomnienia."
    },

    // =======================================================================
    // SEZON 2 — FABUŁA (10)
    // =======================================================================
    {
      season: 2,
      cat: "plot",
      q: "Która dwójka Arcybiskupów zaatakowała konwój Crusch i Rem na samym początku 2. sezonu?",
      options: ["Regulus Corneas i Ley Batenkaitos", "Petelgeuse i Pandora", "Elsa i Meili", "Sirius i Regulus Corneas"],
      answer: 0,
      hint: "Arcybiskup Chciwości oraz Arcybiskup Obżarstwa.",
      explain: "Atak Regulusa i Leya odebrał Crusch wspomnienia, a Rem pogrążył w śpiączce i wymazał z pamięci świata."
    },
    {
      season: 2,
      cat: "plot",
      q: "Jak nazywają się rodzice Subaru, z którymi pożegnał się podczas Pierwszej Próby w S2E04?",
      options: ["Kenichi i Naoko", "Takeshi i Haruka", "Kazuo i Yumi", "Hiroshi i Aiko"],
      answer: 0,
      hint: "Ojciec uwielbiał głośne wygłupy i zapasy z synem, a mama piekła ciasto.",
      explain: "Kenichi i Naoko Natsuki pojawili się w poruszającym odcinku „Parent and Child”, zamykając dawny rozdział życia Subaru."
    },
    {
      season: 2,
      cat: "plot",
      q: "Kto okazał się prawdziwym zleceniodawcą ataku Elsy i Meili na posiadłość Roswaala w 2. sezonie?",
      options: ["Sam Roswaal L. Mathers", "Garfiel Tinsel", "Echidna z Herbaciarni", "Kult Wiedźmy (Regulus)"],
      answer: 0,
      hint: "Wszystko było zapisane w jego czarnej księdze (Ewangelii).",
      explain: "Roswaal sam wynajął Elsę i sprowadził śnieżycę na Sanktuarium, by przyparty do muru Subaru poszedł ścieżką z jego Ewangelii."
    },
    {
      season: 2,
      cat: "plot",
      q: "Kto uderzył załamanego Subaru w twarz i pomógł mu ułożyć plan uratowania zarówno Sanktuarium, jak i posiadłości?",
      options: ["Otto Suwen", "Garfiel Tinsel", "Julius Juukulius", "Frederica Baumann"],
      answer: 0,
      hint: "Nie było go nawet w Ewangelii Roswaala, co całkowicie pokrzyżowało plany margrabiego.",
      explain: "Otto Suwen jako „zmienna spoza księgi” udowodnił, że jest najwierniejszym przyjacielem Subaru i rozbił plan Roswaala."
    },
    {
      season: 2,
      cat: "plot",
      q: "Dlaczego Garfiel tak zaciekle sprzeciwiał się zdjęciu bariery Sanktuarium?",
      options: ["Bał się świata zewnętrznego po traumie z odejściem i rzekomą śmiercią swojej matki", "Złożył przysięgę wierności Roswaalowi", "Chciał przejąć władzę nad wszystkimi półludźmi", "Nie wiedział, że bariera w ogóle istnieje"],
      answer: 0,
      hint: "Dopiero przejście Pierwszej Próby w grobowcu pokazało mu prawdę o tym, jak odeszła jego mama.",
      explain: "Garfiel w dzieciństwie zobaczył w grobowcu katastrofę powozu matki i uwierzył, że świat poza barierą przynosi wyłącznie nieszczęście."
    },
    {
      season: 2,
      cat: "plot",
      q: "Jak nazywała się ciotka Emilii, która wychowywała ją w Wielkim Lesie Elior?",
      options: ["Fortuna", "Minerva", "Ryuzu", "Theresia"],
      answer: 0,
      hint: "Łączyło ją głębokie uczucie z dawnym, jeszcze poczytalnym Geuse’em.",
      explain: "Fortuna była siostrą ojca Emilii i oddała życie, próbując ochronić ją podczas ataku na Las Elior."
    },
    {
      season: 2,
      cat: "plot",
      q: "Dlaczego dawny, dobry Geuse wchłonął Czynnik Wiedźmy Lenistwa, wiedząc, że go to zniszczy?",
      options: ["Aby zdobyć moc do obrony Fortuny i małej Emilii przed Regulusem i Pandorą", "Bo Echidna go do tego zmusiła", "Pragnął zostać przywódcą Kultu Wiedźmy", "Chciał otworzyć pieczęć w Lesie Elior"],
      answer: 0,
      hint: "Wyjął czarne pudełko z kości Mędrca w akcie całkowitej desperacji.",
      explain: "Geuse poświęcił własny umysł z miłości do Fortuny i Emilii — manipulacja Pandory doprowadziła go potem do całkowitego obłędu."
    },
    {
      season: 2,
      cat: "plot",
      q: "Kto 400 lat wcześniej zaatakował Sanktuarium Echidny i pobił młodego Roswaala A. Mathersa?",
      options: ["Hektor (Czarnoksiężnik Melancholii)", "Regulus Corneas", "Biały Wieloryb", "Boski Smok Volcanica"],
      answer: 0,
      hint: "Władał przygniatającą grawitacją i miał charakterystyczny, przeciągły sposób mówienia.",
      explain: "Atak Hektora zmusił Echidnę i Ryuzu do uruchomienia bariery, a Roswaal przejął po nim część jego maniery mowy."
    },
    {
      season: 2,
      cat: "plot",
      q: "W jaki sposób Subaru i Beatrice wspólnie pokonali Wielkiego Królika w finale 2. sezonu?",
      options: ["Zapieczętowali całą hordę w innym wymiarze zaklęciem Al Shamac", "Zamrozili wszystkie osobniki mocą Pucka", "Spalili las wokół Sanktuarium", "Zrzucili na nie kryształ z grobowca"],
      answer: 0,
      hint: "Wykorzystali cały 400-letni zapas many Beatrice w jednym potężnym zaklęciu.",
      explain: "Emilia zebrała króliki lodem w jednym punkcie, a Subaru z Beatrice wysłali je wszystkie naraz w pustkę przez Al Shamac."
    },
    {
      season: 2,
      cat: "plot",
      q: "Co stało się z Ewangelią (Księgą Mądrości) Roswaala podczas starcia Ram i Pucka w S2E23?",
      options: ["Ram wrzuciła ją w ogień i spaliła na oczach Roswaala", "Subaru wykradł ją i oddał Beatrice", "Echidna zabrała ją z powrotem do Zamku Snów", "Garfiel roztrzaskał ją kamieniem"],
      answer: 0,
      hint: "Ram zrobiła to z miłości do Roswaala, chcąc uwolnić go od 400-letniej obsesji.",
      explain: "Spalenie księgi było punktem zwrotnym, który ostatecznie złamał ślepe posłuszeństwo Roswaala wobec zapisanego losu."
    },

    // =======================================================================
    // SEZON 2 — CYTATY (7)
    // =======================================================================
    {
      season: 2,
      cat: "quote",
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
      quote: "„Twoje oczy nie były tutaj. Arcybiskup Chciwości nigdy nie przybył do tego lasu.”",
      q: "Kto wypowiedział słowa, które dosłownie wymazały obecność Regulusa z Lasu Elior?",
      options: ["Pandora (Wiedźma Próżności)", "Echidna (Wiedźma Chciwości)", "Satella (Wiedźma Zazdrości)", "Fortuna"],
      answer: 0,
      hint: "W białej sukience i boso potrafiła przepisywać wydarzenia wedle własnego uznania.",
      explain: "Pandora jedną krótką frazą odesłała Regulusa z powrotem do jego rezydencji, cofając wszystkie zniszczenia, które zadał."
    },

    // =======================================================================
    // SEZON 2 — LORE & MAGIA (8)
    // =======================================================================
    {
      season: 2,
      cat: "lore",
      q: "Czego dotyczyła Pierwsza Próba w Grobowcu Sanktuarium?",
      options: ["Stawienia czoła własnej przeszłości", "Przeżycia niemożliwej teraźniejszości", "Zobaczenia nadchodzącej przyszłości", "Pokonania projekcji Echidny"],
      answer: 0,
      hint: "Dla Subaru była to wizyta u rodziców, a dla Emilii — powrót do Lasu Elior.",
      explain: "Trzy Próby Sanktuarium to kolejno: Przeszłość, „Niemożliwa Teraźniejszość” oraz Przyszłość."
    },
    {
      season: 2,
      cat: "lore",
      q: "Jaki jest unikalny, przerażający sposób działania Wielkiego Królika (Great Rabbit)?",
      options: ["Mnoży się w nieskończoność — dopóki żyje choć jeden królik, horda się odrodzi", "Wymazuje wspomnienia o swoich ofiarach", "Zamraża cały region swoim oddechem", "Zatruwa ziemię czarnym jadem"],
      answer: 0,
      hint: "Stworzyła go Daphne, Wiedźma Obżarstwa, aby „nikt nigdy nie chodził głodny”.",
      explain: "Każdy królik może się dzielić bez końca, dlatego jedynym sposobem na pokonanie go jest unicestwienie wszystkich naraz."
    },
    {
      season: 2,
      cat: "lore",
      q: "Która z Wiedźm Grzechu potrafiła leczyć ludzi… zadając im potężne ciosy pięścią?",
      options: ["Minerva (Wiedźma Gniewu)", "Daphne (Wiedźma Obżarstwa)", "Typhon (Wiedźma Pychy)", "Carmilla (Wiedźma Pożądania)"],
      answer: 0,
      hint: "Jej leczenie ma jednak straszną cenę — wysysa manę z innego miejsca świata, wywołując tam katastrofy.",
      explain: "Minerva nie znosiła ludzkiego cierpienia i leczyła uderzeniami, ale jej moc powodowała klęski żywiołowe w losowych miejscach świata."
    },
    {
      season: 2,
      cat: "lore",
      q: "Która z Wiedźm Grzechu stworzyła Trzy Wielkie Mabeasty (Białego Wieloryba, Wielkiego Królika i Czarnego Węża)?",
      options: ["Daphne (Wiedźma Obżarstwa)", "Echidna (Wiedźma Chciwości)", "Sekhmet (Wiedźma Lenistwa)", "Pandora (Wiedźma Próżności)"],
      answer: 0,
      hint: "Na Herbaciarni miała zasłonięte oczy i była przykuta do trumny na stonodze.",
      explain: "Daphne stworzyła Wielkie Mabeasty z pokrętnej logiki głodu — chciała, by na świecie zawsze było „jedzenie”."
    },
    {
      season: 2,
      cat: "lore",
      q: "Dlaczego barierę Sanktuarium mogli bez przeszkód opuszczać ludzie „czystej krwi”, a nie mogli mieszańcy (półludzie)?",
      options: ["Bariera została zaprojektowana z duszy półelfki Ryuzu, by zatrzymywać i chronić mieszańców", "Mieszańcy nie potrafili używać magii przejścia", "Roswaal zablokował wyjście wyłącznie dla Garfiela", "Echidna nienawidziła wszystkich ludzi"],
      answer: 0,
      hint: "Dlatego Subaru i Otto mogli wyjeżdżać do posiadłości, a Emilia i Garfiel nie.",
      explain: "Pierwotnie Sanktuarium było schronieniem przed prześladowaniami, ale bariera stała się pułapką dla osób o mieszanej krwi."
    },
    {
      season: 2,
      cat: "lore",
      q: "Jakim Boskim Błogosławieństwem obdarzony jest Otto Suwen?",
      options: ["Błogosławieństwem Języka Dusz (rozmowa ze zwierzętami i stworzeniami)", "Błogosławieństwem Wiatru", "Błogosławieństwem Ochrony przed Magią", "Błogosławieństwem Złotego Handlu"],
      answer: 0,
      hint: "W dzieciństwie doprowadzało go to prawie do szaleństwa przez hałas wszystkich stworzeń wokół.",
      explain: "Błogosławieństwo Języka Dusz pozwoliło Otto dogadywać się z owadami, smokami ziemnymi i zwierzętami, co nieraz ratowało drużynę."
    },
    {
      season: 2,
      cat: "lore",
      q: "W jaki sposób Roswaal przeżył aż 400 lat od czasów Echidny i Sanktuarium?",
      options: ["Przenosił swoją duszę w ciała kolejnych potomków z rodu Mathersów", "Zawarł z Echidną kontrakt nieśmiertelności", "Został zamrożony w krysztale jak Emilia", "Korzystał z Czynnika Wiedźmy Chciwości"],
      answer: 0,
      hint: "Dlatego jego pełne imię to Roswaal L. Mathers — aż dwunaste pokolenie (od A do L).",
      explain: "Za pomocą zakazanej magii transferu duszy Roswaal A. Mathers przejmował ciała kolejnych pokoleń swojej rodziny."
    },
    {
      season: 2,
      cat: "lore",
      q: "Jaką rolę spełniały kopie Ryuzu Meyer (Shima, Bilma, Arma, Delma) w Sanktuarium?",
      options: ["Podtrzymywały działanie bariery i administrowały Sanktuarium na podstawie kryształu z oryginałem", "Były armią bojową stworzoną przeciwko Kultowi", "Pilnowały Zakazanej Biblioteki zamiast Beatrice", "Każda z nich strzegła jednego z czterech kluczy do grobowca"],
      answer: 0,
      hint: "Tylko cztery z nich zachowały świadomość jako reprezentantki.",
      explain: "Gdy oryginalna Ryuzu została uwięziona w krysztale zasilającym barierę, jej klony zarządzały Sanktuarium przez 400 lat."
    },

    // =======================================================================
    // SEZON 3 — FABUŁA (7)
    // =======================================================================
    {
      season: 3,
      cat: "plot",
      q: "Który Arcybiskup jako pierwszy zaatakował Subaru na placu z wieżą zegarową na początku 3. sezonu?",
      options: ["Sirius Romanee-Conti (Gniew)", "Regulus Corneas (Chciwość)", "Capella Emerada Lugunica (Pożądanie)", "Roy Alphard (Obżarstwo)"],
      answer: 0,
      hint: "Obandażowana postać walcząca ognistymi łańcuchami.",
      explain: "Sirius wywołała serię brutalnych pętli już w premierowym 90-minutowym odcinku 3. sezonu."
    },
    {
      season: 3,
      cat: "plot",
      q: "Co zrobiła Capella Emerada Lugunica z Crusch podczas próby odbicia ratusza w Priestelli?",
      options: ["Zainfekowała ją przeklętą smoczą krwią", "Zjadła jej imię i wspomnienia", "Zamieniła ją w muchę", "Zmusiła ją do ataku na Felixa"],
      answer: 0,
      hint: "Czarne żyły pokryły skórę Crusch, wywołując potworne cierpienie.",
      explain: "Capella skaziła Crusch smoczą krwią; skaziła też nogę Subaru, która ku jej zdumieniu sama się zregenerowała."
    },
    {
      season: 3,
      cat: "plot",
      q: "W jaki sposób Subaru podniósł na duchu przerażonych mieszkańców Priestelli w 7. odcinku S3?",
      options: ["Wygłosił szczerą przemowę przez miejskie głośniki w wieży transmisyjnej", "Zabił Arcybiskupa przed całym tłumem", "Wypuścił nad miasto magiczną flarę Emilii", "Wezwał armię z całej Luguniki"],
      answer: 0,
      hint: "Zamiast udawać herosa, przyznał, że też jest słaby, ale wszyscy razem dadzą radę.",
      explain: "Przemowa Subaru przez megafony Priestelli przełamała terror wywołany transmisją Capelli i zjednoczyła obrońców."
    },
    {
      season: 3,
      cat: "plot",
      q: "Z jakim potężnym wskrzeszonym wojownikiem Garfiel stoczył swój najcięższy pojedynek w Priestelli?",
      options: ["Z Ośmioramiennym Kurganem", "Z Regulusem Corneasem", "Z Pierwszym Świętym Miecza", "Z Leyem Batenkaitosem"],
      answer: 0,
      hint: "Legendarny bohater z Imperium Vollachii, słynący z walki czterema parami rąk.",
      explain: "Brutalny pojedynek z Kurganem pozwolił Garfielowi przełamać strach z dawnej walki z Elsą."
    },
    {
      season: 3,
      cat: "plot",
      q: "Jak bardka Liliana pomogła Priscilli w starciu z Sirius?",
      options: ["Jej pieśń i Błogosławieństwo rozbiły wpływ mocy Gniewu na okoliczny tłum", "Przecięła ogniste łańcuchy Sirius", "Otworzyła śluzy i zalała wieżę", "Rzuciła zaklęcie leczące na Priscillę"],
      answer: 0,
      hint: "Trafiła w emocje słuchaczy silniej niż pranie mózgu Sirius.",
      explain: "Śpiew Liliany zagłuszył synchronizację emocji Sirius, odcinając ją od „żywych tarcz” z tłumu."
    },
    {
      season: 3,
      cat: "plot",
      q: "Kto zadał ostateczny cios wskrzeszonej Theresii van Astrea podczas bitwy o Priestellę?",
      options: ["Reinhard van Astrea", "Wilhelm van Astrea", "Heinkel Astrea", "Julius Juukulius"],
      answer: 0,
      hint: "Sprawiło to, że Wilhelm długo nie mógł spojrzeć wnukowi w oczy.",
      explain: "Reinhard pokonał wskrzeszoną babcię, kończąc jej bolesny powrót, choć pogłębiło to rozłam w rodzinie Astrea."
    },
    {
      season: 3,
      cat: "plot",
      q: "Jakim szokującym zwrotem akcji zakończył się finał 3. sezonu (S3E16)?",
      options: ["Obżarstwo zjadło imię Juliusa — poza Subaru niemal nikt go już nie pamiętał", "Regulus zdołał uciec z Priestelli", "Emilia straciła wspomnienia z całego roku", "Reinhard został uwięziony w kanale"],
      answer: 0,
      hint: "Julius podzielił w tym momencie gorzki los zapomnianej Rem.",
      explain: "Roy Alphard pożarł imię Juliusa Juukuliusa, co zmotywowało drużynę do wyprawy do Wieży Plejad w S4."
    },

    // =======================================================================
    // SEZON 3 — CYTATY (4)
    // =======================================================================
    {
      season: 3,
      cat: "quote",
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
      quote: "„Dlaczego… dlaczego nikt nie pamięta mojego imienia? Nawet mój własny brat i pani Anastazja…”",
      q: "Kogo dotyczy ta bolesna scena z samego końca 3. sezonu?",
      options: ["Juliusa Juukuliusa", "Garfiela Tinsela", "Otto Suwena", "Aldebarana (Al-a)"],
      answer: 0,
      hint: "Tylko Subaru rozpoznał go bez wahania po bitwie o Priestellę.",
      explain: "Po starciu z Obżarstwem imię Juliusa zniknęło z pamięci świata, zrywając jego więzi z innymi."
    },

    // =======================================================================
    // SEZON 3 — LORE & MAGIA (5)
    // =======================================================================
    {
      season: 3,
      cat: "lore",
      q: "W czym dokładnie tkwił sekret „nieśmiertelności” Regulusa Corneasa (Serce Lwa)?",
      options: ["Ukrywał swoje zatrzymane serce w sercach swoich żon, pozostając poza biegiem czasu", "Regenerował rany wodą z kanałów Priestelli", "Kradł Błogosławieństwa przeciwnikom", "Miał ukryty kryształ duszy w wieży kontrolnej"],
      answer: 0,
      hint: "Subaru rozgryzł tę zagadkę dzięki swojej wiedzy o gwiazdozbiorze Lwa i gwieździe Regulus.",
      explain: "Dopóki żony z jego „Małego Królestwa” były blisko, mógł przenosić na nie bicie swojego serca i ignorować wszelkie obrażenia."
    },
    {
      season: 3,
      cat: "lore",
      q: "Jak działa Authority Gniewu, którą posługuje się Sirius Romanee-Conti?",
      options: ["Łączy i dzieli emocje, ból oraz rany między wszystkimi osobami w jej zasięgu", "Spala wszystko wokół czarnym ogniem bez limitu", "Zmusza wrogów do natychmiastowego snu", "Odbija każdy fizyczny cios w stronę atakującego"],
      answer: 0,
      hint: "Dlatego nawet Reinhard, zabijając ją na placu, nieumyślnie zabił wszystkich gapiów.",
      explain: "Synchronizacja zmysłów i obrażeń sprawiała, że atak na Sirius krzywdził jednocześnie cały zgromadzony tłum."
    },
    {
      season: 3,
      cat: "lore",
      q: "Jakim miastem jest Priestella — główna arena wydarzeń 3. sezonu?",
      options: ["Wodnym Miastem Śluz zbudowanym na sztucznym jeziorze z czterema wieżami kontrolnymi", "Górską fortecą na granicy z Vollachią", "Podziemnym miastem krasnoludów i elfów", "Stolicą kupiecką państwa Kararagi"],
      answer: 0,
      hint: "Jej śluzy można otworzyć, by zalać niżej położone dzielnice.",
      explain: "Priestella słynie z kanałów i potężnych śluz regulujących poziom wody — co Kult bezwzględnie wykorzystał."
    },
    {
      season: 3,
      cat: "lore",
      q: "Jaką zdolnością wyróżnia się Capella Emerada Lugunica (Arcybiskupka Pożądania)?",
      options: ["Dowolnym zmienianiem własnej postaci oraz przemienianiem ciał innych istot", "Tworzeniem niezniszczalnych barier z kryształu", "Odbieraniem wspomnień jednym dotykiem", "Kontrolowaniem Mabeastów z całej krainy"],
      answer: 0,
      hint: "W ratuszu zamieniła się nawet w gigantycznego czarnego smoka.",
      explain: "Authority Pożądania pozwala Capelli na natychmiastową metamorfozę własnego ciała i brutalną mutację jej ofiar."
    },
    {
      season: 3,
      cat: "lore",
      q: "W jaki sposób Subaru używał w 3. sezonie swojej nowej broni — bicza?",
      options: ["Do manewrowania, chwytania obiektów i odwracania uwagi, łącząc to z parkourem", "Jako magicznej różdżki rzucającej ogniste zaklęcia", "Do przecinania zbroi jednym ciosem", "Wyłącznie do sterowania Patrasche"],
      answer: 0,
      hint: "Trenował go przez cały rok przerwy między 2. a 3. sezonem pod okiem Clinda / przyjaciół.",
      explain: "W rocznym przeskoku po S2 Subaru ostro trenował akrobatykę i posługiwanie się biczem, by być bardziej mobilny w walce."
    },

    // =======================================================================
    // SEZON 4 — FABUŁA (7)
    // =======================================================================
    {
      season: 4,
      cat: "plot",
      q: "Jaki był główny cel niebezpiecznej wyprawy drużyny Subaru do Wieży Plejad w 4. sezonie?",
      options: ["Znalezienie Mędrca i sposobu na uratowanie ofiar Obżarstwa (m.in. Rem, Crusch i Juliusa)", "Odnalezienie zaginionej korony królestwa", "Zniszczenie ostatniej siedziby Kultu Wiedźmy", "Uwolnienie Pucka z kryształu"],
      answer: 0,
      hint: "Informacja o Wieży i Mędrcu była ostatnią nadzieją po pyrrusowym zwycięstwie w Priestelli.",
      explain: "Drużyna ruszyła do Wieży Obserwacyjnej Plejad w nadziei, że legendarny Mędrzec zna lekarstwo na skutki mocy Obżarstwa."
    },
    {
      season: 4,
      cat: "plot",
      q: "Jak strażniczka Wieży Plejad, Shaula, „przywitała” drużynę Subaru na Wydmach Augria?",
      options: ["Zaczęła strzelać do nich z ogromnej odległości śmiertelnymi promieniami ze szczytu wieży", "Zasypała wejście do wieży lawiną piasku", "Wysłała na nich tysiąc Wielkich Królików", "Zaproponowała im herbatę na pustyni"],
      answer: 0,
      hint: "W jednej z pierwszych pętli snajperski strzał natychmiast zabił Subaru.",
      explain: "Shaula traktowała każdego intruza na wydmach jak cel snajperski — aż rozpoznała w Subaru swojego „Mistrza”."
    },
    {
      season: 4,
      cat: "plot",
      q: "Jaki dramatyczny zwrot akcji dotknął Subaru w 7. odcinku 4. sezonu?",
      options: ["Stracił wszystkie wspomnienia z tego świata i myślał, że właśnie wyszedł ze sklepu w Japonii", "Został zamieniony ciałami z Juliusem", "Utracił zdolność Powrotu przez Śmierć", "Został uwięziony w pułapce czasowej na pustyni"],
      answer: 0,
      hint: "Przez amnezję przestał ufać nawet Emilii, Beatrice i przyjaciołom z wieży.",
      explain: "Utrata wspomnień sprawiła, że „nowy” Subaru musiał przeżyć przerażające pętle w wieży bez wiedzy o swoich relacjach."
    },
    {
      season: 4,
      cat: "plot",
      q: "Kto okazał się odpowiedzialny za tajemnicze morderstwo i spisek w mrocznych korytarzach Wieży Plejad (S4E10)?",
      options: ["Opętana/zmanipulowana Meili (oraz ingerencja Obżarstwa)", "Shaula w trybie skorpiona", "Julius zazdrosny o swoje imię", "Anastazja współpracująca z Kultem"],
      answer: 0,
      hint: "Odcinek nosi złowieszczy tytuł „Murder Becomes a Habit”.",
      explain: "Amnezja Subaru, manipulacja Louis Arneb i śmiertelny incydent z Meili zamieniły wieżę w psychologiczny thriller."
    },
    {
      season: 4,
      cat: "plot",
      q: "Co przeżył Julius podczas Drugiej Próby Wieży Plejad w starciu z Reidem Astreą?",
      options: ["Został najpierw upokorzony, ale potem przebudził swoją siłę i w rewanżu pokonał Pierwszego Świętego Miecza", "Zrezygnował z bycia rycerzem i opuścił wieżę", "Został uratowany przez nagłe przybycie Reinharda", "Użył Księgi Umarłych, by skopiować styl walki Reida"],
      answer: 0,
      hint: "Odcinek 17. nosi tytuł „Good Loser”.",
      explain: "Przezwyciężając kryzys po utracie imienia, Julius przekroczył własne ograniczenia i pokonał projekcję Reida."
    },
    {
      season: 4,
      cat: "plot",
      q: "Z jakim Arcybiskupem stoczyła swój spektakularny pojedynek Ram w 18. odcinku 4. sezonu?",
      options: ["Z Leyem Batenkaitosem (Obżarstwo)", "Z Regulusem Corneasem", "Z Capellą Emeradą Lugunicą", "Z Sirius Romanee-Conti"],
      answer: 0,
      hint: "Odcinek nazywa się po prostu „Ram” i pokazuje ją walczącą o siostrę bez dawnych hamulców.",
      explain: "Dzięki więzi Cor Leonis Subaru, Ram mogła uwolnić ogromną część swojego dawnego potencjału i pokonała Leya."
    },
    {
      season: 4,
      cat: "plot",
      q: "Kogo Emilia musiała przekonać podczas ostatniej próby na szczycie Wieży Plejad w finale S4?",
      options: ["Boskiego Smoka Volcanicę", "Pierwszego Świętego Miecza Reida", "Wiedźmę Chciwości Echidnę", "Mędrca Flügela"],
      answer: 0,
      hint: "To legendarny smok, który 400 lat temu zawarł pakt z królestwem Luguniki.",
      explain: "Emilia stanęła przed śpiącym Boskim Smokiem Volcanicą na szczycie wieży, zdając egzamin i przejmując kontrolę nad Wieżą Plejad."
    },

    // =======================================================================
    // SEZON 4 — CYTATY (3)
    // =======================================================================
    {
      season: 4,
      cat: "quote",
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
      quote: "„Zabiłeś mnie… a potem przeżyłem to znowu i znowu! Jak ty możesz z czymś takim żyć?!”",
      q: "Który przeciwnik w 4. sezonie całkowicie załamał się po osobistym doświadczeniu Powrotu przez Śmierć?",
      options: ["Louis Arneb (Obżarstwo)", "Ley Batenkaitos", "Reid Astrea", "Meili Portroute"],
      answer: 0,
      hint: "Młodsza siostra z Korytarza Wspomnień, która zapragnęła przeżyć życie Subaru.",
      explain: "Gdy Louis Arneb doświadczyła choć ułamka cierpienia pętli śmierci Subaru, jej umysł nie wytrzymał tego koszmaru."
    },

    // =======================================================================
    // SEZON 4 — LORE & MAGIA (4)
    // =======================================================================
    {
      season: 4,
      cat: "lore",
      q: "Co niezwykłego kryje się na półkach biblioteki Taygeta w Wieży Obserwacyjnej Plejad?",
      options: ["Księgi Umarłych zawierające pełne wspomnienia życia zmarłych osób", "Wszystkie zaginione Ewangelie Kultu Wiedźmy", "Spis wszystkich Błogosławieństw Reinharda", "Zaklęcia pozwalające wrócić na Ziemię"],
      answer: 0,
      hint: "Każdy tom ma wypisane na okładce imię osoby, która odeszła z tego świata.",
      explain: "Księgi Umarłych w Taygecie zapisują całe życie dusz przechodzących przez Od Lagna — ich przeczytanie pozwala dosłownie przeżyć cudze wspomnienia."
    },
    {
      season: 4,
      cat: "lore",
      q: "Jaką pustynię pełną zniekształceń czasu i Mabeastów trzeba pokonać, aby dotrzeć do Wieży Plejad?",
      options: ["Wydmy Augria (Augria Sand Dunes)", "Pustynię Kararagi", "Piaski Elior", "Równinę Volcaniki"],
      answer: 0,
      hint: "Tytuł 2. odcinka S4 nawiązuje do „Sand Time” — zjawiska panującego na tej pustyni.",
      explain: "Wydmy Augria chronią Wieżę Plejad barierą czasu i przestrzeni, przez którą niemal nikt przez 400 lat nie zdołał się przebić."
    },
    {
      season: 4,
      cat: "lore",
      q: "Kto jest strażnikiem Drugiej Próby Wieży Plejad i potrafi ciąć nawet pojęcia oraz magię zwykłymi pałeczkami?",
      options: ["Reid Astrea (Pierwszy Święty Miecza)", "Wilhelm van Astrea", "Hektor (Czarnoksiężnik Melancholii)", "Flügel"],
      answer: 0,
      hint: "Przodek Reinharda o rudych włosach, przepasce na oku i potwornie aroganckim charakterze.",
      explain: "Reid Astrea był Pierwszym Świętym Miecza sprzed 400 lat — jego technika miecza pozwalała ciąć nawet światło i niewidzialne więzi."
    },
    {
      season: 4,
      cat: "lore",
      q: "Jaką własną formę Authority Chciwości („Cor Leonis”) przebudził Subaru w 4. sezonie?",
      options: ["Zdolność wyczuwania sojuszników oraz przejmowania na siebie ich bólu i zmęczenia", "Zatrzymywanie czasu własnego ciała jak Regulus", "Tworzenie niewidzialnych tarcz wokół całej drużyny", "Kradzież many od przeciwników w walce"],
      answer: 0,
      hint: "Nazwa pochodzi od łacińskiego określenia gwiazdy Regulus — „Serce Lwa”.",
      explain: "Cor Leonis Subaru jest przeciwieństwem samolubnej mocy Regulusa — zamiast zrzucać ciężar na innych, Subaru bierze ich ból na siebie."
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
  let selectedLength = "10"; // "5" | "10" | "15" | "20" | "survival"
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
    lengthGroup: document.getElementById("length-group"),
    modeGrid: document.getElementById("mode-grid"),
    startPoolInfo: document.getElementById("start-pool-info"),
    btnStartQuiz: document.getElementById("btn-start-quiz"),

    hudCounter: document.getElementById("hud-counter"),
    hudBadge: document.getElementById("hud-badge"),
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

  function getScopeLabel(scope) {
    if (scope === 1) return "Tylko S1";
    if (scope === 2) return "S1–S2";
    if (scope === 3) return "S1–S3";
    return "Całość S1–S4";
  }

  function getFilteredPool(mode, scope) {
    return QUESTIONS.filter((q) => q.season <= scope && (mode === "all" || q.cat === mode));
  }

  function prepareQuestion(raw) {
    const indexed = raw.options.map((text, idx) => ({ text, isCorrect: idx === raw.answer }));
    const shuffled = shuffle(indexed);
    return {
      season: raw.season,
      cat: raw.cat,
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
    const countAll = getFilteredPool("all", selectedScope).length;
    const countPlot = getFilteredPool("plot", selectedScope).length;
    const countQuote = getFilteredPool("quote", selectedScope).length;
    const countLore = getFilteredPool("lore", selectedScope).length;

    setText(el.tagCountAll, `${countAll} PYTAŃ`);
    setText(el.tagCountPlot, `${countPlot} PYTAŃ`);
    setText(el.tagCountQuote, `${countQuote} PYTAŃ`);
    setText(el.tagCountLore, `${countLore} PYTAŃ`);

    const activePoolSize = getFilteredPool(selectedMode, selectedScope).length;
    const isSurvival = selectedLength === "survival";
    const requested = isSurvival ? activePoolSize : Math.min(parseInt(selectedLength, 10) || 10, activePoolSize);
    const lenText = isSurvival ? `Przetrwanie (do ${activePoolSize} pytań, 1 błąd = RBD)` : `${requested} z ${activePoolSize} dostępnych pytań`;

    setText(
      el.startPoolInfo,
      `${MODE_LABELS[selectedMode]} · Zakres: ${getScopeLabel(selectedScope)} · ${lenText}`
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
    const pool = shuffle(getFilteredPool(selectedMode, selectedScope));
    if (pool.length === 0) {
      showToast("Brak pytań w wybranej kategorii i zakresie.");
      return;
    }

    const isSurvival = selectedLength === "survival";
    const limit = isSurvival ? pool.length : Math.min(parseInt(selectedLength, 10) || 10, pool.length);
    const questions = pool.slice(0, limit).map(prepareQuestion);

    run = {
      mode: selectedMode,
      scope: selectedScope,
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
      const base = run.hintUsedOnCurrent ? 50 : 100;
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

    const modeMeta = `${MODE_LABELS[run.mode].toUpperCase()} · ZAKRES ${getScopeLabel(run.scope).toUpperCase()}${run.isSurvival ? " · PRZETRWANIE (RBD)" : ""}`;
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
