// Oberfläche: Auswahl erzeugen, Eingaben lesen, Ergebnis anzeigen.
// Alle Rechnungen stecken in rechner.js, alle Daten in rezeptdaten.js.

const elemente = {
  formular: document.getElementById("formular"),
  sortenauswahl: document.getElementById("sortenauswahl"),
  portionsgruppe: document.getElementById("portionsgruppe"),
  portionsauswahl: document.getElementById("portionsauswahl"),
  menge: document.getElementById("menge"),
  mengenbeschriftung: document.getElementById("mengenbeschriftung"),
  einheit: document.getElementById("einheit"),
  ausgabe: document.getElementById("ausgabe"),
  rezeptvorlage: document.getElementById("rezeptvorlage"),
};

const MODUS_TEXTE = {
  gramm: { beschriftung: "Gekochter Reis", einheit: "g", platzhalter: "z. B. 500" },
  portionen: { beschriftung: "Anzahl Portionen", einheit: "Portionen", platzhalter: "z. B. 2 oder 1,5" },
};

// Essig-Auswahl der Sushi-Würzung; bleibt bei neuer Eingabe erhalten.
let gewaehlteEssigArt = "";

function erzeugeElement(tag, klasse, inhalt) {
  const element = document.createElement(tag);
  if (klasse) element.className = klasse;
  if (inhalt !== undefined) element.textContent = inhalt;
  return element;
}

function erzeugeSegmente(behaelter, name, eintraege, ausgewaehlt) {
  eintraege.forEach(([wert, beschriftung], position) => {
    const segment = erzeugeElement("label", "segment");
    const auswahlfeld = document.createElement("input");
    auswahlfeld.type = "radio";
    auswahlfeld.name = name;
    auswahlfeld.value = wert;
    auswahlfeld.checked = ausgewaehlt === undefined ? position === 0 : wert === ausgewaehlt;
    segment.append(auswahlfeld, erzeugeElement("span", "", beschriftung));
    behaelter.append(segment);
  });
}

function erzeugeMenge(titel, wert, einheit) {
  const menge = erzeugeElement("div", "menge");
  const angabe = document.createElement("dd");
  angabe.append(erzeugeElement("span", "wert", String(wert)), ` ${einheit}`);
  menge.append(erzeugeElement("dt", "", titel), angabe);
  return menge;
}

function gewaehlterWert(name) {
  return elemente.formular.querySelector(`input[name="${name}"]:checked`).value;
}

function zeigeHinweis(text) {
  elemente.ausgabe.replaceChildren(erzeugeElement("p", "hinweis", text));
}

function fuelleUeberblick(liste, ueberblick) {
  ueberblick.forEach((kachel) => {
    const eintrag = erzeugeElement("li", "kachel");
    eintrag.append(
      erzeugeElement("span", "kachel-titel", kachel.titel),
      erzeugeElement("span", "kachel-wert", kachel.wert)
    );
    if (kachel.zusatz) eintrag.append(erzeugeElement("span", "kachel-zusatz", kachel.zusatz));
    if (kachel.deckel) {
      eintrag.append(erzeugeElement("span", `deckel deckel-${kachel.deckel}`, kachel.deckelText));
    }
    liste.append(eintrag);
  });
}

function fuelleWuerzung(abschnitt, wuerzung) {
  abschnitt.hidden = false;
  erzeugeSegmente(
    abschnitt.querySelector(".essigauswahl"),
    "essig",
    wuerzung.varianten.map((variante) => [variante.schluessel, variante.name]),
    wuerzung.gewaehlt
  );
  const zutaten = abschnitt.querySelector(".zutaten");
  wuerzung.zutaten.forEach((zutat) => zutaten.append(erzeugeMenge(zutat.name, zutat.menge, zutat.einheit)));
  abschnitt.querySelector(".wuerzung-anleitung").textContent = wuerzung.anleitung;
}

function zeigeRezept(rezept) {
  const inhalt = elemente.rezeptvorlage.content.cloneNode(true);
  inhalt.querySelector(".rezeptkopf").textContent = rezept.ueberschrift;
  inhalt.querySelector('[data-feld="reis"]').textContent = rezept.reisGramm;
  inhalt.querySelector('[data-feld="wasser"]').textContent = rezept.wasserMilliliter;
  fuelleUeberblick(inhalt.querySelector(".ueberblick"), rezept.ueberblick);
  const liste = inhalt.querySelector(".schritte");
  rezept.schritte.forEach((schritt) => {
    const eintrag = document.createElement("li");
    eintrag.append(erzeugeElement("strong", "", `${schritt.titel}: `), schritt.text);
    liste.append(eintrag);
  });
  if (rezept.wuerzung) fuelleWuerzung(inhalt.querySelector(".wuerzung"), rezept.wuerzung);
  elemente.ausgabe.replaceChildren(inhalt);
}

function aktualisiereModusAnzeige(modus) {
  const texte = MODUS_TEXTE[modus];
  elemente.portionsgruppe.hidden = modus !== "portionen";
  elemente.mengenbeschriftung.textContent = texte.beschriftung;
  elemente.einheit.textContent = texte.einheit;
  elemente.menge.placeholder = texte.platzhalter;
}

function berechneUndZeige() {
  const modus = gewaehlterWert("modus");
  aktualisiereModusAnzeige(modus);
  const ergebnis = berechneRezept({
    sorte: gewaehlterWert("sorte"),
    modus,
    portionsArt: gewaehlterWert("portionsart"),
    eingabe: elemente.menge.value,
    essig: gewaehlteEssigArt,
  });
  if (ergebnis.hinweis) zeigeHinweis(ergebnis.hinweis);
  else zeigeRezept(ergebnis);
}

function starte() {
  erzeugeSegmente(
    elemente.sortenauswahl,
    "sorte",
    Object.entries(REZEPTDATEN.sorten).map(([schluessel, sorte]) => [schluessel, sorte.name])
  );
  erzeugeSegmente(
    elemente.portionsauswahl,
    "portionsart",
    Object.entries(REZEPTDATEN.portionen).map(([schluessel, art]) => [schluessel, art.name])
  );

  // Genau eine Aktualisierung pro Änderung: Textfeld über "input", Auswahl über "change".
  elemente.menge.addEventListener("input", berechneUndZeige);
  elemente.formular.addEventListener("change", (ereignis) => {
    if (ereignis.target.type === "radio") berechneUndZeige();
  });
  elemente.formular.addEventListener("submit", (ereignis) => {
    ereignis.preventDefault();
    elemente.menge.blur();
  });
  elemente.ausgabe.addEventListener("change", (ereignis) => {
    if (ereignis.target.name !== "essig") return;
    gewaehlteEssigArt = ereignis.target.value;
    berechneUndZeige();
    elemente.ausgabe.querySelector(`input[name="essig"][value="${gewaehlteEssigArt}"]`)?.focus();
  });

  berechneUndZeige();
}

starte();
