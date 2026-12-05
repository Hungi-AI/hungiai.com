import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/types";
import { alternates, path } from "@/lib/i18n";

/**
 * Terms, privacy, account deletion and support for Hungi. The Vietnamese and English text is copied from the
 * Hungi sections of xdev.asia (content/legal/<doc>.<vi|en>.html, the owner's own words). Japanese and Chinese
 * have no legal text of their own: those pages show the English text. Support also has short ja and zh texts.
 */
export type Doc = "terms" | "privacy" | "delete-account" | "support";
export const DOCS: readonly Doc[] = ["terms", "privacy", "delete-account", "support"];

type Entry = { title: string; description: string; stamp?: string };

const EFFECTIVE = { vi: "Có hiệu lực từ 25/11/2026", en: "Effective 25 November 2026" };

/** Titles and descriptions per page; the `stamp` is the line under the title (the effective date as on xdev.asia). */
const TEXT: Record<Doc, Record<Locale, Entry>> = {
  terms: {
    vi: { title: "Điều khoản sử dụng", description: "Điều khoản sử dụng Hungi: gói Hungi Plus, nội dung do AI tạo, kết quả trình độ và cách bạn đồng ý với điều khoản.", stamp: `Hungi của xDev · ${EFFECTIVE.vi}` },
    en: { title: "Terms of Use", description: "The terms for using Hungi: the Hungi Plus subscription, AI-made content, level results and how you accept the terms.", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
    ja: { title: "利用規約", description: "Hungi の利用規約。Hungi Plus、AI が作る内容、レベル判定の扱い。英語で表示されます。", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
    zh: { title: "使用條款", description: "Hungi 的使用條款：Hungi Plus 訂閱、AI 產生的內容、程度測驗結果。以英文顯示。", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
  },
  privacy: {
    vi: { title: "Chính sách quyền riêng tư", description: "Hungi lưu dữ liệu gì, dùng Firebase và quảng cáo ra sao, và cách xoá dữ liệu của bạn.", stamp: `Hungi của xDev · ${EFFECTIVE.vi}` },
    en: { title: "Privacy Policy", description: "What Hungi stores, how it uses Firebase and ads, and how to delete your data.", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
    ja: { title: "プライバシーポリシー", description: "Hungi が保存するデータ、Firebase と広告の扱い、データの削除方法。英語で表示されます。", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
    zh: { title: "隱私權政策", description: "Hungi 儲存哪些資料、如何使用 Firebase 與廣告，以及如何刪除你的資料。以英文顯示。", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
  },
  "delete-account": {
    vi: { title: "Xoá tài khoản Hungi", description: "Cách xoá tài khoản Hungi và toàn bộ dữ liệu học tập, trong ứng dụng hoặc qua email.", stamp: `Hungi của xDev · ${EFFECTIVE.vi}` },
    en: { title: "Delete your Hungi account", description: "How to delete your Hungi account and all your learning data, in the app or by email.", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
    ja: { title: "Hungi アカウントの削除", description: "Hungi のアカウントと学習データをすべて削除する方法。英語で表示されます。", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
    zh: { title: "刪除你的 Hungi 帳號", description: "如何刪除 Hungi 帳號與所有學習資料。以英文顯示。", stamp: `Hungi by xDev · ${EFFECTIVE.en}` },
  },
  support: {
    vi: { title: "Hỗ trợ", description: "Liên hệ nhóm Hungi khi bạn cần trợ giúp về ứng dụng, tài khoản hoặc dữ liệu." },
    en: { title: "Support", description: "How to reach the Hungi team for help with the app, your account or your data." },
    ja: { title: "サポート", description: "アプリ、アカウント、データについて Hungi チームに問い合わせる方法。" },
    zh: { title: "支援", description: "App、帳號或資料方面需要協助時，如何聯絡 Hungi 團隊。" },
  },
};

/** The one-line note at the top of the ja and zh pages whose text is English. */
export const ENGLISH_NOTE: Partial<Record<Locale, string>> = {
  ja: "このページは英語で表示されます。",
  zh: "本頁以英文顯示。",
};

export function entry(doc: Doc, locale: Locale): Entry {
  return TEXT[doc][locale];
}

/** Which language the article text is in: support has its own ja and zh text; the other pages fall back to English. */
export function textLang(doc: Doc, locale: Locale): "vi" | "en" | "ja" | "zh" {
  if (locale === "vi" || locale === "en") return locale;
  return doc === "support" ? locale : "en";
}

/** The article's HTML; "/{L}/" in the files is the page's own language. */
export function body(doc: Doc, locale: Locale): string {
  const file = join(process.cwd(), "content", "legal", `${doc}.${textLang(doc, locale)}.html`);
  return readFileSync(file, "utf8").replaceAll("/{L}/", `/${locale}/`);
}

export function legalMetadata(doc: Doc, locale: Locale): Metadata {
  const { title, description } = entry(doc, locale);
  const rest = `/${doc}/`;
  return {
    title,
    description,
    alternates: { canonical: path(locale, rest), languages: alternates(rest) },
    openGraph: { title, description, url: path(locale, rest) },
  };
}
