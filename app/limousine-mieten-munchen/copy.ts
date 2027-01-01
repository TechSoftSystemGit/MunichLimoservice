export type Occasion = {
  key: string;
  label: string;
  eyebrow: string;
  icon: 'case' | 'spark' | 'plane' | 'pin';
  title: string;
  text: string;
  bookingClass: string;
  vehicle: string;
  note: string;
};

export type FleetVehicle = {
  key: string;
  index: string;
  category: string;
  brand: string;
  model: string;
  title: string;
  text: string;
  use: string;
  bookingClass: string;
  image: string;
  alt: string;
};

export type ServiceChapter = {
  key: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  facts: [string, string][];
};

export const copy = {
  heroSummary:
    'Exklusive Fahrten mit professionellem Chauffeur, einer gepflegten Mercedes-Flotte und einem Ablauf, der zu Ihrem Tag passt.',

  heroIntro: [
    'Sie möchten eine Limousine in München mieten, die Komfort, Verlässlichkeit und erstklassigen Service verbindet? Munich Limo Service bietet Ihnen exklusive Fahrten mit professionellen Chauffeuren und einer hochwertigen Mercedes-Flotte – ob für ein Geschäftstreffen, einen privaten Anlass, einen Flughafentransfer oder eine Stadtrundfahrt.',
    'Wir begleiten Geschäftsreisende, Familien, Hochzeitspaare und internationale Gäste in München, Bayern und darüber hinaus. Unsere Chauffeure kennen die Stadt und sorgen für eine angenehme Reise – vom Flughafen München bis zum Marienplatz oder zu Ihrem Hotel.',
  ],

  occasionIntro:
    'Vier typische Anlässe, vier mögliche Fahrzeugempfehlungen. Wählen Sie den Rahmen, der zu Ihrer Fahrt passt; die endgültige Klasse stimmen wir im Angebot ab.',

  occasions: [
    {
      key: 'business',
      label: 'Geschäftstermine',
      eyebrow: 'BUSINESS',
      icon: 'case',
      title: 'Zwischen Hotel, Büro und Termin.',
      text: 'Eine ruhige Fahrt zu Meetings, Kongressen und Kundenterminen. Der Chauffeur richtet sich nach Ihrem Zeitplan.',
      bookingClass: 'Business Class',
      vehicle: 'Mercedes E-Klasse oder vergleichbar',
      note: 'Für einzelne Geschäftsreisende und kleine Terminfolgen.',
    },
    {
      key: 'private',
      label: 'Private Anlässe',
      eyebrow: 'PRIVAT',
      icon: 'spark',
      title: 'Für besondere Abende und große Tage.',
      text: 'Hochzeit, Empfang oder ein persönlicher Anlass: Fahrzeug und Ablauf werden vorab abgestimmt.',
      bookingClass: 'First Class',
      vehicle: 'Mercedes S-Klasse oder vergleichbar',
      note: 'Für repräsentative Fahrten mit besonderem Komfort.',
    },
    {
      key: 'airport',
      label: 'Flughafentransfer',
      eyebrow: 'ANKUNFT',
      icon: 'plane',
      title: 'Vom Flughafen direkt zu Ihrem Ziel.',
      text: 'Nennen Sie uns Flugnummer, Ankunftszeit und Ziel; wir stimmen Abholung und Übergabe ab.',
      bookingClass: 'Business Class',
      vehicle: 'Mercedes E-Klasse oder vergleichbar',
      note: 'Für Reisende mit überschaubarem Gepäck.',
    },
    {
      key: 'city',
      label: 'Stadtrundfahrt',
      eyebrow: 'MÜNCHEN',
      icon: 'pin',
      title: 'Die Stadt in Ihrem Tempo.',
      text: 'Marienplatz, Englischer Garten oder ein individueller Stopp: Sie bestimmen die Route.',
      bookingClass: 'First Class',
      vehicle: 'Mercedes S-Klasse oder vergleichbar',
      note: 'Für individuelle Fahrten mit mehreren Stopps.',
    },
  ] as Occasion[],

  rentalIntro: [
    'Wenn Sie bei Munich Limo Service eine Limousine mieten, erhalten Sie mehr als nur ein hochwertiges Fahrzeug: Unser [[Limousinenservice München]] verbindet exklusiven Fahrkomfort mit persönlicher Betreuung und einem erfahrenen Chauffeur. Fahrzeug und Chauffeur werden gemeinsam bereitgestellt; Sie übernehmen nicht selbst das Steuer. Unser Standort in Ismaning ermöglicht eine gute Anbindung an München und den Flughafen.',
    'Ob Sie eine Fahrt durch Schwabing, Maxvorstadt und Bogenhausen planen oder einen wichtigen Termin über die A8 erreichen möchten – unsere Fahrer kennen die wichtigsten Straßen und Verkehrsverbindungen der Region. Auch bei längeren Fahrten und individuellen Reiseplänen unterstützen wir Sie gerne. Für einen flexiblen Tagesablauf mit mehreren Stopps eignet sich auch unser [[Chauffeurservice stundenweise München]].',
    'Wir berücksichtigen Ihre gewünschte Abholzeit, Ihre Route und die passende Fahrzeugklasse. So können Sie Ihre Fahrt entspannt genießen, während wir uns um die Organisation und den Transport kümmern. Was eine Fahrt mit Chauffeur kostet, erklärt unser Ratgeber [[Was kostet ein Limousinenservice in München?]].',
  ],

  rentalFacts: [
    ['Fahrzeug', 'mit professionellem Chauffeur'],
    ['Route', 'nach Ihrer abgestimmten Planung'],
    ['Preis', 'im Angebot vor Fahrtbeginn'],
  ] as [string, string][],

  fleetIntro:
    'Wenn Sie eine Limousine mieten möchten, spielt die Wahl des passenden Fahrzeugs eine wichtige Rolle. Unsere Flotte umfasst komfortable Mercedes-Modelle für unterschiedliche Reisebedürfnisse. Von der eleganten E-Klasse über die luxuriöse S-Klasse bis zur geräumigen V-Klasse finden Sie bei uns das passende Fahrzeug für Geschäftsreisen, private Anlässe und Gruppenfahrten.',

  fleetNote:
    'Die gezeigten Fahrzeuge sind Beispielbilder. Modell, Ausstattung und verfügbare Konfiguration können je nach Buchung abweichen; die konkrete Fahrzeugklasse bestätigen wir im Angebot. Nennen Sie uns dazu Personen- und Gepäckzahl.',

  vehicles: [
    {
      key: 'e-class',
      index: '01',
      category: 'Business Class',
      brand: 'Mercedes-Benz',
      model: 'E-Klasse oder vergleichbar',
      title: 'Der konzentrierte Einstieg.',
      text: 'Ein bequemes Geschäftsauto für einzelne Reisende oder eine kleine Geschäftsreise. Klassische Eleganz für Termine, Hotel- und Flughafentransfers.',
      use: 'Für den direkten Weg zum nächsten Termin.',
      bookingClass: 'Business Class',
      image: '/images/hero-business-class.webp',
      alt: 'Schwarze Mercedes-Benz E-Klasse als Chauffeursfahrzeug für Limousinenvermietung in München.',
    },
    {
      key: 's-class',
      index: '02',
      category: 'First Class',
      brand: 'Mercedes-Benz',
      model: 'S-Klasse oder vergleichbar',
      title: 'Der ruhige Raum für besondere Wege.',
      text: 'Unsere stärkste Limousinenklasse: großzügiger Fond, eine ruhige Kabine und repräsentatives Auftreten. Ideal für Führungskräfte, Diplomaten und VIP-Gäste. Für Geschäftsreisende steht zusätzlich unser [[Business Chauffeur München]] bereit.',
      use: 'Für repräsentative Fahrten und besondere Anlässe.',
      bookingClass: 'First Class',
      image: '/images/hero-first-class.webp',
      alt: 'Schwarze Mercedes-Benz S-Klasse als First-Class-Fahrzeug für Fahrten mit Chauffeur in München.',
    },
    {
      key: 'v-class',
      index: '03',
      category: 'Business Van',
      brand: 'Mercedes-Benz',
      model: 'V-Klasse oder vergleichbar',
      title: 'Gemeinsam ankommen.',
      text: 'Ein großer, geräumiger Van für Familien, Hochzeitsgesellschaften oder ein Geschäftsteam, das zusammen reist. Die konkrete Sitz- und Gepäckkonfiguration stimmen wir mit Ihnen ab.',
      use: 'Für Gruppen, Familien und zusätzlichen Platzbedarf.',
      bookingClass: 'Business Van',
      image: '/images/hero-business-van.webp',
      alt: 'Schwarze Mercedes-Benz V-Klasse als geräumiges Chauffeursfahrzeug für Gruppen in München.',
    },
  ] as FleetVehicle[],

  servicesIntro:
    'Nicht jede Fahrt braucht denselben Rahmen. Ob Geschäftstermin, großer Tag oder Ankunft am Flughafen: Wir stimmen Fahrzeug, Zeitplan und Übergabe auf den Anlass ab.',

  services: [
    {
      key: 'business',
      eyebrow: 'GESCHÄFT & STADT',
      title: 'Chauffeurservice München',
      paragraphs: [
        'Geschäftsreisen können anstrengend sein: Sie möchten pünktlich zu einem Termin im Munich Business District oder im ICM – International Congress Center Munich ankommen. Unser [[Chauffeurservice München]] hilft Ihnen, den Weg vorausschauend zu planen. Wir behalten Ihre Ankunft im Blick, stimmen die Route ab und bringen Sie zu Ihrem Termin. Auch Familien, Touristen und Gäste, die einfach durch die Stadt fahren möchten, sind willkommen – etwa zum Englischen Garten oder zu Schloss Nymphenburg.',
      ],
      facts: [
        ['Für', 'Termine, Meetings und Stadtfahrten'],
        ['Orte', 'Business District, ICM, Englischer Garten'],
        ['Abstimmung', 'Abholzeit, Route und Fahrzeugklasse'],
      ],
    },
    {
      key: 'event',
      eyebrow: 'ANLASS & FEIER',
      title: 'Event Chauffeur München',
      paragraphs: [
        'Große Tage brauchen besondere Sorgfalt. Unser [[Event Chauffeur München]] begleitet Hochzeiten, VIP-Events und private Feiern. Viele Brautpaare machen sich Gedanken über den zeitlichen Ablauf; wir stimmen Abholung, Route und Übergabe vorab ab, damit der Tag ruhig bleibt. Wir fahren Gäste auch zu Messen wie der Messe München, der BAU München und der EXPO REAL. Eine ruhige Fahrt zwischen den Terminen kann den Unterschied machen.',
      ],
      facts: [
        ['Für', 'Hochzeiten, VIP-Events und Feiern'],
        ['Orte', 'Messe München, BAU, EXPO REAL'],
        ['Abstimmung', 'Ablauf, Abholung und Rückfahrt'],
      ],
    },
    {
      key: 'airport',
      eyebrow: 'ANKUNFT & ABFLUG',
      title: 'Luxus-Limousinenservice',
      paragraphs: [
        'Flughafenfahrten können stressig sein: Flüge verspäten sich, Koffer werden schwer und die Taxischlange wird lang. Unser [[Limousinenservice Flughafen München]] nimmt Ihnen diese Sorgen ab. Wir bieten einen Meet-&-Greet-Service an und behalten Ihren Flug im Blick. Treffpunkt und mögliche Wartezeit stimmen wir vorab mit Ihnen ab – auch wenn sich die Landung verschiebt. Am [[Flughafen München (MUC)]] empfängt Sie Ihr Chauffeur nach der abgestimmten Übergabe. Für Stadtfahrten bringen wir Sie zum Viktualienmarkt, zur BMW Welt oder zur Allianz Arena.',
      ],
      facts: [
        ['Für', 'Ankunft, Abflug und Stadtfahrten'],
        ['Service', 'Flugbeobachtung und Meet & Greet'],
        ['Abstimmung', 'Treffpunkt, Übergabe und Wartezeit'],
      ],
    },
  ] as ServiceChapter[],

  benefitsIntro:
    'Die Entscheidung, eine Limousine in München zu mieten, sollte mit einem guten Gefühl verbunden sein. Deshalb legen wir bei Munich Limo Service besonderen Wert auf professionelle Chauffeure, gepflegte Fahrzeuge und eine zuverlässige Organisation. Von der ersten Anfrage bis zur Ankunft an Ihrem Ziel achten wir auf einen Service, der zu Ihren Erwartungen passt.',

  benefits: [
    {
      title: 'Moderne Luxusfahrzeuge',
      text: 'Unsere Mercedes-Fahrzeuge werden regelmäßig gereinigt und vor Fahrtbeginn geprüft. Sie steigen in ein gepflegtes Fahrzeug und können sich auf die Fahrt konzentrieren.',
      spec: 'Fahrzeugpflege',
    },
    {
      title: 'Transparente Preise',
      text: 'Sie erhalten vor Fahrtbeginn ein Angebot mit dem abgestimmten Preis und den enthaltenen Leistungen. So wissen Sie vorab, womit Sie rechnen können.',
      spec: 'Kalkulation',
    },
    {
      title: 'Rund um die Uhr anfragen',
      text: 'Flüge landen zu ungewöhnlichen Zeiten, Termine verschieben sich. Sie können Ihre Anfrage jederzeit per Formular, E-Mail oder WhatsApp senden. Ob ein Fahrzeug zum gewünschten Zeitpunkt verfügbar ist, bestätigen wir nach Prüfung.',
      spec: 'Erreichbarkeit',
    },
    {
      title: 'Sicherheit an erster Stelle',
      text: 'Jeder Chauffeur verfügt über die erforderliche Fahrerlaubnis und ein gepflegtes Auftreten. Wir achten auf regelmäßige Wartung und prüfen das Fahrzeug vor Fahrtbeginn. Auf der Straße fahren unsere Chauffeure aufmerksam und vorausschauend.',
      spec: 'Fahrt & Wartung',
    },
  ],

  expertise:
    'Ein Fahrer, der München gut kennt, kann Ihnen Zeit sparen. Unsere Chauffeure kennen den Flughafen München von den Terminals bis zu den Abholpunkten, den Marienplatz, die Messe München, BMW Welt und die Allianz Arena. Sie kennen die ruhigeren Strecken durch Schwabing, Maxvorstadt und Bogenhausen sowie die Verkehrswege in den wichtigsten Geschäftsvierteln. Diese Ortskenntnis hilft, die Route vorausschauend zu planen; Verkehr, Baustellen und Straßensperrungen bleiben jedoch Teil jeder Fahrt.',

  expertiseGroups: [
    ['Flughafen & Ankunft', 'Terminals, Abholpunkte, Übergabe'],
    ['Stadt & Kultur', 'Marienplatz, Englischer Garten, Schloss Nymphenburg, Viktualienmarkt'],
    ['Business & Veranstaltungen', 'Munich Business District, ICM, Messe München'],
    ['Sport & Freizeit', 'BMW Welt, Allianz Arena, Olympiapark'],
  ] as [string, string][],

  customerIntro:
    'Unser Service passt zu vielen unterschiedlichen Bedürfnissen, nicht nur zu einer Art von Fahrt.',

  customers: [
    {
      title: 'Geschäftsreisende und Firmenkunden',
      text: 'verlassen sich auf ruhige Fahrten zu Terminen, ohne Stress wegen Verkehr oder Zeitplan. Für wiederkehrende Wege stimmen wir Abholzeiten und Fahrzeugwunsch vorab ab.',
      icon: 'case',
    },
    {
      title: 'Touristen und Familien',
      text: 'genießen entspannte Stadtfahrten zu Münchens Sehenswürdigkeiten, mit Platz für Gepäck und ohne Sorge um den richtigen Weg. Für individuelle Touren steht Ihnen unser [[Privater Fahrer München]] zur Seite; Anregungen finden Sie unter [[München entdecken]].',
      icon: 'pin',
    },
    {
      title: 'Hochzeitspaare',
      text: 'planen ihren großen Tag mit einem abgestimmten Ablauf – von der Abholung über die Trauung bis zur Feier und Rückfahrt.',
      icon: 'spark',
    },
    {
      title: 'VIP-Gäste und Führungskräfte',
      text: 'fragen die First Class für zusätzlichen Komfort, Privatsphäre und eine ruhige Fahrt an.',
      icon: 'user',
    },
    {
      title: 'Eventbesucher',
      text: 'die zu Messen, Konferenzen oder dem Oktoberfest München fahren, schätzen eine abgestimmte Ankunft ohne Parkplatzsuche. Die genaue Absetzstelle stimmen wir vorab ab.',
      icon: 'calendar',
    },
    {
      title: 'Flughafenreisende',
      text: 'die am Flughafen München oder am Flughafen Salzburg landen, profitieren von Flugbeobachtung und einem vorab abgestimmten Treffpunkt. Details zu Wartezeit und Übergabe klären wir im Angebot.',
      icon: 'plane',
    },
  ],

  inclusionsIntro:
    'Wenn Sie bei Munich Limo Service buchen, wissen Sie, welche Leistungen für Ihre Fahrt abgestimmt sind. Die folgenden Punkte gehören zum vereinbarten Rahmen. Flughafenspezifische Leistungen gelten für Abholungen am Flughafen und werden im Angebot bestätigt.',

  inclusionsGeneral: [
    'Professioneller Chauffeur',
    'Geeignetes, gepflegtes Mercedes-Fahrzeug',
    'Abholung und Route nach vorheriger Abstimmung',
    'Unterstützung mit dem Gepäck, soweit möglich',
    'Abgestimmter Preis und Konditionen im Angebot',
    'Kontakt per E-Mail oder WhatsApp',
  ],

  inclusionsAirport: [
    'Flugbeobachtung bei Flughafenabholungen',
    'Meet & Greet nach vorheriger Abstimmung',
    'Abholpunkt und Übergabe werden vorab geklärt',
    'Wartezeit gemäß dem vereinbarten Angebot',
    'Gepäckhilfe nach Möglichkeit',
  ],

  inclusionsNote:
    'Nicht jede Leistung ist automatisch in jeder Fahrt enthalten. Maßgeblich sind das Angebot und die Buchungsbestätigung.',

  coverage:
    'Wir fahren durch ganz München und weit darüber hinaus. Unser Chauffeurservice München deckt die ganze Stadt ab, von Altstadt und Lehel bis Sendling, Haidhausen, Neuhausen und Giesing. Für Hochzeiten, Firmenveranstaltungen und besondere Anlässe steht Ihnen auch unser Event-Chauffeur-Service zur Verfügung. Wir bedienen zudem nahe gelegene Orte wie Freising, Garching und Dachau sowie längere Fahrten nach Augsburg, Ingolstadt, Rosenheim, Regensburg und Passau. Brauchen Sie eine Fahrt in Richtung der Berge? Wir fahren auch nach Berchtesgaden, Bad Reichenhall, an den Chiemsee und über die Grenze nach Salzburg. Für diese Strecke können Sie unseren [[Limousinenservice München Salzburg]] anfragen. Egal, wohin Ihre Reise Sie in Bayern, Österreich oder Deutschland führt, wir planen eine komfortable Fahrt.',

  regions: [
    {
      name: 'München',
      places: ['Altstadt', 'Lehel', 'Sendling', 'Haidhausen', 'Neuhausen', 'Giesing'],
    },
    {
      name: 'Münchner Umland',
      places: ['Freising', 'Garching', 'Dachau'],
    },
    {
      name: 'Bayern',
      places: ['Augsburg', 'Ingolstadt', 'Rosenheim', 'Regensburg', 'Passau', 'Berchtesgaden', 'Bad Reichenhall', 'Chiemsee'],
    },
    {
      name: 'Österreich',
      places: ['Salzburg'],
    },
  ],

  bookingIntro:
    'Sie verdienen eine Fahrt, die sich ruhig, sicher und gut organisiert anfühlt. Munich Limo Service bringt eine Mercedes-Flotte und erfahrene Chauffeure mit. Jede Anfrage beginnt mit Ihren Angaben; wir prüfen die Verfügbarkeit und stimmen Fahrzeug, Route und Preis mit Ihnen ab.',

  bookingText:
    'Buchen Sie noch heute Ihre Limousine in München. Fordern Sie Ihr unverbindliches Angebot per E-Mail oder WhatsApp an und erleben Sie den Komfort eines persönlich abgestimmten Chauffeurservice. Eine Fahrt gilt erst nach unserer Bestätigung als gebucht.',

  checklist: [
    'Datum und gewünschte Abholzeit',
    'Abholadresse und Ziel',
    'Anlass der Fahrt',
    'Personen- und Gepäckzahl',
    'Gewünschte Fahrzeugklasse',
    'Zwischenstopps oder besondere Wünsche',
  ],
};

