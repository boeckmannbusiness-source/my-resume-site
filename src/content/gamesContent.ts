import {
  GAMES_CANONICAL,
  REFOMA_CANONICAL,
  REFOMA_DE_CANONICAL,
  REFOMA_MANUAL_URL,
  REFOMA_OG_IMAGE,
  REFOMA_PLAY_STORE_URL,
  SITE_URL,
  type ContentLanguage,
  type ScreenshotKey,
} from "@/config/games";

export type FeatureIconKey =
  | "trophy"
  | "users"
  | "transfers"
  | "sparkles"
  | "landmark"
  | "newspaper";

export interface GamesIndexContent {
  seo: {
    title: string;
    description: string;
    imageAlt: string;
  };
  backToHome: string;
  kicker: string;
  h1: string;
  intro: string;
  featured: {
    eyebrow: string;
    name: string;
    description: string;
    tags: string[];
    cta: string;
    iconAlt: string;
  };
  goalRush: {
    eyebrow: string;
    name: string;
    description: string;
    status: string;
    linkLabel: string;
    externalNote: string;
  };
  more: string;
}

export interface RefomaContent {
  seo: {
    title: string;
    description: string;
    imageAlt: string;
  };
  breadcrumb: {
    home: string;
    games: string;
    current: string;
  };
  hero: {
    badges: string[];
    h1: string;
    subline: string;
    manualCta: string;
    statusPill: string;
    storeCta: string;
    screenshotAlt: string;
    facts: string[];
  };
  features: {
    kicker: string;
    title: string;
    items: Array<{
      icon: FeatureIconKey;
      title: string;
      description: string;
    }>;
  };
  worlds: {
    kicker: string;
    title: string;
    intro: string;
    regions: string[];
    disclaimer: string;
  };
  gallery: {
    kicker: string;
    title: string;
    intro: string;
    openLabel: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    dialogHint: string;
    items: Array<{
      key: ScreenshotKey;
      caption: string;
      alt: string;
    }>;
  };
  howItPlays: {
    kicker: string;
    title: string;
    steps: Array<{
      title: string;
      description: string;
    }>;
  };
  faq: {
    kicker: string;
    title: string;
    items: Array<{
      question: string;
      answerBefore: string;
      linkLabel?: string;
      answerAfter?: string;
    }>;
  };
  cta: {
    kicker: string;
    title: string;
    text: string;
    manualCta: string;
    storeCta: string;
    status: string;
  };
  structuredData: {
    genre: string[];
    inLanguage: string[];
    breadcrumbHomeName: string;
  };
}

