/**
 * Option ids of the intake form ("Anfrage & Termin"). The labels live in the language files
 * (src/lib/intake/text/<locale>.tsx); the ids and the submitted dropdown values never change
 * with the language, so the e-mail to Randa always contains the same German values.
 */
import { de, type IntakeText } from "./text";

export type ServiceId = "admin" | "youth" | "interp";

export type Option = { id: string; label: string; desc?: string };

export const SERVICES: { id: ServiceId; num: string }[] = [
  { id: "admin", num: "I." },
  { id: "youth", num: "II." },
  { id: "interp", num: "III." },
];

/** Who submits the request – institutions only for Dolmetschen (see the FAQ on /dolmetschen). */
export const FUER = ["selbst", "institution"] as const;
export const KONTAKT = ["email", "telefon", "whatsapp"] as const;
export const ADMIN_TASKS = ["formular", "brief", "schreiben", "ordnen", "anderes"] as const;
export const DOCS = ["ja", "teilweise", "nein"] as const;
export const FRIST = ["ja", "nein", "unklar"] as const;
export const YOUTH_SUP = ["berufswahl", "schnupper", "lehrstelle", "dossier", "gespraech", "system"] as const;
export const YOUTH_ART = ["online", "vorort", "offen"] as const;
export const INT_ART = ["termin", "dokument", "hilfe"] as const;
export const INT_DIR = ["de-ar", "de-arc"] as const;
export const INT_MODUS = ["vorort", "online", "telefon"] as const;
export const URG = ["normal", "dringend", "sehr"] as const;
export const BOOK = ["ohne", "mit"] as const;
export const FORMAT = ["online", "vorort"] as const;

export type SlotState = "free" | "past";

/** Dropdowns whose submitted value is the German text (in this order); the label follows the language. */
export type SelectKey = "anrede" | "stelle" | "ySituation" | "sprache" | "anlass" | "dauer";
export const SELECT_VALUES: Record<SelectKey, string[]> = {
  anrede: de.selects.anrede,
  stelle: de.selects.stelle,
  ySituation: de.selects.ySituation,
  sprache: de.selects.sprache,
  anlass: de.selects.anlass,
  dauer: de.selects.dauer,
};

/** Label of a submitted dropdown value in the language of `tx` (the value itself if unknown). */
export function selectLabel(tx: IntakeText, key: SelectKey, value: string): string {
  const i = SELECT_VALUES[key].indexOf(value);
  return i >= 0 ? tx.selects[key][i] ?? value : value;
}

type Labels = Record<string, string | { label: string; desc?: string }>;

/** Builds the option list for `ids` with the labels of one language. */
export function options(ids: readonly string[], labels: Labels): Option[] {
  return ids.map((id) => {
    const l = labels[id];
    return typeof l === "string" ? { id, label: l } : { id, label: l.label, desc: l.desc };
  });
}

/** Returns the label of an option id ('' if not found). */
export function labelOf(list: Option[], id: string): string {
  const o = list.find((x) => x.id === id);
  return o ? o.label : "";
}
