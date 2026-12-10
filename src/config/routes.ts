// ⚠️ This file is auto-generated — do not edit manually. ⚠️

export type Route = {
  readonly key: string;
  readonly path: string;
  readonly title: string;
  readonly parent: Route | null;
  readonly sitemap: boolean;
  readonly isStagingOnly: boolean;
  readonly navOrder?: number;
  readonly navLabel?: string;
  readonly navEyebrow?: string;
};

export const assistent = {
  key: "assistent",
  path: "/assistent",
  title: "In drei Schritten zur Digitaltauglichkeit",
  parent: null,
  sitemap: false,
  isStagingOnly: false,
  navLabel: "Übersicht",
} as const;

export const assistent_dokumentation = {
  key: "assistent_dokumentation",
  path: "/assistent/dokumentation",
  title: "Dokumentation",
  parent: assistent,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 3,
  navEyebrow: "Schritt 3",
} as const;

export const assistent_dokumentation_abschliessen = {
  key: "assistent_dokumentation_abschliessen",
  path: "/assistent/dokumentation/abschliessen",
  title: "Abschließen",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 10,
} as const;

export const assistent_dokumentation_automatisierungBasiertAufEindeutigenRegelungen = {
  key: "assistent_dokumentation_automatisierungBasiertAufEindeutigenRegelungen",
  path: "/assistent/dokumentation/automatisierung-basiert-auf-eindeutigen-regelungen",
  title: "Prinzip 4: Automatisierung basiert auf eindeutigen Regelungen",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 6,
  navLabel: "Prinzip 4",
} as const;

export const assistent_dokumentation_beteiligungsformate = {
  key: "assistent_dokumentation_beteiligungsformate",
  path: "/assistent/dokumentation/beteiligungsformate",
  title: "Beteiligungsformate",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 2,
} as const;

export const assistent_dokumentation_datenschutzUndInformationssicherheitSchaffenVertrauen = {
  key: "assistent_dokumentation_datenschutzUndInformationssicherheitSchaffenVertrauen",
  path: "/assistent/dokumentation/datenschutz-und-informationssicherheit-schaffen-vertrauen",
  title: "Prinzip 5: Datenschutz und Informationssicherheit schaffen Vertrauen",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 7,
  navLabel: "Prinzip 5",
} as const;

export const assistent_dokumentation_datenwiederverwendungBenoetigtEinheitlichesRecht = {
  key: "assistent_dokumentation_datenwiederverwendungBenoetigtEinheitlichesRecht",
  path: "/assistent/dokumentation/datenwiederverwendung-benoetigt-einheitliches-recht",
  title: "Prinzip 2: Datenwiederverwendung benötigt einheitliches Recht",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 4,
  navLabel: "Prinzip 2",
} as const;

export const assistent_dokumentation_digitaleAngeboteFuerAlleNutzbarGestalten = {
  key: "assistent_dokumentation_digitaleAngeboteFuerAlleNutzbarGestalten",
  path: "/assistent/dokumentation/digitale-angebote-fuer-alle-nutzbar-gestalten",
  title: "Prinzip 1: Digitale Angebote für alle nutzbar gestalten",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 3,
  navLabel: "Prinzip 1",
} as const;

export const assistent_dokumentation_etablierteTechnologienErmoeglichenEffizienteUmsetzung = {
  key: "assistent_dokumentation_etablierteTechnologienErmoeglichenEffizienteUmsetzung",
  path: "/assistent/dokumentation/etablierte-technologien-ermoeglichen-effiziente-umsetzung",
  title: "Prinzip 3: Etablierte Technologien ermöglichen effiziente Umsetzung",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 5,
  navLabel: "Prinzip 3",
} as const;

export const assistent_dokumentation_euInteroperabilitaet = {
  key: "assistent_dokumentation_euInteroperabilitaet",
  path: "/assistent/dokumentation/eu-interoperabilitaet",
  title: "EU-Interoperabilität",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 8,
} as const;

