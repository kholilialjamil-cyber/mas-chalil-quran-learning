import type { GameConfig } from '../types';

export const GAMES_LIST: GameConfig[] = [
  {
    id: 'g01-tebak-hijaiyah', number: 1, title: 'Tebak Huruf Hijaiyah',
    shortDesc: 'Kenali nama 28 huruf Hijaiyah yang muncul secara acak.',
    category: 'Hijaiyah', engine: 'quiz-choice', accentTone: 'emerald', isGuessHijaiyah: true,
    rules: ['Amati huruf Arab besar yang tampil di layar.', 'Pilih nama Latin yang tepat sebelum waktu bonus habis.', 'Jawaban benar beruntun menambah skor kombo.'],
  },
  {
    id: 'g02-cocokkan-huruf', number: 2, title: 'Cocokkan Huruf',
    shortDesc: 'Pasangkan kartu huruf Arab dengan nama Latinnya.',
    category: 'Hijaiyah', engine: 'pair-match', accentTone: 'gold',
    rules: ['Klik satu kartu huruf Arab lalu klik kartu nama yang sesuai.', 'Pasangkan seluruh kartu dengan kesalahan sesedikit mungkin.', 'Tingkat Mahir menampilkan lebih banyak pasangan sekaligus.'],
  },
  {
    id: 'g03-susun-hijaiyah', number: 3, title: 'Susun Huruf Hijaiyah',
    shortDesc: 'Urutkan kelompok huruf Hijaiyah dari awal ke akhir.',
    category: 'Hijaiyah', engine: 'sequence-order', accentTone: 'teal',
    rules: ['Klik huruf-huruf yang teracak sesuai urutan Hijaiyah yang benar.', 'Klik kembali huruf yang salah pilih untuk membatalkan.', 'Selesaikan seluruh ronde untuk meraih bintang penuh.'],
  },
  {
    id: 'g04-tebak-harakat', number: 4, title: 'Tebak Harakat',
    shortDesc: 'Identifikasi bunyi fathah, kasrah, dhammah, tanwin, sukun, dan tasydid.',
    category: 'Harakat', engine: 'quiz-choice', accentTone: 'emerald',
    rules: ['Perhatikan tanda baca (harakat) di atas atau bawah huruf.', 'Pilih bunyi pelafalan yang paling tepat.', 'Gunakan tombol audio bila ingin mendengar petunjuk.'],
  },
  {
    id: 'g05-pilih-bunyi', number: 5, title: 'Pilih Bunyi yang Benar',
    shortDesc: 'Latihan pendengaran: dengarkan audio lalu pilih huruf atau harakatnya.',
    category: 'Harakat', engine: 'quiz-choice', accentTone: 'gold',
    rules: ['Tekan tombol Putar Audio untuk mendengar bunyi Arab.', 'Pilih tulisan Arab yang sesuai dengan bunyi tersebut.', 'Anda dapat mengulang audio kapan saja.'],
  },
  {
    id: 'g06-sambung-huruf', number: 6, title: 'Sambung Huruf',
    shortDesc: 'Tebak bentuk sambungan yang tepat dari huruf-huruf terpisah.',
    category: 'Kata', engine: 'quiz-choice', accentTone: 'teal',
    rules: ['Lihat potongan huruf terpisah dari kanan ke kiri.', 'Perhatikan huruf yang tidak bisa disambung ke kiri (ا د ذ ر ز و).', 'Pilih kata bersambung yang benar.'],
  },
  {
    id: 'g07-susun-kata', number: 7, title: 'Susun Kata Arab',
    shortDesc: 'Rangkai huruf-huruf menjadi kata sederhana Al-Qur’an.',
    category: 'Kata', engine: 'word-build', accentTone: 'emerald',
    rules: ['Baca petunjuk bunyi Latin dan artinya.', 'Ketuk keping huruf dalam urutan dari awal kata (kanan).', 'Periksa susunan untuk lanjut ke kata berikutnya.'],
  },
  {
    id: 'g08-tebak-tajwid', number: 8, title: 'Tebak Hukum Tajwid',
    shortDesc: 'Tentukan hukum tajwid dari potongan ayat mushaf asli.',
    category: 'Tajwid', engine: 'quiz-choice', accentTone: 'gold',
    rules: ['Analisis pertemuan Nun sukun, Mim sukun, atau tanda baca.', 'Pilih hukum tajwid yang sesuai riwayat Hafs.', 'Pelajari penjelasan ringkas setelah tiap jawaban.'],
  },
  {
    id: 'g09-berburu-nun-sukun', number: 9, title: 'Berburu Nun Sukun',
    shortDesc: 'Temukan semua ubin kata yang mengandung hukum Nun sukun target.',
    category: 'Tajwid', engine: 'spot-grid', accentTone: 'emerald',
    rules: ['Baca misi target (misalnya: cari semua contoh Izhar Halqi).', 'Ketuk ubin kata yang sesuai dengan target tersebut.', 'Hindari ubin pengecoh agar bintang tidak berkurang.'],
  },
  {
    id: 'g10-petualangan-ghunnah', number: 10, title: 'Petualangan Ghunnah',
    shortDesc: 'Bedakan bacaan yang wajib berdengung (ghunnah) dan tidak.',
    category: 'Tajwid', engine: 'spot-grid', accentTone: 'teal',
    rules: ['Pilih ubin yang wajib dibaca dengan dengung (نّ، مّ، إدغام بغنة، إقلاب، إخفاء).', 'Jangan pilih contoh Izhar atau Idgham Bilaghunnah.', 'Raih skor kombo di setiap tahap.'],
  },
  {
    id: 'g11-misi-qalqalah', number: 11, title: 'Misi Qalqalah',
    shortDesc: 'Klasifikasikan Qalqalah Sughra, Kubra, Akbar, atau bukan Qalqalah.',
    category: 'Tajwid', engine: 'quiz-choice', accentTone: 'gold',
    rules: ['Ingat 5 huruf Qalqalah: ق ط ب ج د.', 'Cek posisi sukun: tengah kalimat (Sughra) atau waqaf akhir (Kubra/Akbar).', 'Pilih kategori yang tepat.'],
  },
  {
    id: 'g12-detektif-mad', number: 12, title: 'Detektif Mad',
    shortDesc: 'Selidiki jenis Mad dan jumlah harakat pada contoh ayat.',
    category: 'Tajwid', engine: 'quiz-choice', accentTone: 'emerald',
    rules: ['Periksa huruf mad dan apa yang ada sesudahnya (hamzah/sukun/tasydid).', 'Tentukan nama Mad atau panjang harakatnya.', 'Setiap jawaban disertai kutipan surat/ayat asli.'],
  },
  {
    id: 'g13-pilih-bacaan', number: 13, title: 'Pilih Bacaan yang Benar',
    shortDesc: 'Bedakan cara baca yang benar dari kesalahan umum tajwid.',
    category: 'Tajwid', engine: 'quiz-choice', accentTone: 'teal',
    rules: ['Amati potongan kata atau ayat Al-Qur’an.', 'Pilih cara pelafalan atau aturan yang benar.', 'Waspadai jebakan kesalahan umum seperti panjang-pendek.'],
  },
  {
    id: 'g14-puzzle-ayat', number: 14, title: 'Puzzle Ayat',
    shortDesc: 'Susun kata-kata acak menjadi ayat surat pendek yang utuh.',
    category: 'Mushaf', engine: 'sequence-order', accentTone: 'gold',
    rules: ['Susun kata dari awal ayat (kanan/pertama) hingga akhir ayat.', 'Gunakan terjemahan sebagai petunjuk urutan.', 'Cocok untuk memperkuat hafalan surat pendek.'],
  },
  {
    id: 'g15-memori-hijaiyah', number: 15, title: 'Memori Huruf Hijaiyah',
    shortDesc: 'Balik kartu tertutup dan temukan pasangan huruf yang sama.',
    category: 'Hijaiyah', engine: 'memory-flip', accentTone: 'emerald',
    rules: ['Klik dua kartu untuk membukanya.', 'Pasangkan huruf Arab dengan nama Latin yang cocok.', 'Semakin sedikit langkah, semakin tinggi skor akhir.'],
  },
  {
    id: 'g16-roda-tajwid', number: 16, title: 'Roda Tantangan Tajwid',
    shortDesc: 'Putar roda kategori lalu jawab tantangan tajwid yang terpilih.',
    category: 'Tajwid', engine: 'wheel-spin', accentTone: 'gold',
    rules: ['Tekan tombol Putar Roda untuk memilih topik acak.', 'Jawab soal sesuai topik yang berhenti di panah emas.', 'Selesaikan 5 putaran untuk hasil akhir.'],
  },
  {
    id: 'g17-kuis-makharij', number: 17, title: 'Kuis Makharijul Huruf',
    shortDesc: 'Tebak posisi keluarnya huruf dari 5 makhraj utama.',
    category: 'Makharij', engine: 'quiz-choice', accentTone: 'teal',
    rules: ['Perhatikan huruf Hijaiyah yang ditanyakan.', 'Pilih kelompok makhraj: Al-Jauf, Al-Halq, Al-Lisan, Asy-Syafatain, atau Al-Khaisyum.', 'Ucapkan hurufnya pelan agar terasa posisinya.'],
  },
  {
    id: 'g18-tebak-waqaf', number: 18, title: 'Tebak Tanda Waqaf',
    shortDesc: 'Kenali arti tanda berhenti dalam Mushaf Al-Qur’an.',
    category: 'Mushaf', engine: 'quiz-choice', accentTone: 'emerald',
    rules: ['Lihat simbol tanda waqaf (م، لا، ج، صلى، قلى، ∴).', 'Pilih penjelasan yang sesuai panduan mushaf.', 'Tingkatkan pemahaman agar tidak berhenti di tempat yang keliru.'],
  },
  {
    id: 'g19-tantangan-juz-amma', number: 19, title: 'Tantangan Juz Amma',
    shortDesc: 'Lanjutkan ayat dan tebak surat pendek dari Juz 30.',
    category: 'Mushaf', engine: 'quiz-choice', accentTone: 'gold',
    rules: ['Baca atau dengarkan potongan ayat surat pendek.', 'Pilih lanjutan ayat atau nama surat yang benar.', 'Makin tinggi kesulitan, makin banyak variasi surat.'],
  },
  {
    id: 'g20-petualangan-sahabat', number: 20, title: 'Petualangan Sahabat Al-Qur’an',
    shortDesc: 'Misi bertahap menggabungkan Hijaiyah, Harakat, Tajwid, Makharij, dan Juz Amma.',
    category: 'Mushaf', engine: 'adventure', accentTone: 'emerald',
    rules: ['Anda memulai perjalanan dengan 3 hati (kesempatan).', 'Tuntaskan 5 gerbang ilmu dari Hijaiyah hingga Juz Amma.', 'Bintang dan lencana penjelajah menanti di akhir perjalanan!'],
  },
  {
    id: 'g21-tebak-bentuk-posisi', number: 21, title: 'Tebak Bentuk Awal–Tengah–Akhir',
    shortDesc: 'Kenali huruf Hijaiyah saat bentuknya berubah di awal, tengah, atau akhir kata.',
    category: 'Hijaiyah', engine: 'quiz-choice', accentTone: 'teal', isGuessHijaiyah: true,
    rules: ['Amati bentuk sambung huruf pada posisi awal, tengah, atau akhir kata.', 'Pilih nama huruf aslinya yang tepat dari empat opsi.', 'Sangat membantu saat mulai membaca kata bersambung dan Mushaf.'],
  },
  {
    id: 'g22-tebak-titik-huruf', number: 22, title: 'Tebak Huruf dari Titiknya',
    shortDesc: 'Bedakan huruf saudara berdasarkan jumlah dan letak titik (atas/bawah).',
    category: 'Hijaiyah', engine: 'quiz-choice', accentTone: 'gold', isGuessHijaiyah: true,
    rules: ['Baca petunjuk jumlah dan posisi titik huruf (misal: 3 titik di atas).', 'Pilih huruf Hijaiyah yang cocok di antara saudara serupanya.', 'Latih ketelitian mata membedakan ب ت ث ن ي، ج ح خ، dan lainnya.'],
  },
  {
    id: 'g23-tebak-sambung-putus', number: 23, title: 'Tebak Sambung vs Putus',
    shortDesc: 'Tentukan apakah huruf dapat menyambung ke kiri atau wajib terputus.',
    category: 'Hijaiyah', engine: 'quiz-choice', accentTone: 'emerald', isGuessHijaiyah: true,
    rules: ['Ingat 6 huruf yang tidak dapat disambung ke kiri: ا د ذ ر ز و.', 'Lihat huruf besar yang tampil lalu tentukan sifat sambungnya.', 'Cocok untuk memperkuat dasar membaca rangkaian kata Arab.'],
  },
  {
    id: 'g24-tebak-huruf-mirip', number: 24, title: 'Tebak Huruf Mirip (Telinga Tajam)',
    shortDesc: 'Dengarkan pelafalan lalu bedakan huruf yang bunyinya mirip (س/ص، ت/ط، د/ض).',
    category: 'Hijaiyah', engine: 'quiz-choice', accentTone: 'teal', isGuessHijaiyah: true,
    rules: ['Putar audio soal dan simak ketebalan atau hembusan huruf.', 'Pilih huruf yang tepat di antara pasangan yang sering tertukar.', 'Dapat diputar ulang sebanyak yang Anda perlukan.'],
  },
  {
    id: 'g25-tebak-hijaiyah-harakat', number: 25, title: 'Tebak Hijaiyah Berharakat',
    shortDesc: 'Baca cepat kombinasi 28 huruf dengan harakat fathah, kasrah, dhammah & tanwin.',
    category: 'Hijaiyah', engine: 'quiz-choice', accentTone: 'gold', isGuessHijaiyah: true,
    rules: ['Amati huruf sekaligus tanda harakatnya secara cermat.', 'Pilih bunyi suku kata Latin yang paling akurat.', 'Kombinasi diacak setiap kali Anda mulai bermain.'],
  },
  {
    id: 'g26-tebak-cepat-hijaiyah', number: 26, title: 'Tebak Cepat 60 Detik',
    shortDesc: 'Tantangan kilat menebak sebanyak mungkin huruf Hijaiyah sebelum waktu habis!',
    category: 'Hijaiyah', engine: 'blitz-timer', accentTone: 'emerald', isGuessHijaiyah: true,
    rules: ['Jawab huruf Hijaiyah secepat mungkin sebelum hitungan mundur habis.', 'Setiap jawaban benar langsung berpindah ke huruf berikutnya dengan bonus kombo.', 'Tingkat Pemula 75 dtk, Menengah 60 dtk, dan Mahir 45 dtk.'],
  },
  {
    id: 'g27-tebak-makhraj-hijaiyah', number: 27, title: 'Tebak Huruf dari Makhrajnya',
    shortDesc: 'Cocokkan penjelasan posisi keluarnya suara dengan huruf Hijaiyah yang benar.',
    category: 'Hijaiyah', engine: 'quiz-choice', accentTone: 'teal', isGuessHijaiyah: true,
    rules: ['Baca ciri tempat keluarnya huruf (bibir, tenggorokan, lidah, dll.).', 'Pilih satu huruf yang sesuai dengan penjelasan makhraj tersebut.', 'Ucapkan tiap opsi pelan-pelan untuk merasakan posisinya.'],
  },
];

