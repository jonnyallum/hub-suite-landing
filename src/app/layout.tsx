import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HubSuite — operational oversight across compliance, care, and facilities",
  description:
    "Streamline compliance, care, and facility management with the JonnyAI HubSuite — three connected hubs, one operating system.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#20b2b2" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1226" },
  ],
  width: "device-width",
  initialScale: 1,
};

// HubSuite default = dark; light is opt-in (system-aware on first visit).
const themeBootScript = `(function(){try{var s=localStorage.getItem('theme');var t=(s==='dark'||s==='light')?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
