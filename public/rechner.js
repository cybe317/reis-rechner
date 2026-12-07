// Rechen- und Eingabelogik (ohne DOM), Regeln aus docs/SPEC.md e), f), j), k).
// Liest alle Werte aus REZEPTDATEN (rezeptdaten.js).
//
// Exakte Rechnung: Eingaben und Datenwerte werden in Hundertstel (ganze Zahlen)
// umgerechnet; gerundet wird nur mit ganzen Zahlen – keine Gleitkomma-Toleranz.

const HINWEISE = {
  leer: "Bitte gib eine Menge ein.",
  keineZahl: "Bitte gib eine Zahl ein, z. B. 250 oder 1,5.",
  nichtPositiv: "Bitte gib eine Menge größer als 0 ein.",
  nachkommastellen: "Bitte gib höchstens zwei Nachkommastellen ein.",
  portionsSchritt: "Portionen gehen in 0,5er-Schritten, z. B. 1 oder 1,5.",
  zuGrossGramm: "Das passt in keinen Topf. Bitte höchstens {max} g gekochten Reis eingeben.",
  zuGrossPortionen: "Das passt in keinen Topf. Bitte höchstens {max} Portionen eingeben.",
  zuKlein: "Diese Menge ist zu klein. Gib mindestens {min} g gekochten Reis ein.",
};

const ZAHLENFORMAT = /^(-?)(\d*)(?:[.,](\d*))?$/;

function alsHundertstel(zahl) {
  return Math.round(zahl * 100);
}

// Kaufmännisch gerundeter Wert von zaehler/nenner (beide ganze Zahlen ≥ 0).
function rundeBruch(zaehler, nenner) {
  return Math.floor((2 * zaehler + nenner) / (2 * nenner));
}

function formatiereHundertstel(hundertstel) {
  const ganzzahl = Math.floor(hundertstel / 100);
  const rest = hundertstel % 100;
  if (rest === 0) return String(ganzzahl);
  return `${ganzzahl},${String(rest).padStart(2, "0").replace(/0$/, "")}`;
}

function fuelleVorlage(vorlage, werte) {
  return vorlage.replace(/\{(\w+)\}/g, (ganz, schluessel) =>
    schluessel in werte ? String(werte[schluessel]) : ganz
  );
}

// Liefert { hundertstel } oder { hinweis } (Schritte 1–5 aus SPEC f).
function leseEingabe(text) {
  const bereinigt = String(text ?? "").trim();
  if (bereinigt === "") return { hinweis: HINWEISE.leer };

  const treffer = ZAHLENFORMAT.exec(bereinigt);
  const ganzerTeil = treffer ? treffer[2] : "";
  const nachkomma = treffer ? treffer[3] ?? "" : "";
  if (!treffer || ganzerTeil + nachkomma === "") return { hinweis: HINWEISE.keineZahl };

  const hundertstel =
    Number(ganzerTeil || "0") * 100 + Number(nachkomma.slice(0, 2).padEnd(2, "0"));
  if (treffer[1] === "-") return { hinweis: HINWEISE.nichtPositiv };
  if (nachkomma.length > 2) return { hinweis: HINWEISE.nachkommastellen };
  if (hundertstel === 0) return { hinweis: HINWEISE.nichtPositiv };
  return { hundertstel };
}

function kleinsteGekochteMenge(sorte) {
  return Math.ceil((alsHundertstel(sorte.kochfaktor) * REZEPTDATEN.rundung.reisGramm) / 200);
}

function erstelleUeberschrift(sorte, modus, hundertstel, portionsArt) {
  const zahl = formatiereHundertstel(hundertstel);
  if (modus === "gramm") return `${sorte.name} · ${zahl} g gekochter Reis`;
  const wort = hundertstel === 100 ? "Portion" : "Portionen";
  return `${sorte.name} · ${zahl} ${wort} ${REZEPTDATEN.portionen[portionsArt].name}`;
}

function platzhalterWerte(sorte, reisGramm, wasserMilliliter) {
  return {
    reis: reisGramm,
    wasser: wasserMilliliter,
    einweichzeit: sorte.einweichzeitMinuten,
    garzeit: sorte.garzeitMinuten,
    ruhezeit: sorte.ruhezeitMinuten,
  };
}