export const faq: [string, string][] = [
  [
    'Was kostet es, eine Limousine in München zu mieten?',
    'Der Preis hängt von Fahrzeugklasse, Abhol- und Zielort, Dauer, Datum und möglichen Zwischenstopps ab. Sie erhalten vor der Buchung ein Angebot mit dem abgestimmten Preis und den enthaltenen Leistungen. Eine feste Preisliste für alle Fahrten veröffentlichen wir nicht.',
  ],
  [
    'Wie buche ich eine Limousine bei Munich Limo Service?',
    'Sie senden uns Ihre Anfrage über das Formular, per E-Mail oder über WhatsApp. Nennen Sie Route, Fahrzeugwunsch und gewünschte Zeit; wir prüfen die Verfügbarkeit und stimmen die Details mit Ihnen ab. Eine Buchung entsteht erst nach unserer Bestätigung.',
  ],
  [
    'Ist der Limousinenservice auch nachts oder am Wochenende verfügbar?',
    'Anfragen sind rund um die Uhr möglich. Ob ein Fahrzeug zu Ihrer gewünschten Zeit verfügbar ist, prüfen wir individuell und bestätigen es im Angebot.',
  ],
  [
    'Wie viele Personen und Koffer passen in eine Limousine?',
    'Das hängt von der Fahrzeugklasse und der konkreten Konfiguration ab. Nennen Sie uns Personen- und Gepäckzahl; wir schlagen eine passende Klasse vor und bestätigen die Kapazität im Angebot. Für E-Klasse, S-Klasse und V-Klasse gelten unterschiedliche Platzverhältnisse.',
  ],
  [
    'Kann ich einen Flughafentransfer buchen, wenn sich mein Flug verspätet?',
    'Ja, Sie können den Transfer mit Flugnummer anfragen. Wir behalten die Ankunft im Blick und stimmen den Abholzeitpunkt mit Ihnen ab. Die konkreten Bedingungen für Wartezeit und Übergabe halten wir im Angebot fest.',
  ],
];
