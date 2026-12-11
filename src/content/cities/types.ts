/** Language-dependent text of one city landing page (the German source lives in src/config/cities.ts). */
export type CityText = {
  /** Display name of the city in this language. */
  name: string;
  /** Short location phrase, e.g. "in the Glatt Valley". */
  area: string;
  intro: string;
  local: string;
  faq: { q: string; a: string };
  /** Meta description (about 140–160 characters). */
  description: string;
};

export type CityTexts = Record<string, CityText>;
