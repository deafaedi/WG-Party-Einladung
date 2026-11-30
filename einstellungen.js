/*
  ====================================================================
  EINSTELLUNGEN – hier änderst du alle Texte, Bilder und Antworten.
  (index.html musst du nicht anfassen.)
  ====================================================================

  Damit nichts kaputt geht:
  • Texte immer zwischen "Anführungszeichen" lassen.
    Im Text selbst keine " verwenden – nimm «» stattdessen.
  • Nach jedem Eintrag kommt ein Komma.
  • Bilder/Videos liegen im Ordner «medien». Gross-/Kleinschreibung beachten!
  • Bild leer lassen ("") = kein Bild.

  Ablauf: Start → Essentials ins Bild ziehen → «Ihkauft isch scho» → «Bisch debi?» → Facts

  Tipp: Hänge ?einrichte an die Adresse, z.B.
    http://127.0.0.1:5500/index.html?einrichte
  Dann kannst du Seiten überspringen und beim Antippen eines Bildes
  werden die Koordinaten angezeigt.
*/

const EINSTELLUNGEN = {

  // Laufband ganz oben (leer lassen = kein Laufband)
  laufband: "WG-Party ✦ 18.12. ✦ ",

  // ----- Startseite -----
  start: {
    bild: "medien/start-nacht.jpg",
    bildHoehe: 56,                      // Höhe vom Bild (% der Bildschirmhöhe)
    bildText: "",
    sticker: "Motto: Streife 🦓",       // Aufkleber auf dem Foto (leer = keiner)
    titel: "Du bisch ihglade an unseri WG-Party!",
    text: "",
    knopf: "Wiiter →",
  },

  // ----- Essentials ins Bild ziehen -----
  raetsel: [
    {
      typ: "ziehen",
      frage: "Zieh d Essentials ins Bild 🎒",
      text: "Öppis dörf aber sicher nid fähle!",
      bild: "medien/tennis.jpg",
      ablage: "unte",                    // "rechts" oder "unte"
      mischen: true,                     // Ablage jedes Mal neu durchmischen
      ziele: [
        // ueberall: true = zählt, egal wo im Bild es landet
        { x: 50, y: 50, radius: 90, platz: 1, nimmt: ["🤣"], ueberall: true },
      ],
      bleibt: true,
      groesse: 28,                       // Grösse vom Lach-Emoji im Bild (% Bildbreite)
      anzahl: 1,                         // fertig, sobald das Lach-Emoji drin ist
      autoWiiter: 3.5,                   // Sekunden, bis es automatisch weitergeht (0 = nur Knopf)
      // Alkohol & Snacks lassen sich nicht reinziehen (springen zurück),
      // nur das Lach-Emoji (passt: true) zählt.
      sachen: [
        { emoji: "🍺", meldig: "Das het's scho! 🍻" },
        { emoji: "🍷", meldig: "Das het's scho! 🍷" },
        { emoji: "🍾", meldig: "Das het's scho! 🍾" },
        { emoji: "🥂", meldig: "Das het's scho! 🥂" },
        { emoji: "🍸", meldig: "Das het's scho! 🍸" },
        { emoji: "🥃", meldig: "Das het's scho! 🥃" },
        { emoji: "🍹", meldig: "Das het's scho! 🍹" },
        { emoji: "🍕", meldig: "Das het's scho! 🍕" },
        { emoji: "🍿", meldig: "Das het's scho! 🍿" },
        { emoji: "🥨", meldig: "Das het's scho! 🥨" },
        { emoji: "🍫", meldig: "Das het's scho! 🍫" },
        { emoji: "🌭", meldig: "Das het's scho! 🌭" },
        { emoji: "🤣", passt: true },     // DAS dörf nid fähle
      ],
      erfolg: "Richtig, s'het alles – bring eifach gueti Luune mit! 🥳",
      tipp: "",
    },

    // Nur ein Bild mit Titel (typ "bild")
    {
      typ: "bild",
      frage: "Ihkauft isch nämlich scho! 🍻",
      text: "",
      bild: "medien/iikauf.jpg",
      bildText: "",
    },
  ],

  // ----- «Bisch derbi?» -----
  frage: {
    bild: "medien/bisch-debi.jpg",
    bildHoehe: 38,                      // Höhe vom Bild (% der Bildschirmhöhe)
    video: "",                          // statt Bild auch Video möglich, z.B. "medien/snacks.mp4"
    text: "Bisch debi an unserer WG-Party? 🥳",
    ja: "Jaaa!",
    nein: "Nei",
    // Was auf dem Nein-Knopf steht, nachdem er geflüchtet ist:
    neinTexte: [
      "Sicher? 🤨",
      "Nice try 😜",
      "Nope",
      "Probier's nomol",
      "Vergiss es 😂",
      "Immer no nei?",
      "Lueg, dr Ja-Knopf 👉",
      "Mir hän Bier 🍺",
      "Drück eifach Ja",
      "😈",
    ],
  },

  // ----- Facts (nach «Ja») -----
  infos: {
    titel: "Mega, du bisch debi! 🎉",
    text: "",
    zeilen: [
      { icon: "🗓️", label: "Datum", wert: "Fritig, 18. Dezämber 2026",
        // Kalender-Eintrag 18.12. 20:00 – 19.12. 05:00 (Datei wg-party.ics)
        links: [
          { text: "Im Kalender speichere ↗", href: "wg-party.ics" },
          { text: "Google Kalender ↗", href: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=WG-Party%20Dea%2C%20Luis%2C%20Noah%20und%20Louis%20%F0%9F%8E%89&dates=20261218T190000Z/20261219T040000Z&location=Mattenstrasse%2056%2C%204058%20Basel&details=Motto%3A%20Streife!%20https%3A%2F%2Fdeafaedi.github.io%2FWG-Party-Einladung%2F" },
        ],
      },
      { icon: "🕗", label: "Zyt",   wert: "ab 20:00" },
      { icon: "📍", label: "Ort",   wert: "Mattenstrasse 56, 4058 Basel", karte: true },  // karte: true = Link zu Google Maps
      { icon: "🦓", label: "Motto", wert: "Streife!", hervor: true },   // hervor: true = gross & gestreift
    ],
    bild: "",
    schluss: "",
    nomol: "🔁 Nomol vo vorne",          // leer lassen = kein Knopf
  },

  // ----- Kleini Texte -----
  texte: {
    fortschritt: "",                   // leer = keine «Rätsel 1 vo 1»-Anzeige
    wiiter: "Wiiter →",
    zurFrage: "Wiiter →",
    richtig: "Richtig! 🎉",
    falsch: ["Nope 😅", "Fasch! Probier's nomol", "Leider falsch 🙈", "Nonig ganz …"],
    ziehHinweis: "",
    pruefe: "Prüefe",
    ton: "🔊 Ton aa",
    karte: "Uf dr Karte aaluege ↗",
    besetzt: "Do isch scho ebbis. 😅",
    nichtDahin: "Nid dört 😅",
  },
};
