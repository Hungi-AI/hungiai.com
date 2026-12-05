import type { Dict } from "./types";

/** Vietnamese, translated from en.ts. Product words as in the app (app/src/i18n/catalog/vi). */
const vi: Dict = {
  htmlLang: "vi",
  languageName: "Tiếng Việt",

  meta: {
    title: "Hungi AI: gia sư ngôn ngữ AI biết lắng nghe bạn nói",
    description: "Nói một câu, Hungi chấm trên thang 100, chỉ chữ cần sửa và giải thích bằng tiếng của bạn. Học tiếng Anh, tiếng Nhật hoặc tiếng Trung.",
    blogTitle: "Blog Hungi",
    blogDescription: "Mẹo học và tin tức từ nhóm Hungi.",
  },

  nav: {
    skip: "Tới nội dung",
    ai: "Cách hoạt động",
    courses: "Khoá học",
    plus: "Plus",
    about: "Về chúng tôi",
    blog: "Blog",
    download: "Tải Hungi",
    language: "Ngôn ngữ",
    menu: "Menu",
  },

  hero: {
    title: "Gia sư AI lắng nghe từng chữ bạn nói",
    lead: "Bạn nói một câu. Hungi chấm trên thang 100, chỉ ra chữ cần sửa và giải thích bằng tiếng của bạn. Tiếng Anh, tiếng Nhật hoặc tiếng Trung, mỗi bài 5 đến 10 phút.",
    proof: "Miễn phí trên App Store cho iPhone và iPad. Bản Android đang thử nghiệm trên Google Play.",
    card: {
      step: "Nói",
      verdict: "Gần đúng rồi",
      heard: "Mình nghe được",
      score: "Điểm câu này {pct} trên 100",
      fix: "Sửa",
      alt: "Kết quả phần Nói của Hungi: câu “Nice to meet you” được 86 trên 100. Hungi nghe thành “meat”, nên chữ “meet” được đánh dấu cần sửa.",
    },
  },

  ai: {
    title: "AI làm gì trong mỗi bài học",
    lead: "Hungi được xây quanh một mô hình biết nghe bạn nói, trả lời bạn và kiểm tra bài của bạn. Bốn việc nó làm cho bạn:",
    items: [
      { name: "Chấm cách bạn nói", body: "Mỗi câu bạn nói được chấm trên thang 100. Chữ nói đúng chuyển xanh, chữ cần sửa được đánh dấu kèm điều Hungi nghe được." },
      { name: "Nói chuyện với bạn", body: "Gọi Hungi và đóng vai ở quán cà phê, sân bay, khách sạn hay chỗ làm. Hungi đáp lại, sửa nhẹ nhàng và đưa lại những câu lần trước bạn nói chưa đúng." },
      { name: "Giải thích vì sao", body: "Trả lời chưa đúng? Bấm Vì sao? và Hungi giải thích bằng tiếng của bạn, dựa đúng vào đáp án của bài." },
      { name: "Tìm đúng trình độ", body: "Nói chuyện với Hungi 10 phút để biết trình độ hiện tại. Bài thi thử theo khung CEFR từ A1 đến C2 chấm phần viết và nói theo tiêu chí." },
    ],
    device: "Nếu máy có sẵn mô hình AI riêng (Apple Intelligence trên iPhone, Gemini Nano trên Android), Hungi dùng luôn mô hình đó. Ảnh bạn chụp để tra từ được đọc ngay trên máy và không được lưu lại.",
    altSpeak: "Màn hình Nói của Hungi sau một lần thử: câu “Thank you” được 50 trên 100, còn thiếu một chữ cần nói lại.",
    altTalk: "Nói với Hungi: tình huống gợi ý hôm nay là sân bay, bên dưới là các tình huống khác.",
  },

  lesson: {
    title: "Một bài học, bốn kỹ năng, luôn theo một thứ tự",
    lead: "Nói được thì nghe được. Đọc được thì viết được.",
    steps: [
      { name: "Nói", body: "Nghe câu mẫu rồi nói theo. Hungi chấm điểm và tô màu những chữ cần sửa." },
      { name: "Nghe", body: "Nghe lại chính những câu đó ở tốc độ thật, rồi chọn nghĩa." },
      { name: "Đọc", body: "Một bài đọc ngắn hoặc một điểm ngữ pháp của bài." },
      { name: "Viết", body: "Viết lại một câu của bài. Ở các bậc đầu, bạn viết tay ngay trên màn hình." },
    ],
    alt: "Phần mở đầu một bài học trong Hungi: bài hôm nay với bốn kỹ năng.",
  },

  courses: {
    title: "Ba ngôn ngữ, học từ chữ đầu tiên",
    lead: "Chưa biết bắt đầu từ đâu? Hungi tìm trình độ của bạn trước. Muốn đổi khoá học lúc nào cũng được.",
    items: [
      { name: "Tiếng Anh", glyph: "Aa", line: "Từ những âm đầu tiên đến C2, có giọng Anh và giọng Mỹ.", levels: ["Nền móng", "Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"] },
      { name: "Tiếng Nhật", glyph: "あ", line: "Bảng chữ kana trước, rồi JLPT N5 và N4, có furigana trên chữ Hán.", levels: ["Nền móng", "Bảng chữ cái", "N5", "N4"] },
      { name: "Tiếng Trung", glyph: "中", line: "Pinyin và thanh điệu, rồi tiếng Trung đi làm HSK 1–2, bằng chữ giản thể.", levels: ["Pinyin và thanh điệu", "HSK 1–2"] },
    ],
  },

  native: {
    title: "Hungi giải thích mọi thứ bằng tiếng của bạn",
    body: "Mọi gợi ý, chỗ sửa và lời giải thích đều bằng ngôn ngữ bạn chọn. Đổi trong ứng dụng lúc nào cũng được.",
  },

  more: {
    title: "Trong ứng dụng còn có",
    items: [
      { name: "Từ điển offline", body: "Tải từ điển về máy rồi tra từ không cần mạng." },
      { name: "Tra bằng camera", body: "Chụp thực đơn hay biển hiệu. Ảnh được đọc ngay trên máy và không được lưu lại." },
      { name: "44 video âm", body: "Mỗi âm tiếng Anh có một video ngắn, kèm cách đặt miệng." },
      { name: "Ôn tập như chơi", body: "Cho Hungi ăn những từ cần ôn hôm nay. Mỗi từ quay lại đúng lúc bạn sắp quên." },
      { name: "Bạn bè và bảng xếp hạng", body: "Kết bạn bằng mã, cùng xem bảng xếp hạng tuần và nhận thử thách tuần. Không có gì được chia sẻ cho tới khi bạn bật lên." },
      { name: "Gói chủ đề", body: "Những bộ bài ngắn cho giao tiếp hằng ngày, du lịch, ăn uống, đi khám, công việc văn phòng và phỏng vấn xin việc." },
    ],
    altDict: "Từ điển của Hungi: từ “daughter” với giọng Anh, giọng Mỹ và câu ví dụ.",
    altIpa: "Âm /æ/ trong Hungi: một video ngắn và cách đặt miệng.",
  },

  plans: {
    title: "Học miễn phí. Plus để nói nhiều hơn.",
    lead: "Bài học vẫn miễn phí cho mọi người. Cả hai gói đều có toàn bộ khoá học, từ điển và ôn tập.",
    free: {
      name: "Miễn phí",
      lines: ["Bài học, ôn tập và từ điển mỗi ngày", "Gọi Hungi vài lần mỗi ngày", "Đánh giá trình độ mỗi 30 ngày", "Một quảng cáo ngắn sau bài học, tối đa 2 lần mỗi ngày"],
    },
    plus: {
      name: "Hungi Plus",
      lines: ["Gọi Hungi thoải mái, tới 60 lần mỗi ngày", "Đánh giá trình độ mỗi tuần", "Mọi gói chủ đề có nhãn Plus", "Không quảng cáo, học liền mạch", "Gói tháng, gói năm, hoặc gói Gia đình theo năm tối đa 6 người"],
    },
    note: "Ứng dụng hiện giá theo đơn vị tiền của bạn trước khi bạn mua.",
  },

  about: {
    title: "Về Hungi AI",
    body: "Hungi AI do xDev làm. Hungi, linh vật của chúng tôi, là một chú cún Phú Quốc “đói chữ”. Chúng tôi bắt đầu với người học Việt Nam. Giờ ứng dụng giải thích mọi bài học bằng bảy ngôn ngữ.",
    facts: [
      { label: "Có trên App Store", value: "Từ 29/11/2026" },
      { label: "Khoá học", value: "Tiếng Anh, tiếng Nhật, tiếng Trung" },
      { label: "Ngôn ngữ giao diện", value: "7" },
      { label: "Android", value: "Đang thử nghiệm trên Google Play" },
    ],
    founderRole: "Người sáng lập",
    contact: "Liên hệ",
  },

  faq: {
    title: "Hỏi đáp",
    items: [
      { q: "Hungi dùng được trên điện thoại nào?", a: "iPhone và iPad, có trên App Store. Bản Android đang thử nghiệm trên Google Play và sẽ sớm mở cho mọi người." },
      { q: "Hungi có miễn phí không?", a: "Có. Mọi khoá học, từ điển và ôn tập đều miễn phí. Plus có thêm lượt gọi Hungi, đánh giá trình độ mỗi tuần, mọi gói chủ đề có nhãn Plus và không quảng cáo." },
      { q: "Mình học được những tiếng nào?", a: "Tiếng Anh từ những âm đầu tiên đến C2, tiếng Nhật tới JLPT N4, và tiếng Trung từ pinyin tới HSK 1–2." },
      { q: "Làm sao để huỷ gói Plus?", a: "Gói Plus mua trên iPhone hay iPad được quản lý và huỷ trong Cài đặt của máy, ở phần gói đăng ký của tài khoản Apple." },
      { q: "Làm sao để xoá tài khoản?", a: "Ngay trong ứng dụng, hoặc làm theo các bước trên trang xoá tài khoản. Dữ liệu học của bạn cũng được xoá theo." },
    ],
    deleteLink: "Trang xoá tài khoản",
  },

  close: {
    title: "Bắt đầu với một câu ngay hôm nay.",
    line: "Miễn phí trên App Store, cho iPhone và iPad.",
  },

  blog: {
    title: "Blog",
    lead: "Mẹo học, bài học mới và tin tức từ nhóm Hungi.",
    empty: "Chưa có bài viết bằng ngôn ngữ này.",
    back: "Tất cả bài viết",
    published: "Đăng ngày",
    alsoIn: "Còn có bằng",
    otherLanguages: "Bài viết bằng ngôn ngữ khác",
  },

  footer: {
    tagline: "Gia sư ngôn ngữ AI biết lắng nghe.",
    product: "Hungi",
    legal: "Pháp lý",
    terms: "Điều khoản sử dụng",
    privacy: "Chính sách quyền riêng tư",
    support: "Hỗ trợ",
    deleteAccount: "Xoá tài khoản",
    rights: "xDev. Hungi AI do xDev làm.",
  },

  englishNote: "Trang này hiển thị bằng tiếng Anh.",

  notFound: {
    title: "Trang này không tồn tại.",
    body: "Có thể đường dẫn đã cũ hoặc bị gõ sai.",
    home: "Về trang chủ Hungi",
  },
};

export default vi;
