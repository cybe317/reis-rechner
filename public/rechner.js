// Rechen- und Eingabelogik (ohne DOM), Regeln aus docs/SPEC.md e) und f).
// Liest alle Werte aus REZEPTDATEN (rezeptdaten.js).

const HINWEISE = {
  leer: "Bitte gib eine Menge ein.",
  keineZahl: "Bitte gib eine Zahl ein, z. B. 250 oder 1,5.",
  nichtPositiv: "Bitte gib eine Menge größer als 0 ein.",
  portionsSchritt: "Portionen gehen in 0,5er-Schritten, z. B. 1 oder 1,5.",
  zuKlein: "Diese Menge ist zu klein. Gib mindestens {min} g gekochten Reis ein.",
};

const RECHEN_TOLERANZ = 1e-9; // fängt Gleitkommafehler wie 2,4999… ab

// Kaufmännisch auf ein Vielfaches von "schritt" runden (,5 rundet auf).
function rundeAuf(wert, schritt) {
  return Math.floor(wert / schritt + 0.5 + RECHEN_TOLERANZ) * schritt;
}

function formatiereZahl(zahl) {
  return String(zahl).replace(".", ",");
}

function fuelleVorlage(vorlage, werte) {
  return vorlage.replace(/\{(\w+)\}/g, (ganz, schluessel) =>
    schluessel in werte ? String(werte[schluessel]) : ganz
  );
}

// Liefert { zahl } oder { hinweis }.
function leseEingabe(text) {
  const bereinigt = String(text ?? "").trim();
  if (bereinigt === "") return { hinweis: HINWEISE.leer };
  if (!/^-?(\d+([.,]\d+)?|[.,]\d+)$/.test(bereinigt)) {
    return { hinweis: HINWEISE.keineZahl };
  }
  const zahl = Number(bereinigt.replace(",", "."));
  if (zahl <= 0) return { hinweis: HINWEISE.nichtPositiv };
  return { zahl };
}

function kleinsteGekochteMenge(sorte) {
  const halberSchritt = REZEPTDATEN.rundung.reisGramm / 2;
  return Math.ceil(halberSchritt * sorte.kochfaktor - RECHEN_TOLERANZ);
}

function istErlaubterPortionsSchritt(anzahl) {
  const vielfaches = anzahl / REZEPTDATEN.portionsSchritt;
  return Math.abs(vielfaches - Math.round(vielfaches)) < RECHEN_TOLERANZ;
}

function erstelleUeberschrift(sorte, modus, zahl, portionsArt) {
  if (modus === "gramm") {
    return `${sorte.name} · ${formatiereZahl(zahl)} g gekochter Reis`;
  }
  const wort = zahl === 1 ? "Portion" : "Portionen";
  const art = REZEPTDATEN.portionen[portionsArt].name;
  return `${sorte.name} · ${formatiereZahl(zahl)} ${wort} ${art}`;
}

function erstelleSchritte(sorte, reisGramm, wasserMilliliter) {
  const werte = {
    reis: reisGramm,
    wasser: wasserMilliliter,
    einweichzeit: sorte.einweichzeitMinuten,
    garzeit: sorte.garzeitMinuten,
    ruhezeit: sorte.ruhezeitMinuten,
  };
  return sorte.schritte.map((schritt) => {
    const vorlage =
      typeof schritt === "string" ? REZEPTDATEN.standardSchritte[schritt] : schritt;
    return { titel: vorlage.titel, text: fuelleVorlage(vorlage.text, werte) };
  });
}

// Hauptfunktion.
// anfrage = { sorte: "basmati"|"jasmin"|"sushi", modus: "gramm"|"portionen",
//             portionsArt: "beilage"|"hauptgericht", eingabe: string }
// Ergebnis: { hinweis } oder { ueberschrift, reisGramm, wasserMilliliter, schritte }
function berechneRezept(anfrage) {
  const sorte = REZEPTDATEN.sorten[anfrage.sorte];
  const gelesen = leseEingabe(anfrage.eingabe);
  if (gelesen.hinweis) return { hinweis: gelesen.hinweis };
  const zahl = gelesen.zahl;

  let reisRoh;
  if (anfrage.modus === "portionen") {
    if (!istErlaubterPortionsSchritt(zahl)) {
      return { hinweis: HINWEISE.portionsSchritt };
    }
    reisRoh = zahl * REZEPTDATEN.portionen[anfrage.portionsArt].grammTrocken;
  } else {
    reisRoh = zahl / sorte.kochfaktor;
  }

  const reisGramm = rundeAuf(reisRoh, REZEPTDATEN.rundung.reisGramm);
  if (reisGramm === 0) {
    return {
      hinweis: fuelleVorlage(HINWEISE.zuKlein, { min: kleinsteGekochteMenge(sorte) }),
    };
  }

  const wasserMilliliter = rundeAuf(
    reisGramm * sorte.wasserProGramm,
    REZEPTDATEN.rundung.wasserMilliliter
  );

  return {
    ueberschrift: erstelleUeberschrift(sorte, anfrage.modus, zahl, anfrage.portionsArt),
    reisGramm,
    wasserMilliliter,
    schritte: erstelleSchritte(sorte, reisGramm, wasserMilliliter),
  };
}
