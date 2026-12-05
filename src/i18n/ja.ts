import type { Dict } from "./types";

/** Japanese, translated from en.ts. Product words as in the app (app/src/i18n/catalog/ja). */
const ja: Dict = {
  htmlLang: "ja",
  languageName: "日本語",

  meta: {
    title: "Hungi AI：あなたの発話を聞く AI 語学チューター",
    description: "文を話すと、Hungi が 100 点満点で採点し、直す単語に印をつけ、理由をあなたの言語で説明します。英語、日本語、中国語を学べます。",
    blogTitle: "Hungi ブログ",
    blogDescription: "Hungi チームからの学習のヒントとお知らせ。",
  },

  nav: {
    skip: "本文へ移動",
    ai: "しくみ",
    courses: "コース",
    plus: "Plus",
    about: "私たちについて",
    blog: "ブログ",
    download: "Hungi をダウンロード",
    language: "言語",
    menu: "メニュー",
  },

  hero: {
    title: "話す言葉を一語ずつ聞く AI チューター",
    lead: "文を一つ話すと、Hungi が 100 点満点で採点し、直す単語に印をつけ、あなたの言語で説明します。英語、日本語、中国語を 1 レッスン 5〜10 分で。",
    proof: "iPhone と iPad 向けに App Store で無料。Android 版は Google Play でテスト中です。",
    card: {
      step: "話す",
      verdict: "あと少しです",
      heard: "聞こえた言葉",
      score: "この文は 100 点中 {pct} 点",
      fix: "直す",
      alt: "Hungi の「話す」の結果：“Nice to meet you” は 100 点中 86 点。Hungi には “meat” と聞こえたので、“meet” に直す印がついています。",
    },
  },

  ai: {
    title: "毎回のレッスンで AI がすること",
    lead: "Hungi は、あなたの声を聞き、答え、答え合わせをするモデルを中心に作られています。してくれることは四つです。",
    items: [
      { name: "話し方を採点", body: "話した文は毎回 100 点満点で採点。正しく言えた単語は緑に、直す単語には Hungi に聞こえた言葉と一緒に印がつきます。" },
      { name: "一緒に会話", body: "Hungi と通話して、カフェ、空港、ホテル、職場でロールプレイ。Hungi が返事をし、やさしく直し、前回言えなかった文をまた出してくれます。" },
      { name: "理由を説明", body: "間違えたら「なぜ？」をタップ。Hungi がレッスンの正解にもとづいて、あなたの言語で説明します。" },
      { name: "レベルを判定", body: "Hungi と 10 分話して今のレベルを確認。A1 から C2 までの CEFR 模試は、書く・話す問題を評価基準にそって採点します。" },
    ],
    device: "スマートフォンに端末内の AI モデル（iPhone の Apple Intelligence、Android の Gemini Nano）があれば、Hungi はそれを使います。単語を調べるために撮った写真は端末内で読み取り、保存しません。",
    altSpeak: "一度話したあとの Hungi の「話す」画面：“Thank you” は 100 点中 50 点で、言い直す単語が示されています。",
    altTalk: "Hungi と話す：今日のおすすめの場面は空港で、その下にほかの場面があります。",
  },

  lesson: {
    title: "1 レッスン、4 つの技能、いつも同じ順番",
    lead: "話せれば聞ける。読めれば書ける。",
    steps: [
      { name: "話す", body: "お手本の文を聞いてまねして話します。Hungi が採点し、直す単語に色をつけます。" },
      { name: "聞く", body: "同じ文を実際の速さで聞き、意味を選びます。" },
      { name: "読む", body: "短い文章か、レッスンの文法を一つ。" },
      { name: "書く", body: "レッスンの文を一つ書きます。最初のレベルでは画面に手書きします。" },
    ],
    alt: "Hungi のレッスンの始まり：4 つの技能がある今日のレッスン。",
  },

  courses: {
    title: "3 つの言語を、最初の一語から",
    lead: "どこから始めればいいか迷ったら、Hungi がまずレベルを判定します。コースはいつでも切り替えられます。",
    items: [
      { name: "英語", glyph: "Aa", line: "最初の音から C2 まで。イギリス英語とアメリカ英語の音声つき。", levels: ["基礎", "Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"] },
      { name: "日本語", glyph: "あ", line: "かなから始めて JLPT N5、N4 へ。漢字にはふりがなつき。", levels: ["基礎", "かな", "N5", "N4"] },
      { name: "中国語", glyph: "中", line: "ピンインと声調から、HSK 1–2 の仕事の中国語へ。簡体字で学びます。", levels: ["ピンインと声調", "HSK 1–2"] },
    ],
  },

  native: {
    title: "Hungi はすべてをあなたの言語で説明します",
    body: "ヒントも、直しも、説明も、選んだ言語で表示されます。アプリでいつでも切り替えられます。",
  },

  more: {
    title: "アプリにはほかにも",
    items: [
      { name: "オフライン辞書", body: "辞書をダウンロードすれば、通信なしで単語を調べられます。" },
      { name: "カメラで調べる", body: "メニューや看板を撮るだけ。写真は端末内で読み取り、保存しません。" },
      { name: "44 の発音動画", body: "英語のすべての音に、口の形がわかる短い動画があります。" },
      { name: "ゲーム感覚で復習", body: "今日復習する単語を Hungi に食べさせましょう。単語は忘れそうなころに戻ってきます。" },
      { name: "友だちとランキング", body: "コードで友だちを追加して、週間ランキングと週間チャレンジを一緒に。自分でオンにするまで何も共有されません。" },
      { name: "トピックパック", body: "日常会話、旅行、外食、病院、オフィスの仕事、就職面接のための短いレッスンのセット。" },
    ],
    altDict: "Hungi の辞書：イギリス英語とアメリカ英語の発音、例文つきの単語 “daughter”。",
    altIpa: "Hungi の /æ/ の音：短い動画と口の形。",
  },

  plans: {
    title: "無料で学べる。Plus でもっと話せる。",
    lead: "レッスンはだれでもずっと無料。どちらのプランにも、すべてのコース、辞書、復習があります。",
    free: {
      name: "無料",
      lines: ["毎日すべてのレッスン、復習、辞書", "1 日数回 Hungi と通話", "30 日ごとの実力診断", "レッスン後に短い広告、1 日 2 回まで"],
    },
    plus: {
      name: "Hungi Plus",
      lines: ["チューターと 1 日 60 回まで通話", "毎週の実力診断", "すべての Plus トピックパック", "広告なしで途切れず学習", "月額、年額、または最大 6 人で共有できるファミリー年額"],
    },
    note: "購入前に、アプリがあなたの通貨で価格を表示します。",
  },

  about: {
    title: "Hungi AI について",
    body: "Hungi AI は xDev が作っています。マスコットの Hungi は、言葉に飢えたフーコック島生まれの子犬。ベトナムの学習者から始まり、今ではアプリがすべてのレッスンを 7 つの言語で説明します。",
    facts: [
      { label: "App Store 公開", value: "2026 年 11 月 29 日から" },
      { label: "コース", value: "英語、日本語、中国語" },
      { label: "アプリの言語", value: "7" },
      { label: "Android", value: "Google Play でテスト中" },
    ],
    founderRole: "創業者",
    contact: "お問い合わせ",
  },

  faq: {
    title: "よくある質問",
    items: [
      { q: "どのスマートフォンで使えますか？", a: "App Store から iPhone と iPad で使えます。Android 版は Google Play でテスト中で、まもなくだれでも使えるようになります。" },
      { q: "Hungi は無料ですか？", a: "はい。すべてのコース、辞書、復習が無料です。Plus では Hungi との通話が増え、毎週の実力診断、すべての Plus トピックパックが使え、広告がなくなります。" },
      { q: "どの言語を学べますか？", a: "最初の音から C2 までの英語、JLPT N4 までの日本語、ピンインから HSK 1–2 までの中国語です。" },
      { q: "Plus を解約するには？", a: "iPhone や iPad で購入した Plus は、端末の設定にある Apple アカウントのサブスクリプションで管理・解約できます。" },
      { q: "アカウントを削除するには？", a: "アプリ内から、またはアカウント削除ページの手順に従ってください。学習データも一緒に削除されます。" },
    ],
    deleteLink: "アカウント削除ページ",
  },

  close: {
    title: "今日、一つの文から始めましょう。",
    line: "iPhone と iPad 向け、App Store で無料。",
  },

  blog: {
    title: "ブログ",
    lead: "Hungi チームからの学習のヒント、新しいレッスン、お知らせ。",
    empty: "この言語の記事はまだありません。",
    back: "すべての記事",
    published: "公開日",
    alsoIn: "ほかの言語",
    otherLanguages: "ほかの言語の記事",
  },

  footer: {
    tagline: "あなたの声を聞く AI 語学チューター。",
    product: "Hungi",
    legal: "規約",
    terms: "利用規約",
    privacy: "プライバシーポリシー",
    support: "サポート",
    deleteAccount: "アカウント削除",
    rights: "xDev. Hungi AI は xDev が作っています。",
  },

  englishNote: "このページは英語で表示されます。",

  notFound: {
    title: "このページは存在しません。",
    body: "リンクが古いか、入力が間違っている可能性があります。",
    home: "Hungi のホームへ",
  },
};

export default ja;
