import Link from "next/link";
import { Experience } from "@/components/experience";
import { legalContact } from "@/lib/legal-contact";

export default function DatenschutzerklaerungPage() {
  return (
    <Experience className="legal-page">

      <section className="section legal-section">
        <article className="legal-document">
          <h1>Datenschutzerklärung</h1>
          <p>
            Stand: 29. November 2026. <Link href="/privacy/">English privacy notice</Link>
          </p>

          <h2>Verantwortlicher</h2>
          <p>
            {legalContact.name}
            <br />
            Anomx
            <br />
            {legalContact.street}
            <br />
            {legalContact.city}, {legalContact.country}
            <br />
            E-Mail: <a href={`mailto:${legalContact.email}`}>{legalContact.email}</a>
          </p>

          <h2>Geltungsbereich</h2>
          <p>Diese Hinweise betreffen anomx.io, unsere Kontakt- und Early-Access-Anfragen sowie die öffentliche Demo unter demo.anomx.io. Wenn Sie die Anomx-App mit einem selbst betriebenen Server Ihrer Organisation verbinden, bestimmt dessen Betreiber die Zwecke, Zugriffsrechte, Integrationen und Aufbewahrung der dort verarbeiteten Daten. Bitte beachten Sie zusätzlich dessen Datenschutzhinweise.</p>
          <h2>Website und Kontakt</h2>
          <p>Beim Abruf der Website werden technisch erforderliche Verbindungsdaten verarbeitet, insbesondere IP-Adresse, Zeitpunkt, angeforderte Adresse und Angaben zu Browser und Betriebssystem. Unser Webhosting erfolgt bei ALL-INKL.COM in Deutschland. Die Verarbeitung dient der Auslieferung, Fehleranalyse und Absicherung der Website auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO.</p>
          <p>Bei Kontakt- und Early-Access-Anfragen verarbeiten wir Ihre angegebenen Namen, E-Mail-Adresse, optionalen Organisationsangaben und Nachricht bzw. Anwendungsfall. Die Anfrage wird per E-Mail an uns übermittelt. Wir verwenden diese Angaben zur Bearbeitung und Beantwortung Ihrer Anfrage, nach Art. 6 Abs. 1 lit. b DSGVO bei vorvertraglichen Anfragen, ansonsten auf Grundlage unseres berechtigten Interesses an der Kommunikation nach lit. f. Geben Sie bitte keine vertraulichen Forschungsdaten in das Formular ein.</p>
          <p>Zum Schutz vor automatisierten Einsendungen verwenden wir begrenzte Zähler mit einem geschützten, aus der IP-Adresse abgeleiteten Prüfwert. Die Zählfenster betragen 15 Minuten bzw. eine Stunde; abgelaufene Einträge werden bei weiteren Einsendungen bereinigt.</p>
          <h2>Lokale Einstellungen</h2>
          <p>Die Website speichert Ihre gewählte Sprache und Darstellung lokal im Browser. In der Anomx-Anwendung werden außerdem Serveradresse, Sitzung und Oberflächeneinstellungen auf Ihrem Gerät gespeichert. Eine Sitzung bleibt bis zur Abmeldung oder zum Widerruf durch den Server gültig. Ein abgelehnter App-Download-Hinweis wird für dieses Gerät gespeichert; „Später“ verschiebt ihn auf den folgenden Tag. Lokale Einstellungen lassen sich über die Speicherverwaltung Ihres Browsers bzw. durch Zurücksetzen der App entfernen. Diese Speicherung unterstützt die von Ihnen gewählten Funktionen. Wir verwenden keine Werbetracker.</p>
          <h2>Anomx-App und selbst betriebene Server</h2>
          <p>Die App überträgt Anmeldedaten und die von Ihnen angeforderten oder erstellten Inhalte an den ausgewählten Server. Dazu können Kontodaten, Dateien, Nachrichten, Forschungsseiten, Suchanfragen und Daten zu Systemen, Kanälen, Jobs und Ereignissen gehören. Der Server kann Zugriffe und Änderungen für Betrieb und Nachvollziehbarkeit protokollieren. Die App leitet diese Inhalte nicht automatisch an einen zentralen Anomx-Dienst weiter.</p>
          <p>KI-Dienste und weitere Integrationen werden vom jeweiligen Serverbetreiber bzw. bei lokaler Ausführung auf Ihrem Gerät konfiguriert. Anfragen können an die dabei ausgewählten Anbieter übertragen werden. Lokale Agenten können Gesprächsverläufe mit Ihrem gewählten Anomx-Server synchronisieren. Anbieter, Rechtsgrundlagen und Speicherfristen hängen von dieser Konfiguration ab.</p>
          <h2>Öffentliche Demo</h2>
          <p>Die Demo läuft bei Amazon Web Services in Frankfurt, Deutschland, und enthält synthetische Beispieldaten. Kontodaten, Anmeldesitzungen, hochgeladene Inhalte und Änderungen werden dort gespeichert, soweit sie für die Nutzung und den sicheren Betrieb erforderlich sind. Die Verarbeitung erfolgt zur Bereitstellung des angefragten Demo-Zugangs nach Art. 6 Abs. 1 lit. b DSGVO und zur Absicherung nach lit. f. Verwenden Sie in der Demo keine vertraulichen oder produktiven Daten. Geteilte Demo-Zugänge eignen sich nicht für private Inhalte.</p>
          <h2>Benachrichtigungen und Updates</h2>
          <p>Benachrichtigungen sind optional und können in den Geräte- oder Browsereinstellungen deaktiviert werden. Für Apple-Push-Benachrichtigungen wird ein Gerätetoken mit Ihrer angemeldeten Sitzung auf dem ausgewählten Server verknüpft. Apple erhält einen allgemeinen Hinweis sowie technische Angaben zum Zielserver, Benutzer und zur aufzurufenden Ansicht. Forschungsinhalte stehen nicht im Push-Text. Bei der Abmeldung wird die Registrierung dieser Sitzung entfernt. Die Aktivierung erfolgt auf Ihren Wunsch; soweit eine Einwilligung erforderlich ist, können Sie diese jederzeit für die Zukunft widerrufen (Art. 6 Abs. 1 lit. a DSGVO).</p>
          <p>Die Desktop-App kann anomx.io auf Updates für Ihr Betriebssystem und Ihre Prozessorarchitektur prüfen. Dabei fallen die für den Download erforderlichen Verbindungsdaten an. Ein Update wird erst nach Ihrer Auswahl installiert.</p>
          <h2>Empfänger und Übermittlungen</h2>
          <p>Hosting- und E-Mail-Dienstleister erhalten Daten soweit erforderlich, um Website, Kommunikation und Demo zu betreiben. Apple ist an der Zustellung aktivierter Apple-Push-Nachrichten beteiligt; dabei ist eine Verarbeitung außerhalb der EU möglich. Bei selbst betriebenen Servern richtet sich die Empfängerauswahl nach dem Betreiber und den eingerichteten Integrationen. Es erfolgt keine Weitergabe für Werbung oder ein Verkauf persönlicher Daten durch Anomx.</p>
          <h2>Aufbewahrung und Rechte</h2>
          <p>Wir bewahren Anfragen so lange auf, wie es für deren Bearbeitung und die daraus entstehende Zusammenarbeit erforderlich ist. Gesetzliche Aufbewahrungspflichten bleiben vorbehalten. Betriebs- und Sicherheitsdaten werden nur so lange benötigt, wie ihr jeweiliger Zweck besteht. Demo-Inhalte können beim Zurücksetzen der Demo gelöscht werden. Kontolöschung oder Auskunft können Sie über die oben genannte Adresse anfragen. Für Daten auf einem Organisationsserver ist dessen Betreiber zuständig.</p>
          <p>Unter den gesetzlichen Voraussetzungen haben Sie Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Sie können einer Verarbeitung auf Grundlage berechtigter Interessen aus Gründen Ihrer besonderen Situation widersprechen. Eine Einwilligung können Sie mit Wirkung für die Zukunft widerrufen. Wenden Sie sich dazu an den oben genannten Kontakt bzw. den Betreiber Ihres Anomx-Servers. Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere bei der Behörde Ihres Wohnorts oder beim Hamburgischen Beauftragten für Datenschutz und Informationsfreiheit.</p>

          <Link className="legal-back-link" href="/">
            Back home
          </Link>
        </article>

      </section>
    </Experience>
  );
}
