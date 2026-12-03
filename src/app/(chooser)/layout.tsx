import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { beVietnam } from "@/app/fonts";
import "@/app/globals.css";
import { alternates, dict, DEFAULT_LOCALE, SITE_URL } from "@/lib/i18n";

/** The root layout of "/" only: the language chooser. Every other page is under app/[lang]/. */
export const viewport: Viewport = { themeColor: "#eaf2ff", width: "device-width", initialScale: 1 };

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
    <html lang={t.htmlLang} className={beVietnam.variable}>
      <body>{children}</body>
    </html>
  );
}
