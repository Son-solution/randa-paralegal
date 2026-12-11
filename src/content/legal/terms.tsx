import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";

// German texts taken verbatim from the client briefing ("Rechtliche Hinweise & AGB (Auszug)" and
// "Ergänzung für die AGB: Zahlung & Terminabsage"), in Swiss spelling.
// The English and Arabic versions are translations; only the German version is legally binding.
// They are published only once site.legalTranslationsApproved is true.

export type TermsSection = { num: string; id?: string; title: string; text?: string; items?: ReactNode[] };
export type TermsContent = { eyebrow: string; title: string; intro: string; pending: string; sections: TermsSection[] };

export const terms: Record<Locale, () => TermsContent> = {
  de: () => ({
    eyebrow: "Transparenz",
    title: "Rechtliche Hinweise & AGB",
    intro: "Auszug aus den Allgemeinen Geschäftsbedingungen.",
    pending: "[Die vollständigen AGB folgen.]",
    sections: [
      {
        num: "I.",
        title: "Dolmetsch-Dienstleistungen",
        text: "Die Übersetzung/Mundart-Übertragung erfolgt nach bestem Wissen und Gewissen. Die Anbieterin übernimmt keine Haftung für Entscheidungen Dritter oder Folgewirkungen auf Basis der Übersetzung. Eine behördliche/rechtliche Vertretung ist ausgeschlossen.",
      },
      {
        num: "II.",
        title: "Coaching-Dienstleistungen",
        text: "Coaching ist ein unterstützender Prozess und ersetzt keine psychologische, therapeutische oder medizinische Behandlung. Der Erfolg hängt massgeblich von der Eigeninitiative des Teilnehmenden ab.",
      },
      {
        num: "III.",
        title: "Administrative Unterstützung",
        text: "Die Dienstleistung ersetzt keine Anwaltskonsultation und beinhaltet keine Rechtsberatung im Sinne des Gesetzes.",
      },
      {
        num: "IV.",
        id: "zahlung",
        title: "Zahlungsbedingungen",
        items: [
          "Die Preise für die Dienstleistungen werden nach Absprache festgelegt.",
          "Die Bezahlung der Dienstleistungen (Administrative Unterstützung, Coaching oder Dolmetschen) erfolgt – sofern nicht ausdrücklich anders vereinbart – im Voraus per Twint, Banküberweisung oder gemäss Rechnungsstellung direkt nach der erbrachten Leistung.",
          "Bei grösseren Mandaten oder Coachingpaketen kann eine Anzahlung oder Ratenzahlung vereinbart werden. Rechnungen sind innert 14 Tagen ab Rechnungsdatum ohne Abzug zahlbar.",
        ],
      },
      {
        num: "V.",
        id: "stornierung",
        title: "Terminabsage & Stornierungsbedingungen",
        items: [
          "Vereinbarte Termine (egal ob persönlich oder online) sind verbindlich.",
          <><b>Kostenfreie Absage/Verschiebung:</b> Eine Absage oder Umbuchung des Termins ist bis spätestens 24 Stunden vor Terminbeginn kostenlos möglich (per E-Mail oder Telefon).</>,
          <><b>Kurzfristige Absagen:</b> Bei Absagen weniger als 24 Stunden vor dem Termin oder bei Nichterscheinen (No-Show) wird das Honorar für den vereinbarten Termin vollumfänglich in Rechnung gestellt, da die Zeit exklusiv für Sie reserviert war. Ausnahmen gelten in nachweisbaren Notfällen (z. B. plötzlicher Krankheits- oder Unfallfall mit ärztlichem Zeugnis).</>,
          <><b>Absage durch die Anbieterin:</b> Sollte die Anbieterin (Randa Paralegal Services) aus unvorhergesehenen Gründen (z. B. Krankheit) einen Termin absagen müssen, wird dieser so rasch wie möglich nachgeholt. Ein Schadenersatzanspruch ist ausgeschlossen.</>,
        ],
      },
    ],
  }),
  en: () => ({
    eyebrow: "Transparency",
    title: "Legal Notes & Terms",
    intro: "Extract from the general terms and conditions.",
    pending: "[The complete terms and conditions will follow.]",
    sections: [
      {
        num: "I.",
        title: "Interpreting services",
        text: "The translation/transfer from dialect is carried out to the best of the provider’s knowledge and belief. The provider accepts no liability for decisions by third parties or consequences based on the translation. Representation before authorities and legal representation are excluded.",
      },
      {
        num: "II.",
        title: "Coaching services",
        text: "Coaching is a supportive process and does not replace psychological, therapeutic or medical treatment. Success depends to a large extent on the participant’s own initiative.",
      },
      {
        num: "III.",
        title: "Administrative support",
        text: "The service does not replace a consultation with a lawyer and does not include legal advice within the meaning of the law.",
      },
      {
        num: "IV.",
        id: "zahlung",
        title: "Payment terms",
        items: [
          "Prices for the services are set by agreement.",
          "Unless expressly agreed otherwise, payment for the services (administrative support, coaching or interpreting) is made in advance via Twint, by bank transfer or, as invoiced, directly after the service has been provided.",
          "For larger mandates or coaching packages, a deposit or payment in instalments may be agreed. Invoices are payable within 14 days of the invoice date without deduction.",
        ],
      },
      {
        num: "V.",
        id: "stornierung",
        title: "Appointment cancellation & cancellation terms",
        items: [
          "Agreed appointments (whether in person or online) are binding.",
          <><b>Free cancellation/rescheduling:</b> An appointment can be cancelled or rebooked free of charge up to 24 hours before it begins at the latest (by email or phone).</>,
          <><b>Short-notice cancellations:</b> For cancellations less than 24 hours before the appointment or in the event of non-attendance (no-show), the fee for the agreed appointment will be charged in full, as the time was reserved exclusively for you. Exceptions apply in demonstrable emergencies (e.g. sudden illness or accident with a medical certificate).</>,
          <><b>Cancellation by the provider:</b> Should the provider (Randa Paralegal Services) have to cancel an appointment for unforeseen reasons (e.g. illness), it will be rescheduled as quickly as possible. Claims for damages are excluded.</>,
        ],
      },
    ],
  }),
  ar: () => ({
    eyebrow: "الشفافية",
    title: "ملاحظات قانونية والشروط العامة",
    intro: "مقتطف من الشروط والأحكام العامة.",
    pending: "[ستُنشر الشروط العامة الكاملة لاحقًا.]",
    sections: [
      {
        num: "I.",
        title: "خدمات الترجمة الشفهية",
        text: "تتم الترجمة / النقل من اللهجات المحكية بأفضل ما لدى مقدّمة الخدمة من معرفة وضمير. ولا تتحمّل مقدّمة الخدمة أي مسؤولية عن قرارات أطراف ثالثة أو عن عواقب مبنية على الترجمة. ويُستبعد أي تمثيل أمام الجهات الرسمية أو أي تمثيل قانوني.",
      },
      {
        num: "II.",
        title: "خدمات الإرشاد",
        text: "الإرشاد (Coaching) عملية داعمة ولا يحل محل العلاج النفسي أو العلاج التخصصي أو الطبي. ويعتمد النجاح إلى حد كبير على المبادرة الشخصية للمشارك أو المشاركة.",
      },
      {
        num: "III.",
        title: "الدعم الإداري",
        text: "لا تحل الخدمة محل استشارة محامٍ، ولا تتضمن استشارة قانونية بالمعنى الوارد في القانون.",
      },
      {
        num: "IV.",
        id: "zahlung",
        title: "شروط الدفع",
        items: [
          "تُحدَّد أسعار الخدمات بالاتفاق.",
          "يتم دفع ثمن الخدمات (الدعم الإداري أو الإرشاد أو الترجمة الشفهية) – ما لم يُتفق صراحةً على خلاف ذلك – مسبقًا عبر Twint أو بالتحويل المصرفي، أو وفقًا للفاتورة مباشرة بعد تقديم الخدمة.",
          "في حالة التكليفات الكبيرة أو باقات الإرشاد، يمكن الاتفاق على دفعة مقدّمة أو الدفع على أقساط. وتُستحق الفواتير خلال 14 يومًا من تاريخ الفاتورة دون أي خصم.",
        ],
      },
      {
        num: "V.",
        id: "stornierung",
        title: "إلغاء المواعيد وشروط الإلغاء",
        items: [
          "المواعيد المتفق عليها (سواء كانت حضورية أو عبر الإنترنت) مُلزِمة.",
          <><b>الإلغاء أو التأجيل المجاني:</b> يمكن إلغاء الموعد أو تغييره مجانًا حتى 24 ساعة كحد أقصى قبل بدء الموعد (عبر البريد الإلكتروني أو الهاتف).</>,
          <><b>الإلغاء في وقت متأخر:</b> في حالة الإلغاء قبل أقل من 24 ساعة من الموعد أو عدم الحضور (No-Show)، تُحتسب أتعاب الموعد المتفق عليه كاملةً، لأن الوقت كان محجوزًا لكم حصريًا. وتُستثنى من ذلك حالات الطوارئ التي يمكن إثباتها (مثل المرض المفاجئ أو الحادث مع شهادة طبية).</>,
          <><b>الإلغاء من قِبل مقدّمة الخدمة:</b> إذا اضطرت مقدّمة الخدمة (Randa Paralegal Services) إلى إلغاء موعد لأسباب غير متوقعة (مثل المرض)، فسيُعوَّض الموعد في أقرب وقت ممكن. ويُستبعد أي حق في المطالبة بالتعويض.</>,
        ],
      },
    ],
  }),
};
