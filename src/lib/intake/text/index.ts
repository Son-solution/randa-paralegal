import { ar } from "./ar";
import { de, type IntakeText } from "./de";
import { en } from "./en";

export { de, type IntakeText };

/** Texts of the intake form in one language (German for anything unknown). */
export function intakeText(locale: string | undefined): IntakeText {
  return locale === "en" ? en : locale === "ar" ? ar : de;
}
