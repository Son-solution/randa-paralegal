"use client";

/**
 * Intake form "Anfrage & Termin".
 *
 * - "Absenden" posts the entries to /api/anfrage, which e-mails them to Randa and
 *   sends the client a confirmation (reference RPS-YYYY-NNNN). Nothing is stored on the server.
 * - Until then, all entries live in React state (memory) only and are lost on reload.
 *   localStorage / sessionStorage are deliberately NOT used.
 * - Documents: while uploads.enabled is false, step 4 only explains that they are sent
 *   later by e-mail. Even when enabled, files are only listed – their content is never read or sent.
 * - The calendar offers a requested time ("Terminwunsch") within the working hours; Randa
 *   confirms it personally (see src/lib/intake/booking.ts).
 *
 * The markup is ported 1:1 from the approved prototype so the page looks identical.
 */
import { useLocale } from "next-intl";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import { Link } from "@/i18n/navigation";
import { Component, Fragment, type ChangeEvent, type CSSProperties, type DragEvent, type FocusEvent, type FormEvent, type KeyboardEvent, type MouseEvent } from "react";
import { booking, uploads } from "@/config/booking";
import { firstAvailableIn, dayInfo, slotsFor, type Slot } from "@/lib/intake/booking";
import {
  ADMIN_TASKS, BOOK, DOCS, FORMAT, FRIST, FUER, INT_ART, INT_DIR, INT_MODUS, KONTAKT, SELECT_VALUES, SERVICES, URG,
  YOUTH_ART, YOUTH_SUP, labelOf, options, type Option, type SelectKey,
} from "@/lib/intake/constants";
import { intakeText, type IntakeText } from "@/lib/intake/text";
import { addDays, daysInMonth, dow, fmtLong, fmtShort, hhmm, isoFrom, isoParts, pad, zurichNow } from "@/lib/intake/dates";
import { addFileMeta, sizeLabel } from "@/lib/intake/files";
import { toPayload } from "@/lib/intake/payload";
import { clone, DRAFT_KEYS, initialState, sampleDraft, type Draft, type FormState, type TextGroup } from "@/lib/intake/state";
import { buildSummary, chosenSlotLabel } from "@/lib/intake/summary";
import { asInstitution, ERR_KEYS, validate, type ErrKey } from "@/lib/intake/validation";
import { phoneHref, site } from "@/config/site";

type Bool = "true" | "false";
type HistKey = number | "done";
type FieldEvent = ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;
type AnyGroup = TextGroup | "b";
type ToggleGroup = { a: "aufgaben"; y: "unterstuetzung" };

const bool = (b: boolean): Bool => (b ? "true" : "false");

type Props = { tx: IntakeText; locale: string };

/** Picks the texts of the current language; the form itself is a class component. */
export default function IntakeForm() {
  const locale = useLocale();
  return <IntakeFormInner tx={intakeText(locale)} locale={locale} />;
}

class IntakeFormInner extends Component<Props, FormState> {
  private memDraft: Draft | null = null;
  private timers: ReturnType<typeof setTimeout>[] = [];
  private prev: { step: number; submitted: boolean; focusTick: number } | null = null;
  private focusId: string | null = null;
  private revealSlots = false;
  // dragenter/dragleave also fire for the drop zone's child elements; the counter keeps the highlight steady.
  private dragDepth = 0;
  // Spam checks for /api/anfrage: a hidden field only bots fill in, and the time since the form was opened.
  private honeypot = "";
  private openedAt = 0;
  private readonly onPopBound = (ev: PopStateEvent) => this.onPop(ev);

  constructor(props: Props) {
    super(props);
    this.state = initialState();
  }

  /** Texts in the language of the page. */
  get tx(): IntakeText {
    return this.props.tx;
  }

  /** <option>s of a dropdown: the value stays German (e-mail to Randa), the label follows the language. */
  selectOptions(key: SelectKey) {
    return [
      <option key="" value="">{this.tx.selects.choose}</option>,
      ...SELECT_VALUES[key].map((value, i) => (
        <option key={value} value={value}>{this.tx.selects[key][i]}</option>
      )),
    ];
  }

  componentDidMount() {
    const st = this.state;
    this.prev = { step: st.step, submitted: st.submitted, focusTick: st.focusTick };
    this.openedAt = Date.now();
    window.addEventListener("popstate", this.onPopBound);
    this.hist("replace", 1);
  }

  componentWillUnmount() {
    this.timers.forEach((t) => clearTimeout(t));
    window.removeEventListener("popstate", this.onPopBound);
  }

  // Browser history: each step gets its own entry (#schritt-n), so Back/Forward move between steps.
  hist(mode: "replace" | "push", key: HistKey) {
    try {
      const hash = key === "done" ? "#bestaetigung" : "#schritt-" + key;
      const data = Object.assign({}, window.history.state || {}, { rps: key });
      if (mode === "replace") window.history.replaceState(data, "", hash);
      else if (window.location.hash !== hash) window.history.pushState(data, "", hash);
    } catch {
      /* history unavailable: in-page navigation still works */
    }
  }

  onPop(ev: PopStateEvent) {
    let key: HistKey | null = ev && ev.state && ev.state.rps != null ? (ev.state.rps as HistKey) : null;
    if (key == null) {
      const m = /^#schritt-(\d)$/.exec(window.location.hash || "");
      if (m) key = parseInt(m[1], 10);
      else if (window.location.hash === "#bestaetigung") key = "done";
      else return;
    }
    if (key === "done") {
      if (this.state.ref) this.setState({ submitted: true, announce: this.tx.a.confirmation });
      else this.hist("replace", this.state.step);
      return;
    }
    const target = Math.max(1, Math.min(key, this.state.maxStep));
    if (target !== key) this.hist("replace", target);
    this.setState({ step: target, submitted: false, announce: this.tx.a.step(target, this.tx.steps[target - 1]) });
  }

  // Space taken by the sticky header (top) and, on phones, the sticky action bar (bottom).
  obstruct() {
    const h = document.querySelector("header.hdr");
    const top = h ? Math.max(0, h.getBoundingClientRect().bottom) : 0;
    const f = document.querySelector("form .foot");
    const bottom = f && window.getComputedStyle(f).position === "sticky" ? f.getBoundingClientRect().height : 0;
    return { top, bottom };
  }

  inView(el: Element, extra = 0) {
    const o = this.obstruct();
    const r = el.getBoundingClientRect();
    return r.top >= o.top + 8 && r.bottom <= window.innerHeight - o.bottom - extra;
  }

