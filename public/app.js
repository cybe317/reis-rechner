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
  portionen: { beschriftung: "Anzahl Portionen", einheit: "Port.", platzhalter: "z. B. 2 oder 1,5" },
};

function erzeugeSegmente(behaelter, name, eintraege) {
  eintraege.forEach(([wert, beschriftung], index) => {
    const label = document.createElement("label");
    label.className = "segment";
    const eingabe = document.createElement("input");
    eingabe.type = "radio";
    eingabe.name = name;
    eingabe.value = wert;
    eingabe.checked = index === 0;
    const text = document.createElement("span");
    text.textContent = beschriftung;
    label.append(eingabe, text);
    behaelter.append(label);
  });
}

function gewaehlterWert(name) {
  return elemente.formular.querySelector(`input[name="${name}"]:checked`).value;
}

function zeigeHinweis(text) {
  const absatz = document.createElement("p");
  absatz.className = "hinweis";
  absatz.textContent = text;
  elemente.ausgabe.replaceChildren(absatz);
}

function zeigeRezept(rezept) {
  const inhalt = elemente.rezeptvorlage.content.cloneNode(true);
  inhalt.querySelector(".rezeptkopf").textContent = rezept.ueberschrift;
  inhalt.querySelector('[data-feld="reis"]').textContent = rezept.reisGramm;
  inhalt.querySelector('[data-feld="wasser"]').textContent = rezept.wasserMilliliter;
  const liste = inhalt.querySelector(".schritte");
  rezept.schritte.forEach((schritt) => {
    const eintrag = document.createElement("li");
    const titel = document.createElement("strong");
    titel.textContent = `${schritt.titel}: `;
    eintrag.append(titel, schritt.text);
    liste.append(eintrag);
  });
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
  elemente.formular.addEventListener("input", berechneUndZeige);
  elemente.formular.addEventListener("change", berechneUndZeige);
  elemente.formular.addEventListener("submit", (ereignis) => {
    ereignis.preventDefault();
    elemente.menge.blur();
  });
  berechneUndZeige();
}

starte();