export const assistent_dokumentation_euInteroperabilitaet_organisatorisch = {
  key: "assistent_dokumentation_euInteroperabilitaet_organisatorisch",
  path: "/assistent/dokumentation/eu-interoperabilitaet/organisatorisch",
  title: "Organisatorische Interoperabilität",
  parent: assistent_dokumentation_euInteroperabilitaet,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 3,
} as const;

export const assistent_dokumentation_euInteroperabilitaet_rechtlich = {
  key: "assistent_dokumentation_euInteroperabilitaet_rechtlich",
  path: "/assistent/dokumentation/eu-interoperabilitaet/rechtlich",
  title: "Rechtliche Interoperabilität",
  parent: assistent_dokumentation_euInteroperabilitaet,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 2,
} as const;

export const assistent_dokumentation_euInteroperabilitaet_semantisch = {
  key: "assistent_dokumentation_euInteroperabilitaet_semantisch",
  path: "/assistent/dokumentation/eu-interoperabilitaet/semantisch",
  title: "Semantische Interoperabilität",
  parent: assistent_dokumentation_euInteroperabilitaet,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 4,
} as const;

export const assistent_dokumentation_euInteroperabilitaet_technisch = {
  key: "assistent_dokumentation_euInteroperabilitaet_technisch",
  path: "/assistent/dokumentation/eu-interoperabilitaet/technisch",
  title: "Technische Interoperabilität",
  parent: assistent_dokumentation_euInteroperabilitaet,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 5,
} as const;

export const assistent_dokumentation_euInteroperabilitaet_verbindlicheAnforderungen = {
  key: "assistent_dokumentation_euInteroperabilitaet_verbindlicheAnforderungen",
  path: "/assistent/dokumentation/eu-interoperabilitaet/verbindliche-anforderungen",
  title: "Verbindliche Anforderungen",
  parent: assistent_dokumentation_euInteroperabilitaet,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 1,
} as const;

export const assistent_dokumentation_euInteroperabilitaet_veroeffentlichung = {
  key: "assistent_dokumentation_euInteroperabilitaet_veroeffentlichung",
  path: "/assistent/dokumentation/eu-interoperabilitaet/veroeffentlichung",
  title: "Veröffentlichung",
  parent: assistent_dokumentation_euInteroperabilitaet,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 6,
} as const;

export const assistent_dokumentation_regelungsvorhaben = {
  key: "assistent_dokumentation_regelungsvorhaben",
  path: "/assistent/dokumentation/regelungsvorhaben",
  title: "Regelungsvorhaben",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 1,
} as const;

export const assistent_dokumentation_zusammenfassung = {
  key: "assistent_dokumentation_zusammenfassung",
  path: "/assistent/dokumentation/zusammenfassung",
  title: "Zusammenfassung",
  parent: assistent_dokumentation,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 9,
} as const;

export const assistent_erarbeitung = {
  key: "assistent_erarbeitung",
  path: "/assistent/erarbeitung",
  title: "Erarbeitung",
  parent: assistent,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 2,
  navEyebrow: "Schritt 2",
} as const;

export const assistent_erarbeitung_ablaufVerstehen = {
  key: "assistent_erarbeitung_ablaufVerstehen",
  path: "/assistent/erarbeitung/ablauf-verstehen",
  title: "Prozesse verstehen",
  parent: assistent_erarbeitung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 1,
} as const;

export const assistent_erarbeitung_betroffeneEinbeziehen = {
  key: "assistent_erarbeitung_betroffeneEinbeziehen",
  path: "/assistent/erarbeitung/betroffene-einbeziehen",
  title: "Betroffene einbeziehen",
  parent: assistent_erarbeitung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 2,
} as const;

export const assistent_erarbeitung_euInteroperabilitaetPruefen = {
  key: "assistent_erarbeitung_euInteroperabilitaetPruefen",
  path: "/assistent/erarbeitung/eu-interoperabilitaet-pruefen",
  title: "EU-Interoperabilität prüfen",
  parent: assistent_erarbeitung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 4,
} as const;

export const assistent_erarbeitung_prinzipienAnwenden = {
  key: "assistent_erarbeitung_prinzipienAnwenden",
  path: "/assistent/erarbeitung/prinzipien-anwenden",
  title: "Prinzipien anwenden",
  parent: assistent_erarbeitung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 3,
} as const;