  // Instant jump (not smooth): the target is in place immediately for focus, screen readers and the next action.
  scrollToEl(el: Element, gap = 24) {
    const o = this.obstruct();
    const r = el.getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - o.top - gap), behavior: "instant" as ScrollBehavior });
  }

  // Keep a focused control fully visible between the sticky header and (on phones) the sticky action bar.
  keepFocusedVisible(target: HTMLElement | null) {
    if (!target || !target.closest) return;
    if (target.closest(".foot") || target.closest(".cal")) return;
    if (!/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(target.tagName)) return;
    const box = target.closest("label.chk, label.svc") || target;
    const o = this.obstruct();
    const r = box.getBoundingClientRect();
    const topLimit = o.top + 8;
    const bottomLimit = window.innerHeight - o.bottom - 12;
    if (r.height > bottomLimit - topLimit) return;
    let dy = 0;
    if (r.top < topLimit) dy = r.top - topLimit - 8;
    else if (r.bottom > bottomLimit) dy = r.bottom - bottomLimit + 8;
    if (dy) window.scrollBy({ top: dy, behavior: "instant" as ScrollBehavior });
  }

  revealField(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const box = el.closest(".fld") || el.closest("fieldset") || el;
    el.focus({ preventScroll: true });
    this.scrollToEl(box, 20);
  }

  componentDidUpdate() {
    const st = this.state;
    const ps = this.prev || { step: st.step, submitted: st.submitted, focusTick: st.focusTick };
    this.prev = { step: st.step, submitted: st.submitted, focusTick: st.focusTick };
    if (ps.step !== st.step || ps.submitted !== st.submitted) {
      const h = document.getElementById("step-title");
      const top = document.getElementById("form-top");
      if (h) {
        h.focus({ preventScroll: true });
        if (!this.inView(h, 80) || (top && top.getBoundingClientRect().top < this.obstruct().top)) this.scrollToEl(top || h, 16);
      }
    }
    if (ps.focusTick !== st.focusTick) {
      const es = document.getElementById("error-summary");
      if (es) {
        es.focus({ preventScroll: true });
        if (!this.inView(es, 0)) this.scrollToEl(es, 16);
      }
    }
    if (this.focusId) {
      const el = document.getElementById(this.focusId);
      this.focusId = null;
      if (el) {
        el.focus({ preventScroll: true });
        if (!this.inView(el, 0)) {
          // Prefer showing the whole calendar (month header + grid) when it fits on screen.
          const o = this.obstruct();
          const box = el.closest("#cal-grid");
          const fits = box && box.getBoundingClientRect().height < window.innerHeight - o.top - o.bottom - 32;
          this.scrollToEl(fits && box ? box : el, fits ? 16 : 90);
        }
      }
    }
    if (this.revealSlots) {
      this.revealSlots = false;
      const sl = document.getElementById("slot-list");
      if (sl && !this.inView(sl, 0)) {
        const o = this.obstruct();
        const r = sl.getBoundingClientRect();
        if (r.top < o.top + 8 || r.top > window.innerHeight - o.bottom - 60) this.scrollToEl(sl, 60);
      }
    }
  }

  later(fn: () => void, ms: number) {
    const t = setTimeout(fn, ms);
    this.timers.push(t);
  }

  setIn<G extends AnyGroup>(g: G, k: keyof FormState[G], v: string) {
    this.setState((s) => ({ [g]: { ...s[g], [k]: v } }) as unknown as Pick<FormState, G>);
  }

  toggleIn<G extends keyof ToggleGroup>(g: G, k: ToggleGroup[G], id: string) {
    this.setState((s) => {
      const group = s[g] as unknown as Record<string, Record<string, boolean>>;
      const m = { ...group[k] };
      m[id] = !m[id];
      return { [g]: { ...s[g], [k]: m } } as unknown as Pick<FormState, G>;
    });
  }

  toggleConsent(k: keyof FormState["consent"]) {
    this.setState((s) => ({ consent: { ...s.consent, [k]: !s.consent[k] } }));
  }

  selected(s: FormState) {
    return SERVICES.filter((x) => s.services[x.id]);
  }

  goTo(n: number, opts: { fromReview?: boolean; extra?: string; noPush?: boolean } = {}) {
    this.setState((s) => ({
      step: n,
      maxStep: Math.max(s.maxStep, n),
      submitted: false,
      returnTo6: opts.fromReview ? true : n === 6 ? false : s.returnTo6,
      svcNotice: n === 1 ? s.svcNotice : "",
      announce: this.tx.a.step(n, this.tx.steps[n - 1]) + (opts.extra ? ". " + opts.extra : ""),
    }));
    if (!opts.noPush) this.hist("push", n);
  }

  // Go to step n and show its errors immediately.
  goToWithErrors(n: number, extra: string) {
    this.setState((st) => ({ attempted: { ...st.attempted, [n]: true }, focusTick: st.focusTick + 1 }));
    this.goTo(n, { extra });
  }

  next() {
    const s = this.state;
    const errs = validate(s.step, s, this.tx);
    if (errs.length) {
      this.setState((st) => ({
        attempted: { ...st.attempted, [st.step]: true },
        focusTick: st.focusTick + 1,
        announce: this.tx.a.incomplete(errs.length),
      }));
      return;
    }
    if (s.returnTo6 && s.step < 6) {
      for (let n = s.step + 1; n <= 5; n++) {
        if (validate(n, s, this.tx).length) {
          this.goToWithErrors(n, this.tx.a.returnFix);
          return;
        }
      }
      this.goTo(6);
      return;
    }
    this.goTo(s.step + 1);
  }

  /** Sends the request to /api/anfrage (e-mail to Randa + confirmation to the client). */
  async submit() {
    const s = this.state;
    if (s.submitting) return;
    for (let n = 1; n <= 6; n++) {
      if (validate(n, s, this.tx).length) {
        if (n === 6) {
          this.setState((st) => ({ attempted: { ...st.attempted, 6: true }, focusTick: st.focusTick + 1, announce: this.tx.a.confirmConsents }));
        } else {
          this.setState({ returnTo6: true });
          this.goToWithErrors(n, this.tx.a.checkStep);
        }
        return;
      }
    }
    this.setState({ submitting: true, submitError: "", announce: this.tx.a.sending });
    let ref = "";
    let error = "";
    try {
      const res = await fetch("/api/anfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // locale: language of the confirmation e-mail and of the error messages.
        body: JSON.stringify({ data: toPayload(s), hp: this.honeypot, ms: Date.now() - this.openedAt, locale: this.props.locale }),
      });
      const json = (await res.json().catch(() => ({}))) as { ref?: string; error?: string };
      if (res.ok && json.ref) ref = json.ref;
      else error = json.error || this.tx.a.sendFailed;
    } catch {
      error = this.tx.a.noConnection;
    }
    if (!ref) {
      this.setState({ submitting: false, submitError: error, announce: error });
      return;
    }
    this.setState({ submitting: false, submitted: true, ref, announce: this.tx.a.thanks });
    this.hist("push", "done");
  }

  /** Keeps only file metadata in memory – the file content is never read or uploaded. */
  addFiles(list: FileList | null | undefined) {
    if (!list || !list.length) return;
    const { files, errors, added } = addFileMeta(this.state.files, list, this.tx);
    let msg = "";
    if (added) msg += this.tx.a.filesAdded(added);
    if (errors.length) msg += this.tx.a.filesRejected(errors.length);
    this.setState({ files, fileErrors: errors, drag: false, announce: msg.trim() });
  }

  removeFile(id: string) {
    const f = this.state.files.find((x) => x.id === id);
    this.setState((s) => ({ files: s.files.filter((x) => x.id !== id), fileErrors: [], announce: f ? this.tx.a.fileRemoved(f.name) : "" }));
    this.later(() => {
      const el = document.getElementById("f-files");
      if (el) el.focus();
    }, 30);
  }

  pickDate(iso: string) {
    const tx = this.tx;
    const info = dayInfo(iso, this.state.b.format || "online", tx);
    if (!info.av) {
      this.setState((s) => ({ b: { ...s.b, calFocus: iso }, announce: tx.a.dayBlocked(fmtLong(iso, tx), info.reason) }));
      return;
    }
    this.setState((s) => ({ b: { ...s.b, date: iso, time: "", calFocus: iso }, slotsLoading: true, announce: tx.a.daySelected(fmtLong(iso, tx)) }));
    this.later(() => {
      // Another day was picked in the meantime: its own timer finishes loading.
      if (this.state.b.date !== iso) return;
      this.revealSlots = true;
      this.setState({ slotsLoading: false, announce: tx.a.slotsShown(fmtLong(iso, tx)) });
    }, 450);
  }

  pickTime(slot: Slot) {
    const s = this.state;
    const tx = this.tx;
    const label = tx.a.slotRange(hhmm(slot.h, 0, tx), hhmm(slot.h, booking.durationMinutes, tx));
    if (slot.disabled) {
      this.setState({ announce: tx.a.slotBlocked(label, tx.slot[slot.state]) });
      return;
    }
    const t = pad(slot.h) + ":00";
    this.setState((st) => ({ b: { ...st.b, time: t }, announce: tx.a.slotChosen(fmtLong(s.b.date, tx), label) }));
  }

  shiftMonth(n: number) {
    const s = this.state;
    let m = s.b.calM + n;
    let y = s.b.calY;
    if (m < 0) {
      m = 11;
      y--;
    }
    if (m > 11) {
      m = 0;
      y++;
    }
    const focus = s.b.date && isoParts(s.b.date).m === m && isoParts(s.b.date).y === y ? s.b.date : firstAvailableIn(y, m, s.b.format || "online");
    this.setState((st) => ({ b: { ...st.b, calM: m, calY: y, calFocus: focus }, announce: this.tx.months[m] + " " + y }));
  }

  // Arrow keys / Home / End / PageUp / PageDown inside the day grid (roving focus).
  calKey(ev: KeyboardEvent<HTMLDivElement>) {
    const s = this.state;
    const cur = s.b.calFocus || s.b.date || firstAvailableIn(s.b.calY, s.b.calM, s.b.format || "online");
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let nxt: string;
    if (step[ev.key] != null) nxt = addDays(cur, step[ev.key]);
    else if (ev.key === "Home") nxt = addDays(cur, -((dow(cur) + 6) % 7));
    else if (ev.key === "End") nxt = addDays(cur, 6 - ((dow(cur) + 6) % 7));
    else if (ev.key === "PageUp" || ev.key === "PageDown") {
      const p = isoParts(cur);
      const dm = ev.key === "PageUp" ? -1 : 1;
      const dim = daysInMonth(p.y, p.m + dm);
      nxt = isoFrom(p.y, p.m + dm, Math.min(p.d, dim));
    } else return;
    ev.preventDefault();
    const now = zurichNow();
    const np = isoParts(now.iso);
    const hp = isoParts(addDays(now.iso, booking.horizonDays));
    const minIso = isoFrom(np.y, np.m, 1);
    const maxIso = isoFrom(hp.y, hp.m + 1, 0);
    if (nxt < minIso) nxt = minIso;
    if (nxt > maxIso) nxt = maxIso;
    const p = isoParts(nxt);
    this.focusId = "day-" + nxt;
    this.setState((st) => ({ b: { ...st.b, calFocus: nxt, calY: p.y, calM: p.m } }));
  }

  /** DEMO: the draft is kept in memory only (lost on reload) – never in browser storage. */
  saveDraft() {
    const s = this.state;
    const snap = {} as Record<string, unknown>;
    DRAFT_KEYS.forEach((k) => {
      snap[k] = clone(s[k]);
    });
    this.memDraft = snap as Draft;
    this.setState({ draftPanel: true, hasMemDraft: true, announce: this.tx.a.draftSaved });
  }

  restoreDraft() {
    if (!this.memDraft) return;
    const snap = clone(this.memDraft);
    this.setState({ ...initialState(), ...snap, hasMemDraft: true, announce: this.tx.a.draftRestored, focusTick: this.state.focusTick });
    this.hist("push", snap.step);
  }

  toggleService(x: (typeof SERVICES)[number]) {
    const tx = this.tx;
    const title = tx.services[x.id].title;
    this.setState((st) => {
      const on = !st.services[x.id];
      let notice = "";
      if (st.maxStep >= 3) {
        notice = on ? tx.a.svcAdded(title, x.id === "youth" && !st.c.alter) : tx.a.svcRemoved(title);
      }
      return { services: { ...st.services, [x.id]: on }, svcNotice: notice, announce: tx.a.svcToggled(title, on) };
    });
  }

  /** Prepares every value the markup needs (same structure as in the prototype). */
  renderVals() {
    const s = this.state;
    const tx = this.tx;
    const now = zurichNow();
    const att = !!s.attempted[s.step];
    const errs = att ? validate(s.step, s, tx) : [];
    const E = {} as Record<ErrKey, string>;
    const I = {} as Record<ErrKey, Bool>;
    const H = {} as Record<ErrKey, boolean>;
    const D = {} as Record<ErrKey, string>;
    ERR_KEYS.forEach((k) => {
      E[k] = "";
      I[k] = "false";
      H[k] = false;
      D[k] = "";
    });
    errs.forEach((e) => {
      if (!H[e.k]) {
        E[e.k] = e.msg.replace(/^[^:]+: /, "");
        I[e.k] = "true";
        H[e.k] = true;
        D[e.k] = "e-" + e.k;
      }
    });

    const T = <G extends TextGroup>(g: G, k: keyof FormState[G]) => (ev: FieldEvent) => this.setIn(g, k, ev.target.value);
    const on = {
      c: { institution: T("c", "institution"), anrede: T("c", "anrede"), vorname: T("c", "vorname"), nachname: T("c", "nachname"), email: T("c", "email"), telefon: T("c", "telefon"), ort: T("c", "ort"), alter: T("c", "alter") },
      a: { stelle: T("a", "stelle"), situation: T("a", "situation"), fristDatum: T("a", "fristDatum"), ziel: T("a", "ziel") },
      y: { situation: T("y", "situation"), interessen: T("y", "interessen"), herausforderungen: T("y", "herausforderungen"), sprache: T("y", "sprache") },
      i: { variante: T("i", "variante"), anlass: T("i", "anlass"), thema: T("i", "thema"), datum: T("i", "datum"), zeit: T("i", "zeit"), dauer: T("i", "dauer") },
      u: { frist: T("u", "frist"), grund: T("u", "grund") },
    };
    const radios = <G extends AnyGroup>(list: Option[], g: G, k: keyof FormState[G], prefix: string) =>
      list.map((o) => {
        const checked = (s[g] as Record<string, unknown>)[k as string] === o.id;
        return { id: prefix + "-" + o.id, name: prefix, label: o.label, desc: o.desc || "", checked, cls: checked ? "on" : "", pick: () => this.setIn(g, k, o.id) };
      });
    const checks = <G extends keyof ToggleGroup>(list: Option[], g: G, k: ToggleGroup[G], prefix: string) =>
      list.map((o) => {
        const map = (s[g] as unknown as Record<string, Record<string, boolean>>)[k];
        return { id: prefix + "-" + o.id, label: o.label, checked: !!map[o.id], cls: map[o.id] ? "on" : "", toggle: () => this.toggleIn(g, k, o.id) };
      });

    const sel = this.selected(s);
    const hasAdmin = s.services.admin;
    const hasYouth = s.services.youth;
    const hasInterp = s.services.interp;
    const under18 = hasYouth && (s.c.alter === "u16" || s.c.alter === "16-17");
    const asInst = asInstitution(s);

    let anyWarn = false;
    const steps = tx.steps.map((label, idx) => {
      const n = idx + 1;
      const cur = n === s.step;
      const done = n < s.step || (n <= s.maxStep && !cur);
      const warn = !cur && n <= 5 && n <= s.maxStep && (n < s.maxStep || !!s.attempted[n]) && validate(n, s, tx).length > 0;
      if (warn) anyWarn = true;
      const stateTxt = cur ? tx.a.stateCurrent : warn ? tx.a.stateIncomplete : n <= s.maxStep ? tx.a.stateVisited : tx.a.stateNotReached;
      return {
        n,
        label,
        cls: cur ? "cur" : warn ? "done warn" : done ? "done" : "",
        locked: n > s.maxStep,
        ariaCur: (cur ? "step" : "false") as "step" | "false",
        srState: "(" + stateTxt + ")",
        aria: tx.a.stepAria(n, label, stateTxt),
        go: () => {
          if (n <= s.maxStep && n !== s.step) this.goTo(n);
        },
      };
    });

    const svcCards = SERVICES.map((x) => ({
      num: x.num, title: tx.services[x.id].title, desc: tx.services[x.id].desc, inputId: "svc-" + x.id, checked: !!s.services[x.id], cls: s.services[x.id] ? "on" : "", toggle: () => this.toggleService(x),
    }));
    const secNo = { admin: "", youth: "", interp: "" };
    sel.forEach((x, k) => {
      secNo[x.id] = tx.a.secNo(k + 1, sel.length);
    });

    const kontaktOpts = radios(options(KONTAKT, tx.kontakt), "c", "kontakt", "f-c-kontakt");
    const bookOpts = radios(options(BOOK, tx.book), "b", "mode", "f-b-mode");
    const formatOpts = options(FORMAT, tx.format).map((o) => ({
      id: "f-b-format-" + o.id, name: "f-b-format", label: o.label, desc: o.desc || "", checked: s.b.format === o.id, cls: s.b.format === o.id ? "on" : "",
      pick: () => this.setState((st) => ({ b: { ...st.b, format: o.id, time: "" } })),
    }));

    // calendar – only computed while it is shown (step 5, "mit Termin"); building it costs a dayInfo() per day.
    const showCal = s.step === 5 && s.b.mode === "mit";
    const fmt = s.b.format || "online";
    const first = isoFrom(s.b.calY, s.b.calM, 1);
    const offset = (dow(first) + 6) % 7;
    const dim = showCal ? daysInMonth(s.b.calY, s.b.calM) : 0;
    type Cell = { blank: boolean; real: boolean; id: string; label: string; tab: number; ariaDis: Bool; pressed: Bool; cls: string; aria: string; pick: () => void };
    const cells: Cell[] = [];
    const blank: Cell = { blank: true, real: false, id: "", label: "", tab: -1, ariaDis: "true", pressed: "false", cls: "", aria: "", pick: () => {} };
    if (showCal) for (let k = 0; k < offset; k++) cells.push(blank);
    const monthHas = (iso: string) => !!iso && isoParts(iso).y === s.b.calY && isoParts(iso).m === s.b.calM;
    const tabIso = !showCal ? "" : monthHas(s.b.calFocus) ? s.b.calFocus : monthHas(s.b.date) ? s.b.date : firstAvailableIn(s.b.calY, s.b.calM, fmt);
    for (let d = 1; d <= dim; d++) {
      const iso = isoFrom(s.b.calY, s.b.calM, d);
      const info = dayInfo(iso, fmt, tx);
      const selD = s.b.date === iso && info.av;
      cells.push({
        blank: false, real: true, id: "day-" + iso, label: String(d), tab: iso === tabIso ? 0 : -1,
        ariaDis: bool(!info.av), pressed: bool(selD),
        cls: [selD ? "sel" : info.kind, iso === now.iso ? "today" : ""].join(" "),
        aria: fmtLong(iso, tx) + ", " + (selD ? tx.a.daySelectedState : info.av ? tx.a.dayAvailable : tx.a.dayBlockedState(info.reason)),
        pick: () => this.pickDate(iso),
      });
    }
    const nowP = isoParts(now.iso);
    const horizon = isoParts(addDays(now.iso, booking.horizonDays));
    const cal = {
      monthLabel: tx.months[s.b.calM] + " " + s.b.calY,
      cells,
      groupLabel: tx.a.calGroup(tx.months[s.b.calM], s.b.calY),
      prevDisabled: s.b.calY < nowP.y || (s.b.calY === nowP.y && s.b.calM <= nowP.m),
      nextDisabled: s.b.calY > horizon.y || (s.b.calY === horizon.y && s.b.calM >= horizon.m),
      prev: () => this.shiftMonth(-1),
      next: () => this.shiftMonth(1),
    };
    const dur = booking.durationMinutes;
    const rawSlots = showCal && s.b.date ? slotsFor(s.b.date, fmt) : [];
    const slots = rawSlots.map((x) => {
      const t = pad(x.h) + ":00";
      const selT = s.b.time === t && !x.disabled;
      const cls = selT ? "sel" : x.state === "free" ? "" : x.state === "past" ? "past" : "na";
      const stTxt = selT ? tx.a.slotChosenState : tx.slot[x.state];
      return {
        label: hhmm(x.h, 0, tx), state: stTxt, ariaDis: bool(x.disabled), pressed: bool(selT), cls,
        aria: tx.a.slotRange(hhmm(x.h, 0, tx), hhmm(x.h, dur, tx)) + ", " + (selT ? tx.a.daySelectedState : x.disabled ? tx.a.dayBlockedState(tx.slot[x.state]) : tx.a.slotFree),
        pick: () => this.pickTime(x),
      };
    });
    const anyFree = rawSlots.some((x) => !x.disabled);
    // A chosen slot only counts while it is still bookable (it can expire or stop fitting after a format change).
    const chosenLong = chosenSlotLabel(s, tx);
    const hasChosen = !!chosenLong;
    const chosenH = s.b.time ? parseInt(s.b.time, 10) : 0;
    const fmtLabel = s.b.format === "vorort" ? tx.a.formatLineVorort : s.b.format === "online" ? tx.a.formatLineOnline : "";

    // files
    const files = s.files.map((f) => ({ name: f.name, ext: f.ext, sizeLabel: sizeLabel(f.size, tx), removeLabel: tx.a.removeFile(f.name), remove: () => this.removeFile(f.id) }));

    // review – the same summary is e-mailed to Randa (src/lib/intake/summary.ts)
    const sum = s.step === 6 ? buildSummary(s, tx) : null;

    const cs = {
      privacy: s.consent.privacy, agb: s.consent.agb, self: s.consent.self, wa: s.consent.wa,
      privacyCls: s.consent.privacy ? "on" : "", agbCls: s.consent.agb ? "on" : "", selfCls: s.consent.self ? "on" : "", waCls: s.consent.wa ? "on" : "",
      togglePrivacy: () => this.toggleConsent("privacy"), toggleAgb: () => this.toggleConsent("agb"), toggleSelf: () => this.toggleConsent("self"), toggleWa: () => this.toggleConsent("wa"),
    };

    const go = (n: number) => () => this.goTo(n, { fromReview: true });
    const urgLabel = labelOf(options(URG, tx.urg), s.u.level);
    return {
      announce: s.announce,
      isForm: !s.submitted, isDone: s.submitted,
      isS1: s.step === 1, isS2: s.step === 2, isS3: s.step === 3, isS4: s.step === 4, isS5: s.step === 5, isS6: s.step === 6,
      notFirst: s.step > 1, notLast: s.step < 6,
      nextLabel: s.step === 5 || (s.returnTo6 && s.step < 6) ? tx.a.toReview : tx.a.next,
      backAria: s.step > 1 ? tx.a.backTo(s.step - 1, tx.steps[s.step - 2]) : tx.a.back,
      anyWarn, anyWarnDesk: anyWarn,
      hasSvcNotice: !!s.svcNotice, svcNotice: s.svcNotice,
      svcCountLabel: tx.a.svcCount(sel.length),
      secNo,
      calKey: (ev: KeyboardEvent<HTMLDivElement>) => this.calKey(ev),
      keptSlotNote: s.b.mode === "ohne" && !!s.b.date && !!s.b.time,
      keptSlotLabel: s.b.date && s.b.time ? fmtShort(s.b.date) + ", " + hhmm(parseInt(s.b.time, 10), 0, tx) + tx.oclock : "",
      stepNo: s.step, stepLabel: tx.steps[s.step - 1], progressPct: Math.round((s.step / 6) * 100) + "%",
      steps,
      showErrSummary: errs.length > 0,
      errList: errs.map((e) => ({
        id: e.id, msg: e.msg,
        go: (ev: MouseEvent<HTMLAnchorElement>) => {
          if (ev) ev.preventDefault();
          this.revealField(e.id);
        },
      })),
      E, I, H, D,
      svcCards, hasAdmin, hasYouth, hasInterp,
      c: s.c, a: s.a, y: s.y, i: s.i, u: s.u, on,
      telOptLabel: s.c.kontakt === "telefon" || s.c.kontakt === "whatsapp" ? tx.a.telRequired(tx.kontakt[s.c.kontakt]) : tx.a.optional,
      kontaktOpts, kontaktWa: s.c.kontakt === "whatsapp",
      // Switching between "für mich selbst" and "Institution" changes the wording of the consent, so it must be confirmed again.
      fuerOpts: radios(options(FUER, tx.fuer), "c", "fuer", "f-c-fuer").map((o, k) => ({
        ...o,
        pick: () => this.setState((st) => ({ c: { ...st.c, fuer: FUER[k] }, consent: { ...st.consent, self: false } })),
      })),
      asInst,
      under18, youthAgeMissing: hasYouth && !s.c.alter,
      adminTasks: checks(options(ADMIN_TASKS, tx.adminTasks), "a", "aufgaben", "f-a-aufgaben"),
      aSitCount: s.a.situation.length ? tx.a.charCount(s.a.situation.length) : "",
      docsOpts: radios(options(DOCS, tx.docs), "a", "dokumente", "f-a-dokumente"),
      fristOpts: radios(options(FRIST, tx.frist), "a", "frist", "f-a-frist"), fristJa: s.a.frist === "ja",
      aFristPast: s.a.frist === "ja" && !!s.a.fristDatum && s.a.fristDatum < now.iso,
      youthSup: checks(options(YOUTH_SUP, tx.youthSup), "y", "unterstuetzung", "f-y-unterstuetzung"),
      youthArt: radios(options(YOUTH_ART, tx.youthArt), "y", "art", "f-y-art"),
      intArt: radios(options(INT_ART, tx.intArt), "i", "art", "f-i-art"), intDir: radios(options(INT_DIR, tx.intDir), "i", "richtung", "f-i-richtung"), intModus: radios(options(INT_MODUS, tx.intModus), "i", "modus", "f-i-modus"),
      intIsTermin: s.i.art === "termin", intIsDok: s.i.art === "dokument",
      urgOpts: radios(options(URG, tx.urg), "u", "level", "f-u-level"),
      todayIso: now.iso,
      files, fileCount: s.files.length, hasFiles: s.files.length > 0, noFiles: s.files.length === 0,
      fileErrors: s.fileErrors, hasFileErrors: s.fileErrors.length > 0,
      dropCls: s.drag ? "over" : "",
      onFiles: (ev: ChangeEvent<HTMLInputElement>) => {
        this.addFiles(ev.target.files);
        ev.target.value = "";
      },
      onDragEnter: (ev: DragEvent<HTMLLabelElement>) => {
        ev.preventDefault();
        this.dragDepth++;
        if (!this.state.drag) this.setState({ drag: true });
      },
      onDragOver: (ev: DragEvent<HTMLLabelElement>) => {
        ev.preventDefault();
        if (!this.state.drag) this.setState({ drag: true });
      },
      onDragLeave: (ev: DragEvent<HTMLLabelElement>) => {
        ev.preventDefault();
        this.dragDepth = Math.max(0, this.dragDepth - 1);
        if (this.dragDepth === 0) this.setState({ drag: false });
      },
      onDrop: (ev: DragEvent<HTMLLabelElement>) => {
        ev.preventDefault();
        this.dragDepth = 0;
        this.addFiles(ev.dataTransfer ? ev.dataTransfer.files : null);
      },
      bookOpts, bookingMit: s.b.mode === "mit", formatOpts, cal,
      slots, slotsLoading: !!(s.b.date && s.slotsLoading), noDate: !s.b.date,
      showSlots: !!(s.b.date && !s.slotsLoading && anyFree), noSlots: !!(s.b.date && !s.slotsLoading && !anyFree),
      slotsTitle: s.b.date ? tx.a.slotsTitle(fmtLong(s.b.date, tx)) : tx.a.slotsTitleEmpty,
      hasChosen, chosenLong, chosenFormatLine: fmtLabel,
      rvServices: sum ? sum.services : "",
      rvContact: sum ? sum.contact : [], rvAdmin: sum ? sum.admin : [], rvYouth: sum ? sum.youth : [], rvInterp: sum ? sum.interp : [],
      rvUrg: sum ? sum.urgency : [], rvFiles: sum ? sum.files : "", rvBooking: sum ? sum.booking : "",
      submitError: s.submitError,
      uploadsOn: uploads.enabled, mailTo: site.contact.email, phone: site.contact.phone,
      cs,
      go1: go(1), go2: go(2), go3: go(3), go4: go(4), go5: go(5),
      submitting: s.submitting, submittingStr: bool(s.submitting),
      submitLabel: s.submitting ? tx.a.submitting : tx.a.submit,
      submitLabelShort: s.submitting ? tx.a.submitting : tx.a.submitShort,
      onFieldFocus: (ev: FocusEvent<HTMLFormElement>) => {
        const t = ev.target as HTMLElement;
        this.later(() => this.keepFocusedVisible(t), 0);
      },
      onFormSubmit: (ev: FormEvent<HTMLFormElement>) => {
        ev.preventDefault();
        if (this.state.step === 6) this.submit();
        else this.next();
      },
      back: () => {
        if (s.step > 1) this.goTo(s.step - 1);
      },
      saveDraft: () => this.saveDraft(),
      closeDraft: () => this.setState({ draftPanel: false }),
      draftPanel: s.draftPanel, hasMemDraft: !!s.hasMemDraft,
      restoreDraft: () => this.restoreDraft(),
      loadSample: () => {
        this.setState({ ...sampleDraft(), hasMemDraft: !!s.hasMemDraft, announce: tx.a.sampleLoaded, focusTick: s.focusTick });
        this.hist("push", 3);
      },
      reset: () => {
        this.setState({ ...initialState(), hasMemDraft: !!s.hasMemDraft, announce: tx.a.cleared, focusTick: s.focusTick });
        this.hist("push", 1);
      },
      ref: s.ref,
      doneBookingNote: hasChosen ? tx.a.doneBooking(s.b.format === "online") : "",
      sbServices: sel.map((x) => ({ num: x.num, title: tx.services[x.id].title })), sbNoServices: sel.length === 0,
      sbKontakt: labelOf(options(KONTAKT, tx.kontakt), s.c.kontakt),
      sbUrg: urgLabel,
      sbFiles: !uploads.enabled ? tx.a.sbFilesLater : s.files.length === 0 ? tx.a.sbFilesNone : tx.a.sbFiles(s.files.length),
      sbTermin: s.b.mode === "mit" ? (hasChosen ? fmtShort(s.b.date) + ", " + hhmm(chosenH, 0, tx) : tx.a.sbNotChosen) : tx.a.sbWithout,
      uploadAccept: uploads.accept,
    };
  }

  render() {
    const v = this.renderVals();
    const tx = this.tx;
    const ui = tx.ui;
    const gold = { color: "#8A6508" };
    return (
      <main>
        <div role="status" aria-live="polite" className="sr">{v.announce}</div>
        <section className="lux-host" aria-labelledby="page-title" style={{ padding: "clamp(28px, 4vw, 44px) 0 clamp(36px, 5vw, 56px)" }}>
          <LuxuryOrnaments />
          <div className="wrap">
            <nav aria-label="Brotkrümelnavigation" style={{ marginBottom: "clamp(28px, 4vw, 48px)" }}>
              <ol style={{ display: "flex", flexWrap: "wrap", gap: "8px", listStyle: "none", margin: "0", padding: "0", fontSize: "12.5px", color: "#4A5563" }}>
                <li>
                  <Link href="/" style={{ color: "#4A5563", textDecoration: "none" }}>{ui.crumbHome}</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" style={{ color: "#163A5F" }}>{ui.crumb}</li>
              </ol>
            </nav>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "24px clamp(32px, 6vw, 96px)", alignItems: "end" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div className="in eyebrow" style={{ "--d": ".05s", color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}><span aria-hidden="true" style={{ display: "inline-block", width: "40px", height: "1px", background: "#D4A017" }}></span>{ui.eyebrow}</div>
                <h1 id="page-title" className="in serif" style={{ "--d": ".15s", margin: "0", fontSize: "clamp(44px, 5.6vw, 78px)", lineHeight: "1.02", fontWeight: "500", color: "#163A5F" } as CSSProperties}>{ui.titleA}<span style={{ fontStyle: "italic", color: "#0E1A28" }}>{ui.titleEm}</span></h1>
                <p className="in" style={{ "--d": ".3s", margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "34em" } as CSSProperties}>{ui.intro}</p>
              </div>
            </div>
          </div>
        </section>
        <section aria-label={ui.formLabel} style={{ padding: "0 0 clamp(80px, 10vw, 130px)" }}>
          <div className="wrap">
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 18px", marginBottom: "18px", fontSize: "13px", color: "#4A5563" }}>
              {v.hasMemDraft ? (
                <>
                <button className="btn-text" type="button" onClick={v.restoreDraft}>{ui.restoreDraft}</button>
                </>
              ) : null}
              <button className="btn-text" type="button" onClick={v.reset}>{ui.reset}</button>
            </div>
            <div className="layout">
              <div id="form-top" style={{ scrollMarginTop: "120px", minWidth: "0" }}>
                {v.isForm ? (
                  <>
                  <div className="panel">
                    <nav aria-label={ui.progress}>
                      <ol className="stepper">
                        {v.steps.map((st, i1) => (
                          <Fragment key={i1}>
                            <li>
                              <button className={`stp ${st.cls}`} type="button" onClick={st.go} disabled={st.locked} aria-current={st.ariaCur}>
                                <span className="no">{st.n}</span>
                                <span className="lb">{st.label}</span>
                                <span className="sr">{st.srState}</span>
                              </button>
                            </li>
                          </Fragment>
                        ))}
                      </ol>
                      <div className="mstep">
                        <ol className="mdots">
                          {v.steps.map((st, i1) => (
                            <Fragment key={i1}>
                              <li>
                                <button className={`md ${st.cls}`} type="button" onClick={st.go} disabled={st.locked} aria-current={st.ariaCur} aria-label={st.aria}>{st.n}</button>
                              </li>
                            </Fragment>
                          ))}
                        </ol>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginTop: "12px" }}>
                          <span className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{ui.stepOf(v.stepNo)}</span>
                          <span style={{ fontSize: "14px", fontWeight: "600", color: "#163A5F" }}>{v.stepLabel}</span>
                        </div>
                        {v.anyWarn ? (
                          <>
                          <p className="hint" style={{ margin: "6px 0 0", color: "#B42318" }}>{ui.warnMobile}</p>
                          </>
                        ) : null}
                      </div>
                      {v.anyWarnDesk ? (
                        <>
                        <p className="hint stp-warnline" style={{ margin: "12px 0 0", color: "#B42318" }}>{ui.warnDesk}</p>
                        </>
                      ) : null}
                    </nav>
                    {v.showErrSummary ? (
                      <>
                      <div id="error-summary" className="errsum" tabIndex={-1} style={{ marginTop: "32px" }}>
                        <h2 style={{ margin: "0 0 8px", fontSize: "16px", color: "#B42318" }}>{ui.errHeading}</h2>
                        <ul style={{ margin: "0", paddingInlineStart: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14.5px" }}>
                          {v.errList.map((er, i1) => (
                            <Fragment key={i1}>
                              <li>
                                <a href={`#${er.id}`} onClick={er.go}>{er.msg}</a>
                              </li>
                            </Fragment>
                          ))}
                        </ul>
                      </div>
                      </>
                    ) : null}
                    <form noValidate onSubmit={v.onFormSubmit} onFocus={v.onFieldFocus} aria-labelledby="step-title" style={{ marginTop: "clamp(28px, 4vw, 40px)" }}>
                      {v.isS1 ? (
                        <>
                        <div className="stepanim">
                          <div className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{ui.s1.eyebrow}</div>
                          <h2 id="step-title" tabIndex={-1} className="serif" style={{ margin: "10px 0 8px", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F", outline: "none" }}>{ui.s1.title}</h2>
                          <p className="hint" style={{ fontSize: "15px", margin: "0 0 26px" }}>{ui.s1.hint}</p>
                          <fieldset style={{ border: "0", margin: "0", padding: "0" }} aria-describedby={v.D.services}>
                            <legend className="sr">{ui.s1.legend}</legend>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: "16px" }}>
                              {v.svcCards.map((s, i1) => (
                                <Fragment key={i1}>
                                  <label className={`svc ${s.cls}`}>
                                    <input className="sr" type="checkbox" id={s.inputId} checked={s.checked} onChange={s.toggle} />
                                    {" "}
                                    <span className="tick" aria-hidden="true">
                                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 12.5l5 5L20 6.5"></path>
                                      </svg>
                                    </span>
                                    {" "}
                                    <span className="serif" aria-hidden="true" style={{ fontSize: "20px", fontStyle: "italic", color: "#8A6508" }}>{s.num}</span>
                                    {" "}
                                    <span className="serif" style={{ fontSize: "26px", fontWeight: "600", lineHeight: "1.12", color: "#163A5F", paddingInlineEnd: "30px" }}>{s.title}</span>
                                    {" "}
                                    <span style={{ fontSize: "14px", color: "#2B3644", lineHeight: "1.55" }}>{s.desc}</span>
                                  </label>
                                </Fragment>
                              ))}
                            </div>
                          </fieldset>
                          {v.H.services ? (
                            <>
                            <p id="e-services" className="err" style={{ margin: "14px 0 0" }}>{v.E.services}</p>
                            </>
                          ) : null}
                          {v.hasSvcNotice ? (
                            <>
                            <div className="note note-navy" role="status" style={{ marginTop: "18px" }}>
                              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#163A5F" strokeWidth="1.6" strokeLinecap="round">
                                <circle cx="12" cy="12" r="9"></circle>
                                <path d="M12 8v5M12 16v.5"></path>
                              </svg>
                              <div>{v.svcNotice}</div>
                            </div>
                            </>
                          ) : null}
                          <p className="hint" style={{ margin: "20px 0 0" }}>{ui.s1.multi}</p>
                        </div>
                        </>
                      ) : null}
                      {v.isS2 ? (
                        <>
                        <div className="stepanim">
                          <div className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{ui.s2.eyebrow}</div>
                          <h2 id="step-title" tabIndex={-1} className="serif" style={{ margin: "10px 0 8px", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F", outline: "none" }}>{ui.s2.title}</h2>
                          <p className="hint" style={{ fontSize: "15px", margin: "0 0 26px" }}>{v.asInst ? ui.s2.introInst : ui.s2.introSelf}{ui.s2.introRest}</p>
                          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                            {v.hasInterp ? (
                              <>
                              <fieldset style={{ border: "0", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                                <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s2.fuerLegend}&nbsp;*</legend>
                                <div className="opts">
                                  {v.fuerOpts.map((o, i1) => (
                                    <Fragment key={i1}>
                                      <label className={`chk ${o.cls}`}>
                                        <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                        <span className="t">{o.label}</span>
                                      </label>
                                    </Fragment>
                                  ))}
                                </div>
                              </fieldset>
                              {v.asInst ? (
                                <>
                                <div className="fld" style={{ maxWidth: "560px" }}>
                                  <label className="lbl" htmlFor="f-c-institution">{ui.s2.institution}&nbsp;*</label>
                                  {" "}
                                  <input className="inp" id="f-c-institution" type="text" value={v.c.institution} onChange={v.on.c.institution} maxLength={160} autoComplete="organization" aria-required="true" aria-invalid={v.I.c_institution} aria-describedby={v.D.c_institution} />
                                  {v.H.c_institution ? (
                                    <>
                                    <p id="e-c_institution" className="err" style={{ margin: "0" }}>{v.E.c_institution}</p>
                                    </>
                                  ) : null}
                                </div>
                                </>
                              ) : null}
                              </>
                            ) : null}
                            <div className="grid2">
                              <div className="fld">
                                <label className="lbl" htmlFor="f-c-anrede">{ui.s2.anrede}<span className="opt">{tx.a.optional}</span></label>
                                {" "}
                                <select className="inp" id="f-c-anrede" value={v.c.anrede} onChange={v.on.c.anrede} autoComplete="honorific-prefix">
                                  {this.selectOptions("anrede")}
                                </select>
                              </div>
                              <div aria-hidden="true"></div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-c-vorname">{ui.s2.vorname}&nbsp;*</label>
                                {" "}
                                <input className="inp" id="f-c-vorname" type="text" value={v.c.vorname} onChange={v.on.c.vorname} autoComplete="given-name" aria-required="true" aria-invalid={v.I.c_vorname} aria-describedby={v.D.c_vorname} />
                                {v.H.c_vorname ? (
                                  <>
                                  <p id="e-c_vorname" className="err" style={{ margin: "0" }}>{v.E.c_vorname}</p>
                                  </>
                                ) : null}
                              </div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-c-nachname">{ui.s2.nachname}&nbsp;*</label>
                                {" "}
                                <input className="inp" id="f-c-nachname" type="text" value={v.c.nachname} onChange={v.on.c.nachname} autoComplete="family-name" aria-required="true" aria-invalid={v.I.c_nachname} aria-describedby={v.D.c_nachname} />
                                {v.H.c_nachname ? (
                                  <>
                                  <p id="e-c_nachname" className="err" style={{ margin: "0" }}>{v.E.c_nachname}</p>
                                  </>
                                ) : null}
                              </div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-c-email">{ui.s2.email}&nbsp;*</label>
                                {" "}
                                <input className="inp" id="f-c-email" type="email" inputMode="email" value={v.c.email} onChange={v.on.c.email} autoComplete="email" aria-required="true" aria-invalid={v.I.c_email} aria-describedby={v.D.c_email} />
                                {v.H.c_email ? (
                                  <>
                                  <p id="e-c_email" className="err" style={{ margin: "0" }}>{v.E.c_email}</p>
                                  </>
                                ) : null}
                              </div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-c-telefon">{ui.s2.telefon}<span className="opt">{v.telOptLabel}</span></label>
                                {" "}
                                <input className="inp" id="f-c-telefon" type="tel" inputMode="tel" value={v.c.telefon} onChange={v.on.c.telefon} autoComplete="tel" placeholder="+41 …" aria-invalid={v.I.c_telefon} aria-describedby={v.D.c_telefon} />
                                {v.H.c_telefon ? (
                                  <>
                                  <p id="e-c_telefon" className="err" style={{ margin: "0" }}>{v.E.c_telefon}</p>
                                  </>
                                ) : null}
                              </div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-c-ort">{ui.s2.ort}<span className="opt">{tx.a.optional}</span></label>
                                {" "}
                                <input className="inp" id="f-c-ort" type="text" value={v.c.ort} onChange={v.on.c.ort} autoComplete="address-level2" aria-describedby="h-c-ort" />
                                {" "}
                                <span id="h-c-ort" className="hint">{ui.s2.ortHint}</span>
                              </div>
                            </div>
                            <fieldset style={{ border: "0", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                              <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s2.kontaktLegend}&nbsp;*</legend>
                              <div className="opts">
                                {v.kontaktOpts.map((o, i1) => (
                                  <Fragment key={i1}>
                                    <label className={`chk ${o.cls}`}>
                                      <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                      <span className="t">{o.label}</span>
                                    </label>
                                  </Fragment>
                                ))}
                              </div>
                              {v.kontaktWa ? (
                                <>
                                <p className="hint" style={{ margin: "4px 0 0" }}>{ui.s2.waHint}</p>
                                </>
                              ) : null}
                            </fieldset>
                            {v.hasYouth ? (
                              <>
                              <div className="fld" style={{ maxWidth: "420px" }}>
                                <label className="lbl" htmlFor="f-c-alter">{ui.s2.alter}&nbsp;*</label>
                                {" "}
                                <select className="inp" id="f-c-alter" value={v.c.alter} onChange={v.on.c.alter} aria-required="true" aria-invalid={v.I.c_alter} aria-describedby={`h-c-alter ${v.D.c_alter}`}>
                                  <option value="">{tx.selects.choose}</option>
                                  {["u16", "16-17", "18-20", "21-25", "26+"].map((id) => <option key={id} value={id}>{tx.age[id]}</option>)}
                                </select>
                                {" "}
                                <span id="h-c-alter" className="hint">{ui.s2.alterHint}</span>
                                {v.H.c_alter ? (
                                  <>
                                  <p id="e-c_alter" className="err" style={{ margin: "0" }}>{v.E.c_alter}</p>
                                  </>
                                ) : null}
                              </div>
                              </>
                            ) : null}
                          </div>
                        </div>
                        </>
                      ) : null}
                      {v.isS3 ? (
                        <>
                        <div className="stepanim">
                          <div className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{ui.s3.eyebrow}</div>
                          <h2 id="step-title" tabIndex={-1} className="serif" style={{ margin: "10px 0 8px", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F", outline: "none" }}>{ui.s3.title}</h2>
                          <p className="hint" style={{ fontSize: "15px", margin: "0" }}>{ui.s3.hint(v.svcCountLabel)}</p>
                          <p className="hint" style={{ margin: "10px 0 0", display: "flex", gap: "8px", alignItems: "center" }}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
  <path d="M4 12.5l5 5L20 6.5"></path>
</svg>{ui.s3.contactNote}</p>
                          {v.hasAdmin ? (
                            <>
                            <div className="sec">
                              <div className="secHead">
                                <span className="k">{ui.s3.secHead(v.secNo.admin, "I")}</span>
                                <h3 className="serif" style={{ margin: "0", fontSize: "30px", fontWeight: "600", lineHeight: "1.15", color: "#163A5F" }}>{tx.services.admin.title}</h3>
                              </div>
                              <fieldset style={{ border: "0", margin: "0", padding: "0" }} aria-describedby={v.D.a_aufgaben}>
                                <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.adminLegend}&nbsp;*</legend>
                                <div className="opts">
                                  {v.adminTasks.map((o, i1) => (
                                    <Fragment key={i1}>
                                      <label className={`chk ${o.cls}`}>
                                        <input type="checkbox" id={o.id} checked={o.checked} onChange={o.toggle} />
                                        <span className="t">{o.label}</span>
                                      </label>
                                    </Fragment>
                                  ))}
                                </div>
                                {v.H.a_aufgaben ? (
                                  <>
                                  <p id="e-a_aufgaben" className="err" style={{ margin: "10px 0 0" }}>{v.E.a_aufgaben}</p>
                                  </>
                                ) : null}
                              </fieldset>
                              <div className="fld" style={{ maxWidth: "460px" }}>
                                <label className="lbl" htmlFor="f-a-stelle">{ui.s3.stelle}<span className="opt">{tx.a.optional}</span></label>
                                {" "}
                                <select className="inp" id="f-a-stelle" value={v.a.stelle} onChange={v.on.a.stelle}>
                                  {this.selectOptions("stelle")}
                                </select>
                              </div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-a-situation">{ui.s3.situation}&nbsp;*</label>
                                {" "}
                                <textarea className="inp" id="f-a-situation" value={v.a.situation} onChange={v.on.a.situation} maxLength={1500} aria-required="true" aria-invalid={v.I.a_situation} aria-describedby={`h-a-situation ${v.D.a_situation}`}></textarea>
                                {" "}
                                <span id="h-a-situation" className="hint">{ui.s3.situationHint}{v.aSitCount}</span>
                                {v.H.a_situation ? (
                                  <>
                                  <p id="e-a_situation" className="err" style={{ margin: "0" }}>{v.E.a_situation}</p>
                                  </>
                                ) : null}
                              </div>
                              <div className="grid2">
                                <fieldset style={{ border: "0", margin: "0", padding: "0" }}>
                                  <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.docsLegend}<span className="opt">{tx.a.optional}</span></legend>
                                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                                    {v.docsOpts.map((o, i1) => (
                                      <Fragment key={i1}>
                                        <label className={`chk ${o.cls}`}>
                                          <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                          <span className="t">{o.label}</span>
                                        </label>
                                      </Fragment>
                                    ))}
                                  </div>
                                </fieldset>
                                <fieldset style={{ border: "0", margin: "0", padding: "0" }}>
                                  <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.fristLegend}<span className="opt">{tx.a.optional}</span></legend>
                                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                                    {v.fristOpts.map((o, i1) => (
                                      <Fragment key={i1}>
                                        <label className={`chk ${o.cls}`}>
                                          <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                          <span className="t">{o.label}</span>
                                        </label>
                                      </Fragment>
                                    ))}
                                  </div>
                                  {v.fristJa ? (
                                    <>
                                    <div className="fld" style={{ marginTop: "14px" }}>
                                      <label className="lbl" htmlFor="f-a-fristDatum">{ui.s3.fristDate}&nbsp;*</label>
                                      {" "}
                                      <input className="inp" id="f-a-fristDatum" type="date" value={v.a.fristDatum} onChange={v.on.a.fristDatum} aria-required="true" aria-invalid={v.I.a_fristDatum} aria-describedby={v.D.a_fristDatum} />
                                      {v.H.a_fristDatum ? (
                                        <>
                                        <p id="e-a_fristDatum" className="err" style={{ margin: "0" }}>{v.E.a_fristDatum}</p>
                                        </>
                                      ) : null}
                                      {v.aFristPast ? (
                                        <>
                                        <p className="hint" style={{ margin: "0", color: "#8A3B12" }}>{ui.s3.fristPast}</p>
                                        </>
                                      ) : null}
                                    </div>
                                    </>
                                  ) : null}
                                </fieldset>
                              </div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-a-ziel">{ui.s3.ziel}<span className="opt">{tx.a.optional}</span></label>
                                {" "}
                                <textarea className="inp" id="f-a-ziel" value={v.a.ziel} onChange={v.on.a.ziel} maxLength={800} style={{ minHeight: "90px" }}></textarea>
                              </div>
                              <p className="hint" style={{ margin: "0" }}>{ui.s3.adminNote}</p>
                            </div>
                            </>
                          ) : null}
                          {v.hasYouth ? (
                            <>
                            <div className="sec">
                              <div className="secHead">
                                <span className="k">{ui.s3.secHead(v.secNo.youth, "II")}</span>
                                <h3 className="serif" style={{ margin: "0", fontSize: "30px", fontWeight: "600", lineHeight: "1.15", color: "#163A5F" }}>{tx.services.youth.title}</h3>
                              </div>
                              {v.under18 ? (
                                <>
                                <div className="note" role="note">
                                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.6" strokeLinecap="round">
                                    <circle cx="12" cy="12" r="9"></circle>
                                    <path d="M12 8v5M12 16v.5"></path>
                                  </svg>
                                  <div><b>{ui.s3.minorTitle}</b>{ui.s3.minorText}</div>
                                </div>
                                </>
                              ) : null}
                              {v.youthAgeMissing ? (
                                <>
                                <p className="hint" style={{ margin: "0" }}>{ui.s3.ageMissing}</p>
                                </>
                              ) : null}
                              <div className="fld" style={{ maxWidth: "460px" }}>
                                <label className="lbl" htmlFor="f-y-situation">{ui.s3.ySituation}&nbsp;*</label>
                                {" "}
                                <select className="inp" id="f-y-situation" value={v.y.situation} onChange={v.on.y.situation} aria-required="true" aria-invalid={v.I.y_situation} aria-describedby={v.D.y_situation}>
                                  {this.selectOptions("ySituation")}
                                </select>
                                {v.H.y_situation ? (
                                  <>
                                  <p id="e-y_situation" className="err" style={{ margin: "0" }}>{v.E.y_situation}</p>
                                  </>
                                ) : null}
                              </div>
                              <fieldset style={{ border: "0", margin: "0", padding: "0" }} aria-describedby={v.D.y_unterstuetzung}>
                                <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.yLegend}&nbsp;*</legend>
                                <div className="opts">
                                  {v.youthSup.map((o, i1) => (
                                    <Fragment key={i1}>
                                      <label className={`chk ${o.cls}`}>
                                        <input type="checkbox" id={o.id} checked={o.checked} onChange={o.toggle} />
                                        <span className="t">{o.label}</span>
                                      </label>
                                    </Fragment>
                                  ))}
                                </div>
                                {v.H.y_unterstuetzung ? (
                                  <>
                                  <p id="e-y_unterstuetzung" className="err" style={{ margin: "10px 0 0" }}>{v.E.y_unterstuetzung}</p>
                                  </>
                                ) : null}
                              </fieldset>
                              <div className="grid2">
                                <div className="fld">
                                  <label className="lbl" htmlFor="f-y-interessen">{ui.s3.interessen}<span className="opt">{tx.a.optional}</span></label>
                                  {" "}
                                  <textarea className="inp" id="f-y-interessen" value={v.y.interessen} onChange={v.on.y.interessen} maxLength={800}></textarea>
                                </div>
                                <div className="fld">
                                  <label className="lbl" htmlFor="f-y-herausforderungen">{ui.s3.herausforderungen}<span className="opt">{tx.a.optional}</span></label>
                                  {" "}
                                  <textarea className="inp" id="f-y-herausforderungen" value={v.y.herausforderungen} onChange={v.on.y.herausforderungen} maxLength={800}></textarea>
                                </div>
                              </div>
                              <div className="grid2">
                                <fieldset style={{ border: "0", margin: "0", padding: "0" }}>
                                  <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.yArt}<span className="opt">{tx.a.optional}</span></legend>
                                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                                    {v.youthArt.map((o, i1) => (
                                      <Fragment key={i1}>
                                        <label className={`chk ${o.cls}`}>
                                          <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                          <span className="t">{o.label}</span>
                                        </label>
                                      </Fragment>
                                    ))}
                                  </div>
                                </fieldset>
                                <div className="fld">
                                  <label className="lbl" htmlFor="f-y-sprache">{ui.s3.ySprache}<span className="opt">{tx.a.optional}</span></label>
                                  {" "}
                                  <select className="inp" id="f-y-sprache" value={v.y.sprache} onChange={v.on.y.sprache}>
                                    {this.selectOptions("sprache")}
                                  </select>
                                </div>
                              </div>
                            </div>
                            </>
                          ) : null}
                          {v.hasInterp ? (
                            <>
                            <div className="sec">
                              <div className="secHead">
                                <span className="k">{ui.s3.secHead(v.secNo.interp, "III")}</span>
                                <h3 className="serif" style={{ margin: "0", fontSize: "30px", fontWeight: "600", lineHeight: "1.15", color: "#163A5F" }}>{tx.services.interp.title}</h3>
                              </div>
                              <fieldset style={{ border: "0", margin: "0", padding: "0" }} aria-describedby={v.D.i_art}>
                                <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.iArt}&nbsp;*</legend>
                                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                                  {v.intArt.map((o, i1) => (
                                    <Fragment key={i1}>
                                      <label className={`chk ${o.cls}`}>
                                        <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                        <span className="t">{o.label}<span className="d">{o.desc}</span></span>
                                      </label>
                                    </Fragment>
                                  ))}
                                </div>
                                {v.H.i_art ? (
                                  <>
                                  <p id="e-i_art" className="err" style={{ margin: "10px 0 0" }}>{v.E.i_art}</p>
                                  </>
                                ) : null}
                              </fieldset>
                              <fieldset style={{ border: "0", margin: "0", padding: "0" }} aria-describedby={`h-i-richtung ${v.D.i_richtung}`}>
                                <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.iRichtung}&nbsp;*</legend>
                                <div className="opts">
                                  {v.intDir.map((o, i1) => (
                                    <Fragment key={i1}>
                                      <label className={`chk ${o.cls}`}>
                                        <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                        <span className="t">{o.label}</span>
                                      </label>
                                    </Fragment>
                                  ))}
                                </div>
                                <p id="h-i-richtung" className="hint" style={{ margin: "10px 0 0" }}><b style={{ color: "#8A6508" }}>{ui.s3.provisional}</b>{ui.s3.richtungHint}</p>
                                {v.H.i_richtung ? (
                                  <>
                                  <p id="e-i_richtung" className="err" style={{ margin: "8px 0 0" }}>{v.E.i_richtung}</p>
                                  </>
                                ) : null}
                              </fieldset>
                              <div className="grid2">
                                <div className="fld">
                                  <label className="lbl" htmlFor="f-i-variante">{ui.s3.variante}<span className="opt">{tx.a.optional}</span></label>
                                  {" "}
                                  <input className="inp" id="f-i-variante" type="text" value={v.i.variante} onChange={v.on.i.variante} maxLength={80} />
                                </div>
                                <div className="fld">
                                  <label className="lbl" htmlFor="f-i-anlass">{ui.s3.anlass}<span className="opt">{tx.a.optional}</span></label>
                                  {" "}
                                  <select className="inp" id="f-i-anlass" value={v.i.anlass} onChange={v.on.i.anlass}>
                                    {this.selectOptions("anlass")}
                                  </select>
                                </div>
                              </div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-i-thema">{ui.s3.thema}<span className="opt">{tx.a.optional}</span></label>
                                {" "}
                                <input className="inp" id="f-i-thema" type="text" value={v.i.thema} onChange={v.on.i.thema} maxLength={160} aria-describedby="h-i-thema" />
                                {" "}
                                <span id="h-i-thema" className="hint">{ui.s3.themaHint}</span>
                              </div>
                              {v.intIsTermin ? (
                                <>
                                <div className="grid2">
                                  <div className="fld">
                                    <label className="lbl" htmlFor="f-i-datum">{ui.s3.iDatum}&nbsp;*</label>
                                    {" "}
                                    <input className="inp" id="f-i-datum" type="date" min={v.todayIso} value={v.i.datum} onChange={v.on.i.datum} aria-required="true" aria-invalid={v.I.i_datum} aria-describedby={v.D.i_datum} />
                                    {v.H.i_datum ? (
                                      <>
                                      <p id="e-i_datum" className="err" style={{ margin: "0" }}>{v.E.i_datum}</p>
                                      </>
                                    ) : null}
                                  </div>
                                  <div className="fld">
                                    <label className="lbl" htmlFor="f-i-zeit">{ui.s3.iZeit}<span className="opt">{tx.a.optional}</span></label>
                                    {" "}
                                    <input className="inp" id="f-i-zeit" type="time" value={v.i.zeit} onChange={v.on.i.zeit} />
                                  </div>
                                  <div className="fld">
                                    <label className="lbl" htmlFor="f-i-dauer">{ui.s3.iDauer}<span className="opt">{tx.a.optional}</span></label>
                                    {" "}
                                    <select className="inp" id="f-i-dauer" value={v.i.dauer} onChange={v.on.i.dauer}>
                                      {this.selectOptions("dauer")}
                                    </select>
                                  </div>
                                </div>
                                <fieldset style={{ border: "0", margin: "0", padding: "0" }} aria-describedby={`h-i-modus ${v.D.i_modus}`}>
                                  <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.iModus}&nbsp;*</legend>
                                  <div className="opts">
                                    {v.intModus.map((o, i1) => (
                                      <Fragment key={i1}>
                                        <label className={`chk ${o.cls}`}>
                                          <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                          <span className="t">{o.label}</span>
                                        </label>
                                      </Fragment>
                                    ))}
                                  </div>
                                  <p id="h-i-modus" className="hint" style={{ margin: "10px 0 0" }}><b style={{ color: "#8A6508" }}>{ui.s3.provisional}</b>{ui.s3.modusHint}</p>
                                  {v.H.i_modus ? (
                                    <>
                                    <p id="e-i_modus" className="err" style={{ margin: "8px 0 0" }}>{v.E.i_modus}</p>
                                    </>
                                  ) : null}
                                </fieldset>
                                </>
                              ) : null}
                              {v.intIsDok ? (
                                <>
                                <div className="grid2">
                                  <div className="fld">
                                    <label className="lbl" htmlFor="f-i-datum2">{ui.s3.wantedBy}<span className="opt">{tx.a.optional}</span></label>
                                    {" "}
                                    <input className="inp" id="f-i-datum2" type="date" min={v.todayIso} value={v.i.datum} onChange={v.on.i.datum} aria-invalid={v.I.i_datum} aria-describedby={v.D.i_datum} />
                                    {v.H.i_datum ? (
                                      <>
                                      <p id="e-i_datum" className="err" style={{ margin: "0" }}>{v.E.i_datum}</p>
                                      </>
                                    ) : null}
                                  </div>
                                </div>
                                <p className="hint" style={{ margin: "0" }}>{ui.s3.dokHint}</p>
                                </>
                              ) : null}
                              <p className="hint" style={{ margin: "0" }}>{ui.s3.interpNote}</p>
                            </div>
                            </>
                          ) : null}
                          <div className="sec">
                            <div className="secHead">
                              <span className="k">{ui.s3.whole}</span>
                              <h3 className="serif" style={{ margin: "0", fontSize: "30px", fontWeight: "600", lineHeight: "1.15", color: "#163A5F" }}>{ui.s3.urgTitle}</h3>
                            </div>
                            <fieldset style={{ border: "0", margin: "0", padding: "0" }}>
                              <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s3.urgLegend}&nbsp;*</legend>
                              <div className="opts">
                                {v.urgOpts.map((o, i1) => (
                                  <Fragment key={i1}>
                                    <label className={`chk ${o.cls}`}>
                                      <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                      <span className="t">{o.label}<span className="d">{o.desc}</span></span>
                                    </label>
                                  </Fragment>
                                ))}
                              </div>
                            </fieldset>
                            <div className="grid2">
                              <div className="fld">
                                <label className="lbl" htmlFor="f-u-frist">{ui.s3.uFrist}<span className="opt">{tx.a.optional}</span></label>
                                {" "}
                                <input className="inp" id="f-u-frist" type="date" min={v.todayIso} value={v.u.frist} onChange={v.on.u.frist} aria-invalid={v.I.u_frist} aria-describedby={v.D.u_frist} />
                                {v.H.u_frist ? (
                                  <>
                                  <p id="e-u_frist" className="err" style={{ margin: "0" }}>{v.E.u_frist}</p>
                                  </>
                                ) : null}
                              </div>
                              <div className="fld">
                                <label className="lbl" htmlFor="f-u-grund">{ui.s3.uGrund}<span className="opt">{tx.a.optional}</span></label>
                                {" "}
                                <input className="inp" id="f-u-grund" type="text" value={v.u.grund} onChange={v.on.u.grund} maxLength={200} />
                              </div>
                            </div>
                            <div className="note note-navy" role="note">
                              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#163A5F" strokeWidth="1.6" strokeLinecap="round">
                                <circle cx="12" cy="12" r="9"></circle>
                                <path d="M12 8v5M12 16v.5"></path>
                              </svg>
                              <div>{ui.s3.urgNote}</div>
                            </div>
                          </div>
                        </div>
                        </>
                      ) : null}
                      {v.isS4 ? (
                        <>
                        <div className="stepanim">
                          <div className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{ui.s4.eyebrow}</div>
                          <h2 id="step-title" tabIndex={-1} className="serif" style={{ margin: "10px 0 8px", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F", outline: "none" }}>{v.uploadsOn ? ui.s4.titleOn : ui.s4.titleOff}</h2>
                          {!v.uploadsOn ? (
                            <>
                            <p className="hint" style={{ fontSize: "15px", margin: "0 0 22px" }}>{ui.s4.nothing}</p>
                            <div className="note" role="note">
                              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 6h16v12H4z"></path>
                                <path d="M4 7l8 6 8-6"></path>
                              </svg>
                              <div><b>{ui.s4.laterTitle}</b>{ui.s4.later(v.mailTo ? <a href={`mailto:${v.mailTo}`} style={{ color: "#8A6508" }} dir="ltr">{v.mailTo}</a> : null)}</div>
                            </div>
                            </>
                          ) : null}
                          {v.uploadsOn ? (
                          <>
                          <p className="hint" style={{ fontSize: "15px", margin: "0 0 22px" }}>{ui.s4.voluntary}</p>
                          <label className={`drop ${v.dropCls}`} htmlFor="f-files" onDragOver={v.onDragOver} onDragEnter={v.onDragEnter} onDragLeave={v.onDragLeave} onDrop={v.onDrop}>
                            <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 16V4M7 9l5-5 5 5"></path>
                              <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"></path>
                            </svg>
                            {" "}
                            <span className="serif" style={{ fontSize: "24px", fontWeight: "600", color: "#163A5F" }}>{ui.s4.choose}<span className="dropdesk">{ui.s4.drag}</span></span>
                            {" "}
                            <span className="hint">{ui.s4.limits}</span>
                            {" "}
                            <input className="sr" id="f-files" type="file" multiple accept={v.uploadAccept} onChange={v.onFiles} />
                          </label>
                          {v.hasFileErrors ? (
                            <>
                            <div role="alert" style={{ marginTop: "16px", border: "1px solid #F3C7C2", background: "#FFFBFA", padding: "14px 18px" }}>
                              <p className="err" style={{ margin: "0 0 6px" }}>{ui.s4.notAdded}</p>
                              <ul style={{ margin: "0", paddingInlineStart: "20px", fontSize: "14px", color: "#7A1D14", display: "flex", flexDirection: "column", gap: "3px" }}>
                                {v.fileErrors.map((fe, i1) => (
                                  <Fragment key={i1}>
                                    <li><span style={{ overflowWrap: "anywhere" }}>{fe.name}</span> – {fe.msg}</li>
                                  </Fragment>
                                ))}
                              </ul>
                            </div>
                            </>
                          ) : null}
                          <div style={{ marginTop: "26px" }}>
                            <h3 style={{ margin: "0 0 6px", fontSize: "14px", fontWeight: "600", color: "#163A5F" }}>{ui.s4.selected(v.fileCount)}</h3>
                            {v.noFiles ? (
                              <>
                              <p className="hint" style={{ margin: "0", padding: "18px 0", borderTop: "1px solid #ECE6D8" }}>{ui.s4.noFiles}</p>
                              </>
                            ) : null}
                            {v.hasFiles ? (
                              <>
                              <ul style={{ listStyle: "none", margin: "0", padding: "0", borderTop: "1px solid #ECE6D8" }}>
                                {v.files.map((fl, i1) => (
                                  <Fragment key={i1}>
                                    <li className="frow">
                                      <span aria-hidden="true" style={{ width: "36px", height: "44px", border: "1px solid #C9BFAA", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: "5px", fontSize: "9px", fontWeight: "600", letterSpacing: ".06em", color: "#8A6508", background: "#FFFFFF" }}>{fl.ext}</span>
                                      {" "}
                                      <span style={{ minWidth: "0" }}>
                                        <span style={{ display: "block", fontSize: "14.5px", color: "#0E1A28", overflowWrap: "anywhere" }}>{fl.name}</span>
                                        <span className="hint">{fl.sizeLabel}{ui.s4.localOnly}</span>
                                      </span>
                                      {" "}
                                      <button className="rm" type="button" onClick={fl.remove} aria-label={fl.removeLabel}>{ui.s4.remove}</button>
                                    </li>
                                  </Fragment>
                                ))}
                              </ul>
                              </>
                            ) : null}
                          </div>
                          </>
                          ) : null}
                        </div>
                        </>
                      ) : null}
                      {v.isS5 ? (
                        <>
                        <div className="stepanim">
                          <div className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{ui.s5.eyebrow}</div>
                          <h2 id="step-title" tabIndex={-1} className="serif" style={{ margin: "10px 0 8px", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F", outline: "none" }}>{ui.s5.title}</h2>
                          <p className="hint" style={{ fontSize: "15px", margin: "0 0 22px" }}>{ui.s5.hint}</p>
                          <fieldset style={{ border: "0", margin: "0", padding: "0" }}>
                            <legend className="sr">{ui.s5.legend}</legend>
                            <div className="seg">
                              {v.bookOpts.map((o, i1) => (
                                <Fragment key={i1}>
                                  <label className={`chk ${o.cls}`} style={{ padding: "18px" }}>
                                    <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                    <span className="t">
                                      <b style={{ color: "#163A5F" }}>{o.label}</b>
                                      <span className="d">{o.desc}</span>
                                    </span>
                                  </label>
                                </Fragment>
                              ))}
                            </div>
                          </fieldset>
                          {v.keptSlotNote ? (
                            <>
                            <p className="hint" role="status" style={{ margin: "16px 0 0" }}>{ui.s5.keptSlot(v.keptSlotLabel)}</p>
                            </>
                          ) : null}
                          {v.bookingMit ? (
                            <>
                            <div style={{ marginTop: "26px", display: "flex", flexDirection: "column", gap: "26px" }}>
                              <div className="note" role="note">
                                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.6" strokeLinecap="round">
                                  <rect x="3.5" y="5" width="17" height="15" rx="1"></rect>
                                  <path d="M3.5 9.5h17M8 3v4M16 3v4"></path>
                                </svg>
                                <div><b>{ui.s5.wishTitle}</b>{ui.s5.wishText}</div>
                              </div>
                              <fieldset style={{ border: "0", margin: "0", padding: "0" }} aria-describedby={v.D.b_format}>
                                <legend className="lbl" style={{ padding: "0", marginBottom: "10px" }}>{ui.s5.formatLegend}&nbsp;*</legend>
                                <div className="seg">
                                  {v.formatOpts.map((o, i1) => (
                                    <Fragment key={i1}>
                                      <label className={`chk ${o.cls}`}>
                                        <input type="radio" name={o.name} id={o.id} checked={o.checked} onChange={o.pick} />
                                        <span className="t">{o.label}<span className="d">{o.desc}</span></span>
                                      </label>
                                    </Fragment>
                                  ))}
                                </div>
                                {v.H.b_format ? (
                                  <>
                                  <p id="e-b_format" className="err" style={{ margin: "10px 0 0" }}>{v.E.b_format}</p>
                                  </>
                                ) : null}
                              </fieldset>
                              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "28px", alignItems: "start" }}>
                                <div id="cal-grid" tabIndex={-1} style={{ outline: "none" }}>
                                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                                    <button className="calnav" type="button" onClick={v.cal.prev} disabled={v.cal.prevDisabled} aria-label={ui.s5.prevMonth}>
                                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#163A5F" strokeWidth="1.6">
                                        <path d="M15 5l-7 7 7 7"></path>
                                      </svg>
                                    </button>
                                    <h3 className="serif" style={{ margin: "0", fontSize: "24px", fontWeight: "600", color: "#163A5F" }}>{v.cal.monthLabel}</h3>
                                    <button className="calnav" type="button" onClick={v.cal.next} disabled={v.cal.nextDisabled} aria-label={ui.s5.nextMonth}>
                                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#163A5F" strokeWidth="1.6">
                                        <path d="M9 5l7 7-7 7"></path>
                                      </svg>
                                    </button>
                                  </div>
                                  <div className="cal" aria-hidden="true">
                                    {tx.dowShort.map((d) => <span key={d} className="dow">{d}</span>)}
                                  </div>
                                  <div className="cal" role="group" aria-label={v.cal.groupLabel} aria-describedby="cal-help" onKeyDown={v.calKey}>
                                    {v.cal.cells.map((d, i1) => (
                                      <Fragment key={i1}>
                                        {d.blank ? (
                                          <>
                                          <span aria-hidden="true"></span>
                                          </>
                                        ) : null}
                                        {d.real ? (
                                          <>
                                          <button className={`day ${d.cls}`} id={d.id} type="button" tabIndex={d.tab} onClick={d.pick} aria-disabled={d.ariaDis} aria-pressed={d.pressed} aria-label={d.aria}>
                                            <span>{d.label}</span>
                                            <span className="dot" aria-hidden="true"></span>
                                          </button>
                                          </>
                                        ) : null}
                                      </Fragment>
                                    ))}
                                  </div>
                                  <ul className="legend" aria-label={ui.s5.legendLabel}>
                                    <li><span className="sw" aria-hidden="true" style={{ background: "#FFFFFF", border: "1px solid #8A7A55", boxShadow: "inset 0 -4px 0 -2px #D4A017" }}></span>{ui.s5.calLegend[0]}</li>
                                    <li><span className="sw" aria-hidden="true" style={{ background: "#163A5F" }}></span>{ui.s5.calLegend[1]}</li>
                                    <li><span className="sw" aria-hidden="true" style={{ background: "#F1EEE7" }}></span>{ui.s5.calLegend[2]}</li>
                                    <li><span className="sw" aria-hidden="true" style={{ border: "1px dashed #C9BFAA", background: "linear-gradient(to top right, transparent 46%, #A3AAB3 48%, #A3AAB3 52%, transparent 54%)" }}></span>{ui.s5.calLegend[3]}</li>
                                  </ul>
                                  <p id="cal-help" className="hint" style={{ margin: "10px 0 0" }}>{ui.s5.calHelp(booking.minNoticeHours)}</p>
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                  <h3 style={{ margin: "0", fontSize: "14px", fontWeight: "600", color: "#163A5F" }}>{v.slotsTitle}</h3>
                                  {v.noDate ? (
                                    <>
                                    <p className="hint" style={{ margin: "0", padding: "22px", border: "1px dashed #DCD5C6", textAlign: "center" }}>{ui.s5.pickDay}</p>
                                    </>
                                  ) : null}
                                  {v.slotsLoading ? (
                                    <>
                                    <div role="status" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "22px 0", fontSize: "14px", color: "#4A5563" }}><span className="spin-navy" aria-hidden="true"></span>{ui.s5.loading}</div>
                                    </>
                                  ) : null}
                                  {v.showSlots ? (
                                    <>
                                    <div id="slot-list" className="slots" role="group" aria-label={ui.s5.slotGroup} style={{ scrollMarginBottom: "120px" }}>
                                      {v.slots.map((sl, i1) => (
                                        <Fragment key={i1}>
                                          <button className={`slot ${sl.cls}`} type="button" onClick={sl.pick} aria-disabled={sl.ariaDis} aria-pressed={sl.pressed} aria-label={sl.aria}>
                                            <span className="tm" aria-hidden="true">{sl.label}</span>
                                            <span className="st" aria-hidden="true">{sl.state}</span>
                                          </button>
                                        </Fragment>
                                      ))}
                                    </div>
                                    <p className="hint" style={{ margin: "0" }}>{ui.s5.slotsHint}</p>
                                    </>
                                  ) : null}
                                  {v.noSlots ? (
                                    <>
                                    <p className="hint" style={{ margin: "0", padding: "22px", border: "1px dashed #DCD5C6", textAlign: "center" }}>{ui.s5.noSlots}</p>
                                    </>
                                  ) : null}
                                  {v.H.b_slot ? (
                                    <>
                                    <p id="e-b_slot" className="err" style={{ margin: "0" }}>{v.E.b_slot}</p>
                                    </>
                                  ) : null}
                                </div>
                              </div>
                              {v.hasChosen ? (
                                <>
                                <div role="status" style={{ border: "1px solid #163A5F", borderInlineStartWidth: "1px", background: "#F2F5F9", padding: "20px 22px", display: "grid", gridTemplateColumns: "28px minmax(0, 1fr)", gap: "14px" }}>
                                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#163A5F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="9"></circle>
                                    <path d="M8 12.5l3 3 5-6"></path>
                                  </svg>
                                  <div>
                                    <div className="eyebrow" style={{ color: "#8A6508", fontSize: "10.5px" }}>{ui.s5.chosen}</div>
                                    <p className="serif" style={{ margin: "4px 0 0", fontSize: "24px", lineHeight: "1.25", color: "#163A5F" }}>{v.chosenLong}</p>
                                    <p className="hint" style={{ margin: "4px 0 0" }}>{v.chosenFormatLine}</p>
                                  </div>
                                </div>
                                </>
                              ) : null}
                            </div>
                            </>
                          ) : null}
                        </div>
                        </>
                      ) : null}
                      {v.isS6 ? (
                        <>
                        <div className="stepanim">
                          <div className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{ui.s6.eyebrow}</div>
                          <h2 id="step-title" tabIndex={-1} className="serif" style={{ margin: "10px 0 8px", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F", outline: "none" }}>{ui.s6.title}</h2>
                          <p className="hint" style={{ fontSize: "15px", margin: "0 0 18px" }}>{ui.s6.hint}</p>
                          <div className="rv-sec">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                              <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{ui.s6.services}</h3>
                              <button className="btn-text" type="button" onClick={v.go1} aria-label={ui.s6.editServices}>{ui.s6.edit}</button>
                            </div>
                            <p style={{ margin: "0", fontSize: "15px", color: "#0E1A28" }}>{v.rvServices}</p>
                          </div>
                          <div className="rv-sec">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                              <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{ui.s6.contact}</h3>
                              <button className="btn-text" type="button" onClick={v.go2} aria-label={ui.s6.editContact}>{ui.s6.edit}</button>
                            </div>
                            <dl style={{ margin: "0" }}>
                              {v.rvContact.map((r, i1) => (
                                <Fragment key={i1}>
                                  <div className="rv-row">
                                    <dt>{r.k}</dt>
                                    <dd>{r.v}</dd>
                                  </div>
                                </Fragment>
                              ))}
                            </dl>
                          </div>
                          {v.hasAdmin ? (
                            <>
                            <div className="rv-sec">
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                                <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{tx.services.admin.title}</h3>
                                <button className="btn-text" type="button" onClick={v.go3} aria-label={ui.s6.editAdmin}>{ui.s6.edit}</button>
                              </div>
                              <dl style={{ margin: "0" }}>
                                {v.rvAdmin.map((r, i1) => (
                                  <Fragment key={i1}>
                                    <div className="rv-row">
                                      <dt>{r.k}</dt>
                                      <dd>{r.v}</dd>
                                    </div>
                                  </Fragment>
                                ))}
                              </dl>
                            </div>
                            </>
                          ) : null}
                          {v.hasYouth ? (
                            <>
                            <div className="rv-sec">
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                                <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{tx.services.youth.title}</h3>
                                <button className="btn-text" type="button" onClick={v.go3} aria-label={ui.s6.editYouth}>{ui.s6.edit}</button>
                              </div>
                              <dl style={{ margin: "0" }}>
                                {v.rvYouth.map((r, i1) => (
                                  <Fragment key={i1}>
                                    <div className="rv-row">
                                      <dt>{r.k}</dt>
                                      <dd>{r.v}</dd>
                                    </div>
                                  </Fragment>
                                ))}
                              </dl>
                            </div>
                            </>
                          ) : null}
                          {v.hasInterp ? (
                            <>
                            <div className="rv-sec">
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                                <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{tx.services.interp.title}</h3>
                                <button className="btn-text" type="button" onClick={v.go3} aria-label={ui.s6.editInterp}>{ui.s6.edit}</button>
                              </div>
                              <dl style={{ margin: "0" }}>
                                {v.rvInterp.map((r, i1) => (
                                  <Fragment key={i1}>
                                    <div className="rv-row">
                                      <dt>{r.k}</dt>
                                      <dd>{r.v}</dd>
                                    </div>
                                  </Fragment>
                                ))}
                              </dl>
                            </div>
                            </>
                          ) : null}
                          <div className="rv-sec">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                              <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{ui.s3.urgTitle}</h3>
                              <button className="btn-text" type="button" onClick={v.go3} aria-label={ui.s6.editUrg}>{ui.s6.edit}</button>
                            </div>
                            <dl style={{ margin: "0" }}>
                              {v.rvUrg.map((r, i1) => (
                                <Fragment key={i1}>
                                  <div className="rv-row">
                                    <dt>{r.k}</dt>
                                    <dd>{r.v}</dd>
                                  </div>
                                </Fragment>
                              ))}
                            </dl>
                          </div>
                          <div className="rv-sec">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                              <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{ui.s6.docs}</h3>
                              <button className="btn-text" type="button" onClick={v.go4} aria-label={ui.s6.editDocs}>{ui.s6.edit}</button>
                            </div>
                            <p style={{ margin: "0", fontSize: "14.5px", color: "#0E1A28", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{v.rvFiles}</p>
                          </div>
                          <div className="rv-sec">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                              <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{ui.s6.booking}</h3>
                              <button className="btn-text" type="button" onClick={v.go5} aria-label={ui.s6.editBooking}>{ui.s6.edit}</button>
                            </div>
                            <p style={{ margin: "0", fontSize: "14.5px", color: "#0E1A28" }}>{v.rvBooking}</p>
                          </div>
                          <fieldset className="rv-sec" style={{ borderLeft: "0", borderRight: "0", borderBottom: "0", margin: "0", padding: "24px 0 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                            <legend className="serif" style={{ padding: "0", paddingInlineEnd: "12px", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{ui.s6.consentLegend}</legend>
                            <p className="hint" style={{ margin: "0 0 6px" }}>{ui.s6.consentHint((label) => <Link href="/datenschutz" style={gold}>{label}</Link>)}</p>
                            <label className={`chk ${v.cs.privacyCls}`}>
                              <input type="checkbox" id="f-consent-privacy" checked={v.cs.privacy} onChange={v.cs.togglePrivacy} aria-invalid={v.I.consent_privacy} aria-describedby={v.D.consent_privacy} />
                              <span className="t">{ui.s6.privacy}</span>
                            </label>
                            {v.H.consent_privacy ? (
                              <>
                              <p id="e-consent_privacy" className="err" style={{ margin: "0" }}>{v.E.consent_privacy}</p>
                              </>
                            ) : null}
                            {/* The links open in a new tab: the form keeps its answers in memory only. */}
                            <label className={`chk ${v.cs.agbCls}`}>
                              <input type="checkbox" id="f-consent-agb" checked={v.cs.agb} onChange={v.cs.toggleAgb} aria-invalid={v.I.consent_agb} aria-describedby={v.D.consent_agb} />
                              <span className="t">{ui.s6.agb(
                                (label) => <Link href="/rechtliche-hinweise" target="_blank" rel="noopener" style={gold}>{label}</Link>,
                                (label) => <Link href={{ pathname: "/rechtliche-hinweise", hash: "stornierung" }} target="_blank" rel="noopener" style={gold}>{label}</Link>,
                              )}</span>
                            </label>
                            {v.H.consent_agb ? (
                              <>
                              <p id="e-consent_agb" className="err" style={{ margin: "0" }}>{v.E.consent_agb}</p>
                              </>
                            ) : null}
                            <label className={`chk ${v.cs.selfCls}`}>
                              <input type="checkbox" id="f-consent-self" checked={v.cs.self} onChange={v.cs.toggleSelf} aria-invalid={v.I.consent_self} aria-describedby={v.D.consent_self} />
                              <span className="t">{v.asInst ? ui.s6.selfInst : ui.s6.self}{ui.s6.selfRest}</span>
                            </label>
                            {v.H.consent_self ? (
                              <>
                              <p id="e-consent_self" className="err" style={{ margin: "0" }}>{v.E.consent_self}</p>
                              </>
                            ) : null}
                            {v.kontaktWa ? (
                              <>
                              <label className={`chk ${v.cs.waCls}`}>
                                <input type="checkbox" id="f-consent-wa" checked={v.cs.wa} onChange={v.cs.toggleWa} aria-invalid={v.I.consent_wa} aria-describedby={v.D.consent_wa} />
                                <span className="t">{ui.s6.wa}</span>
                              </label>
                              {v.H.consent_wa ? (
                                <>
                                <p id="e-consent_wa" className="err" style={{ margin: "0" }}>{v.E.consent_wa}</p>
                                </>
                              ) : null}
                              </>
                            ) : null}
                          </fieldset>
                          {/* Spam trap: invisible to people and screen readers; bots that fill it in are ignored by /api/anfrage. */}
                          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }} dir="ltr">
                            <label htmlFor="f-website">Website</label>
                            <input id="f-website" type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" onChange={(ev) => (this.honeypot = ev.target.value)} />
                          </div>
                          {v.submitError ? (
                            <>
                            <div role="alert" style={{ marginTop: "24px", border: "1px solid #F3C7C2", background: "#FFFBFA", padding: "16px 20px" }}>
                              <p className="err" style={{ margin: "0 0 6px" }}>{v.submitError}</p>
                              <p style={{ margin: "0", fontSize: "14.5px", color: "#2B3644" }}>
                                {ui.s6.retry(
                                  v.phone ? <a href={phoneHref() ?? undefined} style={gold} dir="ltr">{v.phone}</a> : null,
                                  v.mailTo ? <a href={`mailto:${v.mailTo}`} style={gold} dir="ltr">{v.mailTo}</a> : null,
                                )}
                              </p>
                            </div>
                            </>
                          ) : null}
                        </div>
                        </>
                      ) : null}
                      <div className="save-m">
                        <button className="btn-text" type="button" onClick={v.saveDraft}>{ui.saveDraft}</button>
                      </div>
                      <div className="foot">
                        <div className="lgrp" style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                          {v.notFirst ? (
                            <>
                            <button className="btn btn-line" type="button" onClick={v.back} aria-label={v.backAria}><span className="arr-back" aria-hidden="true">←</span> {tx.a.back}</button>
                            </>
                          ) : null}
                          <button className="btn-text save-d" type="button" onClick={v.saveDraft}>{ui.saveDraft}</button>
                        </div>
                        <span className="mpos" aria-hidden="true">{v.stepNo} / 6</span>
                        {v.notLast ? (
                          <>
                          <button className="btn btn-navy" type="submit">{v.nextLabel} <span className="arr" aria-hidden="true">→</span></button>
                          </>
                        ) : null}
                        {v.isS6 ? (
                          <>
                          <button className="btn btn-navy" type="submit" disabled={v.submitting} aria-busy={v.submittingStr}>
                            {v.submitting ? (
                              <>
                              <span className="spin" aria-hidden="true"></span>
                              </>
                            ) : null}
                            <span className="lbl-d">{v.submitLabel}</span>
                            <span className="lbl-m" aria-hidden="true">{v.submitLabelShort}</span>
                          </button>
                          </>
                        ) : null}
                      </div>
                      {v.draftPanel ? (
                        <>
                        <div role="status" style={{ marginTop: "18px", border: "1px solid #163A5F", background: "#F2F5F9", padding: "20px 22px", display: "flex", flexDirection: "column", gap: "10px" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", alignItems: "flex-start" }}>
                            <h3 className="serif" style={{ margin: "0", fontSize: "24px", fontWeight: "600", color: "#163A5F" }}>{ui.draftTitle}</h3>
                            <button className="rm" type="button" onClick={v.closeDraft} aria-label={ui.closeNote}>✕</button>
                          </div>
                          <p style={{ margin: "0", fontSize: "14.5px", color: "#2B3644" }}>{ui.draftNote}</p>
                        </div>
                        </>
                      ) : null}
                    </form>
                  </div>
                  </>
                ) : null}
                {v.isDone ? (
                  <>
                  <div className="panel stepanim" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px", paddingTop: "clamp(40px, 6vw, 72px)", paddingBottom: "clamp(40px, 6vw, 72px)" }}>
                    <span aria-hidden="true" style={{ width: "72px", height: "72px", borderRadius: "50%", border: "1px solid #D4A017", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#163A5F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 12.5l5 5L20 6.5"></path>
                      </svg>
                    </span>
                    <h2 id="step-title" tabIndex={-1} className="serif" style={{ margin: "0", fontSize: "clamp(34px, 4vw, 52px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F", outline: "none" }}>{ui.done.title}</h2>
                    <p style={{ margin: "0", fontSize: "16px", color: "#2B3644", maxWidth: "34em" }}>{ui.done.refLabel}</p>
                    <p className="serif" style={{ margin: "-8px 0 0", fontSize: "34px", letterSpacing: ".06em", color: "#163A5F" }} dir="ltr">{v.ref}</p>
                    <p style={{ margin: "0", fontSize: "15px", color: "#2B3644", maxWidth: "36em" }}>{ui.done.soon}</p>
                    <p className="hint" style={{ margin: "0", maxWidth: "36em" }}>{ui.done.mailNote}{v.doneBookingNote}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "10px" }}>
                      <button className="btn btn-navy" type="button" onClick={v.reset}>{ui.done.again}</button>
                      <Link className="btn btn-line" href="/">{ui.done.home}</Link>
                    </div>
                  </div>
                  </>
                ) : null}
              </div>
              <aside className="aside" aria-label={ui.aside.label}>
                <div style={{ background: "#163A5F", color: "#FFFFFF", padding: "28px 26px", position: "relative" }}>
                  <div aria-hidden="true" style={{ position: "absolute", inset: "10px", border: "1px solid rgba(212,160,23,.25)", pointerEvents: "none" }}></div>
                  <div style={{ position: "relative" }}>
                    <div className="eyebrow" style={{ color: "#D4A017", fontSize: "11px" }}>{ui.aside.eyebrow}</div>
                    {v.sbNoServices ? (
                      <>
                      <p style={{ margin: "12px 0 0", fontSize: "14px", color: "#C9D3DE" }}>{ui.aside.none}</p>
                      </>
                    ) : null}
                    <ul style={{ listStyle: "none", margin: "12px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {v.sbServices.map((s, i1) => (
                        <Fragment key={i1}>
                          <li className="serif" style={{ fontSize: "21px", lineHeight: "1.25", color: "#FAF9F5", display: "flex", gap: "10px" }}><span style={{ color: "#D4A017", fontStyle: "italic", fontSize: "17px", minWidth: "28px" }}>{s.num}</span>{s.title}</li>
                        </Fragment>
                      ))}
                    </ul>
                  </div>
                </div>
                <div style={{ background: "#FFFFFF", border: "1px solid #ECE6D8", borderTop: "0", padding: "8px 26px 18px" }}>
                  <div className="sbrow">
                    <span>{ui.aside.kontakt}</span>
                    <span>{v.sbKontakt}</span>
                  </div>
                  <div className="sbrow">
                    <span>{ui.aside.urg}</span>
                    <span>{v.sbUrg}</span>
                  </div>
                  <div className="sbrow">
                    <span>{ui.aside.docs}</span>
                    <span>{v.sbFiles}</span>
                  </div>
                  <div className="sbrow" style={{ borderBottom: "0" }}>
                    <span>{ui.aside.booking}</span>
                    <span>{v.sbTermin}</span>
                  </div>
                </div>
                <p className="hint" style={{ margin: "14px 2px 0" }}>{ui.aside.foot}</p>
              </aside>
            </div>
          </div>
        </section>
      </main>
    );
  }
}
