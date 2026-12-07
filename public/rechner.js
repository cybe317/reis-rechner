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
  portionsSchritt: "Portionen gehen in {schritt}er-Schritten, z. B. 1 oder {beispiel}.",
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
  // Negativ nur mit mindestens einer Ziffer ≠ 0 (auch hinter der 2. Nachkommastelle).
  const istNegativ = treffer[1] === "-" && /[1-9]/.test(ganzerTeil + nachkomma);
  if (istNegativ) return { hinweis: HINWEISE.nichtPositiv };
  if (nachkomma.length > 2) return { hinweis: HINWEISE.nachkommastellen };
  if (hundertstel === 0) return { hinweis: HINWEISE.nichtPositiv };
  return { hundertstel };
}

// Kleinste Eingabe (in Hundertstel g gekochter Reis), die nach e) mindestens
// einen Rundungsschritt Trockenreis ergibt: eingabe ≥ kochfaktor × rundung / 2.
function kleinsteGekochteMenge(sorte) {
  return Math.ceil((alsHundertstel(sorte.kochfaktor) * REZEPTDATEN.rundung.reisGramm) / 2);
}

// Gilt ein Schritt bzw. eine Kachel für diese Sorte? (gleiche Bedingung für beide)
function giltFuerSorte(eintrag, sorte) {
  return !eintrag.nurBeiEinweichen || sorte.einweichzeitMinuten > 0;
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
  return sorte.schritte
    .map((schritt) => (typeof schritt === "string" ? REZEPTDATEN.standardSchritte[schritt] : schritt))
    .filter((vorlage) => giltFuerSorte(vorlage, sorte))
    .map((vorlage) => ({ titel: vorlage.titel, text: fuelleVorlage(vorlage.text, werte) }));
}

function erstelleUeberblick(sorte, werte) {
  return REZEPTDATEN.ueberblick
    .filter((kachel) => giltFuerSorte(kachel, sorte))
    .map((kachel) => ({
      titel: kachel.titel,
      wert: fuelleVorlage(kachel.wert, werte),
      zusatz: kachel.zusatz ?? "",
      deckel: kachel.deckel ?? "",
      deckelText: kachel.deckel ? REZEPTDATEN.deckelTexte[kachel.deckel] : "",
    }));
}

const BRUCHTEILE = ["", "¼", "½", "¾"];

// Anzeige "1 ¼", "½", "3" aus einer Anzahl Viertel.
function formatiereViertel(viertel) {
  const ganze = Math.floor(viertel / 4);
  const bruch = BRUCHTEILE[viertel % 4];
  if (ganze === 0) return bruch;
  return bruch ? `${ganze} ${bruch}` : String(ganze);
}

// Löffelmaß aus der exakten Menge (in Zehntausendstel g bzw. ml), nur Ganzzahlrechnung:
// unter ⅛ TL → 1 Prise/Spritzer; unter 1 EL → TL auf ¼ gerundet; ab 1 EL → EL auf ½ gerundet.
function alsLoeffelmass(zehntausendstel, zutatArt, teeloeffelProEssloeffel) {
  const proTeeloeffel = alsHundertstel(zutatArt.proTeeloeffel) * 100;
  if (zehntausendstel * 8 < proTeeloeffel) return { menge: "1", einheit: zutatArt.kleinmenge };
  const viertelTeeloeffel = rundeBruch(zehntausendstel * 4, proTeeloeffel);
  if (viertelTeeloeffel < 4 * teeloeffelProEssloeffel) {
    return { menge: formatiereViertel(viertelTeeloeffel), einheit: "TL" };
  }
  const halbeEssloeffel = rundeBruch(zehntausendstel * 2, proTeeloeffel * teeloeffelProEssloeffel);
  return { menge: formatiereViertel(halbeEssloeffel * 2), einheit: "EL" };
}

// Würzmengen exakt aus dem gerundeten Trockenreis, angezeigt in EL, TL oder Prise.
function erstelleWuerzung(sorte, reisGramm, gewuenschteVariante) {
  const wuerzung = sorte.wuerzung;
  if (!wuerzung) return null;
  const varianten = wuerzung.varianten;
  const gewaehlt = gewuenschteVariante in varianten
    ? gewuenschteVariante
    : Object.keys(varianten)[0];
  const variante = varianten[gewaehlt];
  return {
    varianten: Object.entries(varianten).map(([schluessel, eintrag]) => ({ schluessel, name: eintrag.name })),
    gewaehlt,
    zutaten: variante.zutaten.map((zutat) => {
      const zutatArt = wuerzung.zutatArten[zutat.art];
      const zehntausendstel = reisGramm * alsHundertstel(zutat.proHundertGramm);
      return {
        name: zutatArt.name ?? variante.name,
        ...alsLoeffelmass(zehntausendstel, zutatArt, wuerzung.teeloeffelProEssloeffel),
      };
    }),
    anleitung: wuerzung.anleitung,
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
    if (!(eingabe <= alsHundertstel(grenzen.portionenMax))) {
      return { hinweis: fuelleVorlage(HINWEISE.zuGrossPortionen, {
        max: formatiereHundertstel(alsHundertstel(grenzen.portionenMax)),
      }) };
    }
    const schritt = alsHundertstel(REZEPTDATEN.portionsSchritt);
    if (eingabe % schritt !== 0) {
      return { hinweis: fuelleVorlage(HINWEISE.portionsSchritt, {
        schritt: formatiereHundertstel(schritt),
        beispiel: formatiereHundertstel(100 + schritt),
      }) };
    }
    const grammProPortion = REZEPTDATEN.portionen[anfrage.portionsArt].grammTrocken;
    reisGramm = rundung.reisGramm *
      rundeBruch(eingabe * alsHundertstel(grammProPortion), 10000 * rundung.reisGramm);
  } else {
    if (!(eingabe <= alsHundertstel(grenzen.grammGekochtMax))) {
      return { hinweis: fuelleVorlage(HINWEISE.zuGrossGramm, {
        max: formatiereHundertstel(alsHundertstel(grenzen.grammGekochtMax)),
      }) };
    }
    reisGramm = rundung.reisGramm *
      rundeBruch(eingabe, alsHundertstel(sorte.kochfaktor) * rundung.reisGramm);
  }

  if (reisGramm === 0) {
    return { hinweis: fuelleVorlage(HINWEISE.zuKlein, {
      min: formatiereHundertstel(kleinsteGekochteMenge(sorte)),
    }) };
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
