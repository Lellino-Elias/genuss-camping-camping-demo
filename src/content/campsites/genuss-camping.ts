import type { CampsiteConfig } from "../types";

const IMG = "/campsites/genuss-camping";

const genussCamping: CampsiteConfig = {
  name: "Genuss-Camping Bad Gleichenberg",
  shortName: "Genuss-Camping",
  slug: "genuss-camping",
  ort: "Bad Gleichenberg",
  region: "Südoststeiermark",
  brandKind: "Camping-Stellplatz",
  regionLong: "Thermen- & Vulkanland · Südoststeiermark · Österreich",

  heroVariant: "center",

  claim: "Genussvoll campen in Bad Gleichenberg",
  claimEmphasis: "Genussvoll campen",
  emailDetail: "euer Stellplatz nur wenige Gehminuten von der Therme der Ruhe",
  intro:
    "Ein kleiner, feiner Stellplatz mitten im Thermen- und Vulkanland: 19 gepflasterte Plätze zwischen Waldrand und Gleichenberg-Halle, die Therme der Ruhe nur wenige Gehminuten entfernt.",

  logo: { src: `${IMG}/logo-1e62ca8e51.png`, alt: "Genuss-Camping Bad Gleichenberg Logo" },

  statement: {
    text: "Bei uns treffen Ruhe, Natur und kulinarischer Genuss aufeinander.",
    emphasis: "kulinarischer Genuss",
  },

  pillars: [
    {
      title: "Ruhe zwischen Wald und Wiese",
      text: "Eingebettet zwischen Waldrand und Gleichenberg-Halle — ruhig, grün und mit viel Privatsphäre auf der eigenen Rasenfläche.",
      image: { src: `${IMG}/gallery-1fa3da4eaa.webp`, alt: "Gepflasterte Stellplätze des Genuss-Camping Bad Gleichenberg im Sommer mit Rasenflächen und bewaldeten Hügeln" },
    },
    {
      title: "Therme & Genuss vor der Tür",
      text: "Die Therme der Ruhe erreichst du in wenigen Gehminuten zu Fuß — und ringsum verwöhnt dich die Genussregion mit Buschenschank bis Haubenküche.",
      image: { src: `${IMG}/gallery-e08b373345.webp`, alt: "Thermalbecken der Therme der Ruhe in Bad Gleichenberg" },
    },
    {
      title: "Persönlich geführt",
      text: "Gastgeberin Sabine Schmidt und ihr Team empfangen dich persönlich — herzliche Gastfreundschaft statt anonymer Großplatz.",
      image: { src: `${IMG}/gallery-fb5b6c3d27.webp`, alt: "Gäste entspannen am Stellplatz des Genuss-Camping Bad Gleichenberg" },
    },
  ],

  usps: [
    "19 gepflasterte Stellplätze",
    "Kinder bis 15 gratis",
    "Hunde willkommen",
    "Ganzjährig geöffnet",
    "Wenige Schritte zur Therme",
    "Kostenloses WLAN am Platz",
  ],

  trust: {
    heading: "Klein, fein und ganzjährig offen",
    headingEmphasis: "ganzjährig offen",
    intro:
      "Nur 19 Plätze, persönlich geführt von Gastgeberin Sabine Schmidt: gepflasterte Stellplätze mit Rasenfläche, kurze Wege zu Therme, Kurpark und Kulinarik — und ein mediterran mildes Klima das ganze Jahr.",
  },

  awards: [{ label: "4 Pfoten von Pfotencheck" }],

  saison: { von: "Januar", bis: "Dezember" },

  hero: {
    aerial: { src: `${IMG}/gallery-53568aecea.webp`, alt: "Luftaufnahme: gepflasterte Stellplätze des Genuss-Camping Bad Gleichenberg" },
  },

  breather: {
    image: { src: `${IMG}/gallery-86818fcedd.webp`, alt: "Bad Gleichenberg vor bewaldeten Hügeln im Morgenlicht" },
    line: "Bad Gleichenberg — Kurort mit fast 190-jähriger Tradition.",
  },

  camping: {
    heading: "Camping am Genuss-Platz",
    intro:
      "Gepflasterte Stellplätze mit eigener Rasenfläche, Strom und WLAN direkt am Platz — dazu Sanitär, Waschmaschine und ein Bäcker, der dir das Frühstück bringt.",
    features: [
      {
        title: "19 gepflasterte Stellplätze",
        text: "Jeder Platz misst 5 × 11 Meter und hat seine eigene Rasenfläche — gepflastert für festen Untergrund, mit viel Platz für lange Wohnmobile, Caravans und Campingbusse.",
        image: { src: `${IMG}/gallery-9ad7049e8b.webp`, alt: "Caravans auf den gepflasterten Stellplätzen des Genuss-Camping" },
      },
      {
        title: "Saubere Sanitäranlagen",
        text: "Helle, gepflegte Sanitärräume mit Warmwasserduschen und Waschbecken — alles, was du für einen entspannten Campingtag brauchst, ist nah und sauber.",
        image: { src: `${IMG}/gallery-54068b6efb.webp`, alt: "Dusche und Waschbecken im Sanitärgebäude des Genuss-Camping Bad Gleichenberg" },
      },
      {
        title: "Waschmaschine am Platz",
        text: "Eine Waschmaschine steht direkt am Campingplatz bereit — praktisch für längere Aufenthalte, damit frische Wäsche kein Thema ist.",
        image: { src: `${IMG}/gallery-fa315a7baf.webp`, alt: "Waschmaschinen am Genuss-Camping Bad Gleichenberg" },
      },
      {
        title: "Rezeption & Brötchenservice",
        text: "An der Rezeption bist du persönlich willkommen — und auf Wunsch wird dir jeden Morgen frisches Gebäck vom örtlichen Bäcker direkt an den Stellplatz geliefert.",
        image: { src: `${IMG}/amenity-8ea1fe719b.webp`, alt: "Rezeption des Genuss-Camping Bad Gleichenberg" },
      },
      {
        title: "Hunde herzlich willkommen",
        text: "Dein Vierbeiner campt mit — wir geben gerne Tipps für Spaziergänge und hundefreundliche Buschenschänken. Ausgezeichnet mit 4 Pfoten von Pfotencheck.",
        image: { src: `${IMG}/amenity-a920c59623.webp`, alt: "Hund an der Leine am Stellplatz des Genuss-Camping" },
      },
      {
        title: "Tennishalle & Fitness vor Ort",
        text: "Gleich nebenan in der Gleichenberg-Halle warten Tennishalle und Fitnessstudio — für Camper gibt es die Tageskarte um € 5.",
        image: { src: `${IMG}/gallery-5bf784c2f8.webp`, alt: "Außenterrasse der Gleichenberg-Halle beim Genuss-Camping — Tennishalle und Fitnessstudio direkt nebenan" },
      },
    ],
  },

  kinder: {
    heading: "Mit Kindern unterwegs",
    intro:
      "Kinder und Jugendliche bis 15 Jahre übernachten gratis — und Spielplatz, Freibad und ein Dinosaurierpark liegen gleich um die Ecke.",
    features: [
      {
        title: "Spielplatz direkt am Platz",
        text: "Ein liebevoll gestalteter Spielplatz wartet direkt auf dem Campingplatz — kurze Wege, damit die Kleinen den ganzen Tag draußen sein können.",
        image: { src: `${IMG}/gallery-5f1c453de9.webp`, alt: "Kind auf der Rutsche am Spielplatz des Genuss-Camping" },
      },
      {
        title: "Styrassic Park & Freibad nah",
        text: "Nur rund 10 Gehminuten entfernt liegen Generationenspielplatz, Freibad und der Styrassic Park mit seinen lebensgroßen Dinosauriern.",
        image: { src: `${IMG}/gallery-e1451d521b.webp`, alt: "Dinosaurier im Styrassic Park bei Bad Gleichenberg" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Rund um Bad Gleichenberg",
    intro:
      "Therme, Kurpark, Weingärten und die Route 66 der Südoststeiermark — vom Stellplatz aus erkundest du eine ganze Genussregion.",
    items: [
      {
        title: "Therme der Ruhe",
        text: "Das wohlig-warme Thermalwasser erreichst du bequem zu Fuß in etwa 10 Minuten.",
        image: { src: `${IMG}/gallery-5281101db2.webp`, alt: "Außenbecken der Therme der Ruhe in Bad Gleichenberg" },
      },
      {
        title: "Radtouren & Wandern",
        text: "Rad- und Wanderwege führen direkt ab dem Platz entlang sanfter Hügel und Weinberge.",
        image: { src: `${IMG}/gallery-d933b603d1.webp`, alt: "Radfahrer auf einem Weg im Thermen- und Vulkanland" },
      },
      {
        title: "Kurpark Bad Gleichenberg",
        text: "Der 20 Hektar große Kurpark mit altem Baumbestand liegt fußläufig vom Campingplatz.",
        image: { src: `${IMG}/gallery-3ac746d646.webp`, alt: "Alter Baumbestand im Kurpark von Bad Gleichenberg" },
      },
      {
        title: "Golf im Vulkanland",
        text: "Der Golfplatz Bad Gleichenberg liegt malerisch in die Hügellandschaft eingebettet.",
        image: { src: `${IMG}/activity-8b106f1516.webp`, alt: "Golfplatz Bad Gleichenberg aus der Luft" },
      },
      {
        title: "Kulinarik der Region",
        text: "Vom Buschenschank über das Wirtshaus bis zur Haubenküche — die kulinarische Dichte ist zu Fuß erreichbar.",
        image: { src: `${IMG}/gallery-d61f405257.webp`, alt: "Terrasse eines Restaurants in der Genussregion Bad Gleichenberg" },
      },
      {
        title: "Weingärten & Vulkanland",
        text: "Goldene Weinberge und stille Riedhäuser prägen die Landschaft der Südoststeiermark.",
        image: { src: `${IMG}/gallery-d99bb1029e.webp`, alt: "Weingärten im Thermen- und Vulkanland Steiermark" },
      },
    ],
  },

  anreise: {
    heading: "Anfahrt nach Bad Gleichenberg",
    modes: [
      { title: "Mit dem Auto", text: "Über die A2 Südautobahn bis Abfahrt Gleisdorf oder Feldbach, dann auf der B66 nach Bad Gleichenberg — der Platz liegt bei der Gleichenberg-Halle." },
      { title: "Mit der Bahn", text: "Bahnhof Feldbach, von dort rund 20 Minuten mit Bus oder Taxi nach Bad Gleichenberg." },
      { title: "Mit dem Flugzeug", text: "Vom Flughafen Graz sind es etwa 50 Minuten mit dem Auto in die Südoststeiermark." },
    ],
  },

  galerie: {
    heading: "Streifzug durch Bad Gleichenberg",
    headingEmphasis: "Bad Gleichenberg",
    intro: "Vom Fischteich am Platz bis zum Kurpark und zur Haubenküche — ein paar Eindrücke vom Genuss-Camping und seiner Region.",
    tag: "Ganzjährig geöffnet",
    moreCount: 20,
    images: [
      { src: `${IMG}/hero-960d0b02fb.webp`, alt: "Kurpark und Hauptplatz von Bad Gleichenberg" },
      { src: `${IMG}/gallery-fd33bd4005.webp`, alt: "Idyllischer Fischteich am Genuss-Camping" },
      { src: `${IMG}/amenity-ac62b96dd7.webp`, alt: "Restaurant in der Genussregion Bad Gleichenberg" },
      { src: `${IMG}/gallery-8bb8aa6f59.webp`, alt: "Hund am Stellplatz des Genuss-Camping Bad Gleichenberg" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Stellplatz",
    headingEmphasis: "deinen Stellplatz",
    intro: "Wähle Zeitraum und Personen — wir melden uns persönlich mit deiner Verfügbarkeit und allen Details zum Aufenthalt.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtwert: Standplatz € 7 + € 5,20 pro Person/Nacht (ab 15 Jahre, Kinder gratis) — zzgl. Strom € 0,80/kWh lt. Zähler sowie Kur- und Nächtigungsabgabe € 3 pro Person/Nacht ab 16 Jahre. Wochenpauschalen verfügbar. Preise mit dem Platz bestätigen.",
    highlight: { title: "Kinder bis 15 gratis", text: "Kinder und Jugendliche übernachten kostenlos." },
    categories: [
      { id: "stellplatz", label: "Stellplatz (2 Personen)", perNight: 17.4, perExtraGuest: 5.2 },
    ],
  },

  kontakt: {
    tel: "+43 664 4139489",
    telHref: "tel:+436644139489",
    mail: "camping@gleichenberg-halle.at",
    facebook: "https://www.facebook.com/genusscampingbadgleichenberg/",
    adresse: "Grazer Straße 35 · 8344 Bad Gleichenberg · Steiermark",
    coords: { lat: 46.8737257, lng: 15.8987659 },
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Ausstattung", href: "#camping" },
    ]},
    { label: "Familie", href: "#kinder" },
    { label: "Erleben", href: "#aktivitaeten" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default genussCamping;
