import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import type { Locale } from "@/i18n/types";
import { isLocale } from "@/lib/i18n";
import { legalMetadata } from "@/lib/legal";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? legalMetadata("privacy", lang) : {};
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <LegalPage doc="privacy" locale={lang as Locale} />;
}
