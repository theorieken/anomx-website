import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./experience.css";
import "./expanded-experience.css";
import "./scroll-experience.css";
import "./platform-polish.css";
import "./xfel-map.css";

const themeScript = `
  (() => {
    const storageKey = "anomx-theme-preference";
    const languageStorageKey = "anomx-language";
    const validPreferences = new Set(["system", "light", "dark"]);

    const normalizeLanguage = (value) => {
      if (!value) {
        return null;
      }

      const normalizedValue = value.toLowerCase();

      if (normalizedValue.startsWith("de")) {
        return "de";
      }

      if (normalizedValue.startsWith("en")) {
        return "en";
      }

      return null;
    };

    const detectLanguage = () => {
      for (const language of navigator.languages || []) {
        const normalizedLanguage = normalizeLanguage(language);

        if (normalizedLanguage) {
          return normalizedLanguage;
        }
      }

      return normalizeLanguage(navigator.language) || "en";
    };

    const resolveTheme = (preference) => {
      if (preference === "light") {
        return "light";
      }

      return "dark";
    };

    try {
      const storedPreference = localStorage.getItem(storageKey);
      const preference = validPreferences.has(storedPreference) ? storedPreference : "dark";
      const resolvedTheme = resolveTheme(preference);

      document.documentElement.dataset.themePreference = preference;
      document.documentElement.dataset.theme = resolvedTheme;

      const storedLanguage = normalizeLanguage(localStorage.getItem(languageStorageKey));
      const language = storedLanguage || detectLanguage();

      document.documentElement.dataset.language = language;
      document.documentElement.lang = language;
    } catch {
      document.documentElement.dataset.themePreference = "dark";
      document.documentElement.dataset.theme = "dark";
      document.documentElement.dataset.language = detectLanguage();
      document.documentElement.lang = document.documentElement.dataset.language;
    }
  })();
`;

const description = "AI agents for autonomous research facilities. Anomx connects large-scale data acquisition and management with high-dimensional time-series anomaly detection and traceable scientific workflows.";

export const metadata: Metadata = {
  applicationName: "Anomx",
  metadataBase: new URL("https://anomx.io"),
  alternates: { canonical: "/" },
  category: "technology",
  creator: "Anomx",
  publisher: "Anomx",
  description,
  title: { default: "Anomx | AI Agents for Autonomous Research Facilities", template: "%s | Anomx" },
  icons: { icon: [{ url: "/favicon-32.png", sizes: "32x32", type: "image/png" }] },
  openGraph: {
    title: "Anomx | AI Agents for Autonomous Research Facilities",
    description,
    url: "/",
    siteName: "Anomx",
    type: "website",
    locale: "en_US",
    alternateLocale: "de_DE",
    images: [{ url: "/media/time-series-intelligence.png", width: 1200, height: 630, alt: "Anomx — time-series signals revealing a deviation" }]
  },
  twitter: { card: "summary_large_image", title: "Anomx | AI Agents for Autonomous Research Facilities", description, images: ["/media/time-series-intelligence.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#ffffff"
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#000000"
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-scroll-behavior="smooth" lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
