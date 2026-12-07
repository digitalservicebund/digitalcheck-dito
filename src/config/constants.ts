export const contact = {
  email: "kontakt@digitalcheck.gov.de",
  interoperabilityEmail: "interoperabel@digitalcheck.gov.de",
  nkrEmail: "poststelle@nkr.bund.de",
  bmdsEmail: "SBII3@bmds.bund.de",
  // Adds <wbr> after "@" and before each "." to allow clean line breaks
  emailDisplayHtml: (email: string) => email.replace(/@|(?=\.)/g, "$&<wbr>"),
  phoneDisplay: "0151 / 4076 7839",
  phone: "tel:+4915140767839",
};

export const ZFL_BASE_URL = "https://zfl.bund.de";

// Paths for pages that were moved to the Zentrum für Legistik (ZfL).
// Used both by the redirects in astro.config.mjs and by internal links
// pointing to the same content.
export const ZFL_PATH_BEISPIELE = "/werkzeuge/digitaltauglichkeit/beispiele";
export const ZFL_PATH_VISUALISIERUNGEN =
  "/werkzeuge/ressourcen/visualisierungen";
export const ZFL_PATH_INTERVIEW_LEITFADEN =
  "/werkzeuge/ressourcen/interviewleitfaden";
export const ZFL_PATH_IT_SYSTEME = "/werkzeuge/ressourcen/it-systeme";
export const ZFL_PATH_TECHNISCHE_UMSETZBARKEIT =
  "/werkzeuge/ressourcen/technische-umsetzbarkeit";
export const ZFL_PATH_FLUSSDIAGRAMME = "/werkzeuge/ressourcen/flussdiagramme";
export const ZFL_PATH_RESSOURCEN = "/werkzeuge/ressourcen";
export const ZFL_PATH_SCHULUNGEN = "/schulungen";
