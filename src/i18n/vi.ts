import type { Dict } from "./types";

/** Vietnamese, translated from en.ts. */
const vi: Dict = {
  htmlLang: "vi",
  languageName: "Tiếng Việt",
  legalLang: "vi",

  meta: {
    title: "Hungi: học tiếng Anh, tiếng Nhật cho người Việt",
    description: "Bạn nói một câu, Hungi chấm trên thang 100 rồi chỉ những chữ cần sửa. Mỗi bài 5 đến 10 phút, trên iPhone và iPad.",
    blogTitle: "Blog Hungi",
    blogDescription: "Mẹo học và tin tức từ nhóm Hungi.",
  },

  nav: {
    skip: "Tới nội dung",
    lesson: "Bài học",
    courses: "Khoá học",
    plus: "Plus",
    faq: "Hỏi đáp",
    blog: "Blog",
    download: "Tải Hungi",
    language: "Ngôn ngữ",
    menu: "Menu",
  },

  hero: {
    title: "Học nói tiếng Anh, tiếng Nhật cho người Việt",
    lead: "Bạn nói một câu, Hungi chấm trên thang 100 rồi chỉ ra những chữ cần sửa. Mỗi bài mất 5 đến 10 phút.",
    secondary: "Xem một bài học",
    proof: "Dành cho iPhone và iPad. Bản Android đang thử nghiệm trên Google Play.",
    alt: "Màn hình chính của Hungi với bài học hôm nay, và một câu nói được chấm 86 trên 100, có một chữ cần sửa.",
    card: {
      step: "Nói",
      heard: "Mình nghe được: “{heard}”",
      score: "Điểm câu này {pct} trên 100",
      fix: "Sửa",
    },
  },

  lesson: {
    title: "Một bài học, bốn bước.",
    titleMore: "Luôn theo một thứ tự.",
    alt: "Ba màn hình của ứng dụng: phần mở đầu một bài học với bốn bước, một câu hỏi nghe, và lộ trình khoá học.",
    steps: [
      { name: "Nói", body: "Nghe câu mẫu rồi nói theo. Hungi chấm trên thang 100 và tô màu những chữ cần sửa." },
      { name: "Nghe", body: "Nghe lại chính những câu đó ở tốc độ thật, rồi chọn nghĩa." },
      { name: "Đọc", body: "Một bài đọc ngắn hoặc một điểm ngữ pháp của bài." },
      { name: "Viết", body: "Viết lại một câu của bài. Ở các bậc đầu, bạn viết tay ngay trên màn hình." },
    ],
    end: "Xong bài, Hungi đánh dấu hai cặp: nói được và nghe được, đọc được và viết được.",
  },

  courses: {
    title: "Tiếng Anh từ con số 0 đến C2. Tiếng Nhật đi làm.",
    lead: "Chọn khoá học ở trang Học, muốn đổi lúc nào cũng được. Chưa rõ trình độ? Bài kiểm tra đầu vào tìm chỗ bắt đầu cho bạn.",
    items: [
      { name: "Tiếng Anh", level: "Từ Nền móng đến C2, có giọng Anh và giọng Mỹ", status: "Có trên App Store", available: true },
      { name: "Tiếng Nhật", level: "Bảng chữ kana, N5 và N4 để đi làm ở Nhật, có furigana", status: "Có trên App Store", available: true },
      { name: "Tiếng Trung phổ thông", level: "Khoá học đang được biên soạn", status: "Đang chuẩn bị", available: false },
    ],
    ui: "Mọi lời giải thích, gợi ý và chỗ sửa đều bằng tiếng Việt. Ứng dụng cũng có giao diện tiếng Anh.",
    alt: "Hungi vẫy chào từ một cầu tàu gỗ đầy nắng ở Phú Quốc, bên cạnh ba chiếc thuyền nhỏ chở một hộp thư đỏ, một cổng torii và một chiếc đèn lồng đỏ.",
  },

  plus: {
    title: "Học miễn phí.",
    titleMore: "Plus để nói nhiều hơn.",
    includes: "Cả hai gói đều có toàn bộ khoá học, từ điển, ôn tập và bài kiểm tra đầu vào.",
    plan: { name: "Hungi Plus", who: "Để luyện nói nhiều hơn", lines: ["Gọi Hungi nhiều hơn, thêm câu hỏi cho trợ lý mỗi ngày", "Đánh giá trình độ mỗi tuần", "Mọi gói chủ đề có nhãn Plus", "Không quảng cáo", "Gói tháng, gói năm, hoặc gói Gia đình tối đa 6 người"] },
    free: "Với gói miễn phí, bạn gọi Hungi và hỏi trợ lý vài lần mỗi ngày, học thử bài đầu của mỗi gói chủ đề Plus, và có quảng cáo nhưng không bao giờ chen vào lúc học hay lúc nói.",
    alt: "Màn hình luyện nói của Hungi: tình huống gợi ý hôm nay là sân bay, bên dưới là các tình huống khác để gọi Hungi.",
  },

  call: {
    title: "Gọi Hungi luyện nói theo tình huống thật.",
    body: "Chọn một tình huống, như quán cà phê, sân bay, khách sạn hay chỗ làm, rồi gọi Hungi. Bạn nói, Hungi đáp lại, sửa câu nhẹ nhàng và giải thích bằng tiếng Việt.",
    points: [
      "Hungi nhớ câu bạn từng nói chưa đúng, lần gọi sau sẽ khéo đưa câu đó trở lại.",
      "Khi bạn nói đúng câu đó, Hungi thôi không nhắc nữa.",
      "Hỏi Hungi về ngữ pháp hay cách dùng từ ngay giữa bài học.",
    ],
    link: "Xem Plus có thêm gì",
    alt: "Buổi tối ở nhà: một chú khoảng sáu mươi tuổi ngồi trên ghế sofa nói chuyện với điện thoại, Hungi ngồi bên cạnh lắng nghe; phía trên là quầy làm thủ tục ở sân bay, tình huống hai bên đang tập.",
  },

  review: {
    title: "Tra từ, rồi ôn từ như chơi.",
    titleMore: "Mỗi từ quay lại đúng lúc bạn sắp quên.",
    cards: [
      {
        title: "Tra từ hoặc chụp chữ",
        body: "Gõ một từ vào ô tra từ, hoặc chụp thực đơn hay biển hiệu. Ảnh được đọc ngay trên điện thoại và không được lưu lại.",
        alt: "Một quầy hàng ăn ở Phú Quốc: một chị giơ điện thoại chụp bảng thực đơn, Hungi soi bảng bằng một chiếc kính lúp.",
      },
      {
        title: "Cho Hungi ăn những từ cần ôn hôm nay",
        body: "Một ván vài phút, nhiều nhất tám từ, không có đồng hồ. Ghép đúng một cặp, Hungi ăn luôn chữ đó. Từ nào bạn trả lời chưa đúng sẽ quay lại ở cuối ván.",
        alt: "Hungi ngồi nhai ngon lành trước một chiếc bát xanh đầy những miếng chữ, bên cạnh là ba cặp miếng đã ghép đúng.",
      },
    ],
  },

  faq: {
    title: "Hỏi đáp.",
    titleMore: "Về ứng dụng, gói Plus và tài khoản của bạn.",
    items: [
      { q: "Hungi dùng được trên điện thoại nào?", a: "iPhone và iPad, có trên App Store. Bản Android đang thử nghiệm trên Google Play và sẽ sớm mở cho mọi người." },
      {
        q: "Hungi có miễn phí không?",
        a: "Có. Mọi khoá học đều miễn phí, cả từ điển và ôn tập. Plus có thêm lượt gọi và câu hỏi mỗi ngày, đánh giá trình độ mỗi tuần, mọi gói chủ đề có nhãn Plus và không quảng cáo.",
      },
      { q: "Gói Plus giá bao nhiêu?", a: "Ứng dụng hiện giá theo đơn vị tiền của bạn trước khi bạn mua. Bạn có thể chọn gói tháng, gói năm, hoặc gói Gia đình tối đa 6 người." },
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
    readMore: "Đọc bài",
    back: "Tất cả bài viết",
    published: "Đăng ngày",
    alsoIn: "Còn có bằng",
  },

  footer: {
    tagline: "Trợ lý học ngôn ngữ cho người Việt.",
    product: "Hungi",
    legal: "Pháp lý",
    terms: "Điều khoản sử dụng",
    privacy: "Chính sách quyền riêng tư",
    support: "Hỗ trợ",
    deleteAccount: "Xoá tài khoản",
    rights: "Hungi AI",
  },

  notFound: {
    title: "Trang này không tồn tại.",
    body: "Có thể đường dẫn đã cũ hoặc bị gõ sai.",
    home: "Về trang chủ Hungi",
  },
};

export default vi;
