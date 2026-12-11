import { listStyle, pStyle, type LegalContent } from "@/components/legal/LegalDocument";
import { routes } from "@/config/navigation";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

// Reflects the current build: Google Analytics only after consent (src/components/consent),
// the choice itself in localStorage, fonts self-hosted, no other cookies or tracking
// (the language is taken from the URL – no language cookie).
// The English and Arabic versions are translations; only the German version is legally binding.

const privacyLink = (label: string) => <Link href={routes.datenschutz} style={{ color: "#8A6508" }}>{label}</Link>;

export const cookies: Record<Locale, () => LegalContent> = {
  de: () => ({
    title: "Cookie-Richtlinie",
    intro: <p style={{ margin: 0 }}>Kurz gesagt: Cookies werden nur gesetzt, wenn Sie Google Analytics zustimmen. Ohne Ihre Zustimmung verfolgt diese Website Ihr Verhalten nicht.</p>,
    updated: "November 2026",
    sections: [
      {
        title: "Was sind Cookies?",
        body: <p style={pStyle}>Cookies sind kleine Textdateien, die beim Besuch einer Website auf Ihrem Gerät gespeichert werden. Sie können zum Beispiel Einstellungen speichern oder das Nutzungsverhalten auswerten.</p>,
      },
      {
        title: "Google Analytics (nur mit Einwilligung)",
        body: (
          <>
            <p style={pStyle}>Wenn Sie im Cookie-Hinweis «Akzeptieren» wählen, verwende ich Google Analytics 4 der Google Ireland Limited (Irland) bzw. Google LLC (USA). Damit erhalte ich Statistiken darüber, welche Seiten besucht werden, wie Besucherinnen und Besucher auf die Website gelangen und welche Geräte sie nutzen. Dabei werden folgende Cookies gesetzt:</p>
            <ul style={listStyle}>
              <li><b>_ga</b> – unterscheidet Besucherinnen und Besucher, Speicherdauer bis zu 2 Jahre,</li>
              <li><b>_ga_K3SSXVV1JJ</b> – speichert den Sitzungsstatus, Speicherdauer bis zu 2 Jahre.</li>
            </ul>
            <p style={pStyle}>Google kürzt die IP-Adresse; Daten können dennoch in die USA übermittelt werden. Wählen Sie «Ablehnen» oder treffen Sie keine Wahl, wird Google Analytics nicht geladen und es werden keine Daten an Google gesendet.</p>
          </>
        ),
      },
      {
        title: "Ihre Auswahl speichern",
        body: <p style={pStyle}>Damit der Hinweis nicht bei jedem Besuch erscheint, wird Ihre Entscheidung («akzeptiert» oder «abgelehnt») im lokalen Speicher Ihres Browsers abgelegt. Dieser Eintrag enthält keine persönlichen Daten und wird nicht an mich oder Dritte übertragen.</p>,
      },
      {
        title: "Einwilligung ändern oder widerrufen",
        body: <p style={pStyle}>Über den Link «Cookie-Einstellungen» in der Fusszeile jeder Seite können Sie Ihre Entscheidung jederzeit ändern. Beim Widerruf werden die Google-Analytics-Cookies gelöscht.</p>,
      },
      {
        title: "Keine weiteren Cookies",
        body: (
          <>
            <p style={pStyle}>Darüber hinaus setzt diese Website ein:</p>
            <ul style={listStyle}>
              <li>keine Werbe- oder Marketing-Cookies,</li>
              <li>keine Social-Media-Plugins, die beim Seitenaufruf Daten übertragen.</li>
            </ul>
            <p style={pStyle}>Die verwendeten Schriftarten werden direkt von unserem Server geladen, nicht von externen Anbietern.</p>
          </>
        ),
      },
      {
        title: "Externe Dienste",
        body: <p style={pStyle}>Wenn Sie einen Link zu einem externen Dienst anklicken, zum Beispiel Google Meet, verlassen Sie diese Website. Für die dort eingesetzten Cookies gelten die Datenschutz- und Cookie-Bestimmungen des jeweiligen Anbieters.</p>,
      },
      {
        title: "Cookies im Browser verwalten",
        body: <p style={pStyle}>Sie können in den Einstellungen Ihres Browsers zudem jederzeit festlegen, ob Cookies gespeichert werden dürfen, und bereits gespeicherte Cookies löschen.</p>,
      },
      {
        title: "Änderungen",
        body: (
          <p style={pStyle}>
            Sollten wir weitere Cookies einsetzen, passen wir diese Richtlinie an und holen – soweit erforderlich – vorher Ihre Einwilligung ein. Weitere Informationen finden Sie in der{" "}
            {privacyLink("Datenschutzerklärung")}.
          </p>
        ),
      },
    ],
  }),
  en: () => ({
    title: "Cookie Policy",
    intro: <p style={{ margin: 0 }}>In short: cookies are only set if you consent to Google Analytics. Without your consent, this website does not track your behaviour.</p>,
    updated: "November 2026",
    sections: [
      {
        title: "What are cookies?",
        body: <p style={pStyle}>Cookies are small text files that are stored on your device when you visit a website. They can, for example, save settings or analyse usage behaviour.</p>,
      },
      {
        title: "Google Analytics (only with consent)",
        body: (
          <>
            <p style={pStyle}>If you choose “Accept” in the cookie notice, I use Google Analytics 4 provided by Google Ireland Limited (Ireland) or Google LLC (USA). This gives me statistics on which pages are visited, how visitors reach the website and which devices they use. The following cookies are set:</p>
            <ul style={listStyle}>
              <li><b>_ga</b> – distinguishes visitors, stored for up to 2 years,</li>
              <li><b>_ga_K3SSXVV1JJ</b> – stores the session status, stored for up to 2 years.</li>
            </ul>
            <p style={pStyle}>Google shortens the IP address; data may nevertheless be transferred to the USA. If you choose “Decline” or make no choice, Google Analytics is not loaded and no data is sent to Google.</p>
          </>
        ),
      },
      {
        title: "Saving your choice",
        body: <p style={pStyle}>So that the notice does not appear on every visit, your decision (“accepted” or “declined”) is stored in your browser’s local storage. This entry contains no personal data and is not transmitted to me or to third parties.</p>,
      },
      {
        title: "Changing or withdrawing consent",
        body: <p style={pStyle}>You can change your decision at any time via the “Cookie settings” link in the footer of every page. If you withdraw consent, the Google Analytics cookies are deleted.</p>,
      },
      {
        title: "No other cookies",
        body: (
          <>
            <p style={pStyle}>Beyond this, this website uses:</p>
            <ul style={listStyle}>
              <li>no advertising or marketing cookies,</li>
              <li>no social media plug-ins that transfer data when a page is loaded.</li>
            </ul>
            <p style={pStyle}>The fonts used are loaded directly from our server, not from external providers.</p>
          </>
        ),
      },
      {
        title: "External services",
        body: <p style={pStyle}>If you click on a link to an external service, for example Google Meet, you leave this website. The privacy and cookie provisions of the respective provider apply to the cookies used there.</p>,
      },
      {
        title: "Managing cookies in your browser",
        body: <p style={pStyle}>You can also specify at any time in your browser settings whether cookies may be stored, and delete cookies that have already been stored.</p>,
      },
      {
        title: "Changes",
        body: (
          <p style={pStyle}>
            Should we use further cookies, we will update this policy and – where required – obtain your consent beforehand. You can find further information in the{" "}
            {privacyLink("Privacy Policy")}.
          </p>
        ),
      },
    ],
  }),
  ar: () => ({
    title: "سياسة ملفات تعريف الارتباط",
    intro: <p style={{ margin: 0 }}>باختصار: لا تُخزَّن ملفات تعريف الارتباط إلا إذا وافقتم على Google Analytics. ودون موافقتكم لا يتتبّع هذا الموقع سلوككم.</p>,
    updated: "نوفمبر 2026",
    sections: [
      {
        title: "ما هي ملفات تعريف الارتباط؟",
        body: <p style={pStyle}>ملفات تعريف الارتباط (الكوكيز) هي ملفات نصية صغيرة تُخزَّن على جهازكم عند زيارة موقع إلكتروني. ويمكن أن تحفظ مثلًا الإعدادات أو تحلّل سلوك الاستخدام.</p>,
      },
      {
        title: "Google Analytics (فقط بموافقتكم)",
        body: (
          <>
            <p style={pStyle}>إذا اخترتم «موافقة» في إشعار ملفات تعريف الارتباط، أستخدم Google Analytics 4 المقدَّم من Google Ireland Limited (أيرلندا) أو Google LLC (الولايات المتحدة). ويتيح لي ذلك الحصول على إحصاءات حول الصفحات التي تُزار، وكيف يصل الزوار إلى الموقع، والأجهزة التي يستخدمونها. وتُخزَّن في هذه الحالة ملفات تعريف الارتباط التالية:</p>
            <ul style={listStyle}>
              <li><b>_ga</b> – يميّز بين الزوار، ومدة تخزينه تصل إلى سنتين،</li>
              <li><b>_ga_K3SSXVV1JJ</b> – يحفظ حالة الجلسة، ومدة تخزينه تصل إلى سنتين.</li>
            </ul>
            <p style={pStyle}>تقوم Google باختصار عنوان IP؛ ومع ذلك قد تُنقل البيانات إلى الولايات المتحدة. وإذا اخترتم «رفض» أو لم تختاروا شيئًا، فلن يُحمَّل Google Analytics ولن تُرسَل أي بيانات إلى Google.</p>
          </>
        ),
      },
      {
        title: "حفظ اختياركم",
        body: <p style={pStyle}>لكي لا يظهر الإشعار في كل زيارة، يُحفَظ قراركم («موافقة» أو «رفض») في التخزين المحلي لمتصفحكم. ولا يحتوي هذا الإدخال على أي بيانات شخصية ولا يُنقل إليّ أو إلى أطراف ثالثة.</p>,
      },
      {
        title: "تغيير الموافقة أو سحبها",
        body: <p style={pStyle}>يمكنكم تغيير قراركم في أي وقت عبر رابط «إعدادات ملفات تعريف الارتباط» في تذييل كل صفحة. وعند سحب الموافقة تُحذَف ملفات تعريف الارتباط الخاصة بـ Google Analytics.</p>,
      },
      {
        title: "لا ملفات ارتباط أخرى",
        body: (
          <>
            <p style={pStyle}>فضلًا عن ذلك، لا يستخدم هذا الموقع:</p>
            <ul style={listStyle}>
              <li>أي ملفات ارتباط إعلانية أو تسويقية،</li>
              <li>أي إضافات لوسائل التواصل الاجتماعي تنقل البيانات عند فتح الصفحة.</li>
            </ul>
            <p style={pStyle}>تُحمَّل الخطوط المستخدمة مباشرة من خادمنا، وليس من مزوّدين خارجيين.</p>
          </>
        ),
      },
      {
        title: "الخدمات الخارجية",
        body: <p style={pStyle}>إذا نقرتم على رابط لخدمة خارجية، مثل Google Meet، فإنكم تغادرون هذا الموقع. وتسري على ملفات تعريف الارتباط المستخدمة هناك أحكام الخصوصية وملفات تعريف الارتباط الخاصة بالمزوّد المعني.</p>,
      },
      {
        title: "إدارة ملفات تعريف الارتباط في المتصفح",
        body: <p style={pStyle}>يمكنكم كذلك في أي وقت تحديد ما إذا كان يُسمح بتخزين ملفات تعريف الارتباط من خلال إعدادات متصفحكم، وحذف الملفات المخزَّنة سابقًا.</p>,
      },
      {
        title: "التغييرات",
        body: (
          <p style={pStyle}>
            إذا استخدمنا ملفات ارتباط إضافية، فسنعدّل هذه السياسة ونحصل مسبقًا على موافقتكم – عند الاقتضاء. ولمزيد من المعلومات راجعوا{" "}
            {privacyLink("سياسة الخصوصية")}.
          </p>
        ),
      },
    ],
  }),
};
