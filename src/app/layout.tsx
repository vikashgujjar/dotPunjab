import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Mukta, Mukta_Mahee } from "next/font/google";
import { SiteHeader } from "@/components/header/SiteHeader";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { MotionObserver } from "@/components/motion/MotionObserver";
import { LanguageNotice } from "@/components/i18n/LanguageNotice";

/** Applies the saved interface language before first paint (no flash of English). */
const LOCALE_BOOT = `try{var l=localStorage.getItem("dp-lang");if(l==="pa"||l==="hi")document.documentElement.setAttribute("data-lang",l)}catch(e){}`;
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const muktaMahee = Mukta_Mahee({
  variable: "--font-mukta-mahee",
  subsets: ["gurmukhi"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: false,
});
const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — News. Culture. Entertainment.`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#C8101E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} ${muktaMahee.variable} ${mukta.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOCALE_BOOT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[100] bg-brand px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <LanguageNotice />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MotionObserver />
        {/* Reading progress: a red line that fills as the page scrolls (CSS scroll timeline where supported) */}
        <span aria-hidden className="scroll-progress" />
      </body>
    </html>
  );
}
