import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteHead } from "@/components/Site";
import { dict, isLocale, LOCALES, SITE_URL } from "@/lib/i18n";

/** Only the seven languages exist; any other first segment is a 404 at build time. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

/** theme-color: the page ground. */
export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s | Hungi AI` },
    description: t.meta.description,
    applicationName: "Hungi AI",
    icons: { icon: "/images/icon.png", apple: "/images/icon.png" },
    itunes: { appId: "6838819091" },
    openGraph: {
      type: "website",
      siteName: "Hungi AI",
      title: t.meta.title,
      description: t.meta.description,
      locale: t.htmlLang.replace("-", "_"),
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: t.hero.card.alt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={dict(lang).htmlLang} suppressHydrationWarning>
      <head>
        <SiteHead />
      </head>
      <body data-lang={lang}>{children}</body>
    </html>
  );
}
