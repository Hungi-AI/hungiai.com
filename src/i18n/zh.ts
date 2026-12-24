import type { Dict } from "./types";

/** Simplified Chinese (the app's 简体中文), translated from en.ts. Product words as in app/src/i18n/catalog/zh. */
const zh: Dict = {
  htmlLang: "zh-Hans",
  languageName: "简体中文",

  meta: {
    title: "Hungi AI：会听你说话的 AI 语言陪练",
    description: "说一句话，Hungi 按 100 分打分，标出要改的词，并用你的语言解释原因。学英语、日语或中文。",
    blogTitle: "Hungi 博客",
    blogDescription: "来自 Hungi 团队的学习技巧和消息。",
  },

  nav: {
    skip: "跳到正文",
    ai: "工作方式",
    courses: "课程",
    pricing: "价格",
    about: "关于我们",
    blog: "博客",
    download: "下载 Hungi",
    language: "语言",
    menu: "菜单",
  },

  hero: {
    title: "听清你说的每个词的 AI 陪练",
    lead: "说一句话，Hungi 按 100 分打分，标出要改的词，并用你的语言解释。英语、日语或中文，每课 5 到 10 分钟。",
    proof: "iPhone 和 iPad 可在 App Store 免费下载。Android 版正在 Google Play 测试。",
    card: {
      step: "口语",
      verdict: "差一点",
      heard: "我听到的",
      score: "这句话得了 {pct} 分（满分 100）",
      fix: "改",
      alt: "Hungi 的口语结果：“Nice to meet you” 得了 86 分（满分 100）。Hungi 听成了 “meat”，所以 “meet” 被标为要改。",
    },
  },

  ai: {
    title: "每一课里 AI 做什么",
    lead: "Hungi 听你说话、回答你、检查你的答案。它为你做四件事：",
    items: [
      { name: "给口语打分", body: "课程里你跟读的每句话都按 100 分打分。说对的词变绿，要改的词会标出来，并附上 Hungi 听到的内容。" },
      { name: "和你对话", body: "和 Hungi 通话，在咖啡馆、机场、酒店或公司里角色扮演。Hungi 会回应你，并温和地纠正你。" },
      { name: "解释原因", body: "答错了？点“为什么？”，Hungi 会按照本课的标准答案，用你的语言解释。" },
      { name: "测出你的水平", body: "和 Hungi 简短聊一聊，估算你的英语水平。英语 CEFR 模考从 A1 到 C2 都有。" },
    ],
    device: "在自带 AI 模型的手机上（iPhone 上的 Apple Intelligence、Android 上的 Gemini Nano），由该模型写出 Hungi 的回复，把你上次没说对的句子再拿出来练，并给模考的写作和口语打分。其他手机使用预先准备好的回答，也不给这两部分打分。你拍来查词的照片在手机上识别，不会保存。",
    altSpeak: "说完一次后的 Hungi 口语界面：“Thank you” 得了 50 分（满分 100），并标出要重说的词。",
    altTalk: "和 Hungi 对话：今天推荐的场景是机场，下面还有其他场景。",
  },

  lesson: {
    title: "说、听、读、写，按这个顺序学",
    lead: "会说就能听，会读就能写。",
    steps: [
      { name: "口语", body: "听示范句，然后跟着说。Hungi 打分，并给要改的词标上颜色。" },
      { name: "听力", body: "以真实语速再听同样的句子，然后选出意思。" },
      { name: "阅读", body: "一段短文，或本课的一个语法点。" },
      { name: "写作", body: "写出本课的一句话。初级阶段直接在屏幕上手写。" },
    ],
    alt: "Hungi 一节课的开头：今天的课程和它的四项技能。",
  },

  courses: {
    title: "三种语言，从第一个词学起",
    lead: "不知道英语从哪里开始？可以先做测试了解水平。日语和中文从头学起。课程随时可以切换。",
    items: [
      { name: "英语", glyph: "Aa", line: "从第一个音到 C2，有英式和美式发音。", levels: ["基础", "Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"] },
      { name: "日语", glyph: "あ", line: "先学假名，再学 JLPT N5 和 N4，汉字上标注假名。", levels: ["基础", "假名", "N5", "N4"] },
      { name: "中文", glyph: "中", line: "拼音和声调，然后是 HSK 1–2 职场中文，使用简体字。", levels: ["拼音和声调", "HSK 1–2"] },
    ],
  },

  native: {
    title: "Hungi 用你的语言讲解课程",
    body: "提示和解释会用你选的语言显示。在 App 里随时可以切换。",
  },

  more: {
    title: "App 里还有",
    items: [
      { name: "离线词典", body: "收录英语、日语和中文单词，释义为越南语。词典就在 App 里，没有网络也能查。" },
      { name: "拍照查词", body: "拍下英文菜单或招牌，再点一个词。照片在手机上识别，不会保存。" },
      { name: "44 个发音视频", body: "每个英语音都有一段短视频，教你口型。" },
      { name: "像游戏一样复习", body: "把今天要复习的词喂给 Hungi。每个词都会在你快忘记时回来。" },
      { name: "无需账号", body: "课程、复习、发音视频和模考都在 App 里。学习进度保存在你的手机上。" },
      { name: "主题包", body: "简短的英语系列课程：日常交流、旅行、外出吃饭、看医生、办公室工作和求职面试。" },
    ],
    altDict: "Hungi 的词典：单词 “daughter”，有英式、美式发音和例句。",
    altIpa: "Hungi 里的 /æ/ 音：一段短视频和口型说明。",
  },

  plans: {
    title: "全部免费。一次购买即可去除广告。",
    lead: "课程、陪练和模考对所有人免费，每天不限次数。没有订阅。",
    free: {
      name: "免费",
      lines: ["全部课程和复习", "和 Hungi 通话、水平评估、模考，每天不限次数", "全部主题包", "有广告，每天最多 3 次"],
    },
    noAds: {
      name: "永久去除广告",
      lines: ["App 内不再有任何广告", "只需付费一次，不会自动续费", "在使用同一 Apple 或 Google 账户的所有设备上有效"],
    },
    note: "购买前，App 会用你的货币显示价格。",
  },

  about: {
    title: "关于 Hungi AI",
    body: "Hungi AI 由 xDev 制作。我们的吉祥物 Hungi 是一只来自富国岛、“饿着要吃词”的小狗。我们从越南学习者起步，如今 App 能用七种语言讲解每一课。",
    facts: [
      { label: "App Store 上架", value: "自 2026 年 11 月 29 日起" },
      { label: "课程", value: "英语、日语、中文" },
      { label: "App 语言", value: "7" },
      { label: "Android", value: "正在 Google Play 测试" },
    ],
    founderRole: "创始人",
    contact: "联系我们",
  },

  faq: {
    title: "常见问题",
    items: [
      { q: "Hungi 能在哪些手机上用？", a: "iPhone 和 iPad，可在 App Store 下载。Android 版正在 Google Play 测试，很快就会对所有人开放。" },
      { q: "Hungi 免费吗？", a: "免费。全部课程、陪练和模考都免费，每天不限次数，含广告。在 App 里一次购买，即可永久去除广告。" },
      { q: "可以学哪些语言？", a: "从第一个音到 C2 的英语、到 JLPT N4 的日语，以及从拼音到 HSK 1–2 的中文。" },
      { q: "我在 1.x 版本买了 Hungi Plus，怎么取消？", a: "1.x 版本已停止使用，如果订阅还在，请在应用商店取消：iPhone 或 iPad 在设备的“设置”里、Apple 账户的订阅中取消；Android 在 Google Play 的“订阅”中取消。更新到 2.0 不会自动取消。" },
      { q: "怎么删除账号或数据？", a: "Hungi 2.0 没有账号：在 App 的设置里删除学习数据即可。如果你用过 1.x 版本，旧服务器上的账号已经删除。删除剩余数据的方法在这里：" },
    ],
    deleteLink: "删除账号页面",
  },

  close: {
    title: "今天就从一句话开始。",
    line: "App Store 免费下载，支持 iPhone 和 iPad。",
  },

  blog: {
    title: "博客",
    lead: "来自 Hungi 团队的学习技巧、新课程和消息。",
    empty: "这个语言还没有文章。",
    back: "全部文章",
    published: "发布于",
    alsoIn: "其他语言",
    otherLanguages: "其他语言的文章",
  },

  footer: {
    tagline: "会听你说话的 AI 语言陪练。",
    product: "Hungi",
    legal: "法律",
    terms: "使用条款",
    privacy: "隐私政策",
    support: "支持",
    deleteAccount: "删除账号",
    rights: "xDev. Hungi AI 由 xDev 制作。",
  },

  englishNote: "本页以英文显示。",

  notFound: {
    title: "这个页面不存在。",
    body: "链接可能已过期或输入有误。",
    home: "回到 Hungi 首页",
  },
};

export default zh;
