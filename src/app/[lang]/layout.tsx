import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { beVietnam } from "@/app/fonts";
import "@/app/globals.css";
import { dict, isLocale, LOCALES, SITE_URL } from "@/lib/i18n";

/** Only the four languages exist; any other first segment is a 404 at build time. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#eaf2ff",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s · Hungi` },
    description: t.meta.description,
    applicationName: "Hungi",
    icons: { icon: "/images/icon.png", apple: "/images/icon.png" },
    itunes: { appId: "6838819091" },
    openGraph: {
      type: "website",
      siteName: "Hungi",
      locale: t.htmlLang.replace("-", "_"),
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: t.hero.alt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={dict(lang).htmlLang} className={beVietnam.variable}>
      <body data-lang={lang}>{children}</body>
    </html>
  );
}
