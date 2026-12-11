import { listStyle, pStyle, type LegalContent } from "@/components/legal/LegalDocument";
import ContactValue from "@/components/ui/ContactValue";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

// Draft based on the Swiss Data Protection Act (DSG, in force since 1.9.2023) – to be legally reviewed before launch.
// Hosting is assumed to be Vercel (see site.ts); update section 3 if the site moves elsewhere.
// The English and Arabic versions are translations; only the German version is legally binding.

const pending = (text: string) => <span style={{ color: "#8A6508" }}>{text}</span>;
const cookieLink = (label: string) => <Link href={routes.cookies} style={{ color: "#8A6508" }}>{label}</Link>;

export const datenschutz: Record<Locale, () => LegalContent> = {
  de: () => ({
    title: "Datenschutzerklärung",
    intro: <p style={{ margin: 0 }}>Der vertrauliche Umgang mit Ihren Daten ist für meine Arbeit zentral. Hier erfahren Sie, welche Personendaten ich bearbeite, wofür und welche Rechte Sie haben.</p>,
    updated: "November 2026",
    sections: [
      {
        title: "Verantwortliche Stelle",
        body: (
          <>
            <p style={pStyle}>
              Verantwortlich für die Bearbeitung Ihrer Personendaten im Sinne des Schweizer Datenschutzgesetzes (DSG) ist:
            </p>
            <p style={pStyle}>
              {site.owner}, {site.name}
              <br />
              {site.contact.address ? site.contact.address.join(", ") : <>Adresse: {pending("[folgt]")}</>}
              <br />
              E-Mail: <ContactValue kind="email" />
            </p>
          </>
        ),
      },
      {
        title: "Welche Daten ich bearbeite",
        body: (
          <>
            <p style={pStyle}>Ich bearbeite nur die Daten, die für Ihr Anliegen nötig sind. Dazu können gehören:</p>
            <ul style={listStyle}>
              <li>Kontaktangaben wie Name, E-Mail-Adresse und Telefonnummer,</li>
              <li>Angaben zu Ihrem Anliegen und gewünschte Termine,</li>
              <li>Dokumente, die Sie mir zur Verfügung stellen (z. B. behördliche Schreiben, Formulare, Bewerbungsunterlagen).</li>
            </ul>
            <p style={pStyle}>Je nach Anliegen können darunter besonders schützenswerte Personendaten sein, etwa Angaben zum Aufenthaltsstatus, zur Gesundheit (z. B. beim Dolmetschen im Spital), zu Sozialhilfe oder zu familiären Angelegenheiten. Diese Daten bearbeite ich mit besonderer Sorgfalt, vertraulich und ausschliesslich für den vereinbarten Zweck.</p>
          </>
        ),
      },
      {
        title: "Besuch der Website und Hosting",
        body: (
          <>
            <p style={pStyle}>Beim Aufruf der Website werden technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Browsertyp in Server-Logfiles erfasst. Diese Daten dienen dem sicheren und stabilen Betrieb der Website und werden nicht mit anderen Daten zusammengeführt.</p>
            <p style={pStyle}>Die Website wird bei Vercel Inc. (USA) gehostet. Dabei können Daten in die USA übermittelt werden. Vercel ist unter dem Swiss-U.S. Data Privacy Framework zertifiziert; zusätzlich gelten die Standardvertragsklauseln.</p>
          </>
        ),
      },
      {
        title: "Cookies und Webanalyse (Google Analytics)",
        body: (
          <>
            <p style={pStyle}>Nur wenn Sie im Cookie-Hinweis einwilligen, verwende ich Google Analytics 4, einen Webanalysedienst der Google Ireland Limited bzw. der Google LLC (USA). Google Analytics setzt Cookies und erfasst Angaben zur Nutzung der Website, etwa aufgerufene Seiten, Verweildauer, ungefährer Standort (Land/Stadt), Gerät und Browser. Die IP-Adresse wird von Google gekürzt. Dabei können Daten in die USA übermittelt werden; Google ist unter dem Swiss-U.S. Data Privacy Framework zertifiziert. Die Daten nutze ich ausschliesslich, um die Website zu verbessern.</p>
            <p style={pStyle}>Ohne Einwilligung wird Google Analytics nicht geladen. Sie können Ihre Einwilligung jederzeit über «Cookie-Einstellungen» in der Fusszeile widerrufen. Die Schriftarten werden von unserem eigenen Server geladen. Details finden Sie in der{" "}
            {cookieLink("Cookie-Richtlinie")}.</p>
          </>
        ),
      },
      {
        title: "Anfrage und Kontaktaufnahme",
        body: (
          <>
            <p style={pStyle}>Wenn Sie mich über das Anfrageformular, per E-Mail, Telefon oder WhatsApp kontaktieren, bearbeite ich Ihre Angaben und allfällige Dokumente, um Ihre Anfrage zu beantworten, einen Termin zu vereinbaren und Sie bei Ihrem Anliegen zu unterstützen.</p>
            <p style={pStyle}>Angaben aus dem Anfrageformular werden verschlüsselt an den E-Mail-Versanddienst Resend (Resend, Inc., USA) übermittelt. Resend stellt mir Ihre Anfrage per E-Mail zu und sendet Ihnen eine Eingangsbestätigung. Dabei können Daten in die USA übermittelt werden. Auf dem Server der Website selbst werden Ihre Angaben nicht gespeichert.</p>
            <p style={pStyle}>Bitte senden Sie nur Unterlagen, die für Ihr Anliegen nötig sind.</p>
          </>
        ),
      },
      {
        title: "WhatsApp und Google Meet",
        body: (
          <>
            <p style={pStyle}>Wenn Sie mich über WhatsApp kontaktieren, werden Ihre Daten auch von WhatsApp (Meta Platforms) bearbeitet, unter Umständen in den USA. Wenn Ihnen das nicht recht ist, wählen Sie bitte E-Mail oder Telefon.</p>
            <p style={pStyle}>Online-Termine finden über Google Meet (Google) statt. Dabei bearbeitet Google technische Verbindungsdaten. Gespräche werden nicht aufgezeichnet.</p>
          </>
        ),
      },
      {
        title: "Google Maps",
        body: (
          <>
            <p style={pStyle}>Auf der Kontaktseite kann eine Karte von Google Maps (Google Ireland Limited bzw. Google LLC, USA) angezeigt werden. Die Karte wird erst geladen, wenn Sie auf «Karte anzeigen» klicken. Erst dann übermittelt Ihr Browser Daten wie Ihre IP-Adresse an Google, unter Umständen auch in die USA; Google kann dabei Cookies setzen.</p>
            <p style={pStyle}>Der Link «Route auf Google Maps planen» öffnet Google Maps in einem neuen Fenster. Für die Datenbearbeitung dort gelten die Datenschutzbestimmungen von Google.</p>
          </>
        ),
      },
      {
        title: "Weitergabe an Dritte",
        body: <p style={pStyle}>Ich gebe Ihre Daten nicht an Dritte weiter und verkaufe sie nicht. Eine Weitergabe, zum Beispiel an eine Behörde, eine Schule, einen Anwalt oder einen Mediator, erfolgt nur, wenn Sie dies ausdrücklich wünschen oder wenn eine gesetzliche Pflicht besteht.</p>,
      },
      {
        title: "Aufbewahrung",
        body: <p style={pStyle}>Ich bewahre Ihre Daten nur so lange auf, wie es für Ihr Anliegen nötig ist oder gesetzliche Aufbewahrungspflichten es verlangen. Danach werden sie gelöscht oder Ihnen zurückgegeben.</p>,
      },
      {
        title: "Datensicherheit",
        body: <p style={pStyle}>Ich treffe angemessene technische und organisatorische Massnahmen, um Ihre Daten vor Verlust, unbefugtem Zugriff und Missbrauch zu schützen. Die Website wird verschlüsselt (HTTPS) übertragen.</p>,
      },
      {
        title: "Ihre Rechte",
        body: (
          <>
            <p style={pStyle}>Sie haben im Rahmen des DSG insbesondere das Recht:</p>
            <ul style={listStyle}>
              <li>Auskunft über Ihre bearbeiteten Personendaten zu verlangen,</li>
              <li>unrichtige Daten berichtigen zu lassen,</li>
              <li>die Löschung Ihrer Daten zu verlangen,</li>
              <li>Ihre Daten in einem gängigen Format herauszuverlangen,</li>
              <li>einer Bearbeitung zu widersprechen oder eine Einwilligung zu widerrufen.</li>
            </ul>
            <p style={pStyle}>Für Anliegen zum Datenschutz genügt eine E-Mail an <ContactValue kind="email" />. Sie können sich zudem beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) beschweren.</p>
          </>
        ),
      },
      {
        title: "Änderungen",
        body: <p style={pStyle}>Diese Datenschutzerklärung kann angepasst werden, zum Beispiel wenn sich die Website oder meine Abläufe ändern. Es gilt die jeweils hier veröffentlichte Fassung.</p>,
      },
    ],
  }),
  en: () => ({
    title: "Privacy Policy",
    intro: <p style={{ margin: 0 }}>Handling your data confidentially is central to my work. Here you can find out which personal data I process, for what purpose and what rights you have.</p>,
    updated: "November 2026",
    sections: [
      {
        title: "Controller",
        body: (
          <>
            <p style={pStyle}>
              The controller responsible for processing your personal data within the meaning of the Swiss Federal Act on Data Protection (FADP/DSG) is:
            </p>
            <p style={pStyle}>
              {site.owner}, {site.name}
              <br />
              {site.contact.address ? site.contact.address.join(", ") : <>Address: {pending("[to follow]")}</>}
              <br />
              Email: <ContactValue kind="email" />
            </p>
          </>
        ),
      },
      {
        title: "Which data I process",
        body: (
          <>
            <p style={pStyle}>I only process the data that is necessary for your concern. This may include:</p>
            <ul style={listStyle}>
              <li>contact details such as your name, email address and phone number,</li>
              <li>information about your concern and requested appointments,</li>
              <li>documents that you provide to me (e.g. official letters, forms, application documents).</li>
            </ul>
            <p style={pStyle}>Depending on your concern, this may include sensitive personal data, such as information about your residence status, your health (e.g. when interpreting in hospital), social assistance or family matters. I process this data with particular care, confidentially and exclusively for the agreed purpose.</p>
          </>
        ),
      },
      {
        title: "Visiting the website and hosting",
        body: (
          <>
            <p style={pStyle}>When you visit the website, technically necessary data such as your IP address, date and time, the page accessed and your browser type are recorded in server log files. This data serves the secure and stable operation of the website and is not combined with other data.</p>
            <p style={pStyle}>The website is hosted by Vercel Inc. (USA). Data may be transferred to the USA in the process. Vercel is certified under the Swiss-U.S. Data Privacy Framework; the standard contractual clauses also apply.</p>
          </>
        ),
      },
      {
        title: "Cookies and web analytics (Google Analytics)",
        body: (
          <>
            <p style={pStyle}>Only if you give your consent in the cookie notice do I use Google Analytics 4, a web analytics service provided by Google Ireland Limited or Google LLC (USA). Google Analytics sets cookies and records information about the use of the website, such as pages viewed, time spent, approximate location (country/city), device and browser. Google shortens the IP address. Data may be transferred to the USA in the process; Google is certified under the Swiss-U.S. Data Privacy Framework. I use the data exclusively to improve the website.</p>
            <p style={pStyle}>Without your consent, Google Analytics is not loaded. You can withdraw your consent at any time via “Cookie settings” in the footer. The fonts are loaded from our own server. You can find details in the{" "}
            {cookieLink("Cookie Policy")}.</p>
          </>
        ),
      },
      {
        title: "Requests and contact",
        body: (
          <>
            <p style={pStyle}>If you contact me via the request form, by email, phone or WhatsApp, I process your information and any documents in order to answer your request, arrange an appointment and support you with your concern.</p>
            <p style={pStyle}>Information from the request form is transmitted in encrypted form to the email delivery service Resend (Resend, Inc., USA). Resend delivers your request to me by email and sends you an acknowledgement of receipt. Data may be transferred to the USA in the process. Your information is not stored on the website’s server itself.</p>
            <p style={pStyle}>Please only send documents that are necessary for your concern.</p>
          </>
        ),
      },
      {
        title: "WhatsApp and Google Meet",
        body: (
          <>
            <p style={pStyle}>If you contact me via WhatsApp, your data is also processed by WhatsApp (Meta Platforms), possibly in the USA. If you are not comfortable with this, please choose email or phone.</p>
            <p style={pStyle}>Online appointments take place via Google Meet (Google). Google processes technical connection data in the process. Conversations are not recorded.</p>
          </>
        ),
      },
      {
        title: "Google Maps",
        body: (
          <>
            <p style={pStyle}>A map from Google Maps (Google Ireland Limited or Google LLC, USA) may be displayed on the contact page. The map is only loaded when you click on “Show map”. Only then does your browser transmit data such as your IP address to Google, possibly also to the USA; Google may set cookies in the process.</p>
            <p style={pStyle}>The link “Plan your route on Google Maps” opens Google Maps in a new window. Google’s privacy provisions apply to the data processing there.</p>
          </>
        ),
      },
      {
        title: "Disclosure to third parties",
        body: <p style={pStyle}>I do not pass your data on to third parties and I do not sell it. Disclosure, for example to an authority, a school, a lawyer or a mediator, only takes place if you expressly request it or if there is a legal obligation.</p>,
      },
      {
        title: "Retention",
        body: <p style={pStyle}>I only keep your data for as long as is necessary for your concern or as required by statutory retention obligations. After that, it is deleted or returned to you.</p>,
      },
      {
        title: "Data security",
        body: <p style={pStyle}>I take appropriate technical and organisational measures to protect your data against loss, unauthorised access and misuse. The website is transmitted in encrypted form (HTTPS).</p>,
      },
      {
        title: "Your rights",
        body: (
          <>
            <p style={pStyle}>Within the framework of the FADP, you have in particular the right:</p>
            <ul style={listStyle}>
              <li>to request information about the personal data processed about you,</li>
              <li>to have incorrect data corrected,</li>
              <li>to request the deletion of your data,</li>
              <li>to request your data in a common format,</li>
              <li>to object to processing or to withdraw your consent.</li>
            </ul>
            <p style={pStyle}>For data protection matters, an email to <ContactValue kind="email" /> is sufficient. You can also lodge a complaint with the Federal Data Protection and Information Commissioner (FDPIC/EDÖB).</p>
          </>
        ),
      },
      {
        title: "Changes",
        body: <p style={pStyle}>This privacy policy may be amended, for example if the website or my procedures change. The version published here at any given time applies.</p>,
      },
    ],
  }),
  ar: () => ({
    title: "سياسة الخصوصية",
    intro: <p style={{ margin: 0 }}>التعامل السري مع بياناتكم أمر أساسي في عملي. ستجدون هنا البيانات الشخصية التي أعالجها، والغرض من ذلك، والحقوق التي تتمتعون بها.</p>,
    updated: "نوفمبر 2026",
    sections: [
      {
        title: "الجهة المسؤولة",
        body: (
          <>
            <p style={pStyle}>
              الجهة المسؤولة عن معالجة بياناتكم الشخصية بالمعنى الوارد في القانون الاتحادي السويسري لحماية البيانات (DSG) هي:
            </p>
            <p style={pStyle}>
              {site.owner}، {site.name}
              <br />
              {site.contact.address ? <span dir="ltr">{site.contact.address.join(", ")}</span> : <>العنوان: {pending("[سيُضاف لاحقًا]")}</>}
              <br />
              البريد الإلكتروني: <ContactValue kind="email" />
            </p>
          </>
        ),
      },
      {
        title: "البيانات التي أعالجها",
        body: (
          <>
            <p style={pStyle}>لا أعالج إلا البيانات الضرورية لمسألتكم. وقد يشمل ذلك:</p>
            <ul style={listStyle}>
              <li>بيانات التواصل مثل الاسم وعنوان البريد الإلكتروني ورقم الهاتف،</li>
              <li>معلومات عن مسألتكم والمواعيد المطلوبة،</li>
              <li>المستندات التي تقدّمونها لي (مثل الرسائل الرسمية والنماذج ووثائق التقديم).</li>
            </ul>
            <p style={pStyle}>وحسب المسألة، قد تشمل هذه البيانات بيانات شخصية تستحق حماية خاصة، مثل معلومات عن وضع الإقامة، أو الصحة (مثلًا عند الترجمة الشفهية في المستشفى)، أو المساعدة الاجتماعية، أو الشؤون العائلية. وأعالج هذه البيانات بعناية خاصة وبسرية تامة وحصريًا للغرض المتفق عليه.</p>
          </>
        ),
      },
      {
        title: "زيارة الموقع والاستضافة",
        body: (
          <>
            <p style={pStyle}>عند زيارة الموقع تُسجَّل في ملفات سجل الخادم بيانات ضرورية من الناحية التقنية، مثل عنوان IP والتاريخ والوقت والصفحة المطلوبة ونوع المتصفح. وتُستخدم هذه البيانات لضمان تشغيل الموقع بشكل آمن ومستقر، ولا تُدمج مع بيانات أخرى.</p>
            <p style={pStyle}>يُستضاف الموقع لدى Vercel Inc. (الولايات المتحدة). وقد تُنقل البيانات في هذا السياق إلى الولايات المتحدة. وVercel حاصلة على شهادة في إطار Swiss-U.S. Data Privacy Framework؛ كما تسري البنود التعاقدية النموذجية أيضًا.</p>
          </>
        ),
      },
      {
        title: "ملفات تعريف الارتباط وتحليل الويب (Google Analytics)",
        body: (
          <>
            <p style={pStyle}>لا أستخدم Google Analytics 4، وهي خدمة لتحليل الويب تقدّمها Google Ireland Limited أو Google LLC (الولايات المتحدة)، إلا إذا وافقتم على ذلك في إشعار ملفات تعريف الارتباط. ويخزّن Google Analytics ملفات تعريف الارتباط ويسجّل معلومات عن استخدام الموقع، مثل الصفحات التي تمت زيارتها، ومدة البقاء، والموقع التقريبي (البلد/المدينة)، والجهاز والمتصفح. وتقوم Google باختصار عنوان IP. وقد تُنقل البيانات في هذا السياق إلى الولايات المتحدة؛ وGoogle حاصلة على شهادة في إطار Swiss-U.S. Data Privacy Framework. وأستخدم هذه البيانات حصريًا لتحسين الموقع.</p>
            <p style={pStyle}>دون موافقتكم لا يُحمَّل Google Analytics. ويمكنكم سحب موافقتكم في أي وقت عبر «إعدادات ملفات تعريف الارتباط» في تذييل الصفحة. تُحمَّل الخطوط من خادمنا الخاص. وللتفاصيل راجعوا{" "}
            {cookieLink("سياسة ملفات تعريف الارتباط")}.</p>
          </>
        ),
      },
      {
        title: "الطلبات والتواصل",
        body: (
          <>
            <p style={pStyle}>عندما تتواصلون معي عبر نموذج الطلب أو البريد الإلكتروني أو الهاتف أو واتساب، أعالج بياناتكم وأي مستندات مرفقة للرد على طلبكم وتحديد موعد ودعمكم في مسألتكم.</p>
            <p style={pStyle}>تُنقل البيانات الواردة في نموذج الطلب بشكل مشفَّر إلى خدمة إرسال البريد الإلكتروني Resend (Resend, Inc.، الولايات المتحدة). وتوصل Resend طلبكم إليّ عبر البريد الإلكتروني وترسل إليكم إشعارًا باستلامه. وقد تُنقل البيانات في هذا السياق إلى الولايات المتحدة. ولا تُخزَّن بياناتكم على خادم الموقع نفسه.</p>
            <p style={pStyle}>يُرجى إرسال المستندات الضرورية لمسألتكم فقط.</p>
          </>
        ),
      },
      {
        title: "واتساب وGoogle Meet",
        body: (
          <>
            <p style={pStyle}>إذا تواصلتم معي عبر واتساب، فإن بياناتكم تُعالَج أيضًا من قِبل واتساب (Meta Platforms)، وربما في الولايات المتحدة. وإذا لم يكن ذلك مناسبًا لكم، فيُرجى اختيار البريد الإلكتروني أو الهاتف.</p>
            <p style={pStyle}>تُعقد المواعيد عبر الإنترنت من خلال Google Meet (Google). وتعالج Google في هذا السياق بيانات الاتصال التقنية. ولا تُسجَّل المحادثات.</p>
          </>
        ),
      },
      {
        title: "خرائط Google",
        body: (
          <>
            <p style={pStyle}>قد تُعرض في صفحة التواصل خريطة من Google Maps (Google Ireland Limited أو Google LLC، الولايات المتحدة). ولا تُحمَّل الخريطة إلا عند النقر على «عرض الخريطة». وعندها فقط يرسل متصفحكم بيانات مثل عنوان IP إلى Google، وربما إلى الولايات المتحدة أيضًا؛ وقد تخزّن Google ملفات تعريف الارتباط في هذه الحالة.</p>
            <p style={pStyle}>يفتح رابط «خطّطوا مساركم على خرائط Google» خرائط Google في نافذة جديدة. وتسري على معالجة البيانات هناك أحكام الخصوصية الخاصة بـ Google.</p>
          </>
        ),
      },
      {
        title: "الإفصاح لأطراف ثالثة",
        body: <p style={pStyle}>لا أنقل بياناتكم إلى أطراف ثالثة ولا أبيعها. ولا يتم الإفصاح عنها، مثلًا لجهة رسمية أو مدرسة أو محامٍ أو وسيط، إلا إذا طلبتم ذلك صراحةً أو إذا وُجد التزام قانوني.</p>,
      },
      {
        title: "الحفظ",
        body: <p style={pStyle}>لا أحتفظ ببياناتكم إلا للمدة اللازمة لمسألتكم أو التي تفرضها التزامات الحفظ القانونية. وبعد ذلك تُحذَف أو تُعاد إليكم.</p>,
      },
      {
        title: "أمن البيانات",
        body: <p style={pStyle}>أتخذ تدابير تقنية وتنظيمية مناسبة لحماية بياناتكم من الفقدان والوصول غير المصرّح به وإساءة الاستخدام. ويُنقل الموقع بشكل مشفَّر (HTTPS).</p>,
      },
      {
        title: "حقوقكم",
        body: (
          <>
            <p style={pStyle}>في إطار القانون الاتحادي لحماية البيانات (DSG)، يحق لكم على وجه الخصوص:</p>
            <ul style={listStyle}>
              <li>طلب معلومات عن بياناتكم الشخصية التي تتم معالجتها،</li>
              <li>تصحيح البيانات غير الصحيحة،</li>
              <li>طلب حذف بياناتكم،</li>
              <li>طلب تسليم بياناتكم بصيغة شائعة الاستخدام،</li>
              <li>الاعتراض على المعالجة أو سحب موافقتكم.</li>
            </ul>
            <p style={pStyle}>لأي مسألة تتعلق بحماية البيانات يكفي إرسال بريد إلكتروني إلى <ContactValue kind="email" />. كما يمكنكم تقديم شكوى إلى المفوَّض الاتحادي لحماية البيانات والشفافية (EDÖB).</p>
          </>
        ),
      },
      {
        title: "التغييرات",
        body: <p style={pStyle}>قد تُعدَّل سياسة الخصوصية هذه، مثلًا عند تغيّر الموقع أو إجراءات عملي. وتسري النسخة المنشورة هنا في حينه.</p>,
      },
    ],
  }),
};