const en: {
  games: GamesIndexContent;
  refoma: RefomaContent;
} = {
  games: {
    seo: {
      title: "Games & Experiments | Julian Böckmann",
      description:
        "Games and experiments I build on the side: REFOMA Pro, a retro football manager available on Google Play, and Goal Rush, a hyper casual idle soccer app.",
      imageAlt: "REFOMA Pro feature graphic with pixel logo and game screens",
    },
    backToHome: "Back to home",
    kicker: "Games",
    h1: "Games & Experiments",
    intro:
      "Games and experiments I build on the side. Some are still in development, others are already playable.",
    featured: {
      eyebrow: "Featured project",
      name: "REFOMA Pro",
      description:
        "Retro football manager in pixel look with free entry on Google Play. You take charge of your own club in five fictional game worlds and plan the season: choose one of six formations, set your starting eleven and manage transfers, contracts, wages, training and youth development. On matchday a live ticker and 40 pixel scenes follow the game, with tactical changes at halftime, up to three substitutes and a newspaper report on goals, cards, injuries and player ratings. Between matchdays you handle sponsors, ticket prices, stadium expansion, finances and loans — in Career mode with board objectives and three difficulty levels, or in Endless mode with no fixed season goal. The game has no coins, no ads and no monetization, can be played offline and is available in five languages.",
      tags: ["In development", "On Google Play", "Pixel Art", "Football Manager"],
      cta: "View REFOMA Pro",
      iconAlt: "REFOMA Pro app icon: pixel-art football goal with a ball and the letter R",
    },
    goalRush: {
      eyebrow: "Playable project",
      name: "Goal Rush",
      description: "Hyper casual idle soccer app",
      status: "Soon as Android App available",
      linkLabel: "Open Goal Rush",
      externalNote: "Opens the external Goal Rush web app in a new tab.",
    },
    more: "More games coming",
  },
  refoma: {
    seo: {
      title: "REFOMA Pro – Retro Soccer Manager for Android | Julian Böckmann",
      description:
        "REFOMA Pro is a retro soccer manager for Android in pixel art: squad, tactics, transfers, youth, stadium and board across five fictional worlds. Free on Google Play, no ads, playable offline.",
      imageAlt: "REFOMA Pro feature graphic showing the pixel logo and three game screens",
    },
    breadcrumb: {
      home: "Home",
      games: "Games",
      current: "REFOMA Pro",
    },
    hero: {
      badges: ["In development", "Android – available"],
      h1: "REFOMA Pro – Retro Football Manager",
      subline:
        "A pixel-look management simulation: squad, tactics, transfers, youth, stadium and board — with career and endless modes across five game worlds.",
      manualCta: "Open the player manual",
      statusPill: "Now available on Google Play",
      storeCta: "Get it on Google Play",
      screenshotAlt:
        "REFOMA Pro matchday screen with fixtures and results in pixel-art style",
      facts: ["5 game worlds", "5 languages", "Career & endless", "Pixel art"],
    },
    features: {
      kicker: "Features",
      title: "What awaits you",
      items: [
        {
          icon: "trophy",
          title: "Career under pressure",
          description:
            "Board, season goals, mid-season reviews, confidence, warning levels, dismissal and new club offers.",
        },
        {
          icon: "users",
          title: "Squad & tactics",
          description:
            "Formations, line-up, training, training camps, injuries and suspensions.",
        },
        {
          icon: "transfers",
          title: "Transfer market & contracts",
          description:
            "Free agents with signing fees, contract terms, extensions and talents.",
        },
        {
          icon: "sparkles",
          title: "Youth & future",
          description:
            "Five development levels, talents and gems, and your own academy.",
        },
        {
          icon: "landmark",
          title: "Stadium & finances",
          description:
            "Standing, seated and covered places, floodlights, scoreboard, upkeep, renovation, ticket prices, sponsors, loans and fixed-term deposits.",
        },
        {
          icon: "newspaper",
          title: "Retro matchday",
          description:
            "Goal scenes, text mode, newspaper, cup and goalscorers.",
        },
      ],
    },
    worlds: {
      kicker: "Game worlds",
      title: "Five game worlds",
      intro:
        "Five game worlds to choose from: the Fantasy League and the fictional 1991/92 worlds of Germany, England, Italy and Spain.",
      regions: [
        "Fantasy League",
        "Germany 1991/92",
        "England 1991/92",
        "Italy 1991/92",
        "Spain 1991/92",
      ],
      disclaimer:
        "REFOMA Pro is an independent retro football manager project. The game worlds and clubs are fictional; there is no connection to official football manager brands or leagues.",
    },
    gallery: {
      kicker: "Gallery",
      title: "Screenshots",
      intro:
        "A look at squad planning, contracts, stadium, finances, board and cup — captured from the game.",
      openLabel: "Open screenshot in large view:",
      closeLabel: "Close screenshot view",
      prevLabel: "Previous screenshot",
      nextLabel: "Next screenshot",
      dialogHint: "Use the arrow keys to switch between screenshots. Escape closes the view.",
      items: [
        {
          key: "squad",
          caption: "Squad & line-up",
          alt: "REFOMA Pro squad screen with the starting line-up on the pitch and the bench, in pixel-art style",
        },
        {
          key: "contracts",
          caption: "Contracts & squad list",
          alt: "REFOMA Pro squad list showing contract terms, expiring contracts and injuries",
        },
        {
          key: "stadium",
          caption: "Stadium expansion",
          alt: "REFOMA Pro stadium screen with 28,000 seats and the next expansion step",
        },
        {
          key: "finance",
          caption: "Finances & ticket prices",
          alt: "REFOMA Pro finance overview with season balance and a ticket price slider",
        },
        {
          key: "career",
          caption: "Board & season goal",
          alt: "REFOMA Pro board screen showing the season goal, confidence and fan mood",
        },
        {
          key: "cup",
          caption: "Cup",
          alt: "REFOMA Pro cup screen showing the current round and your path through the competition",
        },
      ],
    },
    howItPlays: {
      kicker: "How it plays",
      title: "This is how it plays",
      steps: [
        {
          title: "Set up and train your squad.",
          description:
            "Choose the formation and starting eleven, then assign training to your players. You have to replace injured and suspended players.",
        },
        {
          title: "Experience matchday with scenes or text mode.",
          description:
            "On matchday you can follow the game in text mode or watch the goal scenes in pixel look. Results and goalscorers then appear in the newspaper.",
        },
        {
          title: "Plan the season: transfers, contracts, youth, stadium and finances.",
          description:
            "Between matchdays you handle signings, contract extensions, youth development, stadium expansion and the budget.",
        },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          question: "What is REFOMA Pro?",
          answerBefore:
            "REFOMA Pro is a retro football manager simulation in pixel look. You run a club through the season, covering squad, tactics, transfers, youth, stadium and board. It offers a career mode and an endless mode across five game worlds.",
        },
        {
          question: "Which devices can I play it on?",
          answerBefore:
            "REFOMA Pro is available for Android on Google Play. Development is ongoing.",
        },
        {
          question: "Which languages is the game available in?",
          answerBefore:
            "The game is available in German, English, Italian, Spanish and French.",
        },
        {
          question: "Is REFOMA Pro an official Bundesliga manager game?",
          answerBefore:
            "No. REFOMA Pro is an independent project. The game worlds and clubs are fictional, and there is no connection to official football manager brands or leagues.",
        },
        {
          question: "Where can I find the manual and rules?",
          answerBefore: "The manual and rules are available in the ",
          linkLabel: "player manual",
          answerAfter: ".",
        },
        {
          question: "When will the game be released?",
          answerBefore:
            "REFOMA Pro is available now for Android on Google Play. Development continues with updates.",
        },
        {
          question: "What inspired REFOMA Pro?",
          answerBefore:
            "REFOMA Pro takes inspiration from classic 1990s football managers such as Bundesliga Manager Professional (BMP), known in English as The Manager. It is an independent game with fictional worlds, clubs and players.",
        },
      ],
    },
    cta: {
      kicker: "Manual & status",
      title: "All rules, screens and mechanics",
      text: "Every screen, rule and mechanic is documented in the player manual.",
      manualCta: "Open the player manual",
      storeCta: "Get it on Google Play",
      status: "Now available on Google Play",
    },
    structuredData: {
      genre: ["Retro Football Manager", "Football Manager", "Management Simulation"],
      inLanguage: ["de", "en", "it", "es", "fr"],
      breadcrumbHomeName: "Home",
    },
  },
};

