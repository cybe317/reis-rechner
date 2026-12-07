// Zentrale Rezeptdaten – die EINZIGE Stelle für Wassermengen, Kochfaktoren,
// Zeiten, Portionsgrößen und Anleitungstexte (siehe docs/SPEC.md).
//
// ACHTUNG: Alle Zahlen sind STARTWERTE. Mit dem eigenen Reis prüfen und
// bei Bedarf hier anpassen.
//
// Platzhalter in Texten: {reis} {wasser} {einweichzeit} {garzeit} {ruhezeit}
//
// Alle Zahlen höchstens mit zwei Nachkommastellen (exakte Ganzzahlrechnung).

const REZEPTDATEN = {
  // Gramm trockener Reis pro Portion (Startwerte)
  portionen: {
    beilage: { name: "Beilage", grammTrocken: 70 },
    hauptgericht: { name: "Hauptgericht", grammTrocken: 120 },
  },

  // Rundung: trockener Reis auf 5 g, Wasser auf 10 ml
  rundung: { reisGramm: 5, wasserMilliliter: 10 },

  // Portionen nur in diesen Schritten
  portionsSchritt: 0.5,

  // Obergrenzen der Eingabe
  grenzen: { grammGekochtMax: 10000, portionenMax: 50 },

  // Kurzüberblick unter den Mengen (groß, wenig Text)
  deckelTexte: {
    offen: "ohne Deckel",
    zu: "Deckel drauf",
    zuLassen: "Deckel zu lassen",
  },
  ueberblick: [
    { titel: "Einweichen", wert: "{einweichzeit} min", nurBeiEinweichen: true },
    { titel: "Aufkochen", wert: "hohe Hitze", deckel: "offen" },
    { titel: "Garen", wert: "{garzeit} min", zusatz: "kleinste Stufe", deckel: "zu" },
    { titel: "Ruhen", wert: "{ruhezeit} min", zusatz: "vom Herd", deckel: "zuLassen" },
  ],

  // Schritte, die bei mehreren Sorten gleich lauten
  standardSchritte: {
    aufkochen: {
      titel: "Aufkochen",
      text: "Reis und {wasser} ml Wasser in einen Topf mit passendem Deckel geben und ohne Deckel bei hoher Hitze aufkochen.",
    },
    hitzeReduzieren: {
      titel: "Hitze reduzieren",
      text: "Sobald es sprudelnd kocht, einmal umrühren und die Hitze auf die niedrigste Stufe stellen.",
    },
    deckel: {
      titel: "Deckel",
      text: "Deckel auflegen und ab jetzt nicht mehr öffnen.",
    },
    garen: {
      titel: "Garen",
      text: "{garzeit} Minuten bei niedrigster Hitze garen.",
    },
    ruhen: {
      titel: "Ruhen",
      text: "Topf vom Herd nehmen und {ruhezeit} Minuten geschlossen ruhen lassen.",
    },
    einweichen: {
      titel: "Einweichen",
      text: "Den Reis {einweichzeit} Minuten in kaltem Wasser einweichen, dann in einem Sieb gut abtropfen lassen.",
      nurBeiEinweichen: true, // entfällt bei Einweichzeit 0 – wie die Überblick-Kachel
    },
    auflockern: {
      titel: "Servieren",
      text: "Mit einer Gabel auflockern.",
    },
  },

  sorten: {
    basmati: {
      name: "Basmati",
      wasserProGramm: 1.5,
      kochfaktor: 2.5,
      garzeitMinuten: 12,
      ruhezeitMinuten: 10,
      einweichzeitMinuten: 20,
      schritte: [
        {
          titel: "Waschen",
          text: "{reis} g Reis in einem Sieb unter kaltem Wasser spülen, bis das Wasser fast klar ist (ca. 3×).",
        },
        "einweichen",
        "aufkochen",
        "hitzeReduzieren",
        "deckel",
        "garen",
        "ruhen",
        "auflockern",
      ],
    },

    jasmin: {
      name: "Jasmin",
      wasserProGramm: 1.4,
      kochfaktor: 2.3,
      garzeitMinuten: 12,
      ruhezeitMinuten: 10,
      einweichzeitMinuten: 0,
      schritte: [
        {
          titel: "Waschen",
          text: "{reis} g Reis in einem Sieb kurz unter kaltem Wasser spülen (2–3×), gut abtropfen lassen.",
        },
        "einweichen",
        "aufkochen",
        "hitzeReduzieren",
        "deckel",
        "garen",
        "ruhen",
        "auflockern",
      ],
    },

    sushi: {
      name: "Sushi",
      wasserProGramm: 1.2,
      kochfaktor: 2.2,
      garzeitMinuten: 13,
      ruhezeitMinuten: 15,
      einweichzeitMinuten: 30,
      schritte: [
        {
          titel: "Waschen",
          text: "{reis} g Reis in einer Schüssel mit kaltem Wasser waschen, dabei mit der Hand bewegen; Wasser abgießen und wiederholen, bis es klar ist (4–5×).",
        },
        "einweichen",
        "aufkochen",
        {
          titel: "Hitze reduzieren",
          text: "Sobald es sprudelnd kocht, die Hitze auf die niedrigste Stufe stellen. Nicht umrühren.",
        },
        "deckel",
        "garen",
        "ruhen",
        {
          titel: "Servieren",
          text: "Vorsichtig mit einem angefeuchteten Spatel auflockern.",
        },
      ],
      // Würzung pro 100 g trockenem Reis (Startwerte); erste Variante = Standard.
      // Angezeigt in Löffelmaßen (siehe SPEC k): unter ⅛ TL → 1 Prise/Spritzer,
      // unter 1 EL → TL in Vierteln, ab 1 EL → EL in Hälften.
      wuerzung: {
        teeloeffelProEssloeffel: 3,
        // Löffelmaße je Zutat (Startwerte); der Essig heißt wie die gewählte Variante
        zutatArten: {
          essig: { einheit: "ml", proTeeloeffel: 5, kleinmenge: "Spritzer" },
          zucker: { name: "Zucker", einheit: "g", proTeeloeffel: 4, kleinmenge: "Prise" },
          salz: { name: "Salz", einheit: "g", proTeeloeffel: 6, kleinmenge: "Prise" },
        },
        anleitung:
          "Essig, Zucker und Salz in einem kleinen Topf erwärmen, bis sich alles gelöst hat (nicht kochen). Nach dem Ruhen über den heißen Reis träufeln und mit einem Spatel vorsichtig unterheben.",
        varianten: {
          reisessig: {
            name: "Reisessig",
            zutaten: [
              { art: "essig", proHundertGramm: 20 },
              { art: "zucker", proHundertGramm: 7 },
              { art: "salz", proHundertGramm: 2 },
            ],
          },
          weinessig: {
            name: "Weinessig",
            zutaten: [
              { art: "essig", proHundertGramm: 15 },
              { art: "zucker", proHundertGramm: 8 },
              { art: "salz", proHundertGramm: 2 },
            ],
          },
        },
      },
    },
  },
};
