import type { Dict } from "./types";

/** Traditional Chinese (Taiwan usage, zh-Hant), translated from en.ts. */
const zh: Dict = {
  htmlLang: "zh-Hant",
  languageName: "繁體中文",
  legalLang: "en",

  meta: {
    title: "Hungi：給越南語使用者的英語和日語課程",
    description: "說一句話，Hungi 以 100 分為滿分評分，再標出需要修正的字詞。每堂課 5 到 10 分鐘，支援 iPhone 和 iPad。",
    blogTitle: "Hungi 部落格",
    blogDescription: "Hungi 團隊的學習訣竅與最新消息。",
  },

  nav: {
    skip: "跳到主要內容",
    lesson: "課堂",
    courses: "課程",
    plus: "Plus",
    faq: "常見問題",
    blog: "部落格",
    download: "下載 Hungi",
    language: "語言",
    menu: "選單",
  },

  hero: {
    title: "給越南語使用者的英語和日語",
    lead: "說一句話，Hungi 以 100 分為滿分評分，再標出需要修正的字詞。每堂課 5 到 10 分鐘。",
    secondary: "看一堂課",
    proof: "支援 iPhone 和 iPad。Android 版正在 Google Play 上測試。",
    alt: "Hungi 的主畫面顯示今天的課程，還有一句說出的句子得到 86 分（滿分 100），其中一個字需要修正。",
    card: {
      step: "說",
      heard: "我聽到：「{heard}」",
      score: "本句得分：{pct}/100",
      fix: "修正",
    },
  },

  lesson: {
    title: "一堂課，四個步驟。",
    titleMore: "順序始終不變。",
    alt: "App 的三個畫面：一堂課的開頭和它的四個步驟、一道聽力題，以及課程路線。",
    steps: [
      { name: "說", body: "聽示範句，然後說出來。Hungi 以 100 分為滿分評分，並用顏色標出需要修正的字詞。" },
      { name: "聽", body: "以自然語速聽同樣的句子，選出它的意思。" },
      { name: "讀", body: "一篇短文，或這堂課的一個文法重點。" },
      { name: "寫", body: "寫出這堂課的其中一個句子。在最初的幾個級別，是直接在螢幕上手寫。" },
    ],
    end: "結束時，Hungi 會勾選兩組：說過與聽過，讀過與寫過。",
  },

  courses: {
    title: "英語從零到 C2。日語為工作而學。",
    lead: "在「學習」分頁選擇課程，隨時都能切換。不確定自己的程度？分級測驗會找出你的起點。",
    items: [
      { name: "英語", level: "從基礎到 C2，提供英式與美式語音", status: "已在 App Store 上架", available: true },
      { name: "日語", level: "假名、N5 與 N4，為在日本工作而學，附振假名", status: "已在 App Store 上架", available: true },
      { name: "中文（華語）", level: "課程製作中", status: "準備中", available: false },
    ],
    ui: "所有解說、提示和更正都用越南語。App 也提供英語介面。",
    alt: "Hungi 在富國島（Phú Quốc）陽光下的木造碼頭上揮手，旁邊三艘小船分別載著一個紅色郵筒、一座鳥居和一盞紅燈籠。",
  },

  plus: {
    title: "免費學習。",
    titleMore: "Plus 讓你說更多。",
    includes: "兩種方案都包含所有課程、字典、複習與分級測驗。",
    plan: { name: "Hungi Plus", who: "適合想多練口說的人", lines: ["每天和 Hungi 通話更多次、向助理提問更多", "每週一次程度評估", "所有標示 Plus 的主題課程包", "沒有廣告", "月繳、年繳，或最多 6 人的家庭方案"] },
    free: "免費方案每天可和 Hungi 通話、向助理提問數次，Plus 主題課程包可免費試上第一課；會有廣告，但絕不會在上課中或你說話時出現。",
    alt: "Hungi 的口說練習畫面：今天建議的情境是機場，下方還有其他可以打給 Hungi 練習的情境。",
  },

  call: {
    title: "打電話給 Hungi，練習真實情境。",
    body: "選一個情境，例如咖啡館、機場、飯店或辦公室，然後打給 Hungi。你說話，Hungi 回應，溫和地糾正句子，並用越南語解釋。",
    points: ["Hungi 會記住你說錯的句子，在下一次通話時再把話題帶回那一句。", "當你把那句話說對了，Hungi 就不再提起。", "上課途中也可以問文法或用字的問題。"],
    link: "看看 Plus 多了什麼",
    alt: "晚上在家：一位約六十歲的男士坐在沙發上對著手機說話，Hungi 在他身旁聆聽；他們上方是機場報到櫃檯，也就是他們正在練習的情境。",
  },

  review: {
    title: "查單字，再用遊戲的方式複習。",
    titleMore: "每個單字都會在你快要忘記之前回來。",
    cards: [
      {
        title: "查一個字，或拍下文字",
        body: "在字典裡輸入單字，或拍下菜單、招牌。照片在手機上讀取，不會被保存。",
        alt: "富國島（Phú Quốc）的一個小吃攤：一位女士用手機拍下菜單看板，Hungi 拿著放大鏡研究看板。",
      },
      {
        title: "把今天該複習的字餵給 Hungi",
        body: "一輪幾分鐘，最多八個字，不計時。配對正確，Hungi 就會吃掉那個字；答錯的字會在最後再出現一次。",
        alt: "Hungi 開心地大口吃著一個裝滿單字方塊的藍色碗，旁邊擺著三組配對好的方塊。",
      },
    ],
  },

  faq: {
    title: "常見問題",
    titleMore: "關於 App、Plus 和你的帳號。",
    items: [
      { q: "可以用哪些手機？", a: "iPhone 和 iPad，在 App Store 下載。Android 版正在 Google Play 上測試，很快就會開放給所有人。" },
      { q: "Hungi 是免費的嗎？", a: "是的。所有課程都免費，字典和複習也是。Plus 讓你每天通話和提問更多次，每週一次程度評估，可使用所有標示 Plus 的主題課程包，並且沒有廣告。" },
      { q: "Plus 多少錢？", a: "購買前，App 會以你的幣別顯示價格。可以選擇月繳、年繳，或最多 6 人的家庭方案。" },
      { q: "如何取消 Plus？", a: "在 iPhone 或 iPad 上購買的 Plus，要在裝置的「設定」中，從你 Apple 帳號的訂閱項目管理和取消。" },
      { q: "如何刪除帳號？", a: "在 App 內刪除，或依照帳號刪除頁面上的步驟操作。你的學習資料會一併刪除。" },
    ],
    deleteLink: "帳號刪除頁面",
  },

  close: {
    title: "今天就從一句話開始。",
    line: "App Store 免費提供，支援 iPhone 和 iPad。",
  },

  blog: {
    title: "部落格",
    lead: "Hungi 團隊的學習訣竅、新課程和最新消息。",
    empty: "這個語言還沒有文章。",
    readMore: "閱讀",
    back: "所有文章",
    published: "發布於",
    alsoIn: "其他語言版本",
  },

  footer: {
    tagline: "給越南語使用者的語言學習助手。",
    product: "Hungi",
    legal: "法律資訊",
    terms: "使用條款",
    privacy: "隱私權政策",
    support: "支援",
    deleteAccount: "刪除帳號",
    rights: "Hungi AI",
  },

  notFound: {
    title: "這個頁面不存在。",
    body: "連結可能已經過期，或是打錯了。",
    home: "前往 Hungi 首頁",
  },
};

export default zh;
