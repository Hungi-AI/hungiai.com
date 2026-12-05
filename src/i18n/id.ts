import type { Dict } from "./types";

/** Indonesian, translated from en.ts. Product words as in the app (app/src/i18n/catalog/id). */
const id: Dict = {
  htmlLang: "id",
  languageName: "Bahasa Indonesia",

  meta: {
    title: "Hungi AI: tutor bahasa AI yang mendengarkanmu bicara",
    description: "Ucapkan satu kalimat, Hungi memberi nilai dari 100, menandai kata yang perlu diperbaiki, dan menjelaskannya dalam bahasamu. Belajar Inggris, Jepang, atau Mandarin.",
    blogTitle: "Blog Hungi",
    blogDescription: "Tips belajar dan kabar dari tim Hungi.",
  },

  nav: {
    skip: "Lewati ke konten",
    ai: "Cara kerja",
    courses: "Kursus",
    plus: "Plus",
    about: "Tentang",
    blog: "Blog",
    download: "Unduh Hungi",
    language: "Bahasa",
    menu: "Menu",
  },

  hero: {
    title: "Tutor AI yang mendengar setiap kata yang kamu ucapkan",
    lead: "Ucapkan satu kalimat. Hungi memberi nilai dari 100, menandai kata yang perlu diperbaiki, dan menjelaskannya dalam bahasamu. Inggris, Jepang, atau Mandarin, 5 sampai 10 menit per pelajaran.",
    proof: "Gratis di App Store untuk iPhone dan iPad. Android sedang diuji di Google Play.",
    card: {
      step: "Bicara",
      verdict: "Hampir benar",
      heard: "Yang saya dengar",
      score: "Kalimat ini mendapat {pct} dari 100",
      fix: "Perbaiki",
      alt: "Hasil bicara di Hungi: kalimat “Nice to meet you” mendapat 86 dari 100. Hungi mendengar “meat”, jadi “meet” ditandai untuk diperbaiki.",
    },
  },

  ai: {
    title: "Apa yang dilakukan AI di setiap pelajaran",
    lead: "Hungi dibangun di sekitar model yang mendengarmu, menjawabmu, dan memeriksa jawabanmu. Empat hal yang dilakukannya untukmu:",
    items: [
      { name: "Menilai caramu bicara", body: "Setiap kalimat yang kamu ucapkan mendapat nilai dari 100. Kata yang benar berwarna hijau, dan kata yang perlu diperbaiki ditandai bersama apa yang didengar Hungi." },
      { name: "Mengobrol denganmu", body: "Telepon Hungi dan bermain peran di kafe, bandara, hotel, atau kantor. Hungi menjawab, mengoreksi dengan lembut, dan mengulang kalimat yang terlewat sebelumnya." },
      { name: "Menjelaskan alasannya", body: "Jawabanmu salah? Ketuk Kenapa? dan Hungi menjelaskannya dalam bahasamu, sesuai kunci jawaban pelajaran." },
      { name: "Menemukan levelmu", body: "Ngobrol 10 menit dengan Hungi untuk tahu levelmu sekarang. Ujian simulasi CEFR dari A1 sampai C2 menilai tulisan dan ucapanmu berdasarkan rubrik." },
    ],
    device: "Jika ponselmu punya model AI sendiri (Apple Intelligence di iPhone, Gemini Nano di Android), Hungi memakainya. Foto yang kamu ambil untuk mencari kata dibaca di ponsel dan tidak disimpan.",
    altSpeak: "Layar bicara Hungi setelah mencoba: “Thank you” mendapat 50 dari 100, dengan kata yang perlu diucapkan lagi.",
    altTalk: "Ngobrol dengan Hungi: situasi yang disarankan hari ini adalah bandara, dengan situasi lain di bawahnya.",
  },

  lesson: {
    title: "Satu pelajaran, empat keterampilan, selalu dengan urutan ini",
    lead: "Bisa mengucapkan, bisa mendengar. Bisa membaca, bisa menulis.",
    steps: [
      { name: "Bicara", body: "Dengarkan kalimat contoh lalu ucapkan. Hungi memberi nilai dan mewarnai kata yang perlu diperbaiki." },
      { name: "Dengar", body: "Dengarkan kalimat yang sama dengan kecepatan asli, lalu pilih artinya." },
      { name: "Baca", body: "Bacaan singkat atau satu poin tata bahasa dari pelajaran." },
      { name: "Tulis", body: "Tulis satu kalimat dari pelajaran. Di level awal, kamu menulis tangan langsung di layar." },
    ],
    alt: "Awal pelajaran di Hungi: pelajaran hari ini dengan empat keterampilannya.",
  },

  courses: {
    title: "Tiga bahasa, dari kata pertama",
    lead: "Bingung mulai dari mana? Hungi mencari levelmu dulu. Kamu bisa ganti kursus kapan saja.",
    items: [
      { name: "Bahasa Inggris", glyph: "Aa", line: "Dari bunyi pertama sampai C2, dengan aksen Inggris dan Amerika.", levels: ["Dasar", "Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"] },
      { name: "Bahasa Jepang", glyph: "あ", line: "Kana dulu, lalu JLPT N5 dan N4, dengan furigana di atas kanji.", levels: ["Dasar", "Kana", "N5", "N4"] },
      { name: "Bahasa Mandarin", glyph: "中", line: "Pinyin dan nada, lalu Mandarin untuk kerja HSK 1–2, dengan aksara sederhana.", levels: ["Pinyin dan nada", "HSK 1–2"] },
    ],
  },

  native: {
    title: "Hungi menjelaskan semuanya dalam bahasamu",
    body: "Setiap petunjuk, koreksi, dan penjelasan muncul dalam bahasa yang kamu pilih. Ganti di aplikasi kapan saja.",
  },

  more: {
    title: "Juga ada di aplikasi",
    items: [
      { name: "Kamus offline", body: "Unduh kamusnya dan cari kata tanpa koneksi." },
      { name: "Cari dengan kamera", body: "Arahkan ke menu atau papan nama. Foto dibaca di ponsel dan tidak disimpan." },
      { name: "44 video bunyi", body: "Video singkat untuk setiap bunyi bahasa Inggris, dengan cara membentuk mulut." },
      { name: "Mengulang seperti bermain", body: "Beri makan Hungi kata-kata yang perlu diulang hari ini. Setiap kata kembali tepat sebelum kamu lupa." },
      { name: "Teman dan peringkat", body: "Tambah teman dengan kode, lalu bandingkan peringkat mingguan dan ikuti tantangan mingguan. Tidak ada yang dibagikan sampai kamu menyalakannya." },
      { name: "Paket topik", body: "Kumpulan pelajaran singkat untuk obrolan sehari-hari, perjalanan, makan di luar, ke dokter, kerja kantor, dan wawancara kerja." },
    ],
    altDict: "Kamus Hungi: kata “daughter” dengan aksen Inggris dan Amerika serta contoh kalimat.",
    altIpa: "Bunyi /æ/ di Hungi: video singkat dan cara membentuk mulut.",
  },

  plans: {
    title: "Belajar gratis. Plus untuk lebih banyak bicara.",
    lead: "Pelajaran tetap gratis untuk semua orang. Kedua paket berisi semua kursus, kamus, dan pengulangan.",
    free: {
      name: "Gratis",
      lines: ["Semua pelajaran, pengulangan, dan kamus setiap hari", "Beberapa telepon dengan Hungi sehari", "Penilaian kemampuan tiap 30 hari", "Iklan singkat setelah pelajaran, maksimal 2 kali sehari"],
    },
    plus: {
      name: "Hungi Plus",
      lines: ["Telepon tutor sepuasnya, hingga 60 kali sehari", "Penilaian kemampuan tiap minggu", "Semua paket topik Plus", "Tanpa iklan, belajar tanpa gangguan", "Bulanan, tahunan, atau Keluarga tahunan untuk hingga 6 orang"],
    },
    note: "Aplikasi menampilkan harga dalam mata uangmu sebelum kamu membeli.",
  },

  about: {
    title: "Tentang Hungi AI",
    body: "Hungi AI dibuat oleh xDev. Hungi, maskot kami, adalah anak anjing dari Phú Quốc yang lapar kata. Kami mulai dengan pelajar dari Vietnam. Kini aplikasinya menjelaskan setiap pelajaran dalam tujuh bahasa.",
    facts: [
      { label: "Di App Store", value: "Sejak 29 November 2026" },
      { label: "Kursus", value: "Inggris, Jepang, Mandarin" },
      { label: "Bahasa aplikasi", value: "7" },
      { label: "Android", value: "Sedang diuji di Google Play" },
    ],
    founderRole: "Pendiri",
    contact: "Hubungi kami",
  },

  faq: {
    title: "Pertanyaan",
    items: [
      { q: "Hungi bisa dipakai di ponsel apa?", a: "iPhone dan iPad, dari App Store. Android sedang diuji di Google Play dan akan segera dibuka untuk semua orang." },
      { q: "Apakah Hungi gratis?", a: "Ya. Semua kursus, kamus, dan pengulangan gratis. Plus menambah telepon dengan Hungi, penilaian kemampuan mingguan, semua paket topik Plus, dan tanpa iklan." },
      { q: "Bahasa apa saja yang bisa dipelajari?", a: "Bahasa Inggris dari bunyi pertama sampai C2, bahasa Jepang sampai JLPT N4, dan bahasa Mandarin dari pinyin sampai HSK 1–2." },
      { q: "Bagaimana cara membatalkan Plus?", a: "Plus yang dibeli di iPhone atau iPad dikelola dan dibatalkan di Pengaturan perangkat, di bagian langganan Akun Apple-mu." },
      { q: "Bagaimana cara menghapus akun?", a: "Di dalam aplikasi, atau ikuti langkah di halaman penghapusan akun. Data belajarmu ikut terhapus." },
    ],
    deleteLink: "Halaman penghapusan akun",
  },

  close: {
    title: "Mulai dengan satu kalimat hari ini.",
    line: "Gratis di App Store, untuk iPhone dan iPad.",
  },

  blog: {
    title: "Blog",
    lead: "Tips belajar, pelajaran baru, dan kabar dari tim Hungi.",
    empty: "Belum ada tulisan dalam bahasa ini.",
    back: "Semua tulisan",
    published: "Terbit",
    alsoIn: "Juga dalam",
    otherLanguages: "Tulisan dalam bahasa lain",
  },

  footer: {
    tagline: "Tutor bahasa AI yang mendengarkan.",
    product: "Hungi",
    legal: "Legal",
    terms: "Ketentuan Penggunaan",
    privacy: "Kebijakan Privasi",
    support: "Bantuan",
    deleteAccount: "Hapus akun",
    rights: "xDev. Hungi AI dibuat oleh xDev.",
  },

  englishNote: "Halaman ini ditampilkan dalam bahasa Inggris.",

  notFound: {
    title: "Halaman ini tidak ada.",
    body: "Tautannya mungkin sudah lama atau salah ketik.",
    home: "Ke beranda Hungi",
  },
};

export default id;
