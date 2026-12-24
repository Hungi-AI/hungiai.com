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
    pricing: "요금",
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
    lead: "Hungi는 내 말을 듣고, 대답하고, 답을 확인해요. 이런 네 가지를 해요.",
    items: [
      { name: "말하기를 채점해요", body: "레슨에서 따라 말한 문장마다 100점 만점으로 점수를 받아요. 맞게 말한 단어는 초록색, 고칠 단어는 Hungi가 들은 말과 함께 표시돼요." },
      { name: "함께 대화해요", body: "Hungi와 통화하며 카페, 공항, 호텔, 회사에서 역할극을 해요. Hungi가 대답하고 부드럽게 고쳐 줘요." },
      { name: "이유를 설명해요", body: "틀렸나요? 왜요?를 누르면 Hungi가 레슨 정답에 맞춰 내 언어로 설명해요." },
      { name: "내 수준을 찾아요", body: "Hungi와 짧게 대화하면 영어 수준을 추정해 줘요. 영어 CEFR 모의고사는 A1부터 C2까지 있어요." },
    ],
    device: "자체 AI 모델이 있는 휴대폰(iPhone의 Apple Intelligence, Android의 Gemini Nano)에서는 그 모델이 Hungi의 답변을 쓰고, 지난번에 틀린 문장을 다시 꺼내 주고, 모의고사의 쓰기와 말하기를 채점해요. 다른 휴대폰은 미리 준비된 답변을 사용하고, 이 두 부분은 채점하지 않아요. 단어를 찾으려고 찍은 사진은 휴대폰에서 읽고 저장하지 않아요.",
    altSpeak: "한 번 말한 뒤의 Hungi 말하기 화면: “Thank you”가 100점 중 50점, 다시 말할 단어가 표시돼 있어요.",
    altTalk: "Hungi와 말하기: 오늘 추천 상황은 공항이고, 아래에 다른 상황이 있어요.",
  },

  lesson: {
    title: "말하기, 듣기, 읽기, 쓰기, 이 순서대로",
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
    lead: "영어를 어디서 시작할지 모르겠다면 테스트로 먼저 수준을 찾아요. 일본어와 중국어는 처음부터 시작해요. 코스는 언제든 바꿀 수 있어요.",
    items: [
      { name: "영어", glyph: "Aa", line: "첫 소리부터 C2까지, 영국식과 미국식 발음으로.", levels: ["기초", "Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"] },
      { name: "일본어", glyph: "あ", line: "가나부터 시작해 JLPT N5와 N4까지, 한자 위에 후리가나.", levels: ["기초", "가나", "N5", "N4"] },
      { name: "중국어", glyph: "中", line: "병음과 성조, 그다음 HSK 1–2 직장 중국어, 간체자로.", levels: ["병음과 성조", "HSK 1–2"] },
    ],
  },

  native: {
    title: "Hungi는 레슨을 내 언어로 설명해요",
    body: "힌트와 설명이 내가 고른 언어로 나와요. 앱에서 언제든 바꿀 수 있어요.",
  },

  more: {
    title: "앱에는 이런 것도 있어요",
    items: [
      { name: "오프라인 사전", body: "영어, 일본어, 중국어 단어의 뜻을 베트남어로 보여 줘요. 앱 안에 들어 있어 인터넷 없이도 쓸 수 있어요." },
      { name: "카메라로 찾기", body: "영어 메뉴판이나 간판을 찍고 단어를 누르세요. 사진은 휴대폰에서 읽고 저장하지 않아요." },
      { name: "발음 영상 44개", body: "영어의 모든 소리마다 입 모양을 보여 주는 짧은 영상이 있어요." },
      { name: "게임처럼 복습", body: "오늘 복습할 단어를 Hungi에게 먹여 주세요. 단어는 잊어버리기 직전에 다시 나와요." },
      { name: "계정이 필요 없어요", body: "레슨, 복습, 발음 영상, 모의고사가 앱 안에 들어 있어요. 학습 진도는 내 휴대폰에 저장돼요." },
      { name: "주제 팩", body: "일상 대화, 여행, 외식, 병원, 사무실 업무, 취업 면접을 위한 짧은 영어 레슨 묶음." },
    ],
    altDict: "Hungi 사전: 영국식과 미국식 발음, 예문이 있는 단어 “daughter”.",
    altIpa: "Hungi의 /æ/ 소리: 짧은 영상과 입 모양.",
  },

  plans: {
    title: "모두 무료예요. 한 번 구매하면 광고가 사라져요.",
    lead: "레슨, 튜터, 모의고사는 모두에게 무료이고 하루 횟수 제한이 없어요. 구독은 없어요.",
    free: {
      name: "무료",
      lines: ["모든 코스, 레슨, 복습", "Hungi와 통화, 실력 평가, 모의고사를 하루 횟수 제한 없이", "모든 주제 팩", "광고는 하루 최대 3번"],
    },
    noAds: {
      name: "광고 영구 제거",
      lines: ["앱에서 광고가 모두 사라져요", "단 한 번만 결제, 자동 갱신 없음", "같은 Apple 또는 Google 계정을 쓰는 모든 기기에서 적용"],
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
      { q: "Hungi는 무료인가요?", a: "네. 모든 레슨, 튜터, 모의고사가 무료이고 하루 횟수 제한이 없어요. 광고가 있으며, 앱에서 한 번 구매하면 광고가 영구히 사라져요." },
      { q: "어떤 언어를 배울 수 있나요?", a: "첫 소리부터 C2까지의 영어, JLPT N4까지의 일본어, 병음부터 HSK 1–2까지의 중국어예요." },
      { q: "1.x 버전에서 산 Hungi Plus는 어떻게 해지하나요?", a: "1.x 버전은 더 이상 작동하지 않으니, 구독이 남아 있다면 해지하세요. 스토어에서 해지해요. iPhone이나 iPad는 기기 설정의 Apple 계정 구독에서, Android는 Google Play의 구독에서 할 수 있어요. 2.0으로 업데이트해도 자동으로 해지되지 않아요." },
      { q: "계정이나 데이터는 어떻게 삭제하나요?", a: "Hungi 2.0에는 계정이 없어요. 학습 데이터는 앱 설정에서 삭제해요. 1.x 버전을 썼다면 예전 서버에 있던 계정은 이미 삭제됐어요. 남은 정보를 삭제하는 방법은 여기에 있어요:" },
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
