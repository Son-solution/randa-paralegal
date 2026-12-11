/**
 * Readable summary of a request. Used by the review step (step 6, in the language of the form)
 * and by the e-mail sent to Randa (always German), so both always show the same information.
 */
import { booking, uploads } from "@/config/booking";
import { isSlotFree } from "./booking";
import { ADMIN_TASKS, FORMAT, INT_ART, INT_DIR, INT_MODUS, KONTAKT, SERVICES, URG, YOUTH_ART, YOUTH_SUP, DOCS, FRIST, labelOf, options, selectLabel } from "./constants";
import { fmtLong, fmtShort, hhmm } from "./dates";
import type { FormData } from "./state";
import { de, type IntakeText } from "./text";
import { asInstitution } from "./validation";

export type SummaryRow = { k: string; v: string };

export type Summary = {
  services: string;
  contact: SummaryRow[];
  /** Empty when the service was not chosen. */
  admin: SummaryRow[];
  youth: SummaryRow[];
  interp: SummaryRow[];
  urgency: SummaryRow[];
  files: string;
  booking: string;
};

const rows = (pairs: [string, string][]): SummaryRow[] => pairs.filter((p) => p[1] && String(p[1]).trim()).map((p) => ({ k: p[0], v: p[1] }));
const joinChecked = (list: { id: string; label: string }[], map: Record<string, boolean>) => list.filter((o) => map[o.id]).map((o) => o.label).join(", ");

/** The chosen appointment as text ("" while none is chosen or the slot is no longer bookable). */
export function chosenSlotLabel(s: Pick<FormData, "b">, tx: IntakeText = de): string {
  const fmt = s.b.format || "online";
  if (s.b.mode !== "mit" || !isSlotFree(s.b.date, s.b.time, fmt)) return "";
  const h = parseInt(s.b.time, 10);
  return fmtLong(s.b.date, tx) + tx.comma + hhmm(h, 0, tx) + "–" + hhmm(h, booking.durationMinutes, tx) + tx.oclock;
}

export function buildSummary(s: FormData, tx: IntakeText = de): Summary {
  const t = tx.sum;
  const hasYouth = s.services.youth;
  const under18 = hasYouth && (s.c.alter === "u16" || s.c.alter === "16-17");
  const asInst = asInstitution(s);
  const time = (v: string) => {
    const [h, m] = v.split(":");
    return tx.time(h, m || "00") + tx.oclock;
  };

  const contact = rows([
    [t.request, s.services.interp ? (asInst ? t.onBehalf + s.c.institution.trim() : tx.fuer.selbst) : ""],
    [t.anrede, selectLabel(tx, "anrede", s.c.anrede)], [t.name, (s.c.vorname + " " + s.c.nachname).trim()], [t.email, s.c.email], [t.telefon, s.c.telefon || "—"],
    [t.ort, s.c.ort], [t.kontakt, labelOf(options(KONTAKT, tx.kontakt), s.c.kontakt)], [t.alter, hasYouth ? tx.age[s.c.alter] || "" : ""],
  ]);
  const admin = !s.services.admin ? [] : rows([
    [t.support, joinChecked(options(ADMIN_TASKS, tx.adminTasks), s.a.aufgaben)], [t.stelle, selectLabel(tx, "stelle", s.a.stelle)], [t.situation, s.a.situation],
    [t.docs, labelOf(options(DOCS, tx.docs), s.a.dokumente)], [t.frist, s.a.frist === "ja" ? t.fristYes(fmtShort(s.a.fristDatum)) : labelOf(options(FRIST, tx.frist), s.a.frist)], [t.ziel, s.a.ziel],
  ]);
  const youth = !hasYouth ? [] : rows([
    [t.ySituation, selectLabel(tx, "ySituation", s.y.situation)], [t.support, joinChecked(options(YOUTH_SUP, tx.youthSup), s.y.unterstuetzung)], [t.interessen, s.y.interessen],
    [t.herausforderungen, s.y.herausforderungen], [t.yArt, labelOf(options(YOUTH_ART, tx.youthArt), s.y.art)], [t.sprache, selectLabel(tx, "sprache", s.y.sprache)],
    [t.under18, under18 ? t.under18Yes : s.c.alter ? t.no : ""],
  ]);
  const interp = !s.services.interp ? [] : rows([
    [t.art, labelOf(options(INT_ART, tx.intArt), s.i.art)], [t.richtung, labelOf(options(INT_DIR, tx.intDir), s.i.richtung) + (s.i.richtung ? t.provisional : "")], [t.variante, s.i.variante],
    [t.anlass, selectLabel(tx, "anlass", s.i.anlass)], [t.thema, s.i.thema],
    [s.i.art === "termin" ? t.datumTermin : t.wantedBy, s.i.datum ? fmtShort(s.i.datum) + (s.i.art === "termin" && s.i.zeit ? ", " + time(s.i.zeit) : "") : ""],
    [t.dauer, s.i.art === "termin" ? selectLabel(tx, "dauer", s.i.dauer) : ""], [t.modus, s.i.art === "termin" ? labelOf(options(INT_MODUS, tx.intModus), s.i.modus) : ""],
  ]);

  const deadlines: string[] = [];
  if (s.services.admin && s.a.frist === "ja" && s.a.fristDatum) deadlines.push(t.deadlineAdmin + fmtShort(s.a.fristDatum));
  if (s.services.interp && s.i.art === "termin" && s.i.datum) deadlines.push(t.deadlineInterp + fmtShort(s.i.datum));
  if (s.u.frist) deadlines.push(t.deadlineOther + fmtShort(s.u.frist));
  const urgency = rows([[t.urgency, labelOf(options(URG, tx.urg), s.u.level) + t.ownAssessment], [t.deadlines, deadlines.join("\n") || t.noDeadlines], [t.reason, s.u.grund]]);

  const files = !uploads.enabled
    ? t.filesLater
    : s.files.length ? s.files.map((f) => f.name).join("\n") : t.noFiles;

  const slot = chosenSlotLabel(s, tx);
  const bookingText =
    s.b.mode === "mit"
      ? slot ? slot + " · " + labelOf(options(FORMAT, tx.format), s.b.format) : t.slotNotChosen
      : t.withoutSlot;

  return {
    services: SERVICES.filter((x) => s.services[x.id]).map((x) => tx.services[x.id].title).join(" · ") || "—",
    contact, admin, youth, interp, urgency, files, booking: bookingText,
  };
}
