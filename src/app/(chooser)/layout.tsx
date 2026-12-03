import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { KIT_HTML, KitHead, KitScripts } from "@/components/Kit";
import { alternates, dict, DEFAULT_LOCALE, SITE_URL } from "@/lib/i18n";

/** The root layout of "/" only: the language chooser. Every other page is under app/[lang]/. */
export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

const t = dict(DEFAULT_LOCALE);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: t.meta.title },
  description: t.meta.description,
  icons: { icon: "/images/icon.png", apple: "/images/icon.png" },
  alternates: { canonical: "/", languages: alternates("/") },
  openGraph: { type: "website", siteName: "Hungi", title: t.meta.title, description: t.meta.description, url: "/", images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] },
};

export default function ChooserLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={t.htmlLang} {...KIT_HTML} suppressHydrationWarning>
      <head>
        <KitHead moments={false} />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