export const assistent_erarbeitung_ueberlegungenDokumentieren = {
  key: "assistent_erarbeitung_ueberlegungenDokumentieren",
  path: "/assistent/erarbeitung/ueberlegungen-dokumentieren",
  title: "Überlegungen dokumentieren",
  parent: assistent_erarbeitung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 5,
} as const;

export const assistent_vorpruefung = {
  key: "assistent_vorpruefung",
  path: "/assistent/vorpruefung",
  title: "Vorprüfung",
  parent: assistent,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 1,
  navEyebrow: "Schritt 1",
} as const;

export const assistent_vorpruefung_automatisierung = {
  key: "assistent_vorpruefung_automatisierung",
  path: "/assistent/vorpruefung/automatisierung",
  title: "Automatisierung",
  parent: assistent_vorpruefung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 5,
} as const;

export const assistent_vorpruefung_datenaustausch = {
  key: "assistent_vorpruefung_datenaustausch",
  path: "/assistent/vorpruefung/datenaustausch",
  title: "Datenaustausch",
  parent: assistent_vorpruefung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 3,
} as const;

export const assistent_vorpruefung_ergebnis = {
  key: "assistent_vorpruefung_ergebnis",
  path: "/assistent/vorpruefung/ergebnis",
  title: "Ergebnis",
  parent: assistent_vorpruefung,
  sitemap: false,
  isStagingOnly: false,
} as const;

export const assistent_vorpruefung_euBezug = {
  key: "assistent_vorpruefung_euBezug",
  path: "/assistent/vorpruefung/eu-bezug",
  title: "EU-Bezug",
  parent: assistent_vorpruefung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 6,
} as const;

export const assistent_vorpruefung_itSystem = {
  key: "assistent_vorpruefung_itSystem",
  path: "/assistent/vorpruefung/it-system",
  title: "IT-System",
  parent: assistent_vorpruefung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 1,
} as const;

export const assistent_vorpruefung_kommunikation = {
  key: "assistent_vorpruefung_kommunikation",
  path: "/assistent/vorpruefung/kommunikation",
  title: "Digitale Kommunikation",
  parent: assistent_vorpruefung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 4,
} as const;

export const assistent_vorpruefung_verpflichtungenFuerBeteiligte = {
  key: "assistent_vorpruefung_verpflichtungenFuerBeteiligte",
  path: "/assistent/vorpruefung/verpflichtungen-fuer-beteiligte",
  title: "Verpflichtungen für Beteiligte",
  parent: assistent_vorpruefung,
  sitemap: false,
  isStagingOnly: false,
  navOrder: 2,
} as const;

