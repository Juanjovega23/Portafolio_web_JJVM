import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Juan José Vega | Desarrollador de Software Junior",
  description:
    "Portafolio profesional de Juan José Vega, Desarrollador de Software Junior y estudiante de Ingeniería de Software.",
  metadataBase: new URL("https://juanjosevega.vercel.app"),
  openGraph: {
    title: "Juan José Vega | Desarrollador de Software Junior",
    description:
      "Portafolio profesional de Juan José Vega, Desarrollador de Software Junior y estudiante de Ingeniería de Software.",
    type: "website",
    locale: "es_CO",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-base text-ink-primary font-body antialiased selection:bg-signal/30 selection:text-ink-primary">
        {children}
      </body>
    </html>
  );
}
