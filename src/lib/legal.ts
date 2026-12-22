import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/types";
import { alternates, path } from "@/lib/i18n";

/**
 * Terms, privacy, account deletion and support for Hungi (content/legal/<doc>.<lang>.html). The text started as the
 * Hungi sections of xdev.asia; since 22/12/2026 each page has a part for Hungi 2.0 (no account, everything on the
 * phone) and one for Hungi 1.x (account, server, Hungi Plus). Keep the ids "sayitok" and "sayitok-sources": store
 * listings and older apps may link to them. Only Vietnamese and English have the full text; the other languages show
 * the English text under a note in their language. Support also has ja and zh texts.
 */
export type Doc = "terms" | "privacy" | "delete-account" | "support";
export const DOCS: readonly Doc[] = ["terms", "privacy", "delete-account", "support"];

type Entry = { title: string; description: string; stamp?: string };

const EFFECTIVE = { vi: "Có hiệu lực từ 22/12/2026", en: "Effective 22 December 2026" };

/** Titles and descriptions per page; the `stamp` is the line under the title (the effective date). */
const EN_STAMP = `Hungi by xDev, ${EFFECTIVE.en}`;
const TEXT: Record<Doc, Record<Locale, Entry>> = {
  terms: {
    en: { title: "Terms of Use", description: "The terms for using Hungi: buying the ad-free version, Hungi Plus in version 1.x, AI-made content and level results.", stamp: EN_STAMP },
    vi: { title: "Điều khoản sử dụng", description: "Điều khoản sử dụng Hungi: mua bỏ quảng cáo, gói Hungi Plus ở bản 1.x, nội dung do AI tạo và kết quả trình độ.", stamp: `Hungi của xDev, ${EFFECTIVE.vi}` },
    ko: { title: "이용약관", description: "Hungi 이용약관: 광고 제거 구매, 1.x 버전의 Hungi Plus, AI가 만든 콘텐츠, 실력 평가 결과. 영어로 표시됩니다.", stamp: EN_STAMP },
    th: { title: "ข้อกำหนดการใช้งาน", description: "ข้อกำหนดการใช้ Hungi: การซื้อเพื่อลบโฆษณา Hungi Plus ในเวอร์ชัน 1.x เนื้อหาที่ AI สร้าง และผลประเมินระดับ แสดงเป็นภาษาอังกฤษ", stamp: EN_STAMP },
    id: { title: "Ketentuan Penggunaan", description: "Ketentuan penggunaan Hungi: pembelian hapus iklan, Hungi Plus di versi 1.x, konten buatan AI, dan hasil penilaian kemampuan. Ditampilkan dalam bahasa Inggris.", stamp: EN_STAMP },
    ja: { title: "利用規約", description: "Hungi の利用規約。広告を非表示にする購入、1.x の Hungi Plus、AI が作る内容、レベル判定の扱い。英語で表示されます。", stamp: EN_STAMP },
    zh: { title: "使用条款", description: "Hungi 的使用条款：去除广告的购买、1.x 版本的 Hungi Plus、AI 生成的内容、水平评估结果。以英文显示。", stamp: EN_STAMP },
  },
  privacy: {
    en: { title: "Privacy Policy", description: "What Hungi keeps on your phone, what version 1.x stores on our server, how Firebase and ads work, and how to delete your data.", stamp: EN_STAMP },
    vi: { title: "Chính sách quyền riêng tư", description: "Hungi lưu gì trên điện thoại, bản 1.x lưu gì trên máy chủ, Firebase và quảng cáo hoạt động ra sao, và cách xoá dữ liệu của bạn.", stamp: `Hungi của xDev, ${EFFECTIVE.vi}` },
    ko: { title: "개인정보 처리방침", description: "Hungi가 휴대폰에 저장하는 정보, 1.x 버전이 서버에 저장하는 정보, Firebase와 광고 사용 방식, 데이터 삭제 방법. 영어로 표시됩니다.", stamp: EN_STAMP },
    th: { title: "นโยบายความเป็นส่วนตัว", description: "Hungi เก็บอะไรไว้ในโทรศัพท์ เวอร์ชัน 1.x เก็บอะไรบนเซิร์ฟเวอร์ ใช้ Firebase และโฆษณาอย่างไร และวิธีลบข้อมูลของคุณ แสดงเป็นภาษาอังกฤษ", stamp: EN_STAMP },
    id: { title: "Kebijakan Privasi", description: "Data yang disimpan Hungi di ponselmu, data versi 1.x di server kami, cara memakai Firebase dan iklan, serta cara menghapus datamu. Ditampilkan dalam bahasa Inggris.", stamp: EN_STAMP },
    ja: { title: "プライバシーポリシー", description: "Hungi が端末に保存するデータ、1.x がサーバーに保存するデータ、Firebase と広告の扱い、データの削除方法。英語で表示されます。", stamp: EN_STAMP },
    zh: { title: "隐私政策", description: "Hungi 在手机上保存哪些数据、1.x 版本在服务器上保存哪些数据、如何使用 Firebase 与广告，以及如何删除你的数据。以英文显示。", stamp: EN_STAMP },
  },
  "delete-account": {
    en: { title: "Delete your Hungi account", description: "How to delete your Hungi 1.x account, in the app or by email, and your learning data on the phone in version 2.0.", stamp: EN_STAMP },
    vi: { title: "Xoá tài khoản Hungi", description: "Cách xoá tài khoản Hungi 1.x, trong ứng dụng hoặc qua email, và dữ liệu học trên điện thoại ở bản 2.0.", stamp: `Hungi của xDev, ${EFFECTIVE.vi}` },
    ko: { title: "Hungi 계정 삭제", description: "Hungi 1.x 계정과 2.0 버전의 휴대폰 학습 데이터를 삭제하는 방법. 영어로 표시됩니다.", stamp: EN_STAMP },
    th: { title: "ลบบัญชี Hungi", description: "วิธีลบบัญชี Hungi 1.x และข้อมูลการเรียนในโทรศัพท์ของเวอร์ชัน 2.0 แสดงเป็นภาษาอังกฤษ", stamp: EN_STAMP },
    id: { title: "Hapus akun Hungi", description: "Cara menghapus akun Hungi 1.x dan data belajar di ponselmu pada versi 2.0. Ditampilkan dalam bahasa Inggris.", stamp: EN_STAMP },
    ja: { title: "Hungi アカウントの削除", description: "Hungi 1.x のアカウントと、2.0 で端末に保存された学習データを削除する方法。英語で表示されます。", stamp: EN_STAMP },
    zh: { title: "删除你的 Hungi 账号", description: "如何删除 Hungi 1.x 账号，以及 2.0 版本保存在手机上的学习数据。以英文显示。", stamp: EN_STAMP },
  },
  support: {
    en: { title: "Support", description: "How to reach the Hungi team for help with the app, a purchase or your data." },
    vi: { title: "Hỗ trợ", description: "Liên hệ nhóm Hungi khi bạn cần trợ giúp về ứng dụng, khoản mua hoặc dữ liệu." },
    ko: { title: "지원", description: "앱, 구매, 데이터에 도움이 필요할 때 Hungi 팀에 연락하는 방법. 영어로 표시됩니다." },
    th: { title: "ฝ่ายช่วยเหลือ", description: "วิธีติดต่อทีม Hungi เมื่อต้องการความช่วยเหลือเรื่องแอป การซื้อ หรือข้อมูล แสดงเป็นภาษาอังกฤษ" },
    id: { title: "Bantuan", description: "Cara menghubungi tim Hungi untuk bantuan soal aplikasi, pembelian, atau data. Ditampilkan dalam bahasa Inggris." },
    ja: { title: "サポート", description: "アプリ、購入、データについて Hungi チームに問い合わせる方法。" },
    zh: { title: "支持", description: "在 App、购买或数据方面需要帮助时，如何联系 Hungi 团队。" },
  },
};

export function entry(doc: Doc, locale: Locale): Entry {
  return TEXT[doc][locale];
}

/** Which language the article text is in: support has its own ja and zh text; the other pages fall back to English. */
export function textLang(doc: Doc, locale: Locale): "vi" | "en" | "ja" | "zh" {
  if (locale === "vi" || locale === "en") return locale;
  if (doc === "support" && (locale === "ja" || locale === "zh")) return locale;
  return "en";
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
