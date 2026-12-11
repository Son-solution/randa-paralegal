import { pStyle, type LegalContent } from "@/components/legal/LegalDocument";
import ContactValue from "@/components/ui/ContactValue";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

// Draft based on Swiss requirements (Art. 3 Abs. 1 lit. s UWG) – to be legally reviewed before launch.
// The English and Arabic versions are translations; only the German version is legally binding.
// They are published only once site.legalTranslationsApproved is true.

const pending = (text: string) => <span style={{ color: "#8A6508" }}>{text}</span>;

const address = (label: string, pendingText: string, country: string) => (
  <>
    {site.contact.address
      ? site.contact.address.map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))
      : <>{label}: {pending(pendingText)}<br /></>}
    {country}
  </>
);

export const impressum: Record<Locale, () => LegalContent> = {
  de: () => ({
    title: "Impressum",
    intro: <p style={{ margin: 0 }}>Angaben zur Anbieterin dieser Website.</p>,
    updated: "Oktober 2026",
    sections: [
      {
        title: "Verantwortlich für den Inhalt",
        body: (
          <p style={pStyle}>
            {site.owner}
            <br />
            {site.name}
            <br />
            {address("Adresse", "[folgt]", "Schweiz")}
          </p>
        ),
      },
      {
        title: "Kontakt",
        body: (
          <p style={pStyle}>
            E-Mail: <ContactValue kind="email" />
            <br />
            Telefon: <ContactValue kind="phone" />
          </p>
        ),
      },
      {
        title: "Unternehmensangaben",
        body: (
          <p style={pStyle}>
            Rechtsform: Einzelunternehmen
            {site.uid ? <><br />UID: {site.uid}</> : null}
          </p>
        ),
      },
      {
        title: "Haftungsausschluss",
        body: (
          <>
            <p style={pStyle}>Die Inhalte dieser Website werden mit grösstmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird jedoch keine Gewähr übernommen. Die Informationen auf dieser Website stellen keine Rechtsberatung dar.</p>
            <p style={pStyle}>Haftungsansprüche wegen Schäden materieller oder immaterieller Art, die aus dem Zugriff auf oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen entstanden sind, werden ausgeschlossen, soweit gesetzlich zulässig.</p>
          </>
        ),
      },
      {
        title: "Haftung für Links",
        body: <p style={pStyle}>Verweise und Links auf Websites Dritter liegen ausserhalb unseres Verantwortungsbereichs. Für deren Inhalte sind ausschliesslich die jeweiligen Betreiber verantwortlich. Der Zugriff und die Nutzung solcher Websites erfolgen auf eigene Gefahr.</p>,
      },
      {
        title: "Urheberrechte",
        body: <p style={pStyle}>Die Texte, das Logo und die Gestaltung dieser Website gehören {site.owner} bzw. {site.name} oder den ausdrücklich genannten Rechteinhabern. Für die Verwendung von Inhalten ist die vorherige schriftliche Zustimmung erforderlich. Abgebildete Personen und Räume sind Symbolbilder.</p>,
      },
    ],
  }),
  en: () => ({
    title: "Imprint",
    intro: <p style={{ margin: 0 }}>Information about the provider of this website.</p>,
    updated: "October 2026",
    sections: [
      {
        title: "Responsible for the content",
        body: (
          <p style={pStyle}>
            {site.owner}
            <br />
            {site.name}
            <br />
            {address("Address", "[to follow]", "Switzerland")}
          </p>
        ),
      },
      {
        title: "Contact",
        body: (
          <p style={pStyle}>
            Email: <ContactValue kind="email" />
            <br />
            Phone: <ContactValue kind="phone" />
          </p>
        ),
      },
      {
        title: "Company information",
        body: (
          <p style={pStyle}>
            Legal form: sole proprietorship (Einzelunternehmen)
            {site.uid ? <><br />UID (company identification number): {site.uid}</> : null}
          </p>
        ),
      },
      {
        title: "Disclaimer",
        body: (
          <>
            <p style={pStyle}>The content of this website is prepared with the greatest possible care. However, no guarantee is given for the accuracy, completeness or timeliness of the content. The information on this website does not constitute legal advice.</p>
            <p style={pStyle}>Liability claims for damage of a material or immaterial nature arising from access to, use or non-use of the published information are excluded to the extent permitted by law.</p>
          </>
        ),
      },
      {
        title: "Liability for links",
        body: <p style={pStyle}>References and links to third-party websites are outside our area of responsibility. The respective operators are solely responsible for their content. Access to and use of such websites is at your own risk.</p>,
      },
      {
        title: "Copyright",
        body: <p style={pStyle}>The texts, the logo and the design of this website belong to {site.owner} or {site.name} or to the expressly named rights holders. Prior written consent is required for the use of any content. People and rooms shown are stock photos.</p>,
      },
    ],
  }),
  ar: () => ({
    title: "بيانات الناشر",
    intro: <p style={{ margin: 0 }}>معلومات عن مقدّمة خدمات هذا الموقع.</p>,
    updated: "أكتوبر 2026",
    sections: [
      {
        title: "المسؤولة عن المحتوى",
        body: (
          <p style={pStyle}>
            {site.owner}
            <br />
            {site.name}
            <br />
            {address("العنوان", "[سيُضاف لاحقًا]", "سويسرا")}
          </p>
        ),
      },
      {
        title: "التواصل",
        body: (
          <p style={pStyle}>
            البريد الإلكتروني: <ContactValue kind="email" />
            <br />
            الهاتف: <ContactValue kind="phone" />
          </p>
        ),
      },
      {
        title: "بيانات المنشأة",
        body: (
          <p style={pStyle}>
            الشكل القانوني: مؤسسة فردية (Einzelunternehmen)
            {site.uid ? <><br />رقم تعريف المنشأة (UID): {site.uid}</> : null}
          </p>
        ),
      },
      {
        title: "إخلاء المسؤولية",
        body: (
          <>
            <p style={pStyle}>يُعَدّ محتوى هذا الموقع بأقصى قدر ممكن من العناية. ومع ذلك لا يُقدَّم أي ضمان لصحة المحتوى أو اكتماله أو حداثته. ولا تُشكّل المعلومات الواردة في هذا الموقع استشارة قانونية.</p>
            <p style={pStyle}>تُستبعد مطالبات المسؤولية عن الأضرار المادية أو المعنوية الناشئة عن الوصول إلى المعلومات المنشورة أو استخدامها أو عدم استخدامها، وذلك في الحدود التي يسمح بها القانون.</p>
          </>
        ),
      },
      {
        title: "المسؤولية عن الروابط",
        body: <p style={pStyle}>تقع الإحالات والروابط إلى مواقع أطراف ثالثة خارج نطاق مسؤوليتنا. ويتحمّل مشغّلو تلك المواقع وحدهم المسؤولية عن محتواها. ويتم الوصول إلى هذه المواقع واستخدامها على مسؤولية المستخدم الخاصة.</p>,
      },
      {
        title: "حقوق النشر",
        body: <p style={pStyle}>النصوص والشعار وتصميم هذا الموقع مملوكة لـ {site.owner} أو {site.name} أو لأصحاب الحقوق المذكورين صراحةً. ويلزم الحصول على موافقة خطية مسبقة لاستخدام أي محتوى. الأشخاص والأماكن الظاهرة في الصور توضيحية.</p>,
      },
    ],
  }),
};
