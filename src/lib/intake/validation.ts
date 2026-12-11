/** Client-side validation of the intake form (one list of errors per step). */
import { isSlotFree } from "./booking";
import { zurichNow } from "./dates";
import type { FormState } from "./state";
import { de, type IntakeText } from "./text";

export type ErrKey =
  | "services" | "c_institution" | "c_vorname" | "c_nachname" | "c_email" | "c_telefon" | "c_alter"
  | "a_aufgaben" | "a_situation" | "a_fristDatum" | "y_situation" | "y_unterstuetzung"
  | "i_art" | "i_richtung" | "i_datum" | "i_modus" | "u_frist" | "b_format" | "b_slot"
  | "consent_privacy" | "consent_agb" | "consent_self" | "consent_wa";

export const ERR_KEYS: ErrKey[] = [
  "services", "c_institution", "c_vorname", "c_nachname", "c_email", "c_telefon", "c_alter", "a_aufgaben", "a_situation", "a_fristDatum",
  "y_situation", "y_unterstuetzung", "i_art", "i_richtung", "i_datum", "i_modus", "u_frist", "b_format", "b_slot",
  "consent_privacy", "consent_agb", "consent_self", "consent_wa",
];

/** k = field key, id = element to focus, msg = message shown in the error summary. */
export type FieldError = { k: ErrKey; id: string; msg: string };

export function validEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

export function validPhone(v: string): boolean {
  const digits = v.replace(/[^\d]/g, "");
  // Allows Swiss notations such as "+41 79 123 45 67", "079 123 45 67" or "(044) 123 45 67".
  return /^[+(\d][\d\s().\/-]*$/.test(v.trim()) && digits.length >= 9 && digits.length <= 15;
}

const anyTrue = (m: Record<string, boolean>) => Object.keys(m).some((k) => m[k]);

/** Request on behalf of a school, authority or institution (offered only together with Dolmetschen). */
export function asInstitution(s: Pick<FormState, "services" | "c">): boolean {
  return s.services.interp && s.c.fuer === "institution";
}

/** Errors of one step; messages in the language of `tx` (German by default, as in the e-mail to Randa). */
export function validate(step: number, s: FormState, tx: IntakeText = de): FieldError[] {
  const v = tx.v;
  const e: FieldError[] = [];
  const now = zurichNow();
  if (step === 1) {
    if (!s.services.admin && !s.services.youth && !s.services.interp)
      e.push({ k: "services", id: "svc-admin", msg: v.services });
  }
  if (step === 2) {
    if (asInstitution(s) && !s.c.institution.trim())
      e.push({ k: "c_institution", id: "f-c-institution", msg: v.institution });
    if (!s.c.vorname.trim()) e.push({ k: "c_vorname", id: "f-c-vorname", msg: v.vorname });
    if (!s.c.nachname.trim()) e.push({ k: "c_nachname", id: "f-c-nachname", msg: v.nachname });
    if (!s.c.email.trim()) e.push({ k: "c_email", id: "f-c-email", msg: v.email });
    else if (!validEmail(s.c.email))
      e.push({ k: "c_email", id: "f-c-email", msg: v.emailInvalid });
    const needTel = s.c.kontakt === "telefon" || s.c.kontakt === "whatsapp";
    if (needTel && !s.c.telefon.trim())
      e.push({
        k: "c_telefon",
        id: "f-c-telefon",
        msg: v.telNeeded(s.c.kontakt === "whatsapp" ? tx.kontakt.whatsapp : tx.kontakt.telefon),
      });
    else if (s.c.telefon.trim() && !validPhone(s.c.telefon))
      e.push({ k: "c_telefon", id: "f-c-telefon", msg: v.telInvalid });
    if (s.services.youth && !s.c.alter) e.push({ k: "c_alter", id: "f-c-alter", msg: v.alter });
  }
  if (step === 3) {
    if (s.services.admin) {
      if (!anyTrue(s.a.aufgaben))
        e.push({ k: "a_aufgaben", id: "f-a-aufgaben-formular", msg: v.aAufgaben });
      if (s.a.situation.trim().length < 10)
        e.push({ k: "a_situation", id: "f-a-situation", msg: v.aSituation });
      if (s.a.frist === "ja" && !s.a.fristDatum)
        e.push({ k: "a_fristDatum", id: "f-a-fristDatum", msg: v.aFristDatum });
    }
    if (s.services.youth) {
      if (!s.y.situation) e.push({ k: "y_situation", id: "f-y-situation", msg: v.ySituation });
      if (!anyTrue(s.y.unterstuetzung))
        e.push({ k: "y_unterstuetzung", id: "f-y-unterstuetzung-berufswahl", msg: v.yUnterstuetzung });
    }
    if (s.services.interp) {
      if (!s.i.art) e.push({ k: "i_art", id: "f-i-art-termin", msg: v.iArt });
      if (!s.i.richtung) e.push({ k: "i_richtung", id: "f-i-richtung-de-ar", msg: v.iRichtung });
      if (s.i.art === "termin") {
        if (!s.i.datum) e.push({ k: "i_datum", id: "f-i-datum", msg: v.iDatum });
        else if (s.i.datum < now.iso) e.push({ k: "i_datum", id: "f-i-datum", msg: v.iDatumPast });
        if (!s.i.modus) e.push({ k: "i_modus", id: "f-i-modus-vorort", msg: v.iModus });
      }
      if (s.i.art === "dokument" && s.i.datum && s.i.datum < now.iso)
        e.push({ k: "i_datum", id: "f-i-datum2", msg: v.iDatum2Past });
    }
    if (s.u.frist && s.u.frist < now.iso) e.push({ k: "u_frist", id: "f-u-frist", msg: v.uFristPast });
  }
  if (step === 5 && s.b.mode === "mit") {
    if (!s.b.format) e.push({ k: "b_format", id: "f-b-format-online", msg: v.bFormat });
    if (!s.b.date || !s.b.time) e.push({ k: "b_slot", id: "cal-grid", msg: v.bSlot });
    // The chosen slot can expire (minimum notice) or no longer fit after the format was changed.
    else if (s.b.format && !isSlotFree(s.b.date, s.b.time, s.b.format))
      e.push({ k: "b_slot", id: "cal-grid", msg: v.bSlotGone });
  }
  if (step === 6) {
    if (!s.consent.privacy) e.push({ k: "consent_privacy", id: "f-consent-privacy", msg: v.privacy });
    if (!s.consent.agb) e.push({ k: "consent_agb", id: "f-consent-agb", msg: v.agb });
    if (!s.consent.self)
      e.push({
        k: "consent_self",
        id: "f-consent-self",
        msg: asInstitution(s) ? v.selfInst : v.self,
      });
    if (s.c.kontakt === "whatsapp" && !s.consent.wa)
      e.push({ k: "consent_wa", id: "f-consent-wa", msg: v.wa });
  }
  return e;
}