export const barrierefreiheit = {
  key: "barrierefreiheit",
  path: "/barrierefreiheit",
  title: "Barrierefreiheit",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const bundeslaender = {
  key: "bundeslaender",
  path: "/bundeslaender",
  title: "Gemeinsamer Digitalcheck für Bund und Länder",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
  navLabel: "Bundesländer",
} as const;

export const bundeslaender_brandenburg = {
  key: "bundeslaender_brandenburg",
  path: "/bundeslaender/brandenburg",
  title: "Digitalcheck in Brandenburg",
  parent: bundeslaender,
  sitemap: true,
  isStagingOnly: false,
  navLabel: "Brandenburg",
} as const;

export const bundeslaender_hessen = {
  key: "bundeslaender_hessen",
  path: "/bundeslaender/hessen",
  title: "Digitalcheck Hessen",
  parent: bundeslaender,
  sitemap: true,
  isStagingOnly: true,
  navLabel: "Hessen",
} as const;

export const bundeslaender_nordrheinWestfalen = {
  key: "bundeslaender_nordrheinWestfalen",
  path: "/bundeslaender/nordrhein-westfalen",
  title: "Digitalcheck NRW",
  parent: bundeslaender,
  sitemap: true,
  isStagingOnly: true,
  navLabel: "Nordrhein-Westfalen",
} as const;

export const dasIstNeu = {
  key: "dasIstNeu",
  path: "/das-ist-neu",
  title: "Das ist neu",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const datenschutz = {
  key: "datenschutz",
  path: "/datenschutz",
  title: "Datenschutzerklärung",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const dev = {
  key: "dev",
  path: "/dev",
  title: "Astro Komponenten",
  parent: null,
  sitemap: true,
  isStagingOnly: true,
} as const;

export const home = {
  key: "home",
  path: "/",
  title: "Startseite",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const impressum = {
  key: "impressum",
  path: "/impressum",
  title: "Impressum",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const interoperabel = {
  key: "interoperabel",
  path: "/interoperabel",
  title: "EU-Interoperabilität",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const interoperabel_angrenzendesEuRecht = {
  key: "interoperabel_angrenzendesEuRecht",
  path: "/interoperabel/angrenzendes-eu-recht",
  title: "Angrenzendes EU-Recht",
  parent: interoperabel,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const interoperabel_loesungen = {
  key: "interoperabel_loesungen",
  path: "/interoperabel/loesungen",
  title: "Interoperable Lösungen",
  parent: interoperabel,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const interoperabel_loesungen_coreVocabularies = {
  key: "interoperabel_loesungen_coreVocabularies",
  path: "/interoperabel/loesungen/core-vocabularies",
  title: "Semantic Core Vocabularies",
  parent: interoperabel_loesungen,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const interoperabel_loesungen_dcatAp = {
  key: "interoperabel_loesungen_dcatAp",
  path: "/interoperabel/loesungen/dcat-ap",
  title: "Data Catalogue Vocabulary Application Profile (DCAT-AP)",
  parent: interoperabel_loesungen,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const interoperabel_nationaleKontaktstelle = {
  key: "interoperabel_nationaleKontaktstelle",
  path: "/interoperabel/nationale-kontaktstelle",
  title: "Nationale Kontaktstelle",
  parent: interoperabel,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const kontakt = {
  key: "kontakt",
  path: "/kontakt",
  title: "Kontakt",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const normenkontrollrat = {
  key: "normenkontrollrat",
  path: "/normenkontrollrat",
  title: "Die Rolle des Nationalen Normenkontrollrats",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
  navLabel: "NKR",
} as const;

export const prinzipien = {
  key: "prinzipien",
  path: "/prinzipien",
  title: "Fünf Prinzipien",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const prinzipien_automatisierungBasiertAufEindeutigenRegelungen = {
  key: "prinzipien_automatisierungBasiertAufEindeutigenRegelungen",
  path: "/prinzipien/automatisierung-basiert-auf-eindeutigen-regelungen",
  title: "Prinzip 4: Automatisierung basiert auf eindeutigen Regelungen",
  parent: prinzipien,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 4,
  navLabel: "Prinzip 4: Automatisierung",
} as const;

export const prinzipien_datenschutzUndInformationssicherheitSchaffenVertrauen = {
  key: "prinzipien_datenschutzUndInformationssicherheitSchaffenVertrauen",
  path: "/prinzipien/datenschutz-und-informationssicherheit-schaffen-vertrauen",
  title: "Prinzip 5: Datenschutz und Informationssicherheit schaffen Vertrauen",
  parent: prinzipien,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 5,
  navLabel: "Prinzip 5: Datenschutz und Informationssicherheit",
} as const;

export const prinzipien_datenwiederverwendungBenoetigtEinheitlichesRecht = {
  key: "prinzipien_datenwiederverwendungBenoetigtEinheitlichesRecht",
  path: "/prinzipien/datenwiederverwendung-benoetigt-einheitliches-recht",
  title: "Prinzip 2: Datenwiederverwendung benötigt einheitliches Recht",
  parent: prinzipien,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 2,
  navLabel: "Prinzip 2: Datenwiederverwendung",
} as const;

export const prinzipien_digitaleAngeboteFuerAlleNutzbarGestalten = {
  key: "prinzipien_digitaleAngeboteFuerAlleNutzbarGestalten",
  path: "/prinzipien/digitale-angebote-fuer-alle-nutzbar-gestalten",
  title: "Prinzip 1: Digitale Angebote für alle nutzbar gestalten",
  parent: prinzipien,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 1,
  navLabel: "Prinzip 1: Nutzbare Gestaltung",
} as const;

export const prinzipien_etablierteTechnologienErmoeglichenEffizienteUmsetzung = {
  key: "prinzipien_etablierteTechnologienErmoeglichenEffizienteUmsetzung",
  path: "/prinzipien/etablierte-technologien-ermoeglichen-effiziente-umsetzung",
  title: "Prinzip 3: Etablierte Technologien ermöglichen effiziente Umsetzung",
  parent: prinzipien,
  sitemap: true,
  isStagingOnly: false,
  navOrder: 3,
  navLabel: "Prinzip 3: Etablierte Technologien",
} as const;

export const sitemap = {
  key: "sitemap",
  path: "/sitemap",
  title: "Sitemap",
  parent: null,
  sitemap: true,
  isStagingOnly: false,
} as const;

export const allRoutes = [
  assistent,
  assistent_dokumentation,
  assistent_dokumentation_abschliessen,
  assistent_dokumentation_automatisierungBasiertAufEindeutigenRegelungen,
  assistent_dokumentation_beteiligungsformate,
  assistent_dokumentation_datenschutzUndInformationssicherheitSchaffenVertrauen,
  assistent_dokumentation_datenwiederverwendungBenoetigtEinheitlichesRecht,
  assistent_dokumentation_digitaleAngeboteFuerAlleNutzbarGestalten,
  assistent_dokumentation_etablierteTechnologienErmoeglichenEffizienteUmsetzung,
  assistent_dokumentation_euInteroperabilitaet,
  assistent_dokumentation_euInteroperabilitaet_organisatorisch,
  assistent_dokumentation_euInteroperabilitaet_rechtlich,
  assistent_dokumentation_euInteroperabilitaet_semantisch,
  assistent_dokumentation_euInteroperabilitaet_technisch,
  assistent_dokumentation_euInteroperabilitaet_verbindlicheAnforderungen,
  assistent_dokumentation_euInteroperabilitaet_veroeffentlichung,
  assistent_dokumentation_regelungsvorhaben,
  assistent_dokumentation_zusammenfassung,
  assistent_erarbeitung,
  assistent_erarbeitung_ablaufVerstehen,
  assistent_erarbeitung_betroffeneEinbeziehen,
  assistent_erarbeitung_euInteroperabilitaetPruefen,
  assistent_erarbeitung_prinzipienAnwenden,
  assistent_erarbeitung_ueberlegungenDokumentieren,
  assistent_vorpruefung,
  assistent_vorpruefung_automatisierung,
  assistent_vorpruefung_datenaustausch,
  assistent_vorpruefung_ergebnis,
  assistent_vorpruefung_euBezug,
  assistent_vorpruefung_itSystem,
  assistent_vorpruefung_kommunikation,
  assistent_vorpruefung_verpflichtungenFuerBeteiligte,
  barrierefreiheit,
  bundeslaender,
  bundeslaender_brandenburg,
  bundeslaender_hessen,
  bundeslaender_nordrheinWestfalen,
  dasIstNeu,
  datenschutz,
  dev,
  home,
  impressum,
  interoperabel,
  interoperabel_angrenzendesEuRecht,
  interoperabel_loesungen,
  interoperabel_loesungen_coreVocabularies,
  interoperabel_loesungen_dcatAp,
  interoperabel_nationaleKontaktstelle,
  kontakt,
  normenkontrollrat,
  prinzipien,
  prinzipien_automatisierungBasiertAufEindeutigenRegelungen,
  prinzipien_datenschutzUndInformationssicherheitSchaffenVertrauen,
  prinzipien_datenwiederverwendungBenoetigtEinheitlichesRecht,
  prinzipien_digitaleAngeboteFuerAlleNutzbarGestalten,
  prinzipien_etablierteTechnologienErmoeglichenEffizienteUmsetzung,
  sitemap,
] as const;
