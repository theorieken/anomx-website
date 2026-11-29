import Link from "next/link";
import { Experience } from "@/components/experience";
import { legalContact } from "@/lib/legal-contact";

export default function PrivacyPage() {
  return (
    <Experience className="legal-page">
      <section className="section legal-section">
        <article className="legal-document">
          <h1>Privacy notice</h1>
          <p>Last updated: 29 November 2026. <Link href="/datenschutzerklaerung/">Deutsche Fassung</Link></p>
          <h2>Who operates Anomx?</h2>
          <p>{legalContact.name}, Anomx<br />{legalContact.street}<br />{legalContact.city}, Germany<br />
            <a href={`mailto:${legalContact.email}`}>{legalContact.email}</a></p>
          <p>This notice covers anomx.io, enquiries sent to us and our public demo at demo.anomx.io. Anomx is also a client for self-hosted servers. When you connect the app to your organization’s server, that operator determines why your data is processed, who may access it, which integrations are enabled and how long it is retained. Consult that operator’s privacy notice as well.</p>
          <h2>Website and enquiries</h2>
          <p>Website requests involve connection information such as your IP address, request time and address, browser and operating system. The website is hosted by ALL-INKL.COM in Germany. We process this information to deliver, troubleshoot and protect the website, based on our legitimate interests under Article 6(1)(f) GDPR.</p>
          <p>Contact and early-access forms send your name, email address, optional organization and message or use case to us by email. We use these details to respond to your request: Article 6(1)(b) GDPR for steps towards a requested service, or our legitimate interest in responding under Article 6(1)(f). Please do not submit confidential research data. Abuse prevention uses protected values derived from IP addresses and counters with 15-minute or one-hour windows; expired entries are cleared during subsequent submissions.</p>
          <h2>Information stored on your device</h2>
          <p>The website stores your selected language and appearance locally. The app also remembers your chosen server, session and interface preferences. A session remains valid until you sign out or the server revokes it. Declining the app-download prompt is remembered on that device; “Later” postpones it until the next day. You can remove local settings through your browser’s storage controls or by resetting the app. These settings support the functions you choose. We do not use advertising trackers.</p>
          <h2>The app and your selected server</h2>
          <p>The app sends sign-in information and the content you request or create to the server you select. This may include account details, files, messages, research pages, search requests, and information about systems, channels, jobs and events. The server may record access and changes for operation and traceability. The app does not automatically forward this content to a central Anomx service.</p>
          <p>AI providers and other integrations are configured by the server operator, or on your device for local execution. Requests may be sent to the providers selected there. Local agents can synchronize conversations to your selected Anomx server. Recipients, legal bases and retention depend on that configuration.</p>
          <h2>Public review demo</h2>
          <p>Our demo runs on Amazon Web Services in Frankfurt, Germany, using synthetic example data. It stores account details, sign-in sessions, uploaded content and changes needed to provide and secure the requested demo access, under Article 6(1)(b) and our security interests under Article 6(1)(f) GDPR. Do not place confidential or production data in the demo. Shared demo accounts are unsuitable for private content.</p>
          <h2>Optional notifications and updates</h2>
          <p>You can disable notifications in device or browser settings. For Apple push notifications, your selected server links a device token to your signed-in session. Apple receives a generic alert and technical information identifying the destination server, user and view to open. Research content is not included in the push text. Signing out removes that session’s registration. Notifications are activated at your request; where consent is required, you can withdraw it for future processing under Article 6(1)(a) GDPR.</p>
          <p>The desktop app can check anomx.io for updates matching your operating system and processor architecture. Downloads involve the necessary connection information. An update is installed only after you choose it.</p>
          <h2>Recipients and international processing</h2>
          <p>Hosting and email providers process information needed to run our website, communications and demo. Apple participates in delivering enabled Apple push notifications, which may involve processing outside the EU. For self-hosted servers, recipients depend on the operator and configured integrations. Anomx does not sell personal information or share it for advertising.</p>
          <h2>Retention and your choices</h2>
          <p>We retain enquiries for the time needed to handle them and any resulting relationship, subject to legal retention duties. Operational and security records are needed only for their respective purposes. Demo content may be deleted when the demo is reset. Contact us to request access to or deletion of your demo account and data. Your organization’s operator is responsible for data held on its server.</p>
          <p>Subject to applicable conditions, GDPR provides rights of access, correction, deletion, restriction and portability. You may object to processing based on legitimate interests for reasons relating to your situation, and withdraw consent for future processing. Contact the relevant operator using the details above. You can also complain to a data protection authority, including the authority where you live or the Hamburg Commissioner for Data Protection and Freedom of Information.</p>
          <Link className="legal-back-link" href="/">Back home</Link>
        </article>
      </section>
    </Experience>
  );
}
