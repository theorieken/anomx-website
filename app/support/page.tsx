import type { Metadata } from "next";
import Link from "next/link";
import { Experience } from "@/components/experience";
import { legalContact } from "@/lib/legal-contact";

export const metadata: Metadata = {
  title: "App Support | Anomx",
  description: "Connect the Anomx app to your organization's self-hosted server and get help."
};

export default function SupportPage() {
  return (
    <Experience className="legal-page">
      <section className="section legal-section">
        <article className="legal-document">
          <h1>Anomx App Support</h1>
          <p>Anomx is a free client for your organization’s self-hosted Anomx platform. You need a server address and an account provided by your administrator.</p>
          <h2>Connect to your server</h2>
          <p>Open the app, enter your server’s HTTPS domain and sign in. Include the port if your administrator provides one. If the server is on a private network, connect to that network or its VPN first.</p>
          <h2>Connection and sign-in help</h2>
          <p>Check that the same server address opens in your browser. Ask your administrator about account access, password resets, network requirements and the server’s HTTPS certificate. To use a different server, sign out and choose Change server.</p>
          <h2>App updates</h2>
          <p>Install iPhone and iPad updates through the App Store. Supported desktop builds offer Update and restart when a newer signed version is available. Your operating system may ask you to authorize installation.</p>
          <h2>Contact</h2>
          <p>For help with the app, contact <a href={`mailto:${legalContact.email}`}>{legalContact.email}</a>. Include your operating system, app version and a description of the issue. Keep passwords, API keys and private research data out of your message.</p>
          <p>Your organization operates its own server and manages the data stored there. Contact its administrator for server configuration, data access or deletion requests.</p>
          <Link className="legal-back-link" href="/">Back home</Link>
        </article>
      </section>
    </Experience>
  );
}