const de: {
  games: GamesIndexContent;
  refoma: RefomaContent;
} = {
  games: {
    seo: {
      title: "Spiele & Experimente | Julian Böckmann",
      description:
        "Spiele und Experimente, die ich nebenbei entwickle: REFOMA Pro, ein Retro-Fußballmanager bei Google Play, und Goal Rush, eine Hyper-Casual-Idle-Fußball-App.",
      imageAlt: "REFOMA-Pro-Feature-Grafik mit Pixel-Logo und Spielbildschirmen",
    },
    backToHome: "Zurück zur Startseite",
    kicker: "Spiele",
    h1: "Spiele & Experimente",
    intro:
      "Spiele und Experimente, die ich nebenbei entwickle. Manche stecken noch in der Entwicklung, andere sind bereits spielbar.",
    featured: {
      eyebrow: "Vorgestelltes Projekt",
      name: "REFOMA Pro",
      description:
        "Retro-Fußballmanager im Pixel-Look mit kostenlosem Einstieg über Google Play. Du übernimmst deinen eigenen Verein in fünf fiktiven Spielwelten und planst die Saison: Du wählst eine von sechs Formationen, legst die Startelf fest und kümmerst dich um Transfers, Verträge, Gehälter, Training und Jugendentwicklung. Am Spieltag verfolgst du die Partie über einen Live-Ticker und 40 Spielszenen im Pixelstil, mit taktischen Änderungen in der Halbzeit, bis zu drei Auswechslungen und einem Zeitungsbericht zu Toren, Karten, Verletzungen und Spielernoten. Zwischen den Spieltagen verwaltest du Sponsoren, Eintrittspreise, Stadionausbau, Finanzen und Kredite – im Karrieremodus mit Saisonzielen des Vorstands und drei Schwierigkeitsgraden oder im Endlosmodus ohne festes Saisonziel. Das Spiel hat keine Coins, keine Werbung und keine Monetarisierung, ist offline spielbar und in fünf Sprachen verfügbar.",
      tags: ["In Entwicklung", "Bei Google Play", "Pixel-Art", "Fußballmanager"],
      cta: "REFOMA Pro ansehen",
      iconAlt: "REFOMA-Pro-App-Icon: Pixel-Art-Fußballtor mit Ball und dem Buchstaben R",
    },
    goalRush: {
      eyebrow: "Spielbares Projekt",
      name: "Goal Rush",
      description: "Hyper-Casual-Idle-Fußball-App",
      status: "Demnächst als Android-App verfügbar",
      linkLabel: "Goal Rush öffnen",
      externalNote: "Öffnet die externe Goal-Rush-Web-App in einem neuen Tab.",
    },
    more: "Weitere Spiele folgen",
  },
  refoma: {
    seo: {
      title: "REFOMA Pro – Retro-Fußballmanager für Android | Julian Böckmann",
      description:
        "REFOMA Pro ist ein Retro-Fußballmanager für Android im Pixel-Look: Kader, Taktik, Transfers, Jugend, Stadion und Vorstand in fünf Spielwelten. Kostenlos bei Google Play, ohne Werbung, offline spielbar.",
      imageAlt: "REFOMA-Pro-Feature-Grafik mit Pixel-Logo und drei Spielbildschirmen",
    },
    breadcrumb: {
      home: "Startseite",
      games: "Spiele",
      current: "REFOMA Pro",
    },
    hero: {
      badges: ["Android – verfügbar", "Entwicklung läuft weiter"],
      h1: "REFOMA Pro – der Retro-Fußballmanager",
      subline:
        "Manager-Simulation im Pixel-Look: Kader, Taktik, Transfers, Jugend, Stadion und Vorstand – mit Karriere- und Endlos-Modus in fünf Spielwelten.",
      manualCta: "Zum Spielerhandbuch",
      statusPill: "Jetzt bei Google Play verfügbar",
      storeCta: "Bei Google Play ansehen",
      screenshotAlt:
        "REFOMA Pro Spieltag-Ansicht mit Paarungen und Ergebnissen im Pixel-Look",
      facts: ["5 Spielwelten", "5 Sprachen", "Karriere & Endlos", "Pixel-Art"],
    },
    features: {
      kicker: "Funktionen",
      title: "Was dich erwartet",
      items: [
        {
          icon: "trophy",
          title: "Karriere mit Druck",
          description:
            "Vorstand, Saisonziele, Zwischenbilanzen, Vertrauen, Warnstufen, Entlassung und neue Vereinsangebote.",
        },
        {
          icon: "users",
          title: "Kader & Taktik",
          description:
            "Formationen, Aufstellung, Training, Trainingslager, Verletzungen und Sperren.",
        },
        {
          icon: "transfers",
          title: "Transfermarkt & Verträge",
          description:
            "Vereinslose mit Handgeld, Laufzeiten, Verlängerungen und Talente.",
        },
        {
          icon: "sparkles",
          title: "Jugend & Zukunft",
          description:
            "Fünf Förderstufen, Talente und Juwele, eigener Nachwuchs.",
        },
        {
          icon: "landmark",
          title: "Stadion & Finanzen",
          description:
            "Steh-, Sitz- und überdachte Plätze, Flutlicht, Anzeigetafel, Unterhalt, Renovierung, Ticketpreise, Sponsoren, Kredite und Festgeld.",
        },
        {
          icon: "newspaper",
          title: "Retro-Spieltag",
          description:
            "Torszenen, Textmodus, Zeitung, Pokal und Torschützen.",
        },
      ],
    },
    worlds: {
      kicker: "Spielwelten",
      title: "Fünf Spielwelten",
      intro:
        "Fünf Spielwelten stehen zur Wahl: die Fantasy League sowie die fiktiven 1991/92-Welten Deutschland, England, Italien und Spanien.",
      regions: [
        "Fantasy League",
        "Deutschland 1991/92",
        "England 1991/92",
        "Italien 1991/92",
        "Spanien 1991/92",
      ],
      disclaimer:
        "REFOMA Pro ist ein eigenständiges, unabhängiges Retro-Fußballmanager-Projekt. Die Spielwelten und Vereine sind fiktiv; es besteht keine Verbindung zu offiziellen Fußball-Manager-Marken oder Ligen.",
    },
    gallery: {
      kicker: "Galerie",
      title: "Screenshots",
      intro:
        "Ein Einblick in Kaderplanung, Verträge, Stadion, Finanzen, Vorstand und Pokal – aufgenommen aus dem Spiel.",
      openLabel: "Screenshot in großer Ansicht öffnen:",
      closeLabel: "Screenshot-Ansicht schließen",
      prevLabel: "Vorheriger Screenshot",
      nextLabel: "Nächster Screenshot",
      dialogHint:
        "Mit den Pfeiltasten wechselst du zwischen den Screenshots. Escape schließt die Ansicht.",
      items: [
        {
          key: "squad",
          caption: "Kader & Aufstellung",
          alt: "REFOMA-Pro-Kaderansicht mit Startelf auf dem Spielfeld und Bank im Pixel-Look",
        },
        {
          key: "contracts",
          caption: "Verträge & Kaderbank",
          alt: "REFOMA-Pro-Kaderbank mit Vertragslaufzeiten, auslaufenden Verträgen und Verletzungen",
        },
        {
          key: "stadium",
          caption: "Stadionausbau",
          alt: "REFOMA-Pro-Stadionansicht mit 28.000 Plätzen und dem nächsten Ausbauschritt",
        },
        {
          key: "finance",
          caption: "Finanzen & Ticketpreise",
          alt: "REFOMA-Pro-Finanzübersicht mit Saisonbilanz und Regler für den Eintrittspreis",
        },
        {
          key: "career",
          caption: "Vorstand & Saisonziel",
          alt: "REFOMA-Pro-Vorstandsansicht mit Saisonziel, Vertrauen und Fanstimmung",
        },
        {
          key: "cup",
          caption: "Pokal",
          alt: "REFOMA-Pro-Pokalansicht mit aktueller Runde und dem eigenen Weg durch den Wettbewerb",
        },
      ],
    },
    howItPlays: {
      kicker: "So spielt es sich",
      title: "So spielt es sich",
      steps: [
        {
          title: "Kader aufstellen und trainieren.",
          description:
            "Du legst die Formation und die Startelf fest und verteilst das Training auf deine Spieler. Verletzte und gesperrte Spieler musst du dabei ersetzen.",
        },
        {
          title: "Spieltag mit Szenen oder Textmodus erleben.",
          description:
            "Am Spieltag kannst du die Partie im Textmodus verfolgen oder die Torszenen im Pixel-Look ansehen. Ergebnisse und Torschützen landen anschließend in der Zeitung.",
        },
        {
          title: "Saison planen: Transfers, Verträge, Jugend, Stadion und Finanzen.",
          description:
            "Zwischen den Spieltagen kümmerst du dich um Zugänge, Vertragsverlängerungen, den Nachwuchs, den Stadionausbau und das Budget.",
        },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Häufige Fragen",
      items: [
        {
          question: "Was ist REFOMA Pro?",
          answerBefore:
            "REFOMA Pro ist eine Retro-Fußballmanager-Simulation im Pixel-Look. Du führst einen Verein über die Saison: Kader, Taktik, Transfers, Jugend, Stadion und Vorstand gehören dazu. Es gibt einen Karriere- und einen Endlos-Modus in fünf Spielwelten.",
        },
        {
          question: "Auf welchen Geräten kann ich es spielen?",
          answerBefore:
            "REFOMA Pro ist für Android bei Google Play verfügbar. Die Entwicklung läuft weiter.",
        },
        {
          question: "In welchen Sprachen ist das Spiel verfügbar?",
          answerBefore:
            "Das Spiel ist auf Deutsch, Englisch, Italienisch, Spanisch und Französisch verfügbar.",
        },
        {
          question: "Ist REFOMA Pro ein offizielles Bundesliga-Manager-Spiel?",
          answerBefore:
            "Nein. REFOMA Pro ist ein eigenständiges, unabhängiges Projekt. Die Spielwelten und Vereine sind fiktiv, und es besteht keine Verbindung zu offiziellen Fußball-Manager-Marken oder Ligen.",
        },
        {
          question: "Wo finde ich Anleitung und Regeln?",
          answerBefore: "Die Anleitung und die Regeln stehen im ",
          linkLabel: "Spielerhandbuch",
          answerAfter: ".",
        },
        {
          question: "Wann erscheint das Spiel?",
          answerBefore:
            "REFOMA Pro ist ab sofort für Android bei Google Play verfügbar. Die Entwicklung läuft mit Updates weiter.",
        },
        {
          question: "Was hat REFOMA Pro inspiriert?",
          answerBefore:
            "REFOMA Pro orientiert sich an klassischen Fußball-Managern der 1990er-Jahre wie dem Bundesliga Manager Professional (BMP), der im Englischen als The Manager bekannt war. Es ist ein eigenständiges Spiel mit fiktiven Welten, Vereinen und Spielern.",
        },
      ],
    },
    cta: {
      kicker: "Handbuch & Status",
      title: "Alle Regeln, Bildschirme und Mechanismen",
      text: "Alle Regeln, Spielbildschirme und Mechanismen sind im Spielerhandbuch dokumentiert.",
      manualCta: "Zum Spielerhandbuch",
      storeCta: "Bei Google Play ansehen",
      status: "Jetzt bei Google Play verfügbar",
    },
    structuredData: {
      genre: ["Retro-Fußballmanager", "Fußballmanager", "Managementsimulation"],
      inLanguage: ["de", "en", "it", "es", "fr"],
      breadcrumbHomeName: "Startseite",
    },
  },
};

export const gamesContent: Record<ContentLanguage, { games: GamesIndexContent; refoma: RefomaContent }> = {
  en,
  de,
};

/** Builds the JSON-LD blocks for /games/refoma-pro and /de/games/refoma-pro. */
export function buildRefomaJsonLd(language: ContentLanguage) {
  const content = gamesContent[language].refoma;
  const canonical = language === "de" ? REFOMA_DE_CANONICAL : REFOMA_CANONICAL;

  const videoGame = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "REFOMA Pro",
    description: content.hero.subline,
    genre: content.structuredData.genre,
    inLanguage: content.structuredData.inLanguage,
    gamePlatform: ["Android"],
    image: REFOMA_OG_IMAGE,
    url: canonical,
    sameAs: [REFOMA_PLAY_STORE_URL],
    author: {
      "@type": "Person",
      name: "Julian Böckmann",
    },
    publisher: {
      "@type": "Person",
      name: "Julian Böckmann",
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: language,
    mainEntity: content.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.linkLabel
          ? `${item.answerBefore}${item.linkLabel} (${REFOMA_MANUAL_URL})${item.answerAfter ?? ""}`
          : `${item.answerBefore}${item.answerAfter ?? ""}`,
      },
    })),
  };

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: content.structuredData.breadcrumbHomeName,
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: content.breadcrumb.games,
        item: GAMES_CANONICAL,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: content.breadcrumb.current,
        item: canonical,
      },
    ],
  };

  return [videoGame, faqPage, breadcrumbList];
}

/** Builds the JSON-LD breadcrumb for the /games overview. */
export function buildGamesJsonLd(language: ContentLanguage) {
  const content = gamesContent[language].games;
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: content.h1,
      description: content.seo.description,
      url: GAMES_CANONICAL,
      inLanguage: language,
      isPartOf: {
        "@type": "WebSite",
        name: "Julian Böckmann",
        url: `${SITE_URL}/`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: gamesContent[language].refoma.structuredData.breadcrumbHomeName,
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: content.kicker,
          item: GAMES_CANONICAL,
        },
      ],
    },
  ];
}
