import type { Dict } from "./types";

/** Korean, translated from en.ts. Product words as in the app (app/src/i18n/catalog/ko). */
const ko: Dict = {
  htmlLang: "ko",
  languageName: "한국어",

  meta: {
    title: "Hungi AI: 내 말을 듣는 AI 언어 튜터",
    description: "문장을 말하면 Hungi가 100점 만점으로 채점하고, 고칠 단어를 표시하고, 이유를 내 언어로 설명해요. 영어, 일본어, 중국어를 배워요.",
    blogTitle: "Hungi 블로그",
    blogDescription: "Hungi 팀의 학습 팁과 소식.",
  },

  nav: {
    skip: "본문으로 건너뛰기",
    ai: "작동 방식",
    courses: "코스",
    plus: "Plus",
    about: "소개",
    blog: "블로그",
    download: "Hungi 다운로드",
    language: "언어",
    menu: "메뉴",
  },

  hero: {
    title: "내가 말하는 모든 단어를 듣는 AI 튜터",
    lead: "문장을 말해 보세요. Hungi가 100점 만점으로 채점하고, 고칠 단어를 표시하고, 내 언어로 설명해요. 영어, 일본어, 중국어를 레슨당 5~10분씩.",
    proof: "iPhone과 iPad용으로 App Store에서 무료. Android는 Google Play에서 테스트 중이에요.",
    card: {
      step: "말하기",
      verdict: "거의 맞았어요",
      heard: "들린 말",
      score: "이 문장은 100점 중 {pct}점",
      fix: "고치기",
      alt: "Hungi의 말하기 결과: “Nice to meet you” 문장이 100점 중 86점. Hungi가 “meat”로 들어서 “meet”에 고칠 표시가 있어요.",
    },
  },

  ai: {
    title: "레슨마다 AI가 하는 일",
    lead: "Hungi는 내 말을 듣고, 대답하고, 답을 확인하는 모델을 중심으로 만들어졌어요. 이런 네 가지를 해요.",
    items: [
      { name: "말하기를 채점해요", body: "말한 문장마다 100점 만점으로 점수를 받아요. 맞게 말한 단어는 초록색, 고칠 단어는 Hungi가 들은 말과 함께 표시돼요." },
      { name: "함께 대화해요", body: "Hungi와 통화하며 카페, 공항, 호텔, 회사에서 역할극을 해요. Hungi가 대답하고 부드럽게 고쳐 주고, 지난번에 틀린 문장을 다시 꺼내 줘요." },
      { name: "이유를 설명해요", body: "틀렸나요? 왜요?를 누르면 Hungi가 레슨 정답에 맞춰 내 언어로 설명해요." },
      { name: "내 수준을 찾아요", body: "Hungi와 10분 대화하면 지금 수준을 알 수 있어요. A1부터 C2까지 CEFR 모의고사가 쓰기와 말하기를 기준표에 따라 채점해요." },
    ],
    device: "휴대폰에 자체 AI 모델이 있으면(iPhone의 Apple Intelligence, Android의 Gemini Nano) Hungi가 그 모델을 써요. 단어를 찾으려고 찍은 사진은 휴대폰에서 읽고 저장하지 않아요.",
    altSpeak: "한 번 말한 뒤의 Hungi 말하기 화면: “Thank you”가 100점 중 50점, 다시 말할 단어가 표시돼 있어요.",
    altTalk: "Hungi와 말하기: 오늘 추천 상황은 공항이고, 아래에 다른 상황이 있어요.",
  },

  lesson: {
    title: "레슨 하나, 기술 네 가지, 항상 같은 순서",
    lead: "말할 수 있으면 들을 수 있고, 읽을 수 있으면 쓸 수 있어요.",
    steps: [
      { name: "말하기", body: "예문을 듣고 따라 말해요. Hungi가 채점하고 고칠 단어에 색을 칠해요." },
      { name: "듣기", body: "같은 문장을 실제 속도로 다시 듣고 뜻을 골라요." },
      { name: "읽기", body: "짧은 글 또는 레슨의 문법 하나." },
      { name: "쓰기", body: "레슨의 문장 하나를 써요. 초반 단계에서는 화면에 손으로 써요." },
    ],
    alt: "Hungi 레슨의 시작 화면: 네 가지 기술이 있는 오늘의 레슨.",
  },

  courses: {
    title: "세 가지 언어, 첫 단어부터",
    lead: "어디서 시작할지 모르겠다면 Hungi가 먼저 수준을 찾아 줘요. 코스는 언제든 바꿀 수 있어요.",
    items: [
      { name: "영어", glyph: "Aa", line: "첫 소리부터 C2까지, 영국식과 미국식 발음으로.", levels: ["기초", "Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"] },
      { name: "일본어", glyph: "あ", line: "가나부터 시작해 JLPT N5와 N4까지, 한자 위에 후리가나.", levels: ["기초", "가나", "N5", "N4"] },
      { name: "중국어", glyph: "中", line: "병음과 성조, 그다음 HSK 1–2 직장 중국어, 간체자로.", levels: ["병음과 성조", "HSK 1–2"] },
    ],
  },

  native: {
    title: "Hungi는 모든 것을 내 언어로 설명해요",
    body: "힌트, 교정, 설명이 모두 내가 고른 언어로 나와요. 앱에서 언제든 바꿀 수 있어요.",
  },

  more: {
    title: "앱에는 이런 것도 있어요",
    items: [
      { name: "오프라인 사전", body: "사전을 내려받으면 인터넷 없이도 단어를 찾을 수 있어요." },
      { name: "카메라로 찾기", body: "메뉴판이나 간판을 찍어 보세요. 사진은 휴대폰에서 읽고 저장하지 않아요." },
      { name: "발음 영상 44개", body: "영어의 모든 소리마다 입 모양을 보여 주는 짧은 영상이 있어요." },
      { name: "게임처럼 복습", body: "오늘 복습할 단어를 Hungi에게 먹여 주세요. 단어는 잊어버리기 직전에 다시 나와요." },
      { name: "친구와 순위표", body: "코드로 친구를 추가하고 주간 순위표와 주간 챌린지를 함께해요. 직접 켜기 전에는 아무것도 공유되지 않아요." },
      { name: "주제 팩", body: "일상 대화, 여행, 외식, 병원, 사무실 업무, 취업 면접을 위한 짧은 레슨 묶음." },
    ],
    altDict: "Hungi 사전: 영국식과 미국식 발음, 예문이 있는 단어 “daughter”.",
    altIpa: "Hungi의 /æ/ 소리: 짧은 영상과 입 모양.",
  },

  plans: {
    title: "무료로 배우고, Plus로 더 많이 말해요.",
    lead: "레슨은 모두에게 계속 무료예요. 두 요금제 모두 모든 코스, 사전, 복습이 있어요.",
    free: {
      name: "무료",
      lines: ["매일 모든 레슨, 복습, 사전", "하루 몇 번 Hungi와 통화", "30일마다 실력 평가", "레슨 후 짧은 광고, 하루 최대 2번"],
    },
    plus: {
      name: "Hungi Plus",
      lines: ["튜터와 자유롭게 통화, 하루 최대 60번", "매주 실력 평가", "모든 Plus 주제 팩", "광고 없이 끊김 없는 학습", "월간, 연간, 또는 최대 6명이 함께 쓰는 패밀리 연간"],
    },
    note: "앱에서 구매 전에 내 통화로 가격을 보여 줘요.",
  },

  about: {
    title: "Hungi AI 소개",
    body: "Hungi AI는 xDev가 만들어요. 마스코트 Hungi는 단어에 배고픈 푸꾸옥 출신 강아지예요. 베트남 학습자와 함께 시작했고, 지금은 앱이 모든 레슨을 일곱 가지 언어로 설명해요.",
    facts: [
      { label: "App Store 출시", value: "2026년 11월 29일부터" },
      { label: "코스", value: "영어, 일본어, 중국어" },
      { label: "앱 언어", value: "7" },
      { label: "Android", value: "Google Play에서 테스트 중" },
    ],
    founderRole: "창업자",
    contact: "문의",
  },

  faq: {
    title: "자주 묻는 질문",
    items: [
      { q: "Hungi는 어떤 휴대폰에서 쓸 수 있나요?", a: "App Store에서 받을 수 있는 iPhone과 iPad예요. Android는 Google Play에서 테스트 중이고 곧 모두에게 열려요." },
      { q: "Hungi는 무료인가요?", a: "네. 모든 코스, 사전, 복습이 무료예요. Plus에는 더 많은 Hungi 통화, 매주 실력 평가, 모든 Plus 주제 팩, 광고 없음이 더해져요." },
      { q: "어떤 언어를 배울 수 있나요?", a: "첫 소리부터 C2까지의 영어, JLPT N4까지의 일본어, 병음부터 HSK 1–2까지의 중국어예요." },
      { q: "Plus는 어떻게 해지하나요?", a: "iPhone이나 iPad에서 산 Plus는 기기 설정의 Apple 계정 구독에서 관리하고 해지해요." },
      { q: "계정은 어떻게 삭제하나요?", a: "앱 안에서, 또는 계정 삭제 페이지의 단계를 따라 하면 돼요. 학습 데이터도 함께 삭제돼요." },
    ],
    deleteLink: "계정 삭제 페이지",
  },

  close: {
    title: "오늘 한 문장으로 시작해 보세요.",
    line: "iPhone과 iPad용, App Store에서 무료.",
  },

  blog: {
    title: "블로그",
    lead: "Hungi 팀의 학습 팁, 새 레슨, 소식.",
    empty: "아직 이 언어로 된 글이 없어요.",
    back: "모든 글",
    published: "게시일",
    alsoIn: "다른 언어",
    otherLanguages: "다른 언어로 된 글",
  },

  footer: {
    tagline: "내 말을 듣는 AI 언어 튜터.",
    product: "Hungi",
    legal: "법적 고지",
    terms: "이용약관",
    privacy: "개인정보 처리방침",
    support: "지원",
    deleteAccount: "계정 삭제",
    rights: "xDev. Hungi AI는 xDev가 만듭니다.",
  },

  englishNote: "이 페이지는 영어로 표시됩니다.",

  notFound: {
    title: "이 페이지는 없어요.",
    body: "링크가 오래됐거나 잘못 입력됐을 수 있어요.",
    home: "Hungi 홈으로 가기",
  },
};

export default ko;
