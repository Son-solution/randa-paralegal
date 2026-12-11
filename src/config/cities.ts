/**
 * Local landing pages (/<slug>, e.g. /kloten): one page per city, built from the home page
 * with city-specific wording. Zürich itself is the home page.
 *
 * Every city has its own hand-written intro, local paragraph, FAQ entry and meta description,
 * so no two pages share the same text (important for search engines).
 *
 * To add a city, add an entry – the page, footer list and sitemap follow automatically.
 */

export type City = {
  slug: string;
  name: string;
  /** Canton abbreviation, e.g. "ZH". */
  canton: string;
  /** Short location phrase, e.g. "im Zürcher Oberland". */
  area: string;
  /** Hero intro, replaces the home page intro. */
  intro: string;
  /** Paragraph for the "Vor Ort in …" section. */
  local: string;
  /** City-specific question shown first in the FAQ. */
  faq: { q: string; a: string };
  /** Meta description for search results (about 140–160 characters). */
  description: string;
};


export const cities: City[] = [
  {
    slug: "glattbrugg",
    name: "Glattbrugg",
    area: "im Glattal",
    intro:
      "Mein Geschäftssitz liegt in Glattbrugg. Für Menschen in Glattbrugg und Umgebung biete ich Unterstützung bei Behördenangelegenheiten, Coaching für Jugendliche und Sprachmittlung auf Arabisch und Aramäisch – ganz in Ihrer Nähe.",
    local:
      "Glattbrugg gehört zur Stadt Opfikon und liegt zwischen Zürich-Nord und dem Flughafen. Hier bin ich zu Hause in meiner Arbeit: Ich helfe bei Briefen und Formularen, begleite Jugendliche in die Berufswelt und dolmetsche bei wichtigen Gesprächen.",
    faq: {
      q: "Kann ich Sie in Glattbrugg persönlich treffen?",
      a: "Ja. Persönliche Termine in Glattbrugg vereinbaren wir nach Ihrer Anfrage. Wenn es für Sie einfacher ist, treffen wir uns online über Google Meet.",
    },
    description:
      "Geschäftssitz in Glattbrugg: Hilfe bei Behördenschreiben und Formularen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch – persönlich ganz in Ihrer Nähe.",
    canton: "ZH",
  },
  {
    slug: "opfikon",
    name: "Opfikon",
    area: "im Glattal",
    intro:
      "Opfikon ist mein Arbeitsort: Von meinem Geschäftssitz in Glattbrugg aus unterstütze ich Menschen in der ganzen Stadt bei Behördenschreiben, begleite Jugendliche bei der Berufswahl und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Zur Stadt Opfikon gehören Glattbrugg, das alte Dorf Opfikon und das neue Quartier Glattpark. Viele Familien sind erst vor kurzem hierhergezogen und haben mit Gemeinde, Steueramt oder Schule zu tun. Weil mein Büro in Glattbrugg liegt, sind die Wege für Sie besonders kurz.",
    faq: {
      q: "Ich wohne im Glattpark. Ist ein Termin in Ihrer Nähe möglich?",
      a: "Ja. Vom Glattpark nach Glattbrugg sind es nur wenige Minuten. Den Treffpunkt vereinbaren wir nach Ihrer Anfrage – oder wir sprechen online über Google Meet.",
    },
    description:
      "Behördenschreiben verstehen, Lehrstelle finden, Dolmetschen auf Arabisch und Aramäisch: Unterstützung in Opfikon, Glattbrugg und Glattpark – ganz in Ihrer Nähe.",
    canton: "ZH",
  },
  {
    slug: "kloten",
    name: "Kloten",
    area: "in der Flughafenregion",
    intro:
      "In Kloten und der Flughafenregion unterstütze ich Privatpersonen, Familien und Jugendliche mit Migrationshintergrund – bei Behördenschreiben, bei der Berufswahl und als Dolmetscherin für Arabisch und Aramäisch.",
    local:
      "Kloten liegt am Flughafen Zürich und ist für viele Menschen der erste Wohnort in der Schweiz. Gerade am Anfang sind Schreiben, Formulare und Termine oft schwer zu verstehen. Ich helfe Ihnen, Schritt für Schritt den Überblick zu gewinnen.",
    faq: {
      q: "Ich bin neu in Kloten. Können Sie mir bei Behördenschreiben helfen?",
      a: "Ja. Ich erkläre Ihnen Briefe von Ämtern verständlich, helfe beim Ausfüllen von Formularen und beim Ordnen Ihrer Unterlagen. Eine Rechtsberatung biete ich nicht an.",
    },
    description:
      "Neu in Kloten? Briefe von Ämtern verstehen, Formulare ausfüllen, Berufswahl für Jugendliche und Dolmetschen auf Arabisch und Aramäisch in der Flughafenregion.",
    canton: "ZH",
  },
  {
    slug: "wallisellen",
    name: "Wallisellen",
    area: "im Glattal",
    intro:
      "In Wallisellen unterstütze ich Privatpersonen, Familien und Jugendliche bei administrativen Orientierungsfragen, bei der beruflichen Zukunftsplanung und beim Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Wallisellen grenzt direkt an die Stadt Zürich. Für Menschen aus Wallisellen bin ich eine Ansprechperson für Verwaltung, Ausbildung und Sprache – damit Sie Ihr Anliegen nur einmal erklären müssen.",
    faq: {
      q: "Kann ich mehrere Anliegen aus Wallisellen in einer Anfrage stellen?",
      a: "Ja. Sie wählen im Formular alle Bereiche aus, die Sie betreffen. Für eine kombinierte Anfrage genügt ein gemeinsames Erstgespräch von 45 Minuten.",
    },
    description:
      "Wallisellen: Unterstützung aus einer Hand bei Verwaltung, Ausbildung und Sprache – mehrere Anliegen in einem Erstgespräch, Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "zuerich-oerlikon",
    name: "Zürich-Oerlikon",
    area: "im Norden der Stadt Zürich",
    intro:
      "Sie leben in Oerlikon und ein Brief vom Amt, eine Bewerbung oder ein wichtiges Gespräch bereitet Ihnen Sorgen? Ich helfe Ihnen dabei – verständlich erklärt und auf Wunsch auf Arabisch oder Aramäisch.",
    local:
      "Oerlikon gehört zum Stadtkreis 11 und ist mit seinem grossen Bahnhof einer der lebendigsten Orte im Norden von Zürich. Hier wohnen viele junge Familien und Menschen aus aller Welt. Mein Geschäftssitz in Glattbrugg ist nur wenige Minuten entfernt, deshalb sind persönliche Treffen unkompliziert.",
    faq: {
      q: "Helfen Sie auch bei Schreiben der Stadt Zürich?",
      a: "Ja. Ich erkläre Ihnen Briefe von städtischen Ämtern, Schulen oder Sozialdiensten in einfachen Worten und helfe beim Ausfüllen der Formulare. Eine Rechtsberatung biete ich nicht an.",
    },
    description:
      "Hilfe in Zürich-Oerlikon: Briefe von Ämtern verstehen, Formulare ausfüllen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch. Persönlich oder online.",
    canton: "ZH",
  },
  {
    slug: "zuerich-seebach",
    name: "Zürich-Seebach",
    area: "im Norden der Stadt Zürich",
    intro:
      "In Seebach begleite ich Familien und Jugendliche, wenn Formulare, Schulfragen oder Gespräche mit Ämtern zur Herausforderung werden – mit Geduld, Struktur und auf Wunsch in Ihrer Muttersprache Arabisch oder Aramäisch.",
    local:
      "Seebach ist ein Quartier im Kreis 11 und grenzt direkt an Opfikon-Glattbrugg, wo mein Büro liegt. Im Quartier leben viele Familien mit Kindern im Schulalter. Gerade beim Übertritt in die Oberstufe oder bei der Lehrstellensuche lohnt sich eine Begleitung, die Eltern und Jugendliche gleichermassen versteht.",
    faq: {
      q: "Mein Kind sucht eine Lehrstelle. Können Sie uns in Seebach unterstützen?",
      a: "Ja. Im Jugendcoaching arbeiten wir an Berufswahl, Lebenslauf und Bewerbungen. Eltern beziehe ich auf Wunsch mit ein und erkläre ihnen die einzelnen Schritte auf Arabisch oder Aramäisch.",
    },
    description:
      "Unterstützung für Familien in Zürich-Seebach: Behördenbriefe, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – gleich neben Glattbrugg.",
    canton: "ZH",
  },
  {
    slug: "duebendorf",
    name: "Dübendorf",
    area: "im Glattal",
    intro:
      "In Dübendorf helfe ich Ihnen, Behördenschreiben zu verstehen, Formulare korrekt auszufüllen und wichtige Gespräche ohne Sprachbarriere zu führen. Jugendliche begleite ich auf dem Weg in Lehre und Beruf.",
    local:
      "Dübendorf liegt im Glattal zwischen Zürich und Uster. Für Familien und Jugendliche aus Dübendorf bin ich eine Ansprechperson für Verwaltung, Ausbildung und Sprache – persönlich vor Ort oder online.",
    faq: {
      q: "Bieten Sie Ihre Unterstützung auch in Dübendorf an?",
      a: "Ja. Ich unterstütze Menschen in Dübendorf persönlich oder online. Mehrere Anliegen, zum Beispiel ein Behördenbrief und eine Lehrstellenfrage, können wir in einem gemeinsamen Gespräch klären.",
    },
    description:
      "Dübendorf im Glattal: Behördenschreiben verstehen, Formulare korrekt ausfüllen, Jugendliche auf dem Weg in die Lehre begleiten, Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "winterthur",
    name: "Winterthur",
    area: "in der zweitgrössten Stadt des Kantons Zürich",
    intro:
      "In Winterthur unterstütze ich Privatpersonen, Familien und Jugendliche mit Migrationshintergrund bei Behördenschreiben, bei der Suche nach einer Lehrstelle und überall dort, wo Sprache zur Hürde wird – auf Deutsch, Arabisch oder Aramäisch.",
    local:
      "Winterthur ist eine Stadt mit vielen Schulen, Lehrbetrieben und Ämtern. Ob ein Brief der Stadtverwaltung, ein Elterngespräch im Schulhaus oder die Bewerbung für eine Lehrstelle: Ich helfe Ihnen, den Überblick zu behalten, und begleite Sie auf Wunsch persönlich vor Ort.",
    faq: {
      q: "Begleiten Sie mich auch zu Terminen in Winterthur?",
      a: "Ja. Persönliche Termine und Begleitungen, etwa zu Ämtern, Schulen oder Sozialdiensten in Winterthur, vereinbaren wir individuell. Viele Anliegen lassen sich auch online über Google Meet klären.",
    },
    description:
      "Winterthur: Hilfe bei Briefen der Stadtverwaltung, Lehrstellensuche und Elterngesprächen, Begleitung zu Ämtern und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "buelach",
    name: "Bülach",
    area: "im Zürcher Unterland",
    intro:
      "Im Zürcher Unterland, in Bülach und Umgebung, biete ich administrative Unterstützung, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch – verständlich, nahbar und strukturiert.",
    local:
      "Bülach ist der Hauptort des gleichnamigen Bezirks im Zürcher Unterland. Ob Schreiben von Behörden, Gespräche in der Schule oder die Suche nach einer Lehrstelle: Ich begleite Familien und Jugendliche aus Bülach persönlich oder online.",
    faq: {
      q: "Unterstützen Sie Jugendliche aus Bülach bei der Lehrstellensuche?",
      a: "Ja. Im Jugendcoaching arbeiten wir an Stärken, Berufswahl, Lebenslauf, Motivationsschreiben und Vorstellungsgesprächen – auf Deutsch, Arabisch oder Aramäisch.",
    },
    description:
      "Bülach im Zürcher Unterland: administrative Unterstützung, Lehrstellensuche mit Lebenslauf und Bewerbung, Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "regensdorf",
    name: "Regensdorf",
    area: "im Furttal",
    intro:
      "Für Einwohnerinnen und Einwohner von Regensdorf biete ich praktische Hilfe bei Behördenpost, Coaching für Jugendliche vor der Berufswahl und Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "Regensdorf ist die grösste Gemeinde im Furttal und gehört zum Bezirk Dielsdorf. Zur Gemeinde zählen auch Adlikon und Watt. Ob Post von der Gemeindeverwaltung, Unterlagen für die Krankenkasse oder ein Gespräch in der Schule: Ich helfe Ihnen, den Überblick zu behalten.",
    faq: {
      q: "Helfen Sie auch beim Ordnen von Unterlagen?",
      a: "Ja. Gemeinsam sortieren wir Ihre Briefe und Dokumente, damit Sie wissen, was erledigt ist und was noch ansteht. Für Menschen aus Regensdorf ist das persönlich oder online möglich.",
    },
    description:
      "Administrative Unterstützung in Regensdorf, Adlikon und Watt: Behördenpost verstehen, Unterlagen ordnen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "dietikon",
    name: "Dietikon",
    area: "im Limmattal",
    intro:
      "Für Privatpersonen und Familien in Dietikon biete ich Unterstützung bei Behördenangelegenheiten, Coaching für Jugendliche auf dem Weg in den Beruf und Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "Dietikon im Limmattal ist für viele Familien ein Zuhause, in dem mehrere Sprachen gesprochen werden. Ich helfe dabei, Schreiben von Ämtern und Schulen zu verstehen, Unterlagen zu ordnen und Gespräche verständlich zu machen.",
    faq: {
      q: "Dolmetschen Sie auch bei Gesprächen in Dietikon?",
      a: "Ja. Ich dolmetsche auf Arabisch und Aramäisch, zum Beispiel bei Elterngesprächen, bei Sozialdiensten oder anderen Terminen in Dietikon. Dabei übernehme ich ausschliesslich die Sprachmittlung.",
    },
    description:
      "Dietikon im Limmattal: Schreiben von Ämtern und Schulen verstehen, Unterlagen ordnen, Jugendcoaching und Dolmetschen bei Gesprächen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "schlieren",
    name: "Schlieren",
    area: "im Limmattal",
    intro:
      "Für Menschen in Schlieren biete ich Unterstützung bei Briefen, Formularen und Anträgen, Coaching für Jugendliche auf dem Weg in Lehre und Beruf sowie Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Schlieren liegt im Limmattal direkt westlich von Zürich. Ich begleite Familien aus Schlieren bei Behördenangelegenheiten und Schulgesprächen und unterstütze Jugendliche dabei, ihren beruflichen Weg zu finden.",
    faq: {
      q: "Helfen Sie Familien aus Schlieren bei Gesprächen mit der Schule?",
      a: "Ja. Ich dolmetsche bei Elterngesprächen und Terminen zur Ausbildung auf Arabisch und Aramäisch, damit alle Beteiligten sich gut verstehen.",
    },
    description:
      "Schlieren: Hilfe bei Briefen, Formularen und Anträgen, Dolmetschen bei Elterngesprächen auf Arabisch und Aramäisch und Coaching für Jugendliche.",
    canton: "ZH",
  },
  {
    slug: "uster",
    name: "Uster",
    area: "am Greifensee",
    intro:
      "Für Menschen in Uster biete ich administrative Unterstützung, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch – verständlich, nahbar und strukturiert, damit Sie Ihre Anliegen sicher erledigen.",
    local:
      "Uster liegt am Greifensee und ist eine der grössten Städte im Kanton Zürich. Hier begleite ich Familien bei Formularen und Briefen, unterstütze Jugendliche bei der Berufswahl und dolmetsche bei Gesprächen, in denen es auf jedes Wort ankommt.",
    faq: {
      q: "Kommen Sie für einen Termin nach Uster?",
      a: "Ja, persönliche Termine in Uster sind möglich. Den genauen Treffpunkt vereinbaren wir nach Ihrer Anfrage. Alternativ treffen wir uns online über Google Meet.",
    },
    description:
      "Uster am Greifensee: Unterstützung bei Formularen und Briefen, Berufswahl-Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – auch vor Ort.",
    canton: "ZH",
  },
  {
    slug: "volketswil",
    name: "Volketswil",
    area: "im Bezirk Uster",
    intro:
      "In Volketswil helfe ich Familien, Behördenschreiben richtig einzuordnen, und begleite Jugendliche auf dem Weg zur passenden Lehrstelle. Bei wichtigen Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Volketswil liegt zwischen Dübendorf und Uster und besteht aus mehreren Ortsteilen wie Hegnau, Zimikon, Gutenswil und Kindhausen. Die Gemeinde ist in den letzten Jahrzehnten stark gewachsen, und viele Familien sind neu zugezogen. Ich unterstütze Sie dabei, sich in Verwaltung und Schule zurechtzufinden.",
    faq: {
      q: "Wir sind neu nach Volketswil gezogen. Wobei können Sie helfen?",
      a: "Zum Beispiel bei Anmeldungen, Briefen der Gemeinde, Krankenkassen- oder Schulunterlagen. Ich erkläre Ihnen, was die Schreiben bedeuten, und helfe beim Ausfüllen. Eine Rechtsberatung biete ich nicht an.",
    },
    description:
      "Neu in Volketswil? Hilfe bei Behördenbriefen, Anmeldungen und Schulunterlagen, Jugendcoaching für die Lehrstellensuche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "illnau-effretikon",
    name: "Illnau-Effretikon",
    area: "zwischen Zürich und Winterthur",
    intro:
      "Ob in Effretikon, Illnau oder Ottikon: Ich begleite Privatpersonen und Familien bei administrativen Fragen, unterstütze Jugendliche bei der Wahl ihrer Lehre und übersetze wichtige Gespräche ins Arabische und Aramäische.",
    local:
      "Illnau-Effretikon liegt im Bezirk Pfäffikon, mit der S-Bahn nur wenige Minuten von Zürich und Winterthur entfernt. Die Stadt verbindet das städtische Effretikon mit ländlichen Ortsteilen. Termine finden je nach Anliegen online oder persönlich statt – so sparen Sie sich unnötige Wege.",
    faq: {
      q: "Lohnt sich ein Online-Termin aus Illnau-Effretikon?",
      a: "Ja, viele Anliegen lassen sich gut über Google Meet klären, zum Beispiel das Erklären eines Briefes oder die Vorbereitung einer Bewerbung. Für Begleitungen vor Ort treffen wir uns persönlich.",
    },
    description:
      "Unterstützung in Illnau-Effretikon: Behördenschreiben, Formulare, Bewerbungscoaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – online oder vor Ort.",
    canton: "ZH",
  },
  {
    slug: "adliswil",
    name: "Adliswil",
    area: "im Sihltal",
    intro:
      "Für Menschen in Adliswil bin ich da, wenn ein Schreiben unverständlich ist, ein Formular drängt oder ein Gespräch ohne Sprachhilfe kaum möglich wäre. Jugendliche begleite ich bei ihren ersten Schritten in die Berufswelt.",
    local:
      "Adliswil liegt im Sihltal südlich von Zürich und gehört zum Bezirk Horgen. Mit der S-Bahn ist man schnell in der Stadt, und doch hat Adliswil seinen eigenen Charakter. Ich helfe Familien aus Adliswil bei Post von Behörden, Krankenkasse oder Schule und bereite wichtige Termine gemeinsam mit Ihnen vor.",
    faq: {
      q: "Können Sie mich auf einen Termin beim Amt vorbereiten?",
      a: "Ja. Wir gehen zusammen durch, welche Unterlagen Sie brauchen und welche Fragen auf Sie zukommen. Auf Wunsch begleite ich Sie in Adliswil und dolmetsche auf Arabisch oder Aramäisch.",
    },
    description:
      "Hilfe in Adliswil im Sihltal: Briefe und Formulare verstehen, Termine beim Amt vorbereiten, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "thalwil",
    name: "Thalwil",
    area: "am linken Zürichseeufer",
    intro:
      "In Thalwil biete ich Unterstützung für alle, die sich im Schweizer Verwaltungsalltag sicherer fühlen möchten: bei Briefen und Anträgen, bei der Berufswahl von Jugendlichen und beim Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Thalwil liegt am linken Ufer des Zürichsees im Bezirk Horgen und ist ein wichtiger Bahnknoten zwischen Zürich und der Innerschweiz. Für Familien aus Thalwil und den Nachbargemeinden wie Rüschlikon oder Oberrieden bin ich eine Ansprechperson für Verwaltung, Ausbildung und Sprache.",
    faq: {
      q: "Dolmetschen Sie in Thalwil auch bei Gesprächen in der Schule?",
      a: "Ja, nach Absprache dolmetsche ich bei Gesprächen in der Schule, bei Sozialdiensten oder anderen Terminen auf Arabisch und Aramäisch. Dabei übernehme ich ausschliesslich die Sprachmittlung.",
    },
    description:
      "Administrative Unterstützung, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch in Thalwil am Zürichsee – auch für Rüschlikon und Oberrieden.",
    canton: "ZH",
  },
  {
    slug: "horgen",
    name: "Horgen",
    area: "am linken Zürichseeufer",
    intro:
      "Am linken Zürichseeufer, in Horgen und Umgebung, begleite ich Privatpersonen, Familien und Jugendliche bei administrativen Fragen, bei der Berufsorientierung und als Dolmetscherin für Arabisch und Aramäisch.",
    local:
      "Horgen ist der Hauptort des gleichnamigen Bezirks am Zürichsee. Ich unterstütze Menschen aus Horgen dabei, Schreiben zu verstehen, Unterlagen zu ordnen und wichtige Termine gut vorbereitet wahrzunehmen.",
    faq: {
      q: "Bieten Sie in Horgen auch Online-Termine an?",
      a: "Ja. Neben persönlichen Terminen nach Absprache sind Gespräche online über Google Meet möglich. Den Link erhalten Sie mit der Terminbestätigung.",
    },
    description:
      "Horgen am Zürichsee: Schreiben verstehen, Unterlagen ordnen, Termine vorbereiten, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch – vor Ort oder online.",
    canton: "ZH",
  },
  {
    slug: "waedenswil",
    name: "Wädenswil",
    area: "am linken Zürichseeufer",
    intro:
      "In Wädenswil unterstütze ich Menschen mit Migrationshintergrund bei Behördenschreiben, bei der beruflichen Zukunftsplanung und überall dort, wo Sprache zur Hürde wird – auf Deutsch, Arabisch oder Aramäisch.",
    local:
      "Wädenswil liegt am linken Ufer des Zürichsees. Für Familien und Jugendliche aus Wädenswil biete ich Unterstützung aus einer Hand: administrativ, im Coaching und beim Dolmetschen.",
    faq: {
      q: "Wie läuft ein Erstgespräch aus Wädenswil ab?",
      a: "Sie stellen Ihre Anfrage online und wählen auf Wunsch direkt einen Termin. Im Erstgespräch von 45 Minuten, persönlich oder über Google Meet, klären wir Ihre Situation und die nächsten Schritte.",
    },
    description:
      "Wädenswil: Unterstützung aus einer Hand bei Behördenschreiben, beruflicher Zukunftsplanung für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "wetzikon",
    name: "Wetzikon",
    area: "im Zürcher Oberland",
    intro:
      "Im Zürcher Oberland, in Wetzikon und Umgebung, begleite ich Menschen bei administrativen Fragen, bei der beruflichen Orientierung und bei Gesprächen, in denen Sprache zur Hürde wird.",
    local:
      "Wetzikon liegt am Pfäffikersee im Zürcher Oberland. Für Familien und Jugendliche aus der Region biete ich Unterstützung aus einer Hand: Briefe und Formulare, Bewerbungen und Lehrstellensuche, Dolmetschen auf Arabisch und Aramäisch.",
    faq: {
      q: "Ist eine Zusammenarbeit auch aus dem Zürcher Oberland möglich?",
      a: "Ja. Termine in Wetzikon vereinbaren wir individuell, und vieles lässt sich auch online über Google Meet erledigen – bequem von zu Hause aus.",
    },
    description:
      "Wetzikon im Zürcher Oberland: Hilfe bei Briefen und Formularen, Bewerbungen und Lehrstellensuche, Dolmetschen auf Arabisch und Aramäisch – auch online.",
    canton: "ZH",
  },
  {
    slug: "baden",
    name: "Baden",
    area: "an der Limmat im Kanton Aargau",
    intro:
      "Auch im Kanton Aargau bin ich für Sie da: In Baden unterstütze ich Privatpersonen und Familien bei Behördenschreiben, helfe Jugendlichen, eine passende Lehrstelle zu finden, und dolmetsche, wo Deutsch noch schwerfällt.",
    local:
      "Baden ist bekannt für seine Altstadt und die Thermalquellen an der Limmat und ist Hauptort des gleichnamigen Bezirks. Weil Baden im Aargau liegt, unterscheiden sich manche Abläufe und Formulare von denen im Kanton Zürich. Ich helfe Ihnen, die Schreiben der Aargauer Behörden zu verstehen und richtig zu beantworten.",
    faq: {
      q: "Kennen Sie sich auch mit Schreiben aus dem Kanton Aargau aus?",
      a: "Ja. Ich erkläre Ihnen Briefe von Gemeinde und Kanton verständlich und helfe beim Ausfüllen der Formulare. Viele Anliegen aus Baden klären wir online über Google Meet, persönliche Termine sind nach Absprache möglich.",
    },
    description:
      "Unterstützung in Baden AG: Schreiben von Aargauer Behörden verstehen, Formulare ausfüllen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "wettingen",
    name: "Wettingen",
    area: "an der Limmat, direkt neben Baden",
    intro:
      "Für Familien in Wettingen biete ich eine Anlaufstelle für Briefe, Formulare und Anträge, ein Coaching für Jugendliche auf Lehrstellensuche und Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "Wettingen liegt an der Limmat gleich gegenüber von Baden und ist eine der grössten Gemeinden im Aargau – bekannt auch für sein ehemaliges Kloster. Hier leben viele Familien mit unterschiedlichen Muttersprachen. Ich sorge dafür, dass wichtige Informationen von Schule und Gemeinde bei allen ankommen.",
    faq: {
      q: "Wie viel kostet eine Unterstützung aus Wettingen?",
      a: "Die Preise werden nach Absprache festgelegt und hängen vom Anliegen ab. Nach Ihrer Anfrage klären wir im Erstgespräch von 45 Minuten Ihre Situation und besprechen, welche Unterstützung sinnvoll ist. Online-Termine sind ohne Anfahrt möglich.",
    },
    description:
      "Wettingen AG: Hilfe bei Briefen, Formularen und Anträgen, Coaching für Jugendliche auf Lehrstellensuche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "zug",
    name: "Zug",
    area: "am Zugersee",
    intro:
      "In Zug begleite ich Menschen mit Migrationshintergrund, die sich im Schweizer Behördenalltag noch unsicher fühlen – bei Schreiben und Formularen, bei der Ausbildung ihrer Kinder und als Dolmetscherin für Arabisch und Aramäisch.",
    local:
      "Zug ist der Hauptort des gleichnamigen Kantons und liegt am Nordufer des Zugersees. Die Stadt ist international geprägt, und viele Menschen kommen aus beruflichen Gründen hierher. Ich unterstütze Neuzugezogene und Familien dabei, die Abläufe im Kanton Zug zu verstehen.",
    faq: {
      q: "Sind Termine für Menschen aus Zug auch online möglich?",
      a: "Ja. Die meisten Anliegen aus dem Kanton Zug besprechen wir bequem über Google Meet. Persönliche Termine und Begleitungen in Zug vereinbaren wir nach Absprache.",
    },
    description:
      "Neu im Kanton Zug? Unterstützung bei Behördenschreiben und Formularen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch – online oder persönlich.",
    canton: "ZG",
  },
  {
    slug: "schaffhausen",
    name: "Schaffhausen",
    area: "am Rhein",
    intro:
      "Für Menschen in Schaffhausen biete ich Hilfe bei Behördenpost, Unterstützung für Jugendliche auf dem Weg in Lehre und Beruf und Dolmetschen auf Arabisch und Aramäisch – verständlich und strukturiert.",
    local:
      "Schaffhausen liegt am Rhein, ganz im Norden der Schweiz, und ist Hauptort des gleichnamigen Kantons. Die Altstadt mit dem Munot prägt das Stadtbild. Weil der Weg nach Zürich etwas länger ist, finden viele Gespräche mit Menschen aus Schaffhausen online statt – Dokumente können Sie mir vorab sicher zusenden.",
    faq: {
      q: "Wie funktioniert die Unterstützung aus Schaffhausen am besten?",
      a: "Meist online: Sie senden mir Ihre Unterlagen, und wir besprechen alles über Google Meet. Für Begleitungen zu Terminen in Schaffhausen finden wir nach Absprache eine Lösung.",
    },
    description:
      "Schaffhausen: Hilfe bei Briefen von Ämtern, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch – bequem online oder nach Absprache vor Ort.",
    canton: "SH",
  },
  {
    slug: "rapperswil-jona",
    name: "Rapperswil-Jona",
    area: "am oberen Zürichsee im Kanton St. Gallen",
    intro:
      "Ob in Rapperswil oder Jona: Ich helfe Ihnen bei Briefen und Formularen, coache Jugendliche bei der Lehrstellensuche und dolmetsche bei wichtigen Gesprächen auf Arabisch und Aramäisch.",
    local:
      "Rapperswil-Jona liegt am oberen Zürichsee und gehört zum Kanton St. Gallen, obwohl es nahe an Zürich liegt. Das Schloss und der Holzsteg über den See sind bekannt. Für Sie bedeutet die Kantonsgrenze manchmal andere Ämter und Formulare – ich helfe Ihnen, den richtigen Weg zu finden.",
    faq: {
      q: "Gelten in Rapperswil-Jona andere Regeln als in Zürich?",
      a: "Manche Abläufe sind im Kanton St. Gallen anders organisiert. Ich helfe Ihnen, Ihre Schreiben zu verstehen und die richtigen Stellen zu kontaktieren. Eine Rechtsberatung biete ich nicht an.",
    },
    description:
      "Unterstützung in Rapperswil-Jona (SG): Behördenschreiben, Formulare, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "SG",
  },
  {
    slug: "frauenfeld",
    name: "Frauenfeld",
    area: "im Kanton Thurgau",
    intro:
      "Auch in Frauenfeld unterstütze ich Familien und Jugendliche: bei der Post von Ämtern, bei Bewerbungen für eine Lehrstelle und beim Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Frauenfeld ist der Hauptort des Kantons Thurgau und liegt an der Murg. Viele Familien aus Frauenfeld pendeln nach Winterthur oder Zürich. Die meisten Gespräche führen wir online, damit Sie keine langen Wege haben – Begleitungen vor Ort sind nach Absprache möglich.",
    faq: {
      q: "Helfen Sie Jugendlichen aus Frauenfeld bei Bewerbungen?",
      a: "Ja. Wir erstellen gemeinsam Lebenslauf und Motivationsschreiben und üben Vorstellungsgespräche – online oder persönlich, auf Deutsch, Arabisch oder Aramäisch.",
    },
    description:
      "Frauenfeld TG: Hilfe bei Behördenpost, Bewerbungscoaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – meist online, nach Absprache vor Ort.",
    canton: "TG",
  },
  {
    slug: "meilen",
    name: "Meilen",
    area: "am rechten Zürichseeufer",
    intro:
      "In Meilen und an der Goldküste unterstütze ich Privatpersonen und Familien bei Behördenschreiben, coache Jugendliche für den Start ins Berufsleben und dolmetsche bei Gesprächen mit Schule und Ämtern.",
    local:
      "Meilen ist Hauptort des gleichnamigen Bezirks am rechten Zürichseeufer. Auch hier gibt es Familien, die sich im Verwaltungsalltag eine verlässliche Begleitung wünschen. Ich helfe dabei, Briefe zu verstehen, Fristen im Blick zu behalten und Gespräche mit Schule oder Gemeinde vorzubereiten.",
    faq: {
      q: "Helfen Sie auch dabei, Fristen nicht zu verpassen?",
      a: "Ja. Wir gehen Ihre Schreiben gemeinsam durch und halten fest, bis wann was erledigt sein muss. So behalten Sie aus Meilen den Überblick – persönlich oder online.",
    },
    description:
      "Meilen am Zürichsee: Briefe verstehen, Fristen im Blick behalten, Gespräche mit Schule und Gemeinde vorbereiten – plus Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "kuesnacht",
    name: "Küsnacht",
    area: "am rechten Zürichseeufer",
    intro:
      "Für Menschen in Küsnacht biete ich Unterstützung, wenn Sprache oder Bürokratie zur Hürde werden: bei Schreiben und Anträgen, im Coaching für Jugendliche und beim Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Küsnacht liegt am rechten Zürichseeufer im Bezirk Meilen, zwischen Zollikon und Erlenbach. Zur Gemeinde gehören auch Itschnach und Goldbach. Ich begleite Familien und Jugendliche aus Küsnacht diskret und zuverlässig – von der ersten Frage bis zum erledigten Anliegen.",
    faq: {
      q: "Behandeln Sie meine Unterlagen vertraulich?",
      a: "Ja. Alles, was Sie mir anvertrauen, bleibt vertraulich. Ihre Dokumente verwende ich nur für Ihr Anliegen. Termine aus Küsnacht sind persönlich nach Absprache oder online möglich.",
    },
    description:
      "Diskrete Unterstützung in Küsnacht: Hilfe bei Schreiben und Anträgen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch – vertraulich und zuverlässig.",
    canton: "ZH",
  },
  {
    slug: "zollikon",
    name: "Zollikon",
    area: "am rechten Zürichseeufer, direkt an der Stadtgrenze von Zürich",
    intro:
      "In Zollikon und Zollikerberg begleite ich Familien und Jugendliche bei administrativen Fragen, bei der Berufswahl und überall dort, wo eine Dolmetscherin für Arabisch oder Aramäisch gebraucht wird.",
    local:
      "Zollikon grenzt direkt an die Stadt Zürich und reicht vom Seeufer bis hinauf nach Zollikerberg. Durch die Nähe zur Stadt sind persönliche Treffen einfach zu organisieren. Ich unterstütze Sie bei Post von Gemeinde und Kanton und bereite mit Jugendlichen den Einstieg ins Berufsleben vor.",
    faq: {
      q: "Können wir uns für einen Termin in Zollikon treffen?",
      a: "Ja. Persönliche Termine in Zollikon oder Zollikerberg vereinbaren wir nach Ihrer Anfrage. Wenn es für Sie einfacher ist, sprechen wir online über Google Meet.",
    },
    description:
      "Zollikon und Zollikerberg: administrative Unterstützung, Jugendcoaching für den Berufseinstieg und Dolmetschen auf Arabisch und Aramäisch, direkt an der Stadtgrenze Zürich.",
    canton: "ZH",
  },
  {
    slug: "zumikon",
    name: "Zumikon",
    area: "im Bezirk Meilen",
    intro:
      "Sie wohnen in Zumikon und möchten ein Schreiben verstehen, einen Antrag richtig ausfüllen oder Ihr Kind bei der Lehrstellensuche unterstützen? Ich helfe Ihnen – auf Deutsch, Arabisch oder Aramäisch.",
    local:
      "Zumikon liegt oberhalb des Zürichsees an der Forch und ist mit der Forchbahn direkt mit Zürich verbunden. Die Gemeinde ist eher klein und ruhig, Ämter und Beratungsstellen liegen oft ausserhalb. Viele Anliegen klären wir deshalb online, und bei Bedarf begleite ich Sie zu Terminen in der Region.",
    faq: {
      q: "Begleiten Sie mich von Zumikon aus auch zu Ämtern in Zürich?",
      a: "Ja, nach Absprache begleite ich Sie zu Terminen in Zürich oder in der Region und dolmetsche auf Arabisch oder Aramäisch. Dabei übernehme ich ausschliesslich die Sprachmittlung.",
    },
    description:
      "Zumikon an der Forch: Hilfe bei Schreiben und Anträgen, Lehrstellensuche für Jugendliche, Begleitung zu Ämtern und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "faellanden",
    name: "Fällanden",
    area: "am Greifensee",
    intro:
      "In Fällanden, Pfaffhausen und Benglen unterstütze ich Familien bei Behördenschreiben und Formularen, bereite Jugendliche auf Schnupperlehre und Bewerbung vor und übernehme die Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "Fällanden liegt am Nordufer des Greifensees im Bezirk Uster, zwischen Dübendorf und Schwerzenbach. Für Familien aus den drei Ortsteilen bin ich eine Ansprechperson, die Verwaltung, Schule und Sprache zusammenbringt – damit Sie Ihr Anliegen nur einmal erklären müssen.",
    faq: {
      q: "Kann ich aus Fällanden Unterlagen vorab schicken?",
      a: "Ja. Nach Ihrer Anfrage können Sie mir die betreffenden Schreiben zusenden. So bin ich im Erstgespräch – persönlich oder über Google Meet – bereits vorbereitet.",
    },
    description:
      "Fällanden, Pfaffhausen und Benglen: Hilfe bei Behördenschreiben und Formularen, Berufswahl-Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "greifensee",
    name: "Greifensee",
    area: "am gleichnamigen See",
    intro:
      "Auch in der kleinen Gemeinde Greifensee biete ich persönliche Unterstützung: bei Briefen von Ämtern, bei Bewerbungen von Jugendlichen und bei Gesprächen, für die eine Dolmetscherin für Arabisch oder Aramäisch nötig ist.",
    local:
      "Greifensee liegt am gleichnamigen See im Bezirk Uster und ist bekannt für sein Schloss und das historische Städtchen. In einer kleinen Gemeinde kennt man sich – und doch ist es nicht immer leicht, mit offiziellen Schreiben allein zurechtzukommen. Ich nehme mir Zeit, Ihre Fragen in Ruhe zu klären.",
    faq: {
      q: "Mein Anliegen ist klein. Kann ich mich trotzdem melden?",
      a: "Ja, gerne. Auch ein einzelner Brief, den Sie nicht verstehen, ist ein guter Grund für eine Anfrage. Aus Greifensee können wir uns persönlich oder online treffen.",
    },
    description:
      "Greifensee: persönliche Hilfe bei Briefen von Ämtern, Bewerbungen für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – auch für kleine Anliegen.",
    canton: "ZH",
  },
  {
    slug: "maur",
    name: "Maur",
    area: "am Greifensee",
    intro:
      "Für Menschen in Maur, Ebmatingen, Binz und Uessikon biete ich Unterstützung im Umgang mit Behörden, Coaching für Jugendliche und Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "Maur liegt am Ostufer des Greifensees im Bezirk Uster und besteht aus mehreren Dörfern bis hinauf zur Forch. Die Wege zu Ämtern und Beratungsstellen sind oft weit. Deshalb kläre ich viele Anliegen online und begleite Sie nur dann vor Ort, wenn es wirklich nötig ist.",
    faq: {
      q: "Ich habe keinen Computer. Geht ein Online-Termin auch mit dem Handy?",
      a: "Ja. Google Meet funktioniert auch auf dem Smartphone. Den Link erhalten Sie mit der Terminbestätigung. Wenn Ihnen ein persönliches Treffen in Maur lieber ist, finden wir eine Lösung.",
    },
    description:
      "Maur, Ebmatingen, Binz und Uessikon: Unterstützung bei Behördenschreiben, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch – online, auch per Handy.",
    canton: "ZH",
  },
  {
    slug: "bassersdorf",
    name: "Bassersdorf",
    area: "im Bezirk Bülach, nahe dem Flughafen Zürich",
    intro:
      "In Bassersdorf helfe ich Ihnen, wenn Briefe, Formulare oder Termine Fragen aufwerfen. Jugendliche begleite ich bei der Lehrstellensuche, und bei wichtigen Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Bassersdorf liegt zwischen Kloten und Winterthur, nur wenige Minuten vom Flughafen und von meinem Büro in Glattbrugg entfernt. Viele Menschen arbeiten in der Flughafenregion und haben wenig Zeit für Behördengänge. Gemeinsam erledigen wir Ihre Anliegen effizient – auch abends online.",
    faq: {
      q: "Ich arbeite Schicht am Flughafen. Sind flexible Termine möglich?",
      a: "Wir suchen gemeinsam einen Termin, der zu Ihrem Arbeitsplan passt. Viele Gespräche aus Bassersdorf finden online über Google Meet statt, das spart Ihnen den Weg.",
    },
    description:
      "Bassersdorf: Hilfe bei Briefen und Formularen, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – flexible Termine, auch online.",
    canton: "ZH",
  },
  {
    slug: "nuerensdorf",
    name: "Nürensdorf",
    area: "im Bezirk Bülach",
    intro:
      "Für Familien in Nürensdorf und den Ortsteilen Birchwil, Breite und Oberwil biete ich Hilfe bei administrativen Fragen, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Nürensdorf ist eine ländliche Gemeinde im Bezirk Bülach, unweit von Bassersdorf und dem Flughafen Zürich. Wer hier wohnt, fährt für viele Termine nach Bülach, Kloten oder Zürich. Ich helfe Ihnen, solche Termine gut vorzubereiten, damit sich jeder Weg lohnt.",
    faq: {
      q: "Können Sie Elterngespräche in der Schule Nürensdorf übersetzen?",
      a: "Ja. Nach Absprache dolmetsche ich bei Elterngesprächen auf Arabisch oder Aramäisch, damit Eltern, Lehrpersonen und Kinder sich gut verstehen. Dabei übernehme ich ausschliesslich die Sprachmittlung.",
    },
    description:
      "Nürensdorf, Birchwil und Breite: Unterstützung bei administrativen Fragen, Jugendcoaching und Dolmetschen bei Elterngesprächen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "embrach",
    name: "Embrach",
    area: "im Zürcher Unterland",
    intro:
      "Im Embrachertal unterstütze ich Privatpersonen und Familien bei Schreiben von Behörden, begleite Jugendliche auf dem Weg in die Lehre und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Embrach liegt im Zürcher Unterland im Bezirk Bülach, eingebettet ins Embrachertal. Ob Unterlagen für die Steuererklärung sortieren, ein Brief der Gemeinde oder die Bewerbung für die erste Lehrstelle: Ich helfe Familien aus Embrach, die nächsten Schritte klar zu sehen.",
    faq: {
      q: "Füllen Sie meine Steuererklärung aus?",
      a: "Eine Steuerberatung biete ich nicht an. Ich helfe Ihnen aber, Ihre Unterlagen zu ordnen und Schreiben des Steueramts zu verstehen, damit Sie wissen, was zu tun ist.",
    },
    description:
      "Embrach im Zürcher Unterland: Hilfe bei Schreiben von Behörden und beim Ordnen von Unterlagen, Lehrstellen-Coaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "oberglatt",
    name: "Oberglatt",
    area: "im Zürcher Unterland",
    intro:
      "Sie leben in Oberglatt und brauchen jemanden, der Ihnen ein Schreiben erklärt, beim Formular hilft oder bei einem Gespräch übersetzt? Ich unterstütze Sie – auf Deutsch, Arabisch oder Aramäisch.",
    local:
      "Oberglatt liegt an der Glatt im Bezirk Dielsdorf, nur eine kurze Strecke vom Flughafen und von Glattbrugg entfernt. Die Gemeinde ist in den letzten Jahren gewachsen, und viele junge Familien sind dazugekommen. Ich begleite Eltern und Jugendliche bei Schule, Ausbildung und Verwaltung.",
    faq: {
      q: "Wie schnell erhalte ich aus Oberglatt einen Termin?",
      a: "Nach Ihrer Anfrage melde ich mich so bald wie möglich. Auf Wunsch können Sie direkt online einen Termin für das Erstgespräch wählen – persönlich oder über Google Meet.",
    },
    description:
      "Oberglatt: Schreiben erklären, Formulare ausfüllen, Jugendliche bei Ausbildung begleiten, Dolmetschen auf Arabisch und Aramäisch – nahe Glattbrugg.",
    canton: "ZH",
  },
  {
    slug: "ruemlang",
    name: "Rümlang",
    area: "im Glattal, nahe dem Flughafen Zürich",
    intro:
      "In Rümlang begleite ich Familien und Einzelpersonen bei administrativen Aufgaben, unterstütze Jugendliche bei der beruflichen Orientierung und übernehme die Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "Rümlang grenzt direkt an den Flughafen Zürich und liegt nur wenige Minuten von meinem Büro in Glattbrugg entfernt. Durch die Nähe sind persönliche Treffen schnell organisiert. Ich helfe Ihnen bei Briefen, Anträgen und der Vorbereitung auf wichtige Termine.",
    faq: {
      q: "Ist Ihr Büro von Rümlang aus gut erreichbar?",
      a: "Ja. Mein Geschäftssitz in Glattbrugg ist von Rümlang aus in kurzer Zeit erreichbar. Den genauen Treffpunkt vereinbaren wir nach Ihrer Anfrage – oder wir sprechen online.",
    },
    description:
      "Rümlang: administrative Unterstützung, Berufsorientierung für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – nur wenige Minuten von Glattbrugg.",
    canton: "ZH",
  },
  {
    slug: "dielsdorf",
    name: "Dielsdorf",
    area: "im Zürcher Unterland",
    intro:
      "Für Menschen in Dielsdorf und im ganzen Bezirk biete ich Hilfe bei Behördenangelegenheiten, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – klar, freundlich und strukturiert.",
    local:
      "Dielsdorf liegt am Fuss der Lägern und ist Hauptort des gleichnamigen Bezirks. Hier befinden sich verschiedene Ämter, mit denen Familien aus der Region zu tun haben. Ich helfe Ihnen, deren Schreiben zu verstehen, und begleite Sie auf Wunsch zu Terminen.",
    faq: {
      q: "Begleiten Sie mich zu einem Termin in Dielsdorf?",
      a: "Ja, nach Absprache begleite ich Sie zu Ämtern oder Sozialdiensten in Dielsdorf und dolmetsche auf Arabisch oder Aramäisch. Eine Rechtsberatung biete ich nicht an.",
    },
    description:
      "Dielsdorf und Bezirk: Hilfe bei Behördenangelegenheiten, Begleitung zu Terminen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "niederhasli",
    name: "Niederhasli",
    area: "im Bezirk Dielsdorf",
    intro:
      "In Niederhasli und Oberhasli helfe ich Familien, sich im Schweizer Behördenalltag zurechtzufinden, begleite Jugendliche bei Bewerbungen und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Niederhasli liegt im Bezirk Dielsdorf, zwischen Dielsdorf und Oberglatt, und umfasst auch Oberhasli, Nöschikon und Nassenwil. Für Jugendliche aus Niederhasli ist der Weg in eine Lehre ein wichtiger Schritt – ich unterstütze sie mit Bewerbungstraining und Gesprächsvorbereitung.",
    faq: {
      q: "Üben Sie mit meinem Kind auch Vorstellungsgespräche?",
      a: "Ja. Im Jugendcoaching bereiten wir Vorstellungsgespräche gezielt vor und üben typische Fragen. Für Jugendliche aus Niederhasli geht das persönlich oder online.",
    },
    description:
      "Niederhasli und Oberhasli: Bewerbungstraining und Vorstellungsgespräche üben für Jugendliche, Hilfe bei Behördenschreiben und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "buchs-zh",
    name: "Buchs (ZH)",
    area: "im Furttal",
    intro:
      "In Buchs im Furttal unterstütze ich Privatpersonen und Familien bei Briefen, Formularen und Anträgen, stehe Jugendlichen bei Berufswahl und Bewerbung zur Seite und dolmetsche bei Bedarf auf Arabisch oder Aramäisch.",
    local:
      "Buchs liegt im Furttal im Bezirk Dielsdorf und teilt sich mit Dällikon den Bahnhof Buchs-Dällikon. Mit der S-Bahn sind Regensdorf und Zürich schnell erreichbar. Ich helfe Familien aus Buchs, Post von Gemeinde, Schule oder Versicherungen zu verstehen und richtig zu beantworten.",
    faq: {
      q: "Helfen Sie auch bei Briefen von Versicherungen?",
      a: "Ja. Ich erkläre Ihnen Schreiben von Krankenkassen oder anderen Versicherungen verständlich und helfe beim Ausfüllen der Formulare. Eine Rechts- oder Versicherungsberatung biete ich nicht an.",
    },
    description:
      "Buchs ZH im Furttal: Hilfe bei Briefen von Gemeinde, Schule und Versicherungen, Coaching zur Berufswahl und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "daellikon",
    name: "Dällikon",
    area: "im Furttal",
    intro:
      "Auch in Dällikon bin ich für Sie da: bei Schreiben, die Fragen aufwerfen, bei der Lehrstellensuche Ihrer Kinder und bei Gesprächen, in denen Sie eine Dolmetscherin für Arabisch oder Aramäisch brauchen.",
    local:
      "Dällikon ist eine kleine Gemeinde im Furttal zwischen Regensdorf und Buchs. Viele Erledigungen führen von hier nach Regensdorf, Dielsdorf oder Zürich. Ich helfe Ihnen, die nötigen Unterlagen vorzubereiten, und begleite Sie auf Wunsch – oder wir klären alles bequem online.",
    faq: {
      q: "Muss ich aus Dällikon für jedes Gespräch anreisen?",
      a: "Nein. Viele Anliegen lassen sich online über Google Meet erledigen. Persönliche Treffen und Begleitungen vereinbaren wir nur, wenn sie für Ihr Anliegen sinnvoll sind.",
    },
    description:
      "Dällikon im Furttal: Unterstützung bei Schreiben und Unterlagen, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – online oder vor Ort.",
    canton: "ZH",
  },
  {
    slug: "otelfingen",
    name: "Otelfingen",
    area: "im Furttal",
    intro:
      "Für Familien in Otelfingen biete ich Hilfe im Behördenalltag, Coaching für Jugendliche auf dem Weg in die Lehre und Sprachmittlung auf Arabisch und Aramäisch – nahbar und verlässlich.",
    local:
      "Otelfingen liegt am westlichen Ende des Furttals am Fuss der Lägern, nahe der Grenze zum Kanton Aargau. Das Dorf ist ländlich geprägt, Ämter und Schulen der Oberstufe liegen teils in Nachbargemeinden. Ich helfe Ihnen, die Übersicht über Termine, Fristen und Unterlagen zu behalten.",
    faq: {
      q: "Mein Kind kommt bald in die Oberstufe. Können Sie uns beraten?",
      a: "Ich begleite Jugendliche und Eltern bei Fragen zur Berufswahl und zur Lehrstellensuche und erkläre Ihnen die Schritte auf Arabisch oder Aramäisch. Für Familien aus Otelfingen persönlich oder online.",
    },
    description:
      "Otelfingen: Hilfe im Behördenalltag, Begleitung von Jugendlichen und Eltern bei Berufswahl und Lehrstellensuche, Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "urdorf",
    name: "Urdorf",
    area: "im Limmattal",
    intro:
      "In Urdorf unterstütze ich Menschen, die bei Behördenschreiben, Formularen oder wichtigen Gesprächen Hilfe brauchen. Jugendliche begleite ich bei der Berufswahl – auf Deutsch, Arabisch oder Aramäisch.",
    local:
      "Urdorf liegt im Limmattal im Bezirk Dietikon, zwischen Schlieren, Dietikon und Birmensdorf. Die Gemeinde ist gut mit Zürich verbunden und bei Familien beliebt. Ich helfe Ihnen bei Anliegen rund um Gemeinde, Schule und Sozialversicherungen und bereite Gespräche gemeinsam mit Ihnen vor.",
    faq: {
      q: "Können Sie mir einen Brief von der Gemeinde Urdorf erklären?",
      a: "Ja. Sie schicken mir den Brief oder bringen ihn zum Termin mit, und ich erkläre Ihnen in einfachen Worten, was darin steht und was Sie tun müssen. Eine Rechtsberatung biete ich nicht an.",
    },
    description:
      "Urdorf im Limmattal: Briefe von Gemeinde und Schule verständlich erklärt, Hilfe bei Formularen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "spreitenbach",
    name: "Spreitenbach",
    area: "im aargauischen Limmattal",
    intro:
      "In Spreitenbach begleite ich Familien mit Migrationshintergrund bei administrativen Fragen, unterstütze Jugendliche auf Lehrstellensuche und dolmetsche bei wichtigen Gesprächen auf Arabisch und Aramäisch.",
    local:
      "Spreitenbach liegt im Limmattal direkt an der Grenze zum Kanton Zürich und gehört doch zum Aargau. In der Gemeinde leben Menschen aus vielen Ländern, und viele Familien sprechen zu Hause eine andere Sprache als Deutsch. Ich helfe dabei, dass Briefe von Schule und Gemeinde richtig verstanden werden.",
    faq: {
      q: "Spreitenbach liegt im Aargau. Unterstützen Sie trotzdem?",
      a: "Ja. Viele Anliegen klären wir online über Google Meet, und persönliche Termine in Spreitenbach sind nach Absprache möglich. Auch mit Aargauer Formularen helfe ich Ihnen gerne.",
    },
    description:
      "Spreitenbach AG: Unterstützung für Familien bei Briefen von Schule und Gemeinde, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "wuerenlos",
    name: "Würenlos",
    area: "im aargauischen Limmattal",
    intro:
      "Für Menschen in Würenlos biete ich Unterstützung bei Behördenschreiben, ein Coaching für Jugendliche auf dem Weg in den Beruf und Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "Würenlos liegt an der Limmat im Bezirk Baden, zwischen Wettingen und dem Zürcher Furttal. Viele Einwohnerinnen und Einwohner arbeiten in Zürich oder Baden. Ich helfe Ihnen, auch neben Beruf und Familie den Überblick über Post, Fristen und Termine zu behalten.",
    faq: {
      q: "Können wir Unterlagen aus Würenlos digital austauschen?",
      a: "Ja. Nach Ihrer Anfrage können Sie mir Dokumente zusenden, und wir besprechen sie online über Google Meet. Persönliche Termine sind nach Absprache ebenfalls möglich.",
    },
    description:
      "Würenlos AG: Hilfe bei Behördenschreiben, Fristen und Terminen, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – auch digital.",
    canton: "AG",
  },
  {
    slug: "brugg",
    name: "Brugg",
    area: "an der Aare im Kanton Aargau",
    intro:
      "In Brugg unterstütze ich Familien und Jugendliche bei allem, was mit Behörden, Ausbildung und Sprache zu tun hat – von der Erklärung eines Briefes bis zur Begleitung bei einem Gespräch auf Arabisch oder Aramäisch.",
    local:
      "Brugg liegt an der Aare, ganz in der Nähe des Wasserschlosses, wo Aare, Reuss und Limmat zusammenfliessen. Die Stadt ist Hauptort des gleichnamigen Bezirks und ein wichtiger Bildungsstandort. Ich begleite Jugendliche aus Brugg bei der Berufswahl und helfe Eltern, das Schweizer Bildungssystem zu verstehen.",
    faq: {
      q: "Können Sie meinen Eltern das Schweizer Ausbildungssystem erklären?",
      a: "Ja. Ich erkläre Eltern auf Arabisch oder Aramäisch, wie Lehre, Berufsschule und weiterführende Schulen funktionieren, damit die ganze Familie die Entscheidung mittragen kann. Für Brugg online oder nach Absprache vor Ort.",
    },
    description:
      "Brugg AG: Jugendcoaching zur Berufswahl, Schweizer Ausbildungssystem für Eltern erklärt, Hilfe bei Behördenbriefen und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "bremgarten",
    name: "Bremgarten",
    area: "an der Reuss im Freiamt",
    intro:
      "In Bremgarten und im unteren Freiamt helfe ich Ihnen bei Behördenschreiben und Anträgen, begleite Jugendliche in die Berufswelt und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Bremgarten liegt in einer Schlaufe der Reuss und ist mit seiner Altstadt Hauptort des gleichnamigen Bezirks im Aargauer Freiamt. Mit der Bahn ist Bremgarten direkt mit Dietikon verbunden. Viele Anliegen klären wir online, für Begleitungen vor Ort finden wir einen passenden Termin.",
    faq: {
      q: "Wie stelle ich aus Bremgarten eine Anfrage?",
      a: "Sie füllen das Anfrageformular online aus und wählen die Bereiche, die Sie betreffen. Danach melde ich mich bei Ihnen, und wir vereinbaren das Erstgespräch – persönlich oder über Google Meet.",
    },
    description:
      "Bremgarten AG im Freiamt: Hilfe bei Behördenschreiben und Anträgen, Begleitung von Jugendlichen in die Berufswelt und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "wohlen",
    name: "Wohlen",
    area: "im Freiamt im Kanton Aargau",
    intro:
      "Für Menschen in Wohlen biete ich verlässliche Unterstützung im Umgang mit Ämtern, Coaching für Jugendliche bei der Lehrstellensuche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Wohlen ist die grösste Gemeinde im Aargauer Freiamt und war früher für seine Strohflechterei bekannt. Heute leben hier Familien aus vielen Kulturen. Ich unterstütze Eltern bei Briefen von Gemeinde und Schule und helfe Jugendlichen, mit guten Bewerbungsunterlagen in die Lehrstellensuche zu starten.",
    faq: {
      q: "Erstellen Sie mit Jugendlichen aus Wohlen Bewerbungsunterlagen?",
      a: "Ja. Wir erarbeiten gemeinsam Lebenslauf und Motivationsschreiben und bereiten Vorstellungsgespräche vor. Die Jugendlichen schreiben dabei selbst mit – so lernen sie, es beim nächsten Mal allein zu schaffen.",
    },
    description:
      "Wohlen AG im Freiamt: Unterstützung im Umgang mit Ämtern, Bewerbungsunterlagen für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "aarau",
    name: "Aarau",
    area: "in der Aargauer Kantonshauptstadt",
    intro:
      "In Aarau unterstütze ich Privatpersonen und Familien, die mit Schreiben von Kanton, Gemeinde oder Schule nicht weiterkommen. Jugendliche begleite ich bei der Berufswahl, und bei wichtigen Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Aarau ist die Hauptstadt des Kantons Aargau und liegt an der Aare. Viele kantonale Ämter haben hier ihren Sitz, entsprechend oft kommen Briefe aus Aarau auch zu Menschen im ganzen Kanton. Mit dem Zug ist Aarau gut erreichbar. Vieles erledigen wir online, für Begleitungen vor Ort vereinbaren wir einen Termin.",
    faq: {
      q: "Ich habe einen Brief von einem kantonalen Amt in Aarau erhalten. Können Sie ihn mir erklären?",
      a: "Ja. Ich erkläre Ihnen in einfachen Worten, was im Schreiben steht, welche Frist gilt und welche Unterlagen verlangt werden. Eine Rechtsberatung biete ich nicht an – wenn eine nötig ist, sage ich es Ihnen.",
    },
    description:
      "Aarau: Briefe von Kanton, Gemeinde und Schule verständlich erklärt, Berufswahl-Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "lenzburg",
    name: "Lenzburg",
    area: "im Herzen des Aargaus",
    intro:
      "Für Menschen in Lenzburg und den umliegenden Gemeinden biete ich Hilfe bei Formularen und Behördenbriefen, Coaching für Jugendliche auf dem Weg in die Lehre und Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "Lenzburg ist Hauptort des gleichnamigen Bezirks und bekannt für sein Schloss hoch über der Altstadt. Als Bahnknoten zwischen Zürich, Aarau und dem Seetal ist die Stadt gut angebunden. Familien aus Lenzburg unterstütze ich meist online und begleite sie bei Bedarf zu wichtigen Terminen.",
    faq: {
      q: "Begleiten Sie mich aus Lenzburg auch zu einem Termin auf dem Amt?",
      a: "Ja, nach Absprache. Wir bereiten das Gespräch vorher gemeinsam vor, und ich dolmetsche vor Ort auf Arabisch oder Aramäisch. Den Termin und die Anreise klären wir nach Ihrer Anfrage.",
    },
    description:
      "Lenzburg AG: Hilfe bei Formularen und Behördenbriefen, Lehrstellen-Coaching für Jugendliche und Begleitung zu Terminen mit Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "mellingen",
    name: "Mellingen",
    area: "an der Reuss im Bezirk Baden",
    intro:
      "Auch in einer kleinen Stadt wie Mellingen kommen Briefe vom Amt, Fragen zur Schule oder zur Lehrstelle. Ich helfe Ihnen, den Überblick zu behalten, und dolmetsche bei Bedarf auf Arabisch und Aramäisch.",
    local:
      "Mellingen ist ein historisches Reussstädtchen mit kleiner Altstadt und gehört zum Bezirk Baden. Baden und Wettingen sind nur wenige Minuten entfernt. Ich unterstütze Menschen aus Mellingen online oder persönlich nach Vereinbarung – unkompliziert und vertraulich.",
    faq: {
      q: "Lohnt sich die Unterstützung auch für ein einzelnes Schreiben aus Mellingen?",
      a: "Ja. Sie können mit nur einem Brief oder Formular zu mir kommen. Im Erstgespräch schauen wir es gemeinsam an, und Sie wissen danach, was zu tun ist.",
    },
    description:
      "Mellingen AG an der Reuss: Unterstützung bei einzelnen Behördenbriefen und Formularen, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "AG",
  },
  {
    slug: "neuenhof",
    name: "Neuenhof",
    area: "im Aargauer Limmattal",
    intro:
      "In Neuenhof begleite ich Familien aus vielen Herkunftsländern im Alltag mit Gemeinde, Schule und Ämtern. Jugendlichen helfe ich bei der Lehrstellensuche, und bei Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Neuenhof liegt an der Limmat zwischen Wettingen und Killwangen und gehört zum Bezirk Baden. In der Gemeinde leben Menschen aus vielen Nationen, und für manche Eltern ist das Schweizer System noch neu. Ich erkläre Abläufe Schritt für Schritt – damit Sie selbstständig weiterkommen.",
    faq: {
      q: "Erklären Sie mir als Elternteil in Neuenhof das Schweizer Schulsystem?",
      a: "Ja. Ich erkläre Ihnen, wie Primarschule, Oberstufe und Berufsbildung zusammenhängen und was bei Elterngesprächen wichtig ist. Auf Wunsch dolmetsche ich beim Gespräch mit der Lehrperson.",
    },
    description:
      "Neuenhof AG: Hilfe für Familien bei Gemeinde, Schule und Ämtern, das Schweizer Schulsystem verständlich erklärt, Lehrstellensuche und Dolmetschen auf Arabisch.",
    canton: "AG",
  },
  {
    slug: "affoltern-am-albis",
    name: "Affoltern am Albis",
    area: "im Knonauer Amt",
    intro:
      "Im Säuliamt rund um Affoltern am Albis unterstütze ich Menschen bei Behördenangelegenheiten, begleite Jugendliche bei der beruflichen Orientierung und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Affoltern am Albis ist Hauptort des Bezirks Affoltern, im Volksmund Säuliamt genannt. Mit der S-Bahn ist die Gemeinde direkt mit Zürich verbunden. Für Familien aus dem Knonauer Amt biete ich Termine online oder persönlich nach Absprache an.",
    faq: {
      q: "Ich wohne im Säuliamt. Muss ich für ein Gespräch nach Glattbrugg kommen?",
      a: "Nein. Viele Anliegen lassen sich gut online über Google Meet klären. Wenn ein persönliches Treffen sinnvoll ist, finden wir gemeinsam einen passenden Ort und Termin.",
    },
    description:
      "Affoltern am Albis und Säuliamt: Unterstützung bei Behördenangelegenheiten, berufliche Orientierung für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "birmensdorf",
    name: "Birmensdorf",
    area: "am Fuss des Uetlibergs",
    intro:
      "In Birmensdorf helfe ich Ihnen, Briefe und Formulare zu verstehen, und begleite Jugendliche Schritt für Schritt von der Berufswahl bis zur Bewerbung. Bei Bedarf übersetze ich mündlich auf Arabisch und Aramäisch.",
    local:
      "Birmensdorf liegt im Reppischtal westlich des Uetlibergs und gehört zum Bezirk Dietikon. Die Gemeinde ist ländlich geprägt und trotzdem schnell in Zürich. Ich unterstütze Familien aus Birmensdorf online oder persönlich und nehme mir Zeit für Ihre Fragen.",
    faq: {
      q: "Mein Sohn in Birmensdorf weiss noch nicht, welchen Beruf er lernen will. Wie gehen Sie vor?",
      a: "Wir schauen zuerst, was ihn interessiert und was er gut kann. Danach suchen wir passende Berufe, planen Schnupperlehren und bereiten die Bewerbungen vor – in seinem Tempo.",
    },
    description:
      "Birmensdorf im Reppischtal: Briefe und Formulare verstehen, Berufswahl Schritt für Schritt für Jugendliche, mündliche Übersetzung auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "richterswil",
    name: "Richterswil",
    area: "am linken Zürichseeufer",
    intro:
      "Für Menschen in Richterswil und Samstagern biete ich Unterstützung bei Behördenschreiben, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – persönlich oder online.",
    local:
      "Richterswil liegt am oberen Ende des linken Zürichseeufers, direkt an der Grenze zum Kanton Schwyz. Zur Gemeinde gehört auch Samstagern. Ich helfe Familien von hier bei Briefen von Gemeinde, Steueramt oder Krankenkasse und bei der Lehrstellensuche ihrer Kinder.",
    faq: {
      q: "Helfen Sie in Richterswil auch bei Briefen der Krankenkasse?",
      a: "Ja. Ich erkläre Ihnen Rechnungen, Leistungsabrechnungen und Schreiben der Krankenkasse und helfe Ihnen, Formulare richtig auszufüllen oder Unterlagen nachzureichen.",
    },
    description:
      "Richterswil und Samstagern: Hilfe bei Briefen von Gemeinde, Steueramt und Krankenkasse, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "staefa",
    name: "Stäfa",
    area: "am rechten Zürichseeufer",
    intro:
      "In Stäfa unterstütze ich Privatpersonen und Familien dabei, administrative Aufgaben zu verstehen und fristgerecht zu erledigen. Jugendliche begleite ich auf dem Weg in die Lehre, und ich dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Stäfa ist eine der grössten Gemeinden an der Goldküste und bekannt für ihre Rebberge über dem See. Zur Gemeinde gehören mehrere Ortsteile wie Kehlhof, Ötikon und Uerikon. Für Menschen aus Stäfa biete ich flexible Termine online oder persönlich nach Vereinbarung.",
    faq: {
      q: "Können Sie mir in Stäfa helfen, Fristen nicht zu verpassen?",
      a: "Ja. Wir ordnen Ihre Unterlagen gemeinsam und halten fest, welche Fristen wann ablaufen. So behalten Sie den Überblick und wissen, was als Nächstes zu tun ist.",
    },
    description:
      "Stäfa an der Goldküste: Administrative Aufgaben verstehen und Fristen einhalten, Begleitung von Jugendlichen in die Lehre, Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "maennedorf",
    name: "Männedorf",
    area: "am rechten Zürichseeufer",
    intro:
      "Sie wohnen in Männedorf und brauchen Hilfe mit einem Schreiben, einem Antrag oder einem wichtigen Gespräch? Ich unterstütze Sie verständlich und vertraulich – auf Wunsch auf Arabisch oder Aramäisch.",
    local:
      "Männedorf liegt am rechten Zürichseeufer zwischen Meilen und Stäfa und hat ein eigenes Spital, das Patientinnen und Patienten aus der ganzen Region versorgt. Wenn Sie bei einem Arztgespräch Sprachunterstützung brauchen, kann ich dolmetschen – sofern die Klinik dies erlaubt.",
    faq: {
      q: "Können Sie in Männedorf bei einem Arzt- oder Spitalgespräch dolmetschen?",
      a: "Ja, nach Absprache mit Ihnen und der Klinik. Ich übersetze das Gespräch auf Arabisch oder Aramäisch, damit Sie alles verstehen und Ihre Fragen stellen können.",
    },
    description:
      "Männedorf am Zürichsee: Hilfe bei Schreiben und Anträgen, Dolmetschen auf Arabisch und Aramäisch auch bei Arzt- und Spitalgesprächen, Jugendcoaching.",
    canton: "ZH",
  },
  {
    slug: "uetikon-am-see",
    name: "Uetikon am See",
    area: "am rechten Zürichseeufer",
    intro:
      "In Uetikon am See begleite ich Jugendliche beim Übergang von der Schule in die Ausbildung und helfe Familien bei Formularen und Behördenbriefen. Bei Bedarf dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Uetikon am See liegt zwischen Meilen und Männedorf. Auf dem früheren Fabrikareal am Seeufer entsteht ein neuer Schulstandort mit Kantonsschule. Für Jugendliche aus Uetikon, die zwischen Gymnasium und Lehre abwägen, biete ich Begleitung bei der Entscheidung und bei Bewerbungen.",
    faq: {
      q: "Mein Kind schwankt zwischen Gymnasium und Lehre. Können Sie uns in Uetikon beraten?",
      a: "Ja. Ich zeige Ihnen beide Wege und ihre Möglichkeiten im Schweizer Bildungssystem. Gemeinsam mit Ihrem Kind schauen wir, was zu seinen Interessen und Stärken passt.",
    },
    description:
      "Uetikon am See: Begleitung von Jugendlichen zwischen Gymnasium und Lehre, Hilfe bei Formularen und Behördenbriefen, Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "erlenbach",
    name: "Erlenbach",
    area: "an der Goldküste",
    intro:
      "In Erlenbach unterstütze ich Menschen, die sich im Schweizer Behördenalltag sicherer fühlen möchten – bei Briefen, Anträgen und Terminen. Jugendliche begleite ich bei Berufswahl und Bewerbung, und ich dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Erlenbach liegt an der Goldküste zwischen Küsnacht und Herrliberg und ist mit der S-Bahn in wenigen Minuten in Zürich. Neben Familien unterstütze ich hier auch Arbeitnehmende, die neu in der Region sind und ihre Unterlagen für Gemeinde und Versicherungen ordnen möchten.",
    faq: {
      q: "Ich bin für die Arbeit nach Erlenbach gezogen. Helfen Sie mir bei der Anmeldung und den ersten Formularen?",
      a: "Ja. Ich erkläre Ihnen, welche Schritte nach dem Umzug anstehen, und helfe beim Ausfüllen der Formulare für Gemeinde, Krankenkasse und weitere Stellen.",
    },
    description:
      "Erlenbach ZH: Unterstützung bei Briefen, Anträgen und den ersten Formularen nach dem Umzug, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "herrliberg",
    name: "Herrliberg",
    area: "an der Goldküste",
    intro:
      "Für Privatpersonen und Familien in Herrliberg biete ich diskrete Unterstützung bei administrativen Fragen, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Herrliberg zieht sich vom Zürichseeufer bis hinauf zum Pfannenstiel und gehört zum Bezirk Meilen. Viele meiner Gespräche mit Menschen aus Herrliberg finden online statt – bequem von zu Hause aus. Ihre Unterlagen behandle ich selbstverständlich vertraulich.",
    faq: {
      q: "Wie vertraulich ist meine Anfrage aus Herrliberg?",
      a: "Ich behandle Ihre Angaben und Unterlagen mit voller Diskretion und gebe sie ohne Ihr Einverständnis nicht weiter. Sie entscheiden, welche Informationen Sie mit mir teilen.",
    },
    description:
      "Herrliberg am Zürichsee: Diskrete Unterstützung bei administrativen Fragen, vertrauliche Gespräche online, Jugendcoaching und Dolmetschen auf Arabisch.",
    canton: "ZH",
  },
  {
    slug: "hinwil",
    name: "Hinwil",
    area: "im Zürcher Oberland",
    intro:
      "In Hinwil helfe ich Ihnen, Schreiben von Ämtern zu verstehen und richtig darauf zu reagieren. Jugendliche begleite ich bei der Lehrstellensuche, und bei Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Hinwil ist Hauptort des gleichnamigen Bezirks und liegt am Fuss des Bachtels im Zürcher Oberland. Verschiedene Bezirksbehörden haben hier ihren Sitz. Ich unterstütze Menschen aus Hinwil und den umliegenden Gemeinden online oder persönlich nach Absprache.",
    faq: {
      q: "Wie schnell erhalte ich aus Hinwil einen Termin?",
      a: "Nach Ihrer Anfrage melde ich mich bei Ihnen, um einen Termin zu vereinbaren. Wenn eine Frist drängt, schreiben Sie das bitte ins Formular – dann suchen wir einen möglichst frühen Termin.",
    },
    description:
      "Hinwil im Zürcher Oberland: Schreiben von Ämtern verstehen und richtig reagieren, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "rueti",
    name: "Rüti",
    area: "im Zürcher Oberland",
    intro:
      "Für Familien in Rüti und Tann biete ich Unterstützung bei Gemeinde-, Schul- und Versicherungsfragen, begleite Jugendliche in die Berufswelt und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Rüti liegt im oberen Zürcher Oberland nahe der Grenze zum Kanton St. Gallen und war lange ein bedeutender Industriestandort. Bis Rapperswil-Jona ist es nur ein kurzer Weg. Familien aus Rüti unterstütze ich online oder bei einem persönlichen Treffen nach Vereinbarung.",
    faq: {
      q: "Können Sie mir in Rüti bei einem Brief der Sozialversicherung helfen?",
      a: "Ja. Ich erkläre Ihnen Schreiben von AHV, IV oder Ausgleichskasse in einfachen Worten und helfe beim Ausfüllen der Formulare. Eine Rechtsberatung biete ich nicht an.",
    },
    description:
      "Rüti ZH und Tann: Hilfe bei Gemeinde-, Schul- und Versicherungsfragen wie AHV oder IV, Berufseinstieg für Jugendliche und Dolmetschen auf Arabisch.",
    canton: "ZH",
  },
  {
    slug: "wald",
    name: "Wald",
    area: "im Zürcher Oberland",
    intro:
      "In Wald im Zürcher Oberland begleite ich Menschen bei Behördenangelegenheiten, unterstütze Jugendliche bei der Berufsplanung und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Wald liegt zwischen Bachtel und Scheidegg im obersten Teil des Zürcher Oberlands und war früher von der Textilindustrie geprägt. Die Wege nach Zürich sind hier etwas länger – deshalb biete ich viele Gespräche online an, damit Sie keine weite Anreise haben.",
    faq: {
      q: "Funktioniert die Unterstützung aus Wald auch komplett online?",
      a: "In den meisten Fällen ja. Sie senden mir die Unterlagen, und wir besprechen alles über Google Meet. Nur wenn ich Sie zu einem Termin begleiten soll, treffen wir uns persönlich.",
    },
    description:
      "Wald ZH im Zürcher Oberland: Unterstützung bei Behördenangelegenheiten auch komplett online, Berufsplanung für Jugendliche und Dolmetschen auf Arabisch.",
    canton: "ZH",
  },
  {
    slug: "pfaeffikon-zh",
    name: "Pfäffikon (ZH)",
    area: "am Pfäffikersee",
    intro:
      "In Pfäffikon ZH unterstütze ich Privatpersonen und Familien bei Briefen, Formularen und Anträgen. Jugendliche begleite ich bei der Berufswahl, und bei Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Pfäffikon liegt am Ufer des Pfäffikersees und ist Hauptort des gleichnamigen Bezirks im Zürcher Oberland. Mit der S-Bahn ist Zürich gut erreichbar. Für Menschen aus Pfäffikon und den Nachbargemeinden biete ich Termine online oder persönlich nach Absprache.",
    faq: {
      q: "Bieten Sie Ihre Unterstützung in Pfäffikon ZH oder in Pfäffikon SZ an?",
      a: "In beiden. Diese Seite betrifft Pfäffikon am Pfäffikersee im Kanton Zürich. Für Pfäffikon im Kanton Schwyz gibt es eine eigene Seite – die Unterstützung ist an beiden Orten dieselbe.",
    },
    description:
      "Pfäffikon ZH am Pfäffikersee: Hilfe bei Briefen, Formularen und Anträgen, Berufswahl-Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "fehraltorf",
    name: "Fehraltorf",
    area: "im Zürcher Oberland",
    intro:
      "Auch in Fehraltorf erreichen Familien Briefe von Ämtern, Schulen und Versicherungen, die nicht leicht zu verstehen sind. Ich erkläre sie Ihnen, helfe Jugendlichen bei der Lehrstellensuche und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Fehraltorf liegt zwischen Effretikon und Pfäffikon an der S-Bahn-Linie nach Zürich und ist ländlich geprägt. Ich unterstütze Menschen aus Fehraltorf mit kurzen Online-Gesprächen oder bei einem persönlichen Treffen, wenn das für Sie einfacher ist.",
    faq: {
      q: "Ich spreche wenig Deutsch. Kann ich das Gespräch aus Fehraltorf auf Arabisch führen?",
      a: "Ja. Sie können mit mir auf Arabisch oder Aramäisch sprechen. Ich erkläre Ihnen die deutschen Schreiben in Ihrer Sprache, damit Sie alles genau verstehen.",
    },
    description:
      "Fehraltorf ZH: Briefe von Ämtern, Schulen und Versicherungen auf Arabisch oder Aramäisch erklärt, Lehrstellensuche für Jugendliche, persönlich oder online.",
    canton: "ZH",
  },
  {
    slug: "bauma",
    name: "Bauma",
    area: "im Tösstal",
    intro:
      "Für Menschen in Bauma und im oberen Tösstal biete ich Unterstützung bei Behördenschreiben, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch – meist bequem online.",
    local:
      "Bauma liegt im Tösstal im Zürcher Oberland und ist bekannt als Ausgangspunkt der historischen Dampfbahn nach Hinwil. Weil der Weg in die Stadt hier länger ist, finden die meisten Gespräche online statt. Für Begleitungen zu Terminen vereinbaren wir alles Nötige im Voraus.",
    faq: {
      q: "Ich habe in Bauma keinen Computer. Können wir trotzdem zusammenarbeiten?",
      a: "Ja. Für ein Online-Gespräch genügt ein Smartphone. Unterlagen können Sie mir fotografiert senden. Wenn das nicht geht, suchen wir eine andere Lösung.",
    },
    description:
      "Bauma im Tösstal: Unterstützung bei Behördenschreiben auch per Smartphone, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "eglisau",
    name: "Eglisau",
    area: "am Rhein im Zürcher Unterland",
    intro:
      "In Eglisau helfe ich Ihnen bei Briefen, Formularen und wichtigen Gesprächen mit Ämtern. Jugendliche begleite ich von der Berufswahl bis zum Vorstellungsgespräch, und ich dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Eglisau liegt mit seinem Städtchen direkt am Rhein im Zürcher Unterland, nicht weit von der Grenze zu Deutschland. Die Gemeinde gehört zum Bezirk Bülach. Menschen aus Eglisau unterstütze ich online oder persönlich nach Vereinbarung.",
    faq: {
      q: "Bereiten Sie Jugendliche aus Eglisau auf Vorstellungsgespräche vor?",
      a: "Ja. Wir üben typische Fragen, besprechen Auftreten und Pünktlichkeit und gehen die Unterlagen nochmals durch. So gehen die Jugendlichen sicherer ins Gespräch.",
    },
    description:
      "Eglisau am Rhein: Hilfe bei Briefen und Formularen, Vorbereitung von Jugendlichen auf Vorstellungsgespräche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZH",
  },
  {
    slug: "andelfingen",
    name: "Andelfingen",
    area: "im Zürcher Weinland",
    intro:
      "Im Zürcher Weinland rund um Andelfingen unterstütze ich Familien bei Behördenangelegenheiten, begleite Jugendliche in die Ausbildung und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Andelfingen liegt an der Thur und ist Hauptort des Bezirks Andelfingen im Zürcher Weinland. Die Region ist ländlich, viele Gemeinden sind klein. Ich biete deshalb Gespräche online an und komme für Begleitungen nach Absprache auch vor Ort.",
    faq: {
      q: "Wir wohnen in einem kleinen Dorf im Weinland. Gilt Ihr Angebot auch für uns?",
      a: "Ja. Ich unterstütze Menschen im ganzen Bezirk Andelfingen. Die meisten Anliegen besprechen wir online, für Begleitungen vereinbaren wir einen Termin.",
    },
    description:
      "Andelfingen und Zürcher Weinland: Unterstützung bei Behördenangelegenheiten auch in kleinen Gemeinden, Jugendcoaching und Dolmetschen auf Arabisch.",
    canton: "ZH",
  },
  {
    slug: "neuhausen-am-rheinfall",
    name: "Neuhausen am Rheinfall",
    area: "am Rheinfall",
    intro:
      "In Neuhausen am Rheinfall unterstütze ich Familien und Einzelpersonen bei Behördenbriefen und Anträgen, begleite Jugendliche in die Lehre und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Neuhausen liegt direkt am Rheinfall und grenzt an die Stadt Schaffhausen. Die Gemeinde ist von ihrer Industriegeschichte geprägt, hier leben Menschen aus vielen Ländern. Ich unterstütze Sie online oder persönlich nach Vereinbarung – auch bei Schreiben von kantonalen Stellen in Schaffhausen.",
    faq: {
      q: "Helfen Sie in Neuhausen auch bei Schreiben des Kantons Schaffhausen?",
      a: "Ja. Ich erkläre Ihnen Briefe von Gemeinde und Kanton, etwa vom Steueramt oder vom Migrationsamt, und helfe beim Ausfüllen der Formulare. Eine Rechtsberatung biete ich nicht an.",
    },
    description:
      "Neuhausen am Rheinfall: Hilfe bei Briefen von Gemeinde und Kanton Schaffhausen, Begleitung von Jugendlichen in die Lehre und Dolmetschen auf Arabisch.",
    canton: "SH",
  },
  {
    slug: "stein-am-rhein",
    name: "Stein am Rhein",
    area: "am Ausfluss des Untersees",
    intro:
      "Für Menschen in Stein am Rhein und Umgebung biete ich Unterstützung bei Formularen und Behördenschreiben, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Stein am Rhein ist bekannt für seine Altstadt mit bemalten Fassaden und liegt dort, wo der Rhein den Untersee verlässt. Die Region ist klein und ländlich, deshalb finden die meisten Gespräche online statt. Für wichtige Termine begleite ich Sie nach Absprache persönlich.",
    faq: {
      q: "Kann ich Ihnen meine Unterlagen aus Stein am Rhein digital senden?",
      a: "Ja. Sie können mir Fotos oder Scans Ihrer Unterlagen senden. Wir besprechen sie danach gemeinsam im Online-Gespräch.",
    },
    description:
      "Stein am Rhein SH: Unterstützung bei Formularen und Behördenschreiben mit digitalem Unterlagenversand, Jugendcoaching und Dolmetschen auf Arabisch.",
    canton: "SH",
  },
  {
    slug: "diessenhofen",
    name: "Diessenhofen",
    area: "am Hochrhein im Thurgau",
    intro:
      "In Diessenhofen helfe ich Ihnen, Schreiben von Gemeinde, Kanton und Versicherungen zu verstehen. Jugendliche unterstütze ich bei Berufswahl und Bewerbung, und bei Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Diessenhofen ist ein kleines Städtchen am Hochrhein, über eine gedeckte Holzbrücke mit dem deutschen Ufer verbunden. Schaffhausen liegt ganz in der Nähe. Menschen aus Diessenhofen unterstütze ich hauptsächlich online und nach Vereinbarung auch vor Ort.",
    faq: {
      q: "Unterstützen Sie Familien aus Diessenhofen bei Fragen zur Schule?",
      a: "Ja. Ich erkläre Ihnen Schreiben der Schule, helfe bei Anmeldungen und dolmetsche auf Wunsch beim Elterngespräch, damit Sie und die Lehrperson sich gut verstehen.",
    },
    description:
      "Diessenhofen TG am Hochrhein: Schreiben von Gemeinde, Kanton und Schule verstehen, Berufswahl für Jugendliche und Dolmetschen beim Elterngespräch.",
    canton: "TG",
  },
  {
    slug: "kreuzlingen",
    name: "Kreuzlingen",
    area: "am Bodensee",
    intro:
      "In Kreuzlingen begleite ich Menschen aus vielen Ländern, die sich in Schweizer Abläufen zurechtfinden möchten. Ich helfe bei Briefen und Anträgen, unterstütze Jugendliche bei der Lehrstellensuche und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Kreuzlingen liegt am Bodensee und ist mit der deutschen Stadt Konstanz zusammengewachsen. Als eine der grössten Städte im Thurgau ist Kreuzlingen sehr international. Für viele Familien hier sind Formulare von Gemeinde und Kanton noch ungewohnt – ich erkläre sie verständlich und Schritt für Schritt.",
    faq: {
      q: "Helfen Sie in Kreuzlingen auch bei Fragen zur Aufenthaltsbewilligung?",
      a: "Ich erkläre Ihnen Schreiben des Migrationsamts, helfe beim Zusammenstellen der verlangten Unterlagen und beim Ausfüllen der Formulare. Eine Rechtsberatung biete ich nicht an – dafür verweise ich Sie an eine Fachstelle.",
    },
    description:
      "Kreuzlingen am Bodensee: Hilfe bei Briefen, Anträgen und Unterlagen für das Migrationsamt, Lehrstellensuche für Jugendliche, Dolmetschen auf Arabisch.",
    canton: "TG",
  },
  {
    slug: "weinfelden",
    name: "Weinfelden",
    area: "im Zentrum des Thurgaus",
    intro:
      "Für Familien in Weinfelden biete ich Unterstützung bei Behördenangelegenheiten, Coaching für Jugendliche beim Einstieg in die Berufswelt und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Weinfelden liegt im Thurtal mitten im Kanton Thurgau und ist Hauptort des gleichnamigen Bezirks. Als Bahnknoten ist die Stadt aus allen Richtungen gut erreichbar. Ich unterstütze Menschen aus Weinfelden und Umgebung online oder bei persönlichen Treffen nach Vereinbarung.",
    faq: {
      q: "Mein Kind aus Weinfelden hat noch keine Lehrstelle. Ist es zu spät?",
      a: "Meistens nicht. Auch kurz vor Schulende gibt es oft noch offene Lehrstellen oder Brückenangebote. Wir verschaffen uns gemeinsam einen Überblick und planen die nächsten Bewerbungen.",
    },
    description:
      "Weinfelden TG: Unterstützung bei Behördenangelegenheiten, Hilfe für Jugendliche ohne Lehrstelle mit Brückenangeboten und Dolmetschen auf Arabisch.",
    canton: "TG",
  },
  {
    slug: "amriswil",
    name: "Amriswil",
    area: "im Oberthurgau",
    intro:
      "In Amriswil helfe ich Privatpersonen und Familien bei Briefen, Formularen und Terminen mit Ämtern. Jugendliche begleite ich auf dem Weg in die Lehre, und ich dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Amriswil ist eine der grösseren Städte im Oberthurgau, nur wenige Kilometer vom Bodensee entfernt. In der Stadt leben viele Familien mit Migrationshintergrund. Ich unterstütze Sie online oder persönlich und erkläre Ihnen Abläufe so, dass Sie sie beim nächsten Mal selbst erledigen können.",
    faq: {
      q: "Helfen Sie mir in Amriswil, meine Unterlagen zu ordnen?",
      a: "Ja. Wir sortieren Ihre Briefe und Dokumente gemeinsam, legen eine einfache Ordnung an und notieren, was noch offen ist. So finden Sie wichtige Papiere jederzeit wieder.",
    },
    description:
      "Amriswil im Oberthurgau: Hilfe bei Briefen, Formularen und beim Ordnen von Unterlagen, Begleitung von Jugendlichen in die Lehre, Dolmetschen auf Arabisch.",
    canton: "TG",
  },
  {
    slug: "romanshorn",
    name: "Romanshorn",
    area: "am Bodensee",
    intro:
      "Sie wohnen in Romanshorn und ein Schreiben vom Amt oder von der Versicherung ist unklar? Ich erkläre es Ihnen, helfe Jugendlichen bei Bewerbungen und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Romanshorn liegt am Schweizer Bodenseeufer und ist mit seinem Hafen und der Fähre nach Friedrichshafen ein wichtiger Verkehrsknoten. Für Menschen aus Romanshorn biete ich Gespräche vor allem online an, für Begleitungen vereinbaren wir einen persönlichen Termin.",
    faq: {
      q: "Was kostet die Unterstützung für mich in Romanshorn?",
      a: "Die Kosten hängen vom Umfang ab. Im Anfrageformular sehen Sie die Angebote, und im Erstgespräch besprechen wir, welche Unterstützung Sie brauchen. Bezahlen können Sie per Twint, Überweisung oder auf Rechnung.",
    },
    description:
      "Romanshorn am Bodensee: Unklare Schreiben von Amt und Versicherung erklärt, Bewerbungen für Jugendliche, Dolmetschen auf Arabisch und Aramäisch, meist online.",
    canton: "TG",
  },
  {
    slug: "arbon",
    name: "Arbon",
    area: "am Bodensee",
    intro:
      "In Arbon unterstütze ich Familien und Einzelpersonen bei Behördenbriefen, begleite Jugendliche bei der Berufswahl und dolmetsche bei wichtigen Gesprächen auf Arabisch und Aramäisch.",
    local:
      "Arbon liegt am Bodensee und ist Hauptort des gleichnamigen Thurgauer Bezirks. Die Stadt hat eine lange Industriegeschichte und ist heute Heimat für Menschen aus vielen Nationen. Ich unterstütze Sie in Ihrer Sprache – online oder persönlich nach Vereinbarung.",
    faq: {
      q: "Können Sie in Arbon bei einem Gespräch mit dem Sozialdienst dolmetschen?",
      a: "Ja, nach Absprache. Ich übersetze das Gespräch auf Arabisch oder Aramäisch, damit beide Seiten sich genau verstehen. Vorher besprechen wir kurz, worum es gehen wird.",
    },
    description:
      "Arbon am Bodensee: Unterstützung bei Behördenbriefen, Berufswahl für Jugendliche und Dolmetschen auf Arabisch und Aramäisch, auch beim Sozialdienst.",
    canton: "TG",
  },
  {
    slug: "wil",
    name: "Wil",
    area: "im Kanton St. Gallen",
    intro:
      "Für Menschen in Wil und den umliegenden Gemeinden biete ich Hilfe bei Formularen und Behördenschreiben, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Wil liegt mit seiner Altstadt an der Grenze zum Thurgau und ist Zentrum der gleichnamigen Region im Kanton St. Gallen. Mit dem Zug ist Wil von Winterthur und St. Gallen aus schnell erreichbar. Ich unterstütze Familien aus Wil online oder persönlich nach Absprache.",
    faq: {
      q: "Mein Kind in Wil möchte eine Lehre machen. Wo fangen wir an?",
      a: "Wir starten mit einem Gespräch über Interessen und Stärken. Danach suchen wir passende Berufe, organisieren Schnuppertage und erstellen die Bewerbungsunterlagen – Schritt für Schritt.",
    },
    description:
      "Wil SG: Hilfe bei Formularen und Behördenschreiben, Lehrstellensuche Schritt für Schritt für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "SG",
  },
  {
    slug: "uzwil",
    name: "Uzwil",
    area: "im Untertoggenburg",
    intro:
      "In Uzwil begleite ich Jugendliche bei der Suche nach einer Lehrstelle und helfe Familien bei Schreiben von Gemeinde, Schule und Ämtern. Bei Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Uzwil liegt zwischen Wil und St. Gallen und ist ein bedeutender Industriestandort mit international tätigen Firmen, die auch viele Lehrstellen anbieten. Für Jugendliche aus Uzwil lohnt es sich, früh mit Schnupperlehren zu beginnen. Ich unterstütze Sie online oder persönlich nach Vereinbarung.",
    faq: {
      q: "Helfen Sie Jugendlichen aus Uzwil, eine Schnupperlehre zu finden?",
      a: "Ja. Wir suchen gemeinsam passende Betriebe, schreiben die Anfrage für die Schnupperlehre und bereiten den ersten Kontakt vor. So sammelt Ihr Kind wertvolle Erfahrungen für die spätere Bewerbung.",
    },
    description:
      "Uzwil SG: Begleitung von Jugendlichen bei Schnupperlehre und Lehrstellensuche, Hilfe bei Schreiben von Gemeinde und Schule, Dolmetschen auf Arabisch.",
    canton: "SG",
  },
  {
    slug: "gossau",
    name: "Gossau",
    area: "im St. Galler Fürstenland",
    intro:
      "In Gossau unterstütze ich Privatpersonen und Familien bei Behördenschreiben und Anträgen, begleite Jugendliche bei der Berufswahl und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Gossau liegt im Fürstenland westlich von St. Gallen und ist ein wichtiger Bahn- und Autobahnknoten der Ostschweiz. Ich unterstütze Menschen aus Gossau vor allem online und begleite sie nach Absprache zu Terminen in der Region.",
    faq: {
      q: "Muss ich mich für die Unterstützung in Gossau lange binden?",
      a: "Nein. Sie können mit einem einzelnen Anliegen kommen. Wenn später weitere Fragen auftauchen, melden Sie sich einfach wieder.",
    },
    description:
      "Gossau SG im Fürstenland: Unterstützung bei Behördenschreiben und Anträgen ohne lange Bindung, Berufswahl für Jugendliche und Dolmetschen auf Arabisch.",
    canton: "SG",
  },
  {
    slug: "st-gallen",
    name: "St. Gallen",
    area: "in der Ostschweiz",
    intro:
      "In St. Gallen biete ich Menschen mit Migrationshintergrund Unterstützung bei Behördenangelegenheiten, Coaching für Jugendliche auf dem Weg in Lehre und Beruf und Sprachmittlung auf Arabisch und Aramäisch.",
    local:
      "St. Gallen ist die Hauptstadt des gleichnamigen Kantons und das Zentrum der Ostschweiz, bekannt für den Stiftsbezirk mit der Stiftsbibliothek. Viele kantonale Ämter haben hier ihren Sitz. Familien aus St. Gallen unterstütze ich online und bei Begleitungen nach Vereinbarung auch vor Ort.",
    faq: {
      q: "Ist eine Zusammenarbeit von St. Gallen aus überhaupt sinnvoll?",
      a: "Ja. Den grössten Teil der Arbeit – Schreiben erklären, Formulare ausfüllen, Bewerbungen vorbereiten – erledigen wir problemlos online. Für Termine, bei denen ich dolmetschen soll, planen wir die Anreise im Voraus.",
    },
    description:
      "St. Gallen: Unterstützung bei Behördenangelegenheiten online und vor Ort, Coaching für Jugendliche in Lehre und Beruf, Dolmetschen auf Arabisch und Aramäisch.",
    canton: "SG",
  },
  {
    slug: "flawil",
    name: "Flawil",
    area: "zwischen Gossau und Uzwil",
    intro:
      "Für Familien in Flawil biete ich Unterstützung bei Briefen von Gemeinde, Schule und Versicherungen, Begleitung für Jugendliche bei der Lehrstellensuche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Flawil liegt an der Bahnlinie zwischen St. Gallen und Wil und ist eine lebendige Gemeinde mit eigenem Gewerbe und Industrie. Ich unterstütze Menschen aus Flawil online oder bei einem persönlichen Treffen und erkläre Ihnen alles in Ruhe.",
    faq: {
      q: "Können wir das Gespräch aus Flawil auch am Abend führen?",
      a: "Sagen Sie mir im Anfrageformular, wann Sie Zeit haben. Ich versuche, einen Termin zu finden, der zu Ihrem Arbeits- oder Schulalltag passt.",
    },
    description:
      "Flawil SG: Hilfe bei Briefen von Gemeinde, Schule und Versicherungen, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch, Termine nach Absprache.",
    canton: "SG",
  },
  {
    slug: "uznach",
    name: "Uznach",
    area: "in der Linthebene",
    intro:
      "In Uznach und im Linthgebiet helfe ich Ihnen bei Behördenschreiben und Formularen, begleite Jugendliche bei der Berufsplanung und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Uznach liegt in der Linthebene zwischen Rapperswil-Jona und dem Walensee und ist ein regionales Zentrum im Linthgebiet. Mit der Bahn ist der Ort gut angebunden. Ich unterstütze Menschen aus Uznach und den Nachbargemeinden online oder nach Absprache persönlich.",
    faq: {
      q: "Unterstützen Sie auch Menschen in den Gemeinden rund um Uznach?",
      a: "Ja, zum Beispiel in Kaltbrunn, Schmerikon oder Benken. Die meisten Anliegen klären wir online, für Begleitungen vereinbaren wir einen Termin vor Ort.",
    },
    description:
      "Uznach und Linthgebiet: Hilfe bei Behördenschreiben und Formularen, Berufsplanung für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "SG",
  },
  {
    slug: "wattwil",
    name: "Wattwil",
    area: "im Toggenburg",
    intro:
      "Im Toggenburg rund um Wattwil unterstütze ich Familien bei administrativen Aufgaben, begleite Jugendliche in die Berufswelt und dolmetsche auf Arabisch und Aramäisch – meist online.",
    local:
      "Wattwil liegt an der Thur und ist das Zentrum des Toggenburgs, mit Kantonsschule und vielen Einkaufsmöglichkeiten für die ganze Region. Weil die Wege ins Mittelland länger sind, finden die meisten Gespräche online statt. Für Begleitungen planen wir den Termin gemeinsam.",
    faq: {
      q: "Begleiten Sie Jugendliche aus Wattwil auch bei der Entscheidung für die Kantonsschule?",
      a: "Ja. Wir vergleichen den Weg über die Kantonsschule mit dem Weg über eine Lehre mit Berufsmaturität. Ihr Kind soll den Weg wählen, der zu ihm passt.",
    },
    description:
      "Wattwil im Toggenburg: Unterstützung bei administrativen Aufgaben, Begleitung von Jugendlichen zwischen Kantonsschule und Lehre, Dolmetschen auf Arabisch.",
    canton: "SG",
  },
  {
    slug: "lichtensteig",
    name: "Lichtensteig",
    area: "im Toggenburg",
    intro:
      "Auch im kleinen Städtchen Lichtensteig gibt es Briefe, Formulare und Fragen zur Ausbildung, bei denen Unterstützung hilft. Ich erkläre, begleite und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Lichtensteig ist eines der kleinsten Städtchen der Schweiz und liegt mit seiner historischen Altstadt direkt neben Wattwil im Toggenburg. Ich unterstütze Menschen aus Lichtensteig online – einfach von zu Hause aus – und nach Absprache auch persönlich.",
    faq: {
      q: "Wie läuft ein Online-Gespräch aus Lichtensteig ab?",
      a: "Sie erhalten von mir einen Link zu Google Meet. Zur vereinbarten Zeit klicken Sie darauf – mit Computer, Tablet oder Smartphone. Ihre Unterlagen können Sie mir vorher senden.",
    },
    description:
      "Lichtensteig im Toggenburg: Unterstützung bei Briefen, Formularen und Ausbildungsfragen per Online-Gespräch, Dolmetschen auf Arabisch und Aramäisch.",
    canton: "SG",
  },
  {
    slug: "einsiedeln",
    name: "Einsiedeln",
    area: "im Kanton Schwyz",
    intro:
      "Für Menschen in Einsiedeln biete ich Unterstützung bei Behördenbriefen und Anträgen, Coaching für Jugendliche bei der Lehrstellensuche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Einsiedeln ist weit über die Schweiz hinaus für sein Benediktinerkloster bekannt und liegt am Sihlsee im Kanton Schwyz. Die Gemeinde ist flächenmässig gross und hat viele Ortsteile. Ich unterstütze Sie online und nach Absprache auch bei Terminen vor Ort.",
    faq: {
      q: "Kennen Sie die Abläufe im Kanton Schwyz?",
      a: "Die Schweizer Behördenabläufe sind sich in vielen Kantonen ähnlich. Was im Kanton Schwyz anders ist, schauen wir gemeinsam anhand Ihrer Unterlagen nach – so bleiben Sie auf der sicheren Seite.",
    },
    description:
      "Einsiedeln SZ: Unterstützung bei Behördenbriefen und Anträgen im Kanton Schwyz, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "SZ",
  },
  {
    slug: "pfaeffikon-sz",
    name: "Pfäffikon (SZ)",
    area: "am oberen Zürichsee",
    intro:
      "In Pfäffikon SZ unterstütze ich Privatpersonen und Familien bei Schreiben von Bezirk, Gemeinde und Versicherungen. Jugendliche begleite ich in die Lehre, und ich dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Pfäffikon liegt am oberen Zürichsee im Bezirk Höfe und ist über den Seedamm direkt mit Rapperswil verbunden. Der Ort gehört zur Gemeinde Freienbach. Menschen aus Pfäffikon unterstütze ich online oder persönlich nach Vereinbarung.",
    faq: {
      q: "Ich arbeite in Zürich und wohne in Pfäffikon SZ. Wo bin ich steuerpflichtig?",
      a: "In der Regel am Wohnort, also im Kanton Schwyz. Ich helfe Ihnen, die Schreiben des Steueramts zu verstehen und die Unterlagen für die Steuererklärung zu ordnen. Eine Steuerberatung biete ich nicht an.",
    },
    description:
      "Pfäffikon SZ am Zürichsee: Hilfe bei Schreiben von Bezirk, Gemeinde, Steueramt und Versicherungen, Jugendcoaching und Dolmetschen auf Arabisch.",
    canton: "SZ",
  },
  {
    slug: "freienbach",
    name: "Freienbach",
    area: "im Bezirk Höfe",
    intro:
      "Für Menschen in Freienbach, Wilen und Bäch biete ich verständliche Hilfe bei Behördenangelegenheiten, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Die Gemeinde Freienbach umfasst die Dörfer Freienbach, Pfäffikon, Wilen und Bäch am oberen Zürichsee. Auch die Insel Ufenau gehört dazu. Ich unterstütze Familien aus der ganzen Gemeinde online oder persönlich, je nachdem, was für Sie einfacher ist.",
    faq: {
      q: "Helfen Sie in Freienbach auch bei Anträgen für Prämienverbilligung?",
      a: "Ja. Ich erkläre Ihnen, welche Unterlagen nötig sind, und helfe beim Ausfüllen des Antrags. Ob Sie Anspruch haben, entscheidet die zuständige Stelle.",
    },
    description:
      "Freienbach, Wilen und Bäch: Hilfe bei Behördenangelegenheiten und Anträgen wie der Prämienverbilligung, Jugendcoaching und Dolmetschen auf Arabisch.",
    canton: "SZ",
  },
  {
    slug: "schwyz",
    name: "Schwyz",
    area: "im Kantonshauptort Schwyz",
    intro:
      "In Schwyz helfe ich Ihnen, Schreiben von Kanton und Gemeinde zu verstehen und richtig zu beantworten. Jugendliche begleite ich bei der Berufswahl, und bei Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Schwyz ist Hauptort des gleichnamigen Kantons und liegt am Fuss der beiden Mythen. Hier werden im Bundesbriefmuseum wichtige Dokumente zur Geschichte der Schweiz aufbewahrt. Viele kantonale Stellen sind in Schwyz angesiedelt. Ich unterstütze Sie online und nach Absprache vor Ort.",
    faq: {
      q: "Können Sie mir in Schwyz helfen, auf einen Brief zu antworten?",
      a: "Ja. Wir besprechen, was im Brief verlangt wird, und formulieren gemeinsam eine klare Antwort. Sie unterschreiben und senden sie selbst – so behalten Sie die Kontrolle.",
    },
    description:
      "Schwyz: Schreiben von Kanton und Gemeinde verstehen und gemeinsam beantworten, Berufswahl für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "SZ",
  },
  {
    slug: "kuessnacht-am-rigi",
    name: "Küssnacht am Rigi",
    area: "am Vierwaldstättersee",
    intro:
      "In Küssnacht am Rigi unterstütze ich Familien und Einzelpersonen bei Behördenangelegenheiten, begleite Jugendliche bei der Lehrstellensuche und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Küssnacht liegt am nördlichen Arm des Vierwaldstättersees zwischen Rigi und Luzern und bildet einen eigenen Bezirk im Kanton Schwyz. Bekannt ist der Ort durch die Hohle Gasse aus der Tell-Sage. Nicht zu verwechseln mit Küsnacht am Zürichsee – für beide Orte biete ich meine Unterstützung an.",
    faq: {
      q: "Viele meiner Termine sind in Luzern, ich wohne aber in Küssnacht. Ist das ein Problem?",
      a: "Nein. Ich helfe Ihnen bei Schreiben aus beiden Kantonen. Wichtig ist nur, dass wir wissen, welche Stelle zuständig ist – das klären wir gemeinsam anhand Ihrer Unterlagen.",
    },
    description:
      "Küssnacht am Rigi SZ: Unterstützung bei Behördenangelegenheiten aus Schwyz und Luzern, Lehrstellensuche für Jugendliche, Dolmetschen auf Arabisch.",
    canton: "SZ",
  },
  {
    slug: "baar",
    name: "Baar",
    area: "im Kanton Zug",
    intro:
      "Für Menschen in Baar biete ich Unterstützung bei Briefen von Gemeinde, Kanton und Versicherungen, Coaching für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Baar grenzt direkt an die Stadt Zug und ist eine der grössten Gemeinden im Kanton. Viele internationale Unternehmen haben hier ihren Sitz, entsprechend vielfältig ist die Bevölkerung. Ich unterstütze Familien aus Baar online oder bei persönlichen Treffen nach Vereinbarung.",
    faq: {
      q: "Wir sind als Familie neu nach Baar gezogen. Wie können Sie helfen?",
      a: "Ich erkläre Ihnen die wichtigsten Abläufe rund um Gemeinde, Schule und Krankenkasse und helfe bei den ersten Formularen. Auf Wunsch begleite ich Sie zu Gesprächen und dolmetsche auf Arabisch oder Aramäisch.",
    },
    description:
      "Baar ZG: Hilfe für neu zugezogene Familien bei Gemeinde, Schule und Krankenkasse, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "ZG",
  },
  {
    slug: "cham",
    name: "Cham",
    area: "am Zugersee",
    intro:
      "In Cham helfe ich Ihnen, Schreiben von Ämtern und Versicherungen zu verstehen und fristgerecht zu erledigen. Jugendliche begleite ich bei der Berufswahl, und ich dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Cham liegt am Nordufer des Zugersees, wo die Lorze aus dem See fliesst. Die Gemeinde ist in den letzten Jahren stark gewachsen, viele Familien sind neu hierhergezogen. Ich unterstütze Menschen aus Cham online oder persönlich und nehme mir Zeit für jede Frage.",
    faq: {
      q: "Können Sie mir in Cham helfen, mich bei der Gemeinde anzumelden?",
      a: "Ja. Ich erkläre Ihnen, welche Unterlagen Sie für die Anmeldung brauchen, und helfe beim Ausfüllen der Formulare. Auf Wunsch begleite ich Sie zum Termin.",
    },
    description:
      "Cham am Zugersee: Schreiben von Ämtern verstehen, Hilfe bei der Anmeldung in der Gemeinde, Berufswahl für Jugendliche und Dolmetschen auf Arabisch.",
    canton: "ZG",
  },
  {
    slug: "steinhausen",
    name: "Steinhausen",
    area: "im Kanton Zug",
    intro:
      "Für Familien in Steinhausen biete ich Hilfe bei Behördenbriefen und Anträgen, Begleitung für Jugendliche auf dem Weg in die Lehre und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Steinhausen liegt zwischen Zug, Baar und Cham und ist eine kompakte Gemeinde mit kurzen Wegen. Mit der S-Bahn ist Zug in wenigen Minuten erreichbar. Ich unterstütze Menschen aus Steinhausen online oder bei einem persönlichen Treffen nach Absprache.",
    faq: {
      q: "Mein Kind braucht Hilfe beim Lebenslauf. Bieten Sie das in Steinhausen an?",
      a: "Ja. Wir gestalten den Lebenslauf gemeinsam übersichtlich und vollständig – mit Foto, Schulbildung, Schnupperlehren und Hobbys. Danach folgt das passende Motivationsschreiben.",
    },
    description:
      "Steinhausen ZG: Hilfe bei Behördenbriefen und Anträgen, Lebenslauf und Bewerbung für Jugendliche auf dem Weg in die Lehre, Dolmetschen auf Arabisch.",
    canton: "ZG",
  },
  {
    slug: "luzern",
    name: "Luzern",
    area: "in der Zentralschweiz",
    intro:
      "In Luzern unterstütze ich Menschen mit Migrationshintergrund bei Behördenangelegenheiten, begleite Jugendliche bei der beruflichen Zukunftsplanung und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Luzern ist die Hauptstadt des gleichnamigen Kantons und das Zentrum der Zentralschweiz, bekannt für die Kapellbrücke und den Vierwaldstättersee. Viele kantonale Ämter haben hier ihren Sitz. Familien aus Luzern unterstütze ich online und nach Vereinbarung auch bei Terminen vor Ort.",
    faq: {
      q: "Ich wohne in Luzern. Wie läuft die Zusammenarbeit über die Distanz?",
      a: "Sie senden mir Ihre Unterlagen, und wir besprechen sie über Google Meet. Briefe erklären, Formulare ausfüllen und Bewerbungen vorbereiten klappt so sehr gut. Begleitungen vor Ort planen wir im Voraus.",
    },
    description:
      "Luzern: Unterstützung bei Behördenangelegenheiten online und vor Ort, berufliche Zukunftsplanung für Jugendliche und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "LU",
  },
  {
    slug: "emmen",
    name: "Emmen",
    area: "bei Luzern",
    intro:
      "In Emmen und Emmenbrücke begleite ich Familien aus vielen Herkunftsländern im Alltag mit Ämtern, Schule und Versicherungen. Jugendlichen helfe ich bei der Lehrstellensuche, und ich dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Emmen grenzt nördlich an die Stadt Luzern und ist eine der grössten Gemeinden des Kantons. Mit Emmenbrücke und weiteren Ortsteilen ist sie sehr vielfältig. Gerade für Familien, die neu im Kanton Luzern sind, erkläre ich die wichtigsten Abläufe verständlich und in ihrer Sprache.",
    faq: {
      q: "Helfen Sie Familien in Emmen bei Anmeldungen für Kita oder Schule?",
      a: "Ja. Ich erkläre Ihnen die Anmeldeformulare, helfe beim Ausfüllen und beim Zusammenstellen der Unterlagen. Bei Gesprächen mit Schule oder Kita dolmetsche ich auf Wunsch.",
    },
    description:
      "Emmen und Emmenbrücke: Hilfe für Familien bei Ämtern, Kita- und Schulanmeldungen, Lehrstellensuche für Jugendliche und Dolmetschen auf Arabisch.",
    canton: "LU",
  },
  {
    slug: "kriens",
    name: "Kriens",
    area: "am Fuss des Pilatus",
    intro:
      "Für Menschen in Kriens biete ich Unterstützung bei Briefen, Formularen und Anträgen, Coaching für Jugendliche bei Berufswahl und Bewerbung und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Kriens liegt am Fuss des Pilatus und grenzt direkt an die Stadt Luzern. Die Stadt ist in den letzten Jahren stark gewachsen. Ich unterstütze Familien aus Kriens online oder bei persönlichen Treffen nach Vereinbarung – mit Geduld und klaren Erklärungen.",
    faq: {
      q: "Ich habe in Kriens eine Mahnung erhalten. Was soll ich tun?",
      a: "Zuerst schauen wir gemeinsam, worum es geht und ob die Forderung stimmt. Danach überlegen wir die nächsten Schritte, zum Beispiel eine Zahlung oder eine Rückfrage. Eine Schuldenberatung oder Rechtsberatung biete ich nicht an.",
    },
    description:
      "Kriens LU: Hilfe bei Briefen, Mahnungen, Formularen und Anträgen, Coaching für Jugendliche bei Berufswahl und Bewerbung, Dolmetschen auf Arabisch.",
    canton: "LU",
  },
  {
    slug: "ebikon",
    name: "Ebikon",
    area: "im Rontal",
    intro:
      "In Ebikon helfe ich Familien bei Schreiben von Gemeinde, Schule und Ämtern und begleite Jugendliche bei der Suche nach einer Lehrstelle. Bei wichtigen Gesprächen dolmetsche ich auf Arabisch und Aramäisch.",
    local:
      "Ebikon liegt im Rontal gleich östlich von Luzern und ist durch die Mall of Switzerland weit herum bekannt. Viele Betriebe in der Region bilden Lernende aus. Ich unterstütze Menschen aus Ebikon online oder persönlich nach Absprache.",
    faq: {
      q: "Helfen Sie Jugendlichen aus Ebikon, Lehrstellen im Detailhandel zu finden?",
      a: "Ja. Wir suchen offene Lehrstellen, zum Beispiel im Detailhandel oder in anderen Berufen, und bereiten die Bewerbungen vor. Auch das Vorstellungsgespräch üben wir gemeinsam.",
    },
    description:
      "Ebikon im Rontal: Hilfe bei Schreiben von Gemeinde und Schule, Lehrstellensuche für Jugendliche etwa im Detailhandel und Dolmetschen auf Arabisch.",
    canton: "LU",
  },
  {
    slug: "basel",
    name: "Basel",
    area: "am Rheinknie",
    intro:
      "In Basel unterstütze ich Privatpersonen und Familien bei Behördenbriefen und Anträgen, begleite Jugendliche in Ausbildung und Beruf und dolmetsche auf Arabisch und Aramäisch.",
    local:
      "Basel liegt am Rheinknie im Dreiländereck zwischen der Schweiz, Deutschland und Frankreich. Der Kanton Basel-Stadt hat eigene Ämter und Abläufe, die für neu Zugezogene oft ungewohnt sind. Ich unterstütze Sie hauptsächlich online und begleite Sie bei wichtigen Terminen nach Absprache.",
    faq: {
      q: "Ist der Kanton Basel-Stadt anders organisiert als andere Kantone?",
      a: "Ja, in Basel-Stadt übernimmt der Kanton viele Aufgaben, die anderswo bei der Gemeinde liegen. Ich helfe Ihnen herauszufinden, welche Stelle für Ihr Anliegen zuständig ist.",
    },
    description:
      "Basel: Unterstützung bei Behördenbriefen und Anträgen in Basel-Stadt, zuständige Stellen finden, Jugendcoaching und Dolmetschen auf Arabisch und Aramäisch.",
    canton: "BS",
  },
  {
    slug: "liestal",
    name: "Liestal",
    area: "im Kantonshauptort von Basel-Landschaft",
    intro:
      "Für Menschen in Liestal und im Baselbiet biete ich Hilfe bei Behördenangelegenheiten, Coaching für Jugendliche beim Berufseinstieg und Dolmetschen auf Arabisch und Aramäisch.",
    local:
      "Liestal ist Hauptort des Kantons Basel-Landschaft und liegt im Ergolztal südöstlich von Basel. Viele kantonale Verwaltungsstellen sind hier angesiedelt. Ich unterstütze Familien aus Liestal und Umgebung vor allem online und nach Vereinbarung auch persönlich.",
    faq: {
      q: "Können Sie mich aus Liestal zu einem Termin bei der kantonalen Verwaltung begleiten?",
      a: "Ja, nach Absprache. Wir bereiten den Termin gemeinsam vor, damit Sie alle nötigen Unterlagen dabeihaben. Vor Ort dolmetsche ich auf Arabisch oder Aramäisch.",
    },
    description:
      "Liestal und Baselbiet: Hilfe bei Behördenangelegenheiten, Begleitung zu Terminen bei der kantonalen Verwaltung, Jugendcoaching und Dolmetschen auf Arabisch.",
    canton: "BL",
  },
];

/** Regions for grouping the city lists (footer menu, "Weitere Standorte"), in display order. */
/** `key` selects the translated region name (messages: Regions.<key>). */
export const regions: { key: string; name: string; cantons: string[] }[] = [
  { key: "ZH", name: "Kanton Zürich", cantons: ["ZH"] },
  { key: "AG", name: "Kanton Aargau", cantons: ["AG"] },
  { key: "CENTRAL", name: "Zentralschweiz", cantons: ["ZG", "SZ", "LU"] },
  { key: "EAST", name: "Ostschweiz", cantons: ["SH", "TG", "SG"] },
  { key: "BASEL", name: "Region Basel", cantons: ["BS", "BL"] },
];

/** Cities of a region, sorted alphabetically. */
export const citiesInRegion = (region: { cantons: string[] }) =>
  cities.filter((c) => region.cantons.includes(c.canton)).sort((a, b) => a.name.localeCompare(b.name, "de"));

export const regionOf = (city: City) => regions.find((r) => r.cantons.includes(city.canton))!;

export function findCity(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

export const cityHref = (c: City) => `/${c.slug}`;
