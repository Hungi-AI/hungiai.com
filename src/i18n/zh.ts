import type { Dict } from "./types";

/** Traditional Chinese (Taiwan usage, zh-Hant), translated from en.ts. */
const zh: Dict = {
  htmlLang: "zh-Hant",
  languageName: "繁體中文",
  legalLang: "en",

  meta: {
    title: "Hungi AI：給越南語使用者的語言學習助手",
    description:
      "說一句話，Hungi 立刻評分並指出要修正的地方。英語從零到 C2，還有職場日語，每天幾分鐘。",
    blogTitle: "Hungi 部落格",
    blogDescription: "Hungi 團隊的學習訣竅與最新消息。",
  },

  nav: {
    skip: "跳到主要內容",
    home: "Hungi",
    blog: "部落格",
    download: "下載",
    language: "語言",
  },

  store: {
    appStoreSmall: "下載於",
    appStore: "App Store",
    playSmall: "立即下載",
    play: "Google Play",
    playSoon: "即將推出",
  },

  hero: {
    title: "每天幾分鐘，開口說一種新語言。",
    method: "說得出，就聽得懂。讀得懂，就寫得出。",
    lead:
      "Hungi 是一隻來自 Phú Quốc 的小狗，總是餓著想吃字。你說一句話，Hungi 會仔細聽，立刻評分，並標出需要修正的字詞。專為說越南語的人而做，從零開始也可以。",
    alt:
      "富國島（Phú Quốc）海邊一間小咖啡館的早晨：一位五十多歲的女士對著手機說一句話，小狗 Hungi 坐在桌上，一隻爪子放在耳後，專心聆聽。",
  },

  languages: {
    title: "今天可以學的語言。",
    body: "一個 App，一套方法，不只一種語言。在「學習」分頁選擇課程，隨時都能切換。",
    items: [
      { name: "英語", level: "從零到 C2，提供英式與美式語音", status: "已在 App Store 上架", available: true },
      { name: "日語", level: "職場日語：假名、N5 與 N4，附振假名", status: "已在 App Store 上架", available: true },
      { name: "中文（華語）", level: "課程製作中", status: "準備中", available: false },
    ],
    ui: "所有解說、提示和更正都用越南語。App 也提供英語介面。",
    alt: "Hungi 坐在富國島（Phú Quốc）的木造碼頭上，旁邊有三艘珊瑚紅、藍色和薄荷綠的小船，各自帶著一點語言的影子：一個紅色郵筒、一座小鳥居和一盞紙燈籠。",
  },

  skills: {
    title: "一堂課，四種技能。",
    body: "每堂課都有四個步驟，順序始終不變。先說出句子，再聽一次同樣的句子，接著是讀和寫。",
    alt: "四隻 Hungi 排成一列：一隻在說話，一隻把爪子放在耳後聆聽，一隻在讀書，一隻拿著鉛筆在筆記本上寫字。",
    items: [
      { name: "說", body: "聽示範句，然後說出來。Hungi 以 100 分為滿分評分，並用顏色標出需要修正的字詞。" },
      { name: "聽", body: "以自然語速聽同樣的句子，選出它的意思。" },
      { name: "讀", body: "一篇短文，或這堂課的一個文法重點。" },
      { name: "寫", body: "寫出這堂課的其中一個句子。在最初的幾個級別，是直接在螢幕上手寫。" },
    ],
    end: "一堂課約 5 到 10 分鐘。結束時，Hungi 會勾選兩組：說過與聽過，讀過與寫過。",
  },

  japanese: {
    title: "為在日本工作而學的日語。",
    body: "日語課程從假名開始，循序學完初級 N5 和 N4，主題圍繞在日本的工作與日常生活。",
    points: [
      "漢字上方會標出讀音（振假名）。可以在「設定」中關閉。",
      "在「學習」分頁點一下課程名稱，就能在英語和日語之間切換。",
      "每堂課都是同樣的四個步驟：說、聽、讀、寫。",
    ],
    alt: "日本某個工作場所的小休息室：一位越南員工對著手機練習一句話，Hungi 坐在旁邊的凳子上，一隻爪子放在耳後。",
  },

  call: {
    title: "打電話給 Hungi，練習真實情境。",
    body: "選一個情境，例如咖啡館、機場、飯店或辦公室，然後打給 Hungi。你說話，Hungi 回應，溫和地糾正句子，並用越南語解釋。",
    points: [
      "Hungi 會記住你說錯的句子，在下一次通話時再把話題帶回那一句。",
      "當你把那句話說對了，Hungi 會用一句話稱讚你，之後就不再提起。",
      "上課途中也可以問 Hungi 文法或用字的問題。",
    ],
    alt: "晚上在家：一位約六十歲的男士坐在沙發上對著手機說話。Hungi 坐在他身旁聆聽；他們上方是機場報到櫃檯，也就是他們正在練習的情境。",
  },

  lookup: {
    title: "查一個字，或拍下文字。",
    body: "在字典裡輸入新單字。若是菜單、招牌或書頁上的文字，可以拍一張照片或選一張現有的照片，Hungi 會讀出照片中的文字，讓你查詢單字。",
    points: [
      "把單字存進單字本，Hungi 會再把它帶回來讓你複習。",
      "照片在手機上讀取，不會被保存。",
    ],
    alt: "富國島（Phú Quốc）的一個小吃攤：一位女士舉起手機拍菜單看板，Hungi 站在她旁邊的塑膠凳上，拿著放大鏡研究看板。",
  },

  play: {
    title: "用遊戲的方式複習單字。",
    body: "學過的單字會在你快要忘記之前回來。Hungi 把複習變成一個小遊戲：不計時，答錯也不會失去任何東西。",
    points: [
      "**配對。** 複習結束時，把每個單字和它的意思配成一對。配對正確，Hungi 就會吃掉那個字。",
      "**餵 Hungi 吃字。** 一輪幾分鐘，用的是今天該複習的單字，最多八個。",
      "答錯的單字會在這一輪的最後再出現一次。",
    ],
    alt: "Hungi 開心地大口吃著一個裝滿單字方塊的藍色碗；旁邊擺著三組配對好的方塊。",
  },

  path: {
    title: "一條路，從零到 C2。",
    body: "英語從「基礎」開始，先學生存必備句、字母、數字和字尾音，再一級一級往上。不確定自己的程度？做分級測驗，Hungi 會找出你的起點。",
    points: [
      "名為「容易混淆」的單元，收集越南學習者常搞混的地方：make 和 do、say 和 tell、in、on、at、字尾音、單字重音。",
    ],
    alt: "富國島（Phú Quốc）海邊的一片山坡，有七層寬闊的梯田一路通往燈塔。Hungi 站在第二層，向兩位正踏上第一層的學習者揮手。",
    stages: ["基礎", "A1", "A2", "B1", "B2", "C1", "C2"],
    packsTitle: "主題包",
    packs: ["日常對話", "旅行", "餐廳與購物", "辦公室工作", "求職面試", "健康", "IT", "IELTS 口說暖身"],
  },

  plus: {
    title: "免費學習。Plus 讓你說更多。",
    body: "Hungi 不鎖任何課程。Plus 讓你每天能和 Hungi 通話更多次、向助理提更多問題，每週做一次程度評估，並且沒有廣告。",
    plans: [
      { name: "免費", lines: ["所有課程、字典、複習與分級測驗", "每天可和 Hungi 通話、向助理提問數次", "有廣告，但絕不會在上課中或你說話時出現"] },
      { name: "Hungi Plus", lines: ["每天和 Hungi 通話更多次、提問更多", "每週一次程度評估", "沒有廣告", "月繳、年繳，或透過家人共享最多 6 人的家庭方案"] },
    ],
    note: "購買前，App 會以你的幣別顯示價格。在 iPhone 或 iPad 上購買的 Plus，要在裝置的「設定」中管理和取消。",
  },

  download: {
    title: "今天就從一句話開始。",
    body: "Hungi 已在 App Store 上架，支援 iPhone 和 iPad。Android 版正在 Google Play 上測試，很快就會開放給所有人。",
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
