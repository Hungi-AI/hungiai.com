import type { Dict } from "./types";

/** Vietnamese, translated from en.ts. */
const vi: Dict = {
  htmlLang: "vi",
  languageName: "Tiếng Việt",
  legalLang: "vi",

  meta: {
    title: "Hungi AI: trợ lý học ngôn ngữ cho người Việt",
    description:
      "Bạn nói một câu, Hungi chấm ngay và chỉ chỗ cần sửa. Tiếng Anh từ con số 0 đến C2 và tiếng Nhật đi làm, mỗi ngày vài phút.",
    blogTitle: "Blog Hungi",
    blogDescription: "Mẹo học và tin tức từ nhóm Hungi.",
  },

  nav: {
    skip: "Tới nội dung",
    home: "Hungi",
    blog: "Blog",
    download: "Tải về",
    language: "Ngôn ngữ",
  },

  store: {
    appStoreSmall: "Tải về trên",
    appStore: "App Store",
    playSmall: "Tải về trên",
    play: "Google Play",
    playSoon: "Sắp có",
  },

  hero: {
    title: "Nói một ngôn ngữ mới, mỗi ngày vài phút.",
    method: "Nói được thì nghe được, đọc được thì viết được.",
    lead:
      "Hungi là chú cún Phú Quốc đói chữ. Bạn nói một câu, Hungi nghe, chấm ngay và chỉ những chữ cần sửa. Dành cho người Việt, kể cả người bắt đầu từ con số 0.",
    alt:
      "Buổi sáng ở một quán nhỏ bên biển Phú Quốc: một cô ngoài năm mươi tuổi nói một câu vào điện thoại, chú cún Hungi ngồi trên bàn, đưa chân lên tai lắng nghe.",
  },

  languages: {
    title: "Những ngôn ngữ bạn có thể học ngay hôm nay.",
    body: "Một ứng dụng, một cách học, không chỉ một ngôn ngữ. Chọn khoá học ở trang Học, muốn đổi lúc nào cũng được.",
    items: [
      { name: "Tiếng Anh", level: "Từ con số 0 đến C2, có giọng Anh và giọng Mỹ", status: "Có trên App Store", available: true },
      { name: "Tiếng Nhật", level: "Tiếng Nhật đi làm: bảng chữ cái kana, N5 và N4, có furigana", status: "Có trên App Store", available: true },
      { name: "Tiếng Trung phổ thông", level: "Đang được biên soạn", status: "Đang chuẩn bị", available: false },
    ],
    ui: "Mọi lời giải thích, gợi ý và chỗ sửa đều bằng tiếng Việt. Ứng dụng cũng có giao diện tiếng Anh.",
    alt: "Hungi ngồi trên một cầu tàu gỗ ở Phú Quốc, bên cạnh ba chiếc thuyền nhỏ màu san hô, xanh dương và xanh bạc hà, mỗi chiếc gợi một ngôn ngữ: một hộp thư đỏ, một cổng torii nhỏ và một chiếc đèn lồng giấy.",
  },

  skills: {
    title: "Bốn kỹ năng trong một bài.",
    body: "Mỗi bài đi đủ bốn bước, luôn theo một thứ tự. Bạn nói trước, rồi nghe lại chính những câu vừa nói, sau đó đọc và viết.",
    alt: "Bốn chú Hungi đứng thành một hàng: một chú đang nói, một chú đưa chân lên tai để nghe, một chú đọc sách, một chú cầm bút chì viết vào vở.",
    items: [
      { name: "Nói", body: "Nghe câu mẫu rồi nói theo. Hungi chấm trên thang 100 và tô màu những chữ cần sửa." },
      { name: "Nghe", body: "Nghe lại chính những câu đó ở tốc độ thật, rồi chọn nghĩa." },
      { name: "Đọc", body: "Một bài đọc ngắn hoặc một điểm ngữ pháp của bài." },
      { name: "Viết", body: "Viết lại một câu của bài. Ở các bậc đầu, bạn viết tay ngay trên màn hình." },
    ],
    end: "Mỗi bài mất 5 đến 10 phút. Xong bài, Hungi đánh dấu hai cặp: nói được, nghe được và đọc được, viết được.",
  },

  japanese: {
    title: "Tiếng Nhật đi làm ở Nhật.",
    body: "Khoá tiếng Nhật bắt đầu từ bảng chữ cái kana, rồi đi qua sơ cấp N5 và N4, theo chủ đề công việc và đời sống ở Nhật.",
    points: [
      "Chữ Hán có cách đọc (furigana) phía trên. Bạn có thể tắt ở Tôi › Cài đặt.",
      "Chạm vào tên khoá học ở trang Học để chuyển giữa tiếng Anh và tiếng Nhật.",
      "Bài nào cũng đủ bốn bước như nhau: nói, nghe, đọc, viết.",
    ],
    alt: "Một phòng nghỉ nhỏ ở một nơi làm việc tại Nhật: một người lao động Việt Nam tập nói một câu vào điện thoại, Hungi ngồi trên chiếc ghế đẩu bên cạnh, đưa chân lên tai.",
  },

  call: {
    title: "Gọi Hungi luyện nói theo tình huống thật.",
    body: "Chọn một tình huống, như quán cà phê, sân bay, khách sạn hay chỗ làm, rồi gọi Hungi. Bạn nói, Hungi đáp lại, sửa câu nhẹ nhàng và giải thích bằng tiếng Việt.",
    points: [
      "Hungi nhớ câu bạn từng nói chưa đúng, lần gọi sau sẽ khéo đưa câu đó trở lại.",
      "Khi bạn nói đúng câu đó, Hungi khen một dòng và thôi không nhắc nữa.",
      "Hỏi Hungi về ngữ pháp hay cách dùng từ ngay giữa bài học.",
    ],
    alt: "Buổi tối ở nhà: một chú khoảng sáu mươi tuổi ngồi trên ghế sofa, cầm điện thoại nói chuyện. Hungi ngồi bên cạnh lắng nghe, phía trên là hình một quầy làm thủ tục ở sân bay, tình huống hai bên đang tập.",
  },

  lookup: {
    title: "Tra từ hoặc chụp chữ.",
    body: "Gặp một từ lạ, bạn gõ vào ô tra từ. Gặp chữ trên thực đơn, biển hiệu hay trang sách, bạn chụp lại hoặc chọn một ảnh có sẵn, Hungi đọc chữ trong ảnh để bạn tra.",
    points: [
      "Lưu từ vào Sổ từ, Hungi sẽ nhắc bạn ôn lại.",
      "Ảnh được đọc ngay trên điện thoại và không được lưu lại.",
    ],
    alt: "Một quầy hàng ăn ở Phú Quốc: một chị giơ điện thoại chụp tấm bảng thực đơn, Hungi đứng trên ghế nhựa bên cạnh, soi bảng bằng một chiếc kính lúp.",
  },

  play: {
    title: "Ôn từ như chơi.",
    body: "Từ đã học sẽ quay lại đúng lúc bạn sắp quên. Hungi biến buổi ôn thành một ván chơi ngắn: không có đồng hồ, trả lời chưa đúng cũng không mất gì.",
    points: [
      "**Ghép cặp.** Cuối buổi ôn, bạn ghép từng từ với nghĩa của nó. Ghép đúng, Hungi ăn luôn chữ đó.",
      "**Cho Hungi ăn chữ.** Một ván vài phút với những từ đến hạn ôn hôm nay, nhiều nhất tám từ.",
      "Từ nào bạn trả lời chưa đúng, Hungi mời lại một lần ở cuối ván.",
    ],
    alt: "Hungi ngồi nhai ngon lành trước một chiếc bát xanh đầy những miếng chữ, bên cạnh là ba cặp miếng đã ghép đúng.",
  },

  path: {
    title: "Một lộ trình, từ mất gốc đến C2.",
    body: "Với tiếng Anh, bạn bắt đầu ở chặng Nền móng với câu cứu nguy, chữ cái, con số và âm cuối, rồi lên từng bậc. Chưa biết mình đang ở đâu thì làm bài kiểm tra đầu vào, Hungi xếp chỗ bắt đầu cho bạn.",
    points: [
      "Mục Khó nhớ gom những chỗ người Việt hay nhầm: make và do, say và tell, in, on, at, âm cuối, trọng âm.",
    ],
    alt: "Một sườn đồi bên biển Phú Quốc có bảy bậc thềm rộng dẫn lên ngọn hải đăng. Hungi đứng ở bậc thứ hai, vẫy hai người học đang bước lên bậc đầu tiên.",
    stages: ["Nền móng", "A1", "A2", "B1", "B2", "C1", "C2"],
    packsTitle: "Gói học theo chủ đề",
    packs: ["Giao tiếp hằng ngày", "Du lịch", "Nhà hàng và mua sắm", "Công việc văn phòng", "Phỏng vấn xin việc", "Sức khoẻ", "IT", "IELTS Speaking khởi động"],
  },

  plus: {
    title: "Học miễn phí. Plus để nói nhiều hơn.",
    body: "Hungi không khoá bài học nào. Plus mở gọi gia sư nhiều hơn, thêm câu hỏi cho trợ lý mỗi ngày, đánh giá trình độ mỗi tuần và bỏ quảng cáo.",
    plans: [
      { name: "Miễn phí", lines: ["Toàn bộ khoá học, từ điển, ôn tập và bài kiểm tra đầu vào", "Gọi Hungi và hỏi trợ lý vài lần mỗi ngày", "Có quảng cáo, không bao giờ chen vào lúc học hay lúc nói"] },
      { name: "Hungi Plus", lines: ["Gọi gia sư nhiều hơn, thêm câu hỏi cho trợ lý mỗi ngày", "Đánh giá trình độ mỗi tuần", "Không quảng cáo", "Plus tháng, Plus năm, Plus Gia đình (tối đa 6 người qua Chia sẻ trong gia đình)"] },
    ],
    note: "Trước khi bạn mua, ứng dụng hiện giá theo đơn vị tiền của bạn. Gói Plus mua trên iPhone và iPad, quản lý và huỷ trong Cài đặt của máy.",
  },

  download: {
    title: "Bắt đầu với một câu ngay hôm nay.",
    body: "Hungi đã có trên App Store cho iPhone và iPad. Bản Android đang thử nghiệm trên Google Play và sẽ sớm mở cho mọi người.",
  },

  blog: {
    title: "Blog",
    lead: "Mẹo học, bài học mới và tin tức từ nhóm Hungi.",
    empty: "Chưa có bài viết bằng ngôn ngữ này.",
    readMore: "Đọc bài",
    back: "Tất cả bài viết",
    published: "Đăng ngày",
    alsoIn: "Bài này còn có bằng",
  },

  footer: {
    tagline: "Trợ lý học ngôn ngữ cho người Việt.",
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
