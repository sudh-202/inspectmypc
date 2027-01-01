import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Archivo, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteAds } from "@/components/Ads";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Pwa from "@/components/Pwa";
import RegionBar from "@/components/region/RegionBar";
import { GA_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import { ADSENSE_CLIENT } from "@/lib/ads";

const head = Archivo({ variable: "--font-head", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const code = JetBrains_Mono({ variable: "--font-code", subsets: ["latin"], display: "swap" });

// Runs before paint so a saved light/dark choice never flashes the wrong theme.
const THEME_BOOT = `try{var t=localStorage.getItem("imp-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

// Where consent is required first (EEA, UK, Switzerland), Analytics starts without cookies on every page, also on those
// that never load the AdSense script and so never show Google's consent message. That message raises it after a yes.
const CONSENT_DEFAULT = JSON.stringify({
  analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  region: "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" "),
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  manifest: "/manifest.webmanifest",
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }], apple: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8e9ec" },
    { media: "(prefers-color-scheme: dark)", color: "#111113" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${code.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
      </head>
      <body className="min-h-screen flex flex-col">
        <SiteAds />
        <JsonLd
          data={[
            {
              "@type": "Organization",
              "@id": SITE_URL + "/#organization",
              name: SITE_NAME,
              url: SITE_URL + "/",
              logo: SITE_URL + "/favicon.svg",
            },
            {
              "@type": "WebSite",
              "@id": SITE_URL + "/#website",
              url: SITE_URL + "/",
              name: SITE_NAME,
              publisher: { "@id": SITE_URL + "/#organization" },
            },
          ]}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <RegionBar />
        <Pwa />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',${CONSENT_DEFAULT});gtag('js',new Date());gtag('config','${GA_ID}',location.hash.indexOf('#r=')===0?{page_location:location.origin+location.pathname}:{});`}
        </Script>
      </body>
    </html>
  );
}