export interface GenericChoiceItem {
  prompt: string;
  arabic?: string;
  speakText?: string;
  options: string[];
  answerIdx: number;
  explanation: string;
  audioFirst?: boolean;
}

export const QUIZ_BANKS: Record<string, GenericChoiceItem[]> = {
  'g04-tebak-harakat': [
    { prompt: 'Bagaimana bacaan huruf berharakat ini?', arabic: 'تَ', speakText: 'تَ', options: ['Ta', 'Ti', 'Tu', 'Tan'], answerIdx: 0, explanation: 'Fathah di atas Ta berbunyi "Ta".' },
    { prompt: 'Bagaimana bacaan huruf berharakat ini?', arabic: 'سِ', speakText: 'سِ', options: ['Sa', 'Si', 'Su', 'Sin'], answerIdx: 1, explanation: 'Kasrah di bawah Sin berbunyi "Si".' },
    { prompt: 'Bagaimana bacaan huruf berharakat ini?', arabic: 'قُ', speakText: 'قُ', options: ['Qa', 'Qi', 'Qu', 'Qun'], answerIdx: 2, explanation: 'Dhammah di atas Qaf berbunyi "Qu".' },
    { prompt: 'Bagaimana bacaan tanwin ini?', arabic: 'مً', speakText: 'مً', options: ['Ma', 'Man', 'Min', 'Mun'], answerIdx: 1, explanation: 'Fathatain berbunyi "an" sehingga dibaca "Man".' },
    { prompt: 'Bagaimana bacaan tanwin ini?', arabic: 'دٍ', speakText: 'دٍ', options: ['Dan', 'Din', 'Dun', 'Da'], answerIdx: 1, explanation: 'Kasratain berbunyi "in" sehingga dibaca "Din".' },
    { prompt: 'Bagaimana bacaan tanwin ini?', arabic: 'نٌ', speakText: 'نٌ', options: ['Na', 'Nan', 'Nin', 'Nun'], answerIdx: 3, explanation: 'Dhammatain berbunyi "un" sehingga dibaca "Nun".' },
    { prompt: 'Tanda apa yang ada di atas huruf ر pada kata رَبِّ?', arabic: 'رَبِّ', options: ['Sukun', 'Kasrah', 'Tasydid pada Ba', 'Fathatain'], answerIdx: 2, explanation: 'Tanda ـّ adalah Tasydid, menandakan huruf Ba dibaca ganda.' },
    { prompt: 'Huruf mana yang dibaca mati (sukun)?', arabic: 'قُلْ', options: ['Qaf', 'Lam', 'Keduanya', 'Tidak ada'], answerIdx: 1, explanation: 'Tanda sukun berada di atas huruf Lam (لْ).' },
  ],
  'g06-sambung-huruf': [
    { prompt: 'Bentuk sambung dari huruf كَ + تَ + بَ adalah:', arabic: 'كَ  تَ  بَ', options: ['كَتَبَ', 'بَتَكَ', 'كَـت ب', 'كَتب'], answerIdx: 0, explanation: 'Ketiganya huruf penyambung sehingga tersambung utuh menjadi كَتَبَ.' },
    { prompt: 'Bentuk sambung dari huruf عَ + لِ + مَ adalah:', arabic: 'عَ  لِ  مَ', options: ['عَلِمَ', 'مَلِعَ', 'عَ لِمَ', 'عَلـم'], answerIdx: 0, explanation: 'Ain, Lam, Mim tersambung menjadi عَلِمَ.' },
    { prompt: 'Bentuk sambung dari huruf قَ + رَ + أَ adalah:', arabic: 'قَ  رَ  أَ', options: ['قَرَأَ', 'قَرأا', 'قـرأ', 'أَرَقَ'], answerIdx: 0, explanation: 'Huruf Ra tidak menyambung ke kiri sehingga Alif berdiri sendiri: قَرَأَ.' },
    { prompt: 'Bentuk sambung dari huruf سَ + جَ + دَ adalah:', arabic: 'سَ  جَ  دَ', options: ['سَجَدَ', 'جَسَدَ', 'سَدَجَ', 'سَج د'], answerIdx: 0, explanation: 'Ketiganya membentuk kata سَجَدَ.' },
    { prompt: 'Bentuk sambung dari huruf وُ + لِ + دَ adalah:', arabic: 'وُ  لِ  دَ', options: ['وُلِدَ', 'و لِدَ', 'لُوِدَ', 'وُلد'], answerIdx: 0, explanation: 'Huruf Wau tidak menyambung ke kiri, namun Lam dan Dal saling terhubung.' },
    { prompt: 'Bentuk sambung dari huruf نَ + صَ + رَ adalah:', arabic: 'نَ  صَ  رَ', options: ['نَصَرَ', 'نَرَصَ', 'صَنَرَ', 'نَص ر'], answerIdx: 0, explanation: 'Tersambung utuh menjadi نَصَرَ (nashara).' },
  ],
  'g08-tebak-tajwid': [
    { prompt: 'Hukum bacaan Nun sukun pada kata ini:', arabic: 'مِنْ خَوْفٍ', options: ['Izhar Halqi', 'Ikhfa Haqiqi', 'Iqlab', 'Idgham Bighunnah'], answerIdx: 0, explanation: 'نْ bertemu خ (huruf tenggorokan) = Izhar Halqi.' },
    { prompt: 'Hukum bacaan Nun sukun pada ayat ini:', arabic: 'مِن شَرِّ', options: ['Izhar Halqi', 'Idgham Bilaghunnah', 'Ikhfa Haqiqi', 'Iqlab'], answerIdx: 2, explanation: 'نْ bertemu ش = Ikhfa Haqiqi (samar berdengung).' },
    { prompt: 'Hukum bacaan Nun sukun pada ayat ini:', arabic: 'مِنۢ بَعْدِ', options: ['Idgham Mimi', 'Iqlab', 'Izhar Syafawi', 'Qalqalah'], answerIdx: 1, explanation: 'نْ bertemu ب = Iqlab.' },
    { prompt: 'Hukum bacaan Nun sukun pada ayat ini:', arabic: 'فَمَن يَعْمَلْ', options: ['Idgham Bighunnah', 'Idgham Bilaghunnah', 'Izhar Halqi', 'Ikhfa Syafawi'], answerIdx: 0, explanation: 'نْ bertemu ي = Idgham Bighunnah.' },
    { prompt: 'Hukum bacaan tanwin pada ayat ini:', arabic: 'وَيْلٌ لِّكُلِّ', options: ['Idgham Bighunnah', 'Idgham Bilaghunnah', 'Iqlab', 'Ikhfa Haqiqi'], answerIdx: 1, explanation: 'Tanwin bertemu ل = Idgham Bilaghunnah (tanpa dengung).' },
    { prompt: 'Hukum bacaan Mim sukun pada ayat ini:', arabic: 'تَرْمِيهِم بِحِجَارَةٍ', options: ['Izhar Syafawi', 'Idgham Mimi', 'Ikhfa Syafawi', 'Mad Iwadh'], answerIdx: 2, explanation: 'مْ bertemu ب = Ikhfa Syafawi.' },
    { prompt: 'Hukum bacaan Mim sukun pada ayat ini:', arabic: 'لَمْ يَلِدْ', options: ['Izhar Syafawi', 'Ikhfa Syafawi', 'Idgham Mimi', 'Ghunnah'], answerIdx: 0, explanation: 'مْ bertemu ي = Izhar Syafawi (jelas).' },
  ],
  'g11-misi-qalqalah': [
    { prompt: 'Apa jenis Qalqalah pada kata يَلِدْ di tengah ayat?', arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', options: ['Qalqalah Sughra', 'Qalqalah Kubra', 'Qalqalah Akbar', 'Bukan Qalqalah'], answerIdx: 0, explanation: 'Dal sukun asli berada di tengah kalimat = Qalqalah Sughra.' },
    { prompt: 'Saat waqaf di akhir ayat pada kata أَحَدٌ:', arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', options: ['Qalqalah Sughra', 'Qalqalah Kubra', 'Qalqalah Akbar', 'Bukan Qalqalah'], answerIdx: 1, explanation: 'Huruf Dal disukunkan karena berhenti tanpa tasydid = Qalqalah Kubra.' },
    { prompt: 'Saat waqaf di akhir ayat pada kata وَتَبَّ:', arabic: 'أَبِي لَهَبٍ وَتَبَّ', options: ['Qalqalah Sughra', 'Qalqalah Kubra', 'Qalqalah Akbar', 'Bukan Qalqalah'], answerIdx: 2, explanation: 'Waqaf pada huruf Qalqalah bertasydid = Qalqalah Akbar.' },
    { prompt: 'Apakah huruf Mim sukun pada لَمْ termasuk Qalqalah?', arabic: 'لَمْ', options: ['Ya, Sughra', 'Ya, Kubra', 'Bukan Qalqalah', 'Ya, Akbar'], answerIdx: 2, explanation: 'Huruf Qalqalah hanya ق ط ب ج د. Mim tidak boleh dipantulkan.' },
    { prompt: 'Kata الْفَلَقِ bila diwaqafkan menjadi:', arabic: 'بِرَبِّ الْفَلَقِ', options: ['Qalqalah Sughra', 'Qalqalah Kubra', 'Qalqalah Akbar', 'Mad Iwadh'], answerIdx: 1, explanation: 'Huruf Qaf di akhir ayat tanpa tasydid saat waqaf = Qalqalah Kubra.' },
    { prompt: 'Huruf ج pada kata الْبُرُوجِ saat waqaf:', arabic: 'ذَاتِ الْبُرُوجِ', options: ['Qalqalah Sughra', 'Qalqalah Kubra', 'Qalqalah Akbar', 'Bukan Qalqalah'], answerIdx: 1, explanation: 'Jim disukunkan karena waqaf = Qalqalah Kubra.' },
  ],
  'g12-detektif-mad': [
    { prompt: 'Apa nama hukum mad pada kata جَآءَ?', arabic: 'إِذَا جَآءَ نَصْرُ اللَّهِ', options: ["Mad Thabi'i", 'Mad Wajib Muttashil', 'Mad Jaiz Munfashil', 'Mad Iwadh'], answerIdx: 1, explanation: 'Mad bertemu hamzah dalam satu kata = Mad Wajib Muttashil (4–5 harakat).' },
    { prompt: 'Apa nama hukum mad pada يَٰٓأَيُّهَا?', arabic: 'يَٰٓأَيُّهَا الْكَٰفِرُونَ', options: ['Mad Wajib Muttashil', 'Mad Jaiz Munfashil', 'Mad Badal', 'Mad Lin'], answerIdx: 1, explanation: 'Mad di akhir kata bertemu hamzah di kata berikutnya = Mad Jaiz Munfashil.' },
    { prompt: 'Apa hukum mad saat berhenti pada kata أَفْوَاجًا?', arabic: 'أَفْوَاجًا', options: ['Mad Iwadh', 'Mad Lazim', 'Mad Badal', 'Mad Shilah'], answerIdx: 0, explanation: 'Waqaf pada tanwin fathah selain ta marbuthah = Mad Iwadh (2 harakat).' },
    { prompt: 'Berapa harakat panjang Mad Lazim pada الضَّآلِّينَ?', arabic: 'وَلَا الضَّآلِّينَ', options: ['2 harakat', '3 harakat', '4 harakat', '6 harakat'], answerIdx: 3, explanation: 'Mad Lazim Kilmi Mutsaqqal wajib dibaca 6 harakat.' },
    { prompt: 'Apa hukum mad pada kata ءَامَنُوا۟?', arabic: 'ءَامَنُوا۟', options: ['Mad Badal', 'Mad Lin', 'Mad Lazim', 'Mad Iwadh'], answerIdx: 0, explanation: 'Hamzah sebelum huruf mad dalam satu kata = Mad Badal (2 harakat riwayat Hafs).' },
    { prompt: 'Apa hukum mad saat berhenti pada قُرَيْشٍ?', arabic: 'قُرَيْشٍ', options: ['Mad Lin', 'Mad Badal', 'Mad Iwadh', 'Mad Shilah'], answerIdx: 0, explanation: 'Ya sukun didahului fathah sebelum huruf yang diwaqafkan = Mad Lin.' },
  ],
  'g13-pilih-bacaan': [
    { prompt: 'Manakah bacaan yang tepat untuk QS. Al-Fatihah ayat 1?', arabic: 'بِسْمِ اللَّهِ', options: ['Lam dibaca tipis (Tarqiq)', 'Lam dibaca tebal (Tafkhim)', 'Lam dihilangkan', 'Didengungkan 4 harakat'], answerIdx: 0, explanation: 'Lafadz Allah didahului kasrah (مِ), maka Lam dibaca tipis (Tarqiq).' },
    { prompt: 'Manakah cara berhenti yang benar pada kata رَحْمَةً?', arabic: 'رَحْمَةً', options: ['Rahmataa (Mad Iwadh)', 'Rahmah (bunyi ha sukun)', 'Rahmatan (tetap tanwin)', 'Rahmatu'], answerIdx: 1, explanation: 'Ta Marbuthah (ة) saat waqaf berubah menjadi bunyi Ha sukun, bukan Mad Iwadh.' },
    { prompt: 'Bagaimana hukum membaca Nun sukun pada kata الدُّنْيَا?', arabic: 'الدُّنْيَا', options: ['Idgham Bighunnah', 'Izhar Mutlaq (jelas)', 'Iqlab', 'Ikhfa Haqiqi'], answerIdx: 1, explanation: 'Karena Nun sukun dan Ya berada dalam satu kata, wajib dibaca jelas (Izhar Mutlaq).' },
    { prompt: 'Bagaimana membaca Mim sukun pada أَنْعَمْتَ?', arabic: 'أَنْعَمْتَ', options: ['Dengung 2 harakat', 'Jelas tanpa dengung panjang (Izhar Syafawi)', 'Dipantulkan', 'Dilebur ke Ta'], answerIdx: 1, explanation: 'Mim sukun bertemu Ta dibaca Izhar Syafawi (jelas).' },
    { prompt: 'Berapa lama menahan dengung pada huruf نّ dalam النَّاسِ?', arabic: 'النَّاسِ', options: ['0 harakat', '2 harakat', '6 harakat', '1 harakat cepat'], answerIdx: 1, explanation: 'Ghunnah Musyaddadah ditahan kurang lebih 2 harakat dari rongga hidung.' },
  ],
  'g17-kuis-makharij': [
    { prompt: 'Di mana makhraj utama huruf ح dan ع?', arabic: 'ح  ع', options: ['Al-Halq (tenggorokan)', 'Asy-Syafatain (bibir)', 'Al-Khaisyum (hidung)', 'Al-Jauf'], answerIdx: 0, explanation: "Ha' dan 'Ain keluar dari tengah tenggorokan (Wasathul Halq)." },
    { prompt: 'Di mana makhraj utama huruf ب، م، ف?', arabic: 'ب  م  ف', options: ['Al-Halq', 'Al-Lisan', 'Asy-Syafatain', 'Al-Jauf'], answerIdx: 2, explanation: 'Ketiganya keluar dari area bibir (Asy-Syafatain).' },
    { prompt: 'Di mana makhraj utama suara dengung (ghunnah)?', arabic: 'نّ  مّ', options: ['Al-Lisan', 'Al-Khaisyum', 'Al-Halq', 'Asy-Syafatain'], answerIdx: 1, explanation: 'Bunyi dengung keluar dari rongga hidung (Al-Khaisyum).' },
    { prompt: 'Huruf mad (ا، وْ، يْ) saat dipanjangkan keluar dari...', arabic: 'نُوْحِيْهَا', options: ['Al-Jauf', 'Asy-Syafatain', 'Al-Halq', 'Al-Khaisyum'], answerIdx: 0, explanation: 'Huruf mad keluar dari rongga mulut dan tenggorokan (Al-Jauf).' },
    { prompt: 'Dari manakah keluarnya huruf ق dan ك?', arabic: 'ق  ك', options: ['Al-Lisan (pangkal lidah)', 'Al-Halq', 'Asy-Syafatain', 'Al-Khaisyum'], answerIdx: 0, explanation: 'Qaf dan Kaf keluar dari pangkal lidah (Aqshal Lisan).' },
    { prompt: 'Huruf yang keluar dari sisi lidah menempel geraham atas adalah...', arabic: 'ض', options: ['ص', 'ض', 'ط', 'ظ'], answerIdx: 1, explanation: 'Dhad (ض) memiliki makhraj unik di tepi lidah dengan sifat istithalah.' },
  ],
  'g18-tebak-waqaf': [
    { prompt: 'Apa arti tanda waqaf berikut dalam Mushaf?', arabic: 'مـ', options: ['Wajib berhenti (Waqaf Lazim)', 'Dilarang berhenti', 'Boleh lanjut atau berhenti', 'Berhenti di salah satu'], answerIdx: 0, explanation: 'Mim kecil menandakan Waqaf Lazim agar makna ayat tidak berubah.' },
    { prompt: 'Apa arti tanda waqaf berikut?', arabic: 'لا', options: ['Wajib berhenti', 'Dilarang berhenti / utamakan terus', 'Waqaf mu’anaqah', 'Saktah'], answerIdx: 1, explanation: 'Tanda لا mengingatkan pembaca untuk tidak berhenti di tempat tersebut.' },
    { prompt: 'Apa arti tanda waqaf berikut?', arabic: 'قلى', options: ['Lanjut lebih utama', 'Berhenti lebih utama', 'Wajib lanjut', 'Ulangi ayat'], answerIdx: 1, explanation: 'Al-Waqfu Aula: berhenti lebih diutamakan.' },
    { prompt: 'Apa arti tanda waqaf berikut?', arabic: 'صلى', options: ['Berhenti lebih utama', 'Terus (washal) lebih utama', 'Dilarang berhenti', 'Tanda sajdah'], answerIdx: 1, explanation: 'Al-Washlu Aula: melanjutkan bacaan lebih diutamakan.' },
    { prompt: 'Apa arti tanda waqaf berikut?', arabic: 'ج', options: ['Waqaf Jaiz (boleh berhenti atau lanjut)', 'Wajib berhenti', 'Wajib dengung', 'Berhenti 6 harakat'], answerIdx: 0, explanation: 'Jaiz berarti keduanya diperbolehkan secara seimbang.' },
    { prompt: 'Bagaimana cara membaca tanda titik tiga berpasangan (∴ ... ∴)?', arabic: 'لَا رَيْبَ ۛ فِيهِ ۛ', options: ['Berhenti di kedua tanda', 'Berhenti di salah satu tanda saja', 'Wajib dibaca dengung', 'Jangan berhenti sama sekali'], answerIdx: 1, explanation: 'Waqaf Mu’anaqah: pilih salah satu saja untuk berhenti.' },
  ],
  'g19-tantangan-juz-amma': [
    { prompt: 'Lanjutkan ayat setelah: قُلْ أَعُوذُ بِرَبِّ ... (QS. Al-Falaq: 1)', arabic: 'قُلْ أَعُوذُ بِرَبِّ', options: ['النَّاسِ', 'الْفَلَقِ', 'الْعَالَمِينَ', 'الْكَوْثَرِ'], answerIdx: 1, explanation: 'QS. Al-Falaq ayat 1: قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ.' },
    { prompt: 'Ayat kedua dari QS. Al-Ikhlas adalah:', arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', options: ['اللَّهُ الصَّمَدُ', 'لَمْ يَلِدْ وَلَمْ يُولَدْ', 'مَلِكِ النَّاسِ', 'فِي جِيدِهَا'], answerIdx: 0, explanation: 'Ayat 2 QS. Al-Ikhlas berbunyi اللَّهُ الصَّمَدُ.' },
    { prompt: 'Surat apakah yang diawali ayat: وَالْعَصْرِ?', arabic: 'وَالْعَصْرِ', options: ['Al-‘Ashr', 'At-Tin', 'Adh-Dhuha', 'Al-Lail'], answerIdx: 0, explanation: 'QS. Al-‘Ashr (surat ke-103) diawali dengan وَالْعَصْرِ.' },
    { prompt: 'Lanjutkan ayat QS. An-Nashr ayat 1: إِذَا جَآءَ ...', arabic: 'إِذَا جَآءَ', options: ['نَصْرُ اللَّهِ وَالْفَتْحُ', 'أَبِي لَهَبٍ وَتَبَّ', 'قَارِعَةٌ', 'الْقَدْرِ'], answerIdx: 0, explanation: 'Ayat 1 QS. An-Nashr: إِذَا جَآءَ نَصْرُ اللَّهِ وَالْفَتْحُ.' },
    { prompt: 'Berapa jumlah ayat dalam QS. Al-Kautsar?', arabic: 'سورة الكوثر', options: ['3 ayat', '4 ayat', '5 ayat', '6 ayat'], answerIdx: 0, explanation: 'QS. Al-Kautsar adalah surat terpendek dalam Al-Qur’an dengan 3 ayat.' },
    { prompt: 'QS. Al-Fil ayat 1 dimulai dengan kalimat:', arabic: 'أَلَمْ تَرَ كَيْفَ ...', options: ['فَعَلَ رَبُّكَ بِأَصْحَٰبِ الْفِيلِ', 'مِن شَرِّ مَا خَلَقَ', 'لَا أَعْبُدُ مَا تَعْبُدُونَ', 'فِي لَيْلَةِ الْقَدْرِ'], answerIdx: 0, explanation: 'QS. Al-Fil ayat 1: أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَٰبِ الْفِيلِ.' },
  ],
};

export const SEQUENCE_PUZZLES: Record<string, Array<{ title: string; hint: string; items: string[] }>> = {
  'g03-susun-hijaiyah': [
    { title: 'Ronde 1: Awal Hijaiyah', hint: 'Urutkan 4 huruf pertama.', items: ['ا', 'ب', 'ت', 'ث'] },
    { title: 'Ronde 2: Kelompok Jim–Dal', hint: 'Urutkan dari Jim hingga Dal.', items: ['ج', 'ح', 'خ', 'د'] },
    { title: 'Ronde 3: Kelompok Dzal–Sin', hint: 'Urutkan mulai dari Dzal.', items: ['ذ', 'ر', 'ز', 'س'] },
    { title: 'Ronde 4: Kelompok Syin–Tha', hint: 'Urutkan mulai dari Syin.', items: ['ش', 'ص', 'ض', 'ط'] },
    { title: 'Ronde 5: Akhir Hijaiyah', hint: 'Urutkan empat huruf penutup.', items: ['ن', 'و', 'ه', 'ي'] },
  ],
  'g14-puzzle-ayat': [
    { title: 'QS. Al-Ikhlas: 1', hint: 'Katakanlah: Dia-lah Allah, Yang Maha Esa.', items: ['قُلْ', 'هُوَ', 'اللَّهُ', 'أَحَدٌ'] },
    { title: 'QS. Al-Fatihah: 2', hint: 'Segala puji bagi Allah, Tuhan semesta alam.', items: ['الْحَمْدُ', 'لِلَّهِ', 'رَبِّ', 'الْعَٰلَمِينَ'] },
    { title: 'QS. Al-Kautsar: 1', hint: 'Sesungguhnya Kami telah memberimu nikmat yang banyak.', items: ['إِنَّآ', 'أَعْطَيْنَٰكَ', 'الْكَوْثَرَ'] },
    { title: 'QS. Al-Falaq: 1', hint: 'Katakanlah: Aku berlindung kepada Tuhan yang menguasai subuh.', items: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'الْفَلَقِ'] },
    { title: 'QS. An-Nas: 1', hint: 'Katakanlah: Aku berlindung kepada Tuhannya manusia.', items: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'النَّاسِ'] },
  ],
};

export const WORD_BUILD_PUZZLES = [
  { latin: 'kataba', meaning: 'Dia menulis', parts: ['كَ', 'تَ', 'بَ'], joined: 'كَتَبَ' },
  { latin: 'qara-a', meaning: 'Dia membaca', parts: ['قَ', 'رَ', 'أَ'], joined: 'قَرَأَ' },
  { latin: 'sajada', meaning: 'Dia bersujud', parts: ['سَ', 'جَ', 'دَ'], joined: 'سَجَدَ' },
  { latin: "'alima", meaning: 'Dia mengetahui', parts: ['عَ', 'لِ', 'مَ'], joined: 'عَلِمَ' },
  { latin: 'khalaqa', meaning: 'Dia menciptakan', parts: ['خَ', 'لَ', 'قَ'], joined: 'خَلَقَ' },
  { latin: 'dakhala', meaning: 'Dia masuk', parts: ['دَ', 'خَ', 'لَ'], joined: 'دَخَلَ' },
];

export const SPOT_GRIDS: Record<string, Array<{ mission: string; hint: string; tiles: Array<{ text: string; isTarget: boolean; note: string }> }>> = {
  'g09-berburu-nun-sukun': [
    {
      mission: 'Temukan semua contoh IZHAR HALQI (نْ/tanwin bertemu ء ه ع ح غ خ)',
      hint: 'Cari huruf tenggorokan tepat sesudah Nun sukun/tanwin.',
      tiles: [
        { text: 'مِنْ خَوْفٍ', isTarget: true, note: 'Izhar Halqi (خ)' },
        { text: 'مِن شَرِّ', isTarget: false, note: 'Ikhfa Haqiqi (ش)' },
        { text: 'عَلِيمٌ حَكِيمٌ', isTarget: true, note: 'Izhar Halqi (ح)' },
        { text: 'مِنۢ بَعْدِ', isTarget: false, note: 'Iqlab (ب)' },
        { text: 'مِنْ عِنْدِ', isTarget: true, note: 'Izhar Halqi (ع)' },
        { text: 'فَمَن يَعْمَلْ', isTarget: false, note: 'Idgham Bighunnah (ي)' },
        { text: 'مِنْ هَادٍ', isTarget: true, note: 'Izhar Halqi (ه)' },
        { text: 'وَيْلٌ لِّكُلِّ', isTarget: false, note: 'Idgham Bilaghunnah (ل)' },
        { text: 'أَنْعَمْتَ', isTarget: true, note: 'Izhar Halqi (ع)' },
      ],
    },
    {
      mission: 'Temukan semua contoh IDGHAM BIGHUNNAH (نْ/tanwin bertemu ي ن م و)',
      hint: 'Ingat singkatan "Yanmu" (ي ن م و) di beda kata.',
      tiles: [
        { text: 'فَمَن يَعْمَلْ', isTarget: true, note: 'Idgham Bighunnah (ي)' },
        { text: 'مِنْ مَّسَدٍ', isTarget: true, note: 'Idgham Bighunnah (م)' },
        { text: 'مِنْ خَوْفٍ', isTarget: false, note: 'Izhar Halqi' },
        { text: 'مِن وَالٍ', isTarget: true, note: 'Idgham Bighunnah (و)' },
        { text: 'مِن رَّبِّهِمْ', isTarget: false, note: 'Idgham Bilaghunnah' },
        { text: 'مِن نِّعْمَةٍ', isTarget: true, note: 'Idgham Bighunnah (ن)' },
        { text: 'لَيُنۢبَذَنَّ', isTarget: false, note: 'Iqlab' },
        { text: 'عَن صَلَاتِهِمْ', isTarget: false, note: 'Ikhfa Haqiqi' },
        { text: 'حَبْلٌ مِّن', isTarget: true, note: 'Idgham Bighunnah (م)' },
      ],
    },
  ],
  'g10-petualangan-ghunnah': [
    {
      mission: 'Pilih semua ubin yang WAJIB berdengung (Ghunnah ±2 harakat)',
      hint: 'Cari نّ، مّ، Idgham Bighunnah, Iqlab, atau Ikhfa.',
      tiles: [
        { text: 'النَّاسِ', isTarget: true, note: 'Ghunnah Musyaddadah' },
        { text: 'عَمَّ', isTarget: true, note: 'Ghunnah Musyaddadah' },
        { text: 'مِنْ خَوْفٍ', isTarget: false, note: 'Izhar (tanpa dengung)' },
        { text: 'مِن شَرِّ', isTarget: true, note: 'Ikhfa Haqiqi' },
        { text: 'لَمْ يَلِدْ', isTarget: false, note: 'Izhar Syafawi' },
        { text: 'مِنۢ بَعْدِ', isTarget: true, note: 'Iqlab' },
        { text: 'مِن رَّبِّهِمْ', isTarget: false, note: 'Idgham Bilaghunnah' },
        { text: 'إِنَّا', isTarget: true, note: 'Ghunnah Musyaddadah' },
        { text: 'قُلْ هُوَ', isTarget: false, note: 'Izhar Qamari/biasa' },
      ],
    },
    {
      mission: 'Pilih semua ubin yang TIDAK berdengung panjang (Jelas / Bilaghunnah)',
      hint: 'Cari Izhar Halqi, Izhar Syafawi, atau Idgham Bilaghunnah.',
      tiles: [
        { text: 'مِنْ خَوْفٍ', isTarget: true, note: 'Izhar Halqi' },
        { text: 'النَّاسِ', isTarget: false, note: 'Ghunnah' },
        { text: 'مِن رَّبِّهِمْ', isTarget: true, note: 'Idgham Bilaghunnah' },
        { text: 'وَيْلٌ لِّكُلِّ', isTarget: true, note: 'Idgham Bilaghunnah' },
        { text: 'تَرْمِيهِم بِحِجَارَةٍ', isTarget: false, note: 'Ikhfa Syafawi' },
        { text: 'لَمْ يَلِدْ', isTarget: true, note: 'Izhar Syafawi' },
        { text: 'مِن شَرِّ', isTarget: false, note: 'Ikhfa' },
        { text: 'أَنْعَمْتَ', isTarget: true, note: 'Izhar Syafawi & Halqi' },
        { text: 'عَمَّ', isTarget: false, note: 'Ghunnah' },
      ],
    },
  ],
};