function erstelleSchritte(sorte, werte) {
  return sorte.schritte.map((schritt) => {
    const vorlage =
      typeof schritt === "string" ? REZEPTDATEN.standardSchritte[schritt] : schritt;
    return { titel: vorlage.titel, text: fuelleVorlage(vorlage.text, werte) };
  });
}

function erstelleUeberblick(sorte, werte) {
  return REZEPTDATEN.ueberblick
    .filter((kachel) => !kachel.nurBeiEinweichen || sorte.einweichzeitMinuten > 0)
    .map((kachel) => ({
      titel: kachel.titel,
      wert: fuelleVorlage(kachel.wert, werte),
      zusatz: kachel.zusatz ?? "",
      deckel: kachel.deckel ?? "",
      deckelText: kachel.deckel ? REZEPTDATEN.deckelTexte[kachel.deckel] : "",
    }));
}

function erstelleWuerzung(sorte, reisGramm, gewuenschteVariante) {
  if (!sorte.wuerzung) return null;
  const varianten = sorte.wuerzung.varianten;
  const gewaehlt = gewuenschteVariante in varianten
    ? gewuenschteVariante
    : Object.keys(varianten)[0];
  return {
    varianten: Object.entries(varianten).map(([schluessel, v]) => ({ schluessel, name: v.name })),
    gewaehlt,
    zutaten: varianten[gewaehlt].zutaten.map((zutat) => ({
      name: zutat.name,
      einheit: zutat.einheit,
      menge: Math.max(1, rundeBruch(reisGramm * alsHundertstel(zutat.proHundertGramm), 10000)),
    })),
    anleitung: sorte.wuerzung.anleitung,
  };
}

// Hauptfunktion.
// anfrage = { sorte: "basmati"|"jasmin"|"sushi", modus: "gramm"|"portionen",
//             portionsArt: "beilage"|"hauptgericht", eingabe: string,
//             essig?: "reisessig"|"weinessig" }
// Ergebnis: { hinweis } oder
//           { ueberschrift, reisGramm, wasserMilliliter, ueberblick, schritte, wuerzung }
function berechneRezept(anfrage) {
  const sorte = REZEPTDATEN.sorten[anfrage.sorte];
  const { rundung, grenzen } = REZEPTDATEN;
  const gelesen = leseEingabe(anfrage.eingabe);
  if (gelesen.hinweis) return { hinweis: gelesen.hinweis };
  const eingabe = gelesen.hundertstel;

  let reisGramm;
  if (anfrage.modus === "portionen") {
    if (!(eingabe <= grenzen.portionenMax * 100)) {
      return { hinweis: fuelleVorlage(HINWEISE.zuGrossPortionen, { max: grenzen.portionenMax }) };
    }
    if (eingabe % alsHundertstel(REZEPTDATEN.portionsSchritt) !== 0) {
      return { hinweis: HINWEISE.portionsSchritt };
    }
    const grammProPortion = REZEPTDATEN.portionen[anfrage.portionsArt].grammTrocken;
    reisGramm = rundung.reisGramm *
      rundeBruch(eingabe * alsHundertstel(grammProPortion), 10000 * rundung.reisGramm);
  } else {
    if (!(eingabe <= grenzen.grammGekochtMax * 100)) {
      return { hinweis: fuelleVorlage(HINWEISE.zuGrossGramm, { max: grenzen.grammGekochtMax }) };
    }
    reisGramm = rundung.reisGramm *
      rundeBruch(eingabe, alsHundertstel(sorte.kochfaktor) * rundung.reisGramm);
  }

  if (reisGramm === 0) {
    return { hinweis: fuelleVorlage(HINWEISE.zuKlein, { min: kleinsteGekochteMenge(sorte) }) };
  }

  const wasserMilliliter = rundung.wasserMilliliter *
    rundeBruch(reisGramm * alsHundertstel(sorte.wasserProGramm), 100 * rundung.wasserMilliliter);
  const werte = platzhalterWerte(sorte, reisGramm, wasserMilliliter);

  return {
    ueberschrift: erstelleUeberschrift(sorte, anfrage.modus, eingabe, anfrage.portionsArt),
    reisGramm,
    wasserMilliliter,
    ueberblick: erstelleUeberblick(sorte, werte),
    schritte: erstelleSchritte(sorte, werte),
    wuerzung: erstelleWuerzung(sorte, reisGramm, anfrage.essig),
  };
}
