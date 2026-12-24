export interface IqroTile {
  arabic: string;
  latin: string;
  note?: string;
}

export interface IqroPageData {
  pageNum: number;
  title: string;
  instruction: string;
  tip: string;
  rows: IqroTile[][];
}

export interface IqroVolume {
  jilid: 1 | 2 | 3 | 4 | 5 | 6;
  lessonId: string;
  title: string;
  subtitle: string;
  goal: string;
  badgeColor: 'emerald' | 'gold' | 'teal';
  pages: IqroPageData[];
}

export const IQRO_VOLUMES: IqroVolume[] = [
  {
    jilid: 1,
    lessonId: 'iqro-1',
    title: 'Tahap 1',
    subtitle: 'Pengenalan huruf Hijaiyah tunggal berharakat fathah',
    goal: 'Membaca langsung secara pendek & cepat (tanpa mengeja) seluruh huruf berharakat fathah.',
    badgeColor: 'emerald',
    pages: [
      {
        pageNum: 1,
        title: "Huruf أَ – جَ",
        instruction: 'Baca langsung dengan pendek (1 harakat): a - ba - ta - tsa - ja.',
        tip: 'Jangan mengeja "alif fathah a". Langsung ucapkan bunyinya dengan tegas dan putus-putus.',
        rows: [
          [
            { arabic: 'أَ', latin: 'a' },
            { arabic: 'بَ', latin: 'ba' },
            { arabic: 'أَ  بَ', latin: 'a - ba' },
            { arabic: 'بَ  أَ', latin: 'ba - a' },
          ],
          [
            { arabic: 'بَ  أَ  بَ', latin: 'ba - a - ba' },
            { arabic: 'أَ  بَ  أَ', latin: 'a - ba - a' },
            { arabic: 'تَ', latin: 'ta', note: '2 titik di atas' },
            { arabic: 'بَ  تَ', latin: 'ba - ta' },
          ],
          [
            { arabic: 'أَ  تَ  بَ', latin: 'a - ta - ba' },
            { arabic: 'تَ  بَ  أَ', latin: 'ta - ba - a' },
            { arabic: 'ثَ', latin: 'tsa', note: '3 titik di atas' },
            { arabic: 'تَ  ثَ', latin: 'ta - tsa' },
          ],
          [
            { arabic: 'جَ', latin: 'ja', note: '1 titik di bawah' },
            { arabic: 'جَ  أَ  تَ', latin: 'ja - a - ta' },
            { arabic: 'ثَ  جَ  بَ', latin: 'tsa - ja - ba' },
            { arabic: 'بَ  تَ  ثَ  جَ', latin: 'ba - ta - tsa - ja' },
          ],
        ],
      },
      {
        pageNum: 2,
        title: "Huruf حَ – زَ",
        instruction: 'Bedakan bunyi Ha (bersih di tenggorokan), Kha (tebal), Dal, Dzal, Ra, dan Zay.',
        tip: 'Perhatikan posisi titik: ج (titik bawah), ح (tanpa titik), خ (titik atas).',
        rows: [
          [
            { arabic: 'جَ  حَ  خَ', latin: 'ja - ha - kha' },
            { arabic: 'حَ  تَ  ثَ', latin: 'ha - ta - tsa' },
            { arabic: 'خَ  أَ  بَ', latin: 'kha - a - ba' },
            { arabic: 'حَ  خَ  جَ', latin: 'ha - kha - ja' },
          ],
          [
            { arabic: 'دَ', latin: 'da' },
            { arabic: 'ذَ', latin: 'dza', note: 'Ujung lidah bertemu ujung gigi' },
            { arabic: 'دَ  ذَ  أَ', latin: 'da - dza - a' },
            { arabic: 'خَ  دَ  ذَ', latin: 'kha - da - dza' },
          ],
          [
            { arabic: 'رَ', latin: 'ra' },
            { arabic: 'زَ', latin: 'za' },
            { arabic: 'رَ  زَ  دَ', latin: 'ra - za - da' },
            { arabic: 'ذَ  رَ  زَ', latin: 'dza - ra - za' },
          ],
          [
            { arabic: 'جَ  حَ  دَ  رَ', latin: 'ja - ha - da - ra' },
            { arabic: 'خَ  ذَ  زَ', latin: 'kha - dza - za' },
            { arabic: 'بَ  رَ  ذَ', latin: 'ba - ra - dza' },
            { arabic: 'حَ  زَ  تَ', latin: 'ha - za - ta' },
          ],
        ],
      },
      {
        pageNum: 3,
        title: "Huruf سَ – غَ",
        instruction: 'Latih huruf desis tipis (س), menyebar (ش), tebal (ص ض ط ظ), serta tenggorokan (ع غ).',
        tip: 'Pastikan huruf ص ض ط ظ ع غ terdengar jelas berbeda dari س د ت ذ أ.',
        rows: [
          [
            { arabic: 'سَ  شَ', latin: 'sa - sya' },
            { arabic: 'صَ  ضَ', latin: 'sha - dha' },
            { arabic: 'سَ  صَ  شَ', latin: 'sa - sha - sya' },
            { arabic: 'ضَ  رَ  سَ', latin: 'dha - ra - sa' },
          ],
          [
            { arabic: 'طَ  ظَ', latin: 'tha - zha' },
            { arabic: 'تَ  طَ', latin: 'ta - tha', note: 'Tipis vs tebal' },
            { arabic: 'ذَ  ظَ', latin: 'dza - zha', note: 'Tipis vs tebal' },
            { arabic: 'صَ  ضَ  طَ  ظَ', latin: 'sha - dha - tha - zha' },
          ],
          [
            { arabic: 'عَ  غَ', latin: "'a - gha" },
            { arabic: 'أَ  عَ', latin: "a - 'a", note: 'Bedakan hamzah & ain' },
            { arabic: 'خَ  غَ', latin: 'kha - gha' },
            { arabic: 'عَ  طَ  ضَ', latin: "'a - tha - dha" },
          ],
          [
            { arabic: 'غَ  شَ  ظَ', latin: 'gha - sya - zha' },
            { arabic: 'سَ  حَ  عَ', latin: "sa - ha - 'a" },
            { arabic: 'صَ  دَ  ضَ', latin: 'sha - da - dha' },
            { arabic: 'طَ  غَ  زَ', latin: 'tha - gha - za' },
          ],
        ],
      },
      {
        pageNum: 4,
        title: 'Huruf فَ – يَ (Evaluasi Tahap 1)',
        instruction: 'Selesaikan pengenalan seluruh 28 huruf berharakat fathah secara acak.',
        tip: 'Bila sudah lancar membaca cepat tanpa salah dan tanpa mengeja, siap naik ke Tahap 2.',
        rows: [
          [
            { arabic: 'فَ  قَ  كَ', latin: 'fa - qa - ka' },
            { arabic: 'لَ  مَ  نَ', latin: 'la - ma - na' },
            { arabic: 'وَ  هَ  يَ', latin: 'wa - ha - ya' },
            { arabic: 'قَ  فَ  عَ', latin: "qa - fa - 'a" },
          ],
          [
            { arabic: 'كَ  لَ  مَ', latin: 'ka - la - ma' },
            { arabic: 'نَ  وَ  هَ', latin: 'na - wa - ha' },
            { arabic: 'هَ  حَ  خَ', latin: 'ha - ha - kha', note: 'Bedakan 3 huruf H/Kh' },
            { arabic: 'قَ  كَ  لَ', latin: 'qa - ka - la' },
          ],
          [
            { arabic: 'فَ  تَ  قَ', latin: 'fa - ta - qa' },
            { arabic: 'ضَ  عَ  نَ', latin: "dha - 'a - na" },
            { arabic: 'صَ  مَ  دَ', latin: 'sha - ma - da' },
            { arabic: 'يَ  دَ  كَ', latin: 'ya - da - ka' },
          ],
          [
            { arabic: 'بَ  رَ  كَ', latin: 'ba - ra - ka' },
            { arabic: 'خَ  لَ  قَ', latin: 'kha - la - qa' },
            { arabic: 'سَ  جَ  دَ', latin: 'sa - ja - da' },
            { arabic: 'كَ  تَ  بَ', latin: 'ka - ta - ba' },
          ],
        ],
      },
    ],
  },
  {
    jilid: 2,
    lessonId: 'iqro-2',
    title: 'Tahap 2',
    subtitle: 'Huruf bersambung & bacaan panjang fathah + alif (2 harakat)',
    goal: 'Lancar mengenali bentuk huruf di awal/tengah/akhir dan konsisten membedakan pendek vs panjang.',
    badgeColor: 'gold',
    pages: [
      {
        pageNum: 1,
        title: 'Menyambung Dua Huruf',
        instruction: 'Perhatikan perubahan bentuk huruf ketika disambung dari kanan ke kiri.',
        tip: 'Huruf ا د ذ ر ز و tidak pernah menyambung ke huruf sesudahnya (sebelah kiri).',
        rows: [
          [
            { arabic: 'بَـتَ  بَتَ', latin: 'bata' },
            { arabic: 'تَـبَ  تَبَ', latin: 'taba' },
            { arabic: 'بَـثَ  بَثَ', latin: 'batsa' },
            { arabic: 'نَـبَ  نَبَ', latin: 'naba' },
          ],
          [
            { arabic: 'جَـحَ  جَحَ', latin: 'jaha' },
            { arabic: 'حَـجَ  حَجَ', latin: 'haja' },
            { arabic: 'سَـخَ  سَخَ', latin: 'sakha' },
            { arabic: 'صَـفَ  صَفَ', latin: 'shafa' },
          ],
          [
            { arabic: 'دَخَ', latin: 'dakha', note: 'Dal putus ke kiri' },
            { arabic: 'رَسَ', latin: 'rasa', note: 'Ra putus ke kiri' },
            { arabic: 'وَزَ', latin: 'waza', note: 'Wau putus ke kiri' },
            { arabic: 'أَدَ', latin: 'ada', note: 'Alif putus ke kiri' },
          ],
          [
            { arabic: 'بَيَ', latin: 'baya' },
            { arabic: 'يَدَ', latin: 'yada' },
            { arabic: 'نَظَ', latin: 'nazha' },
            { arabic: 'قَطَ', latin: 'qatha' },
          ],
        ],
      },
      {
        pageNum: 2,
        title: 'Menyambung Tiga Huruf',
        instruction: 'Baca langsung kata tiga huruf bersambung secara pendek & tegas.',
        tip: 'Fokus pada jumlah dan letak titik (bawah/atas) agar tidak tertukar antara ب ت ث ن ي.',
        rows: [
          [
            { arabic: 'كَتَبَ', latin: 'kataba' },
            { arabic: 'فَتَحَ', latin: 'fataha' },
            { arabic: 'نَصَرَ', latin: 'nashara' },
            { arabic: 'خَلَقَ', latin: 'khalaqa' },
          ],
          [
            { arabic: 'سَجَدَ', latin: 'sajada' },
            { arabic: 'جَعَلَ', latin: "ja'ala" },
            { arabic: 'ذَهَبَ', latin: 'dzahaba' },
            { arabic: 'قَرَأَ', latin: 'qara-a' },
          ],
          [
            { arabic: 'بَلَغَ', latin: 'balagha' },
            { arabic: 'شَكَرَ', latin: 'syakara' },
            { arabic: 'ضَرَبَ', latin: 'dharaba' },
            { arabic: 'طَلَبَ', latin: 'thalaba' },
          ],
          [
            { arabic: 'عَبَدَ', latin: "'abada" },
            { arabic: 'غَفَرَ', latin: 'ghafara' },
            { arabic: 'دَخَلَ', latin: 'dakhala' },
            { arabic: 'رَزَقَ', latin: 'razaqa' },
          ],
        ],
      },
      {
        pageNum: 3,
        title: "Mad Thabi'i: Fathah Diikuti Alif",
        instruction: 'Setiap fathah yang diikuti alif (ـَا) atau fathah tegak (ـٰ) dibaca panjang 2 harakat.',
        tip: 'Bedakan jelas antara bunyi pendek (1 ketukan) dan panjang (2 ketukan).',
        rows: [
          [
            { arabic: 'بَ  بَا', latin: 'ba - baa' },
            { arabic: 'تَ  تَا', latin: 'ta - taa' },
            { arabic: 'جَ  جَا', latin: 'ja - jaa' },
            { arabic: 'حَ  حَا', latin: 'ha - haa' },
          ],
          [
            { arabic: 'قَ  قَا', latin: 'qa - qaa' },
            { arabic: 'كَ  كَا', latin: 'ka - kaa' },
            { arabic: 'لَ  لَا', latin: 'la - laa' },
            { arabic: 'مَ  مَا', latin: 'ma - maa' },
          ],
          [
            { arabic: 'بَابَ', latin: 'baaba' },
            { arabic: 'قَالَ', latin: 'qaala' },
            { arabic: 'كَانَ', latin: 'kaana' },
            { arabic: 'جَاءَ', latin: "jaa-a", note: 'Latihan alif' },
          ],
          [
            { arabic: 'مَالَا', latin: 'maalaa' },
            { arabic: 'نَامَ', latin: 'naama' },
            { arabic: 'سَارَ', latin: 'saara' },
            { arabic: 'فَازَ', latin: 'faaza' },
          ],
        ],
      },
      {
        pageNum: 4,
        title: 'Evaluasi Pendek vs Panjang (Tahap 2)',
        instruction: 'Latih kepekaan panjang-pendek dalam satu rangkaian kata.',
        tip: 'Jangan memanjangkan huruf yang tidak memiliki alif di sesudahnya.',
        rows: [
          [
            { arabic: 'مَا كَادَ', latin: 'maa kaada' },
            { arabic: 'وَمَا كَانَ', latin: 'wamaa kaana' },
            { arabic: 'بَطَشَ', latin: 'bathasya' },
            { arabic: 'جَعَلْنَا', latin: "ja'alnaa", note: 'Panjang di akhir' },
          ],
          [
            { arabic: 'صَادَقَ', latin: 'shaadaqa' },
            { arabic: 'قَاتَلَ', latin: 'qaatala' },
            { arabic: 'سَافَرَ', latin: 'saafara' },
            { arabic: 'هَاجَرَ', latin: 'haajara' },
          ],
          [
            { arabic: 'لَا تَخَافَا', latin: 'laa takhaafaa' },
            { arabic: 'أَمَرَكَ', latin: 'amaraka' },
            { arabic: 'غَفَرَلَكَ', latin: 'ghafara laka' },
            { arabic: 'يٰسَ', latin: 'yaa sa', note: 'Fathah berdiri' },
          ],
          [
            { arabic: 'حَامِدَ', latin: 'haamida' },
            { arabic: 'شَاكِرَ', latin: 'syaakira' },
            { arabic: 'ذَاكِرَ', latin: 'dzaakira' },
            { arabic: 'عَالَمَ', latin: "'aalama" },
          ],
        ],
      },
    ],
  },
  {
    jilid: 3,
    lessonId: 'iqro-3',
    title: 'Tahap 3',
    subtitle: 'Kasrah (ـِ), dhammah (ـُ), ya mad (ـِيْ), dan wau mad (ـُوْ)',
    goal: 'Menguasai tiga vokal utama (a - i - u) dan tiga huruf mad dasar (ا، وْ، يْ).',
    badgeColor: 'teal',
    pages: [
      {
        pageNum: 1,
        title: 'Harakat Kasrah (Vokal "i")',
        instruction: 'Ucapkan kasrah dengan bunyi "i" yang jernih, bukan miring ke "e".',
        tip: 'Turunkan rahang bawah sedikit agar bunyi "i" terdengar bersih dan tepat.',
        rows: [
          [
            { arabic: 'إِ  بِ  تِ', latin: 'i - bi - ti' },
            { arabic: 'ثِ  جِ  حِ', latin: 'tsi - ji - hi' },
            { arabic: 'خِ  دِ  ذِ', latin: 'khi - di - dzi' },
            { arabic: 'رِ  زِ  سِ', latin: 'ri - zi - si' },
          ],
          [
            { arabic: 'شِ  صِ  ضِ', latin: 'syi - shi - dhi' },
            { arabic: 'طِ  ظِ  عِ', latin: "thi - zhi - 'i" },
            { arabic: 'غِ  فِ  قِ', latin: 'ghi - fi - qi' },
            { arabic: 'كِ  لِ  مِ', latin: 'ki - li - mi' },
          ],
          [
            { arabic: 'عَلِمَ', latin: "'alima" },
            { arabic: 'رَحِمَ', latin: 'rahima' },
            { arabic: 'سَمِعَ', latin: "sami'a" },
            { arabic: 'شَهِدَ', latin: 'syahida' },
          ],
          [
            { arabic: 'بِحَمْدِ', latin: 'bihamdi' },
            { arabic: 'مَلِكِ', latin: 'maliki' },
            { arabic: 'لِبَاسِ', latin: 'libaasi' },
            { arabic: 'جَمِيْعِ', latin: "jamii'i" },
          ],
        ],
      },
      {
        pageNum: 2,
        title: 'Mad Kasrah + Ya Sukun (ـِيْ)',
        instruction: 'Kasrah diikuti Ya sukun dibaca panjang 2 harakat ("ii").',
        tip: 'Bedakan antara ـِ (1 harakat) dan ـِيْ (2 harakat).',
        rows: [
          [
            { arabic: 'بِ  بِيْ', latin: 'bi - bii' },
            { arabic: 'تِ  تِيْ', latin: 'ti - tii' },
            { arabic: 'سِ  سِيْ', latin: 'si - sii' },
            { arabic: 'قِ  قِيْ', latin: 'qi - qii' },
          ],
          [
            { arabic: 'فِيْ', latin: 'fii' },
            { arabic: 'دِيْنِ', latin: 'diini' },
            { arabic: 'قِيْلَ', latin: 'qiila' },
            { arabic: 'كَبِيْرَ', latin: 'kabiira' },
          ],
          [
            { arabic: 'عَزِيْزِ', latin: "'aziizi" },
            { arabic: 'حَكِيْمِ', latin: 'hakiimi' },
            { arabic: 'كَرِيْمِ', latin: 'kariimi' },
            { arabic: 'سَمِيْعِ', latin: "samii'i" },
          ],
          [
            { arabic: 'عَلِيْمَ', latin: "'aliima" },
            { arabic: 'بَصِيْرَ', latin: 'bashiira' },
            { arabic: 'رَحِيْمِ', latin: 'rahiimi' },
            { arabic: 'خَبِيْرَ', latin: 'khabiira' },
          ],
        ],
      },
      {
        pageNum: 3,
        title: 'Harakat Dhammah (Vokal "u")',
        instruction: 'Monyongkan kedua bibir ke depan agar bunyi "u" jernih, bukan "o".',
        tip: 'Latih perpindahan vokal a - i - u secara berurutan di setiap huruf.',
        rows: [
          [
            { arabic: 'أُ  بُ  تُ', latin: 'u - bu - tu' },
            { arabic: 'ثُ  جُ  حُ', latin: 'tsu - ju - hu' },
            { arabic: 'خُ  دُ  ذُ', latin: 'khu - du - dzu' },
            { arabic: 'رُ  زُ  سُ', latin: 'ru - zu - su' },
          ],
          [
            { arabic: 'كُتُبُ', latin: 'kutubu' },
            { arabic: 'رُسُلُ', latin: 'rusulu' },
            { arabic: 'خُلِقَ', latin: 'khuliqa' },
            { arabic: 'قُرِئَ', latin: 'quri-a' },
          ],
          [
            { arabic: 'وُلِدَ', latin: 'wulida' },
            { arabic: 'جُمِعَ', latin: "jumi'a" },
            { arabic: 'نُصِرَ', latin: 'nushira' },
            { arabic: 'هُدِيَ', latin: 'hudiya' },
          ],
          [
            { arabic: 'بَ بِ بُ', latin: 'ba bi bu' },
            { arabic: 'تَ تِ تُ', latin: 'ta ti tu' },
            { arabic: 'قَ قِ قُ', latin: 'qa qi qu' },
            { arabic: 'يَ يِ يُ', latin: 'ya yi yu' },
          ],
        ],
      },
      {
        pageNum: 4,
        title: 'Mad Dhammah + Wau Sukun (ـُوْ)',
        instruction: 'Dhammah diikuti Wau sukun dibaca panjang 2 harakat ("uu").',
        tip: 'Jaga konsistensi panjang 2 harakat untuk ketiga huruf mad: ا، يْ، وْ.',
        rows: [
          [
            { arabic: 'بُ  بُوْ', latin: 'bu - buu' },
            { arabic: 'تُ  تُوْ', latin: 'tu - tuu' },
            { arabic: 'نُ  نُوْ', latin: 'nu - nuu' },
            { arabic: 'قُ  قُوْ', latin: 'qu - quu' },
          ],
          [
            { arabic: 'نُوْرِ', latin: 'nuuri' },
            { arabic: 'سُوْرَ', latin: 'suura' },
            { arabic: 'رَسُوْلِ', latin: 'rasuuli' },
            { arabic: 'غَفُوْرَ', latin: 'ghafuura' },
          ],
          [
            { arabic: 'يَقُوْلُ', latin: 'yaquulu' },
            { arabic: 'يَكُوْنُ', latin: 'yakuunu' },
            { arabic: 'قُلُوْبِ', latin: 'quluubi' },
            { arabic: 'صُدُوْرِ', latin: 'shuduuri' },
          ],
          [
            { arabic: 'نُوْحِيْهَا', latin: 'nuuhiihaa', note: 'Gabungan 3 mad dasar' },
            { arabic: 'أُوْتِيَ', latin: 'uutiya' },
            { arabic: 'يُؤْمِنُوْ', latin: 'yu-minuu' },
            { arabic: 'خَالِدُوْ', latin: 'khaaliduu' },
          ],
        ],
      },
    ],
  },
  {
    jilid: 4,
    lessonId: 'iqro-4',
    title: 'Tahap 4',
    subtitle: 'Tanwin (ـً ـٍ ـٌ), huruf lin, sukun, dan qalqalah dasar',
    goal: 'Lancar membaca bunyi tanwin (an-in-un), huruf mati (sukun), serta pantulan qalqalah.',
    badgeColor: 'emerald',
    pages: [
      {
        pageNum: 1,
        title: 'Tanwin: Fathatain, Kasratain, Dhammatain',
        instruction: 'Bunyikan tanwin seperti huruf nun mati ringan di akhir kata: an - in - un.',
        tip: 'Jangan memanjangkan vokal sebelum bunyi "n" pada tanwin.',
        rows: [
          [
            { arabic: 'بً  بٍ  بٌ', latin: 'ban - bin - bun' },
            { arabic: 'تً  تٍ  تٌ', latin: 'tan - tin - tun' },
            { arabic: 'جً  جٍ  جٌ', latin: 'jan - jin - jun' },
            { arabic: 'سً  سٍ  سٌ', latin: 'san - sin - sun' },
          ],
          [
            { arabic: 'أَحَدًا', latin: 'ahadan' },
            { arabic: 'حَسَنًا', latin: 'hasanan' },
            { arabic: 'عَلِيْمًا', latin: "'aliiman" },
            { arabic: 'حَكِيْمًا', latin: 'hakiiman' },
          ],
          [
            { arabic: 'مَسَدٍ', latin: 'masadin' },
            { arabic: 'لَهَبٍ', latin: 'lahabin' },
            { arabic: 'عَمَلٍ', latin: "'amalin" },
            { arabic: 'كِتَابٍ', latin: 'kitaabin' },
          ],
          [
            { arabic: 'أَحَدٌ', latin: 'ahadun' },
            { arabic: 'صَمَدٌ', latin: 'shamadun' },
            { arabic: 'غَفُوْرٌ', latin: 'ghafuurun' },
            { arabic: 'رَحِيْمٌ', latin: 'rahiimun' },
          ],
        ],
      },
      {
        pageNum: 2,
        title: 'Bacaan Lin (أَوْ / أَيْ) & Mim/Nun Sukun',
        instruction: 'Fathah bertemu wau sukun (au) atau ya sukun (ai) diucapkan lembut tanpa ditekan keras.',
        tip: 'Pada huruf non-qalqalah (مْ، نْ، لْ، رْ) jangan sampai memantul seperti qalqalah.',
        rows: [
          [
            { arabic: 'بَوْ  بَيْ', latin: 'bau - bai' },
            { arabic: 'قَوْ  قَيْ', latin: 'qau - qai' },
            { arabic: 'خَوْفٍ', latin: 'khaufin' },
            { arabic: 'بَيْتٍ', latin: 'baitin' },
          ],
          [
            { arabic: 'يَوْمٍ', latin: 'yaumin' },
            { arabic: 'قَوْلًا', latin: 'qaulan' },
            { arabic: 'لَيْلٍ', latin: 'lailin' },
            { arabic: 'خَيْرٌ', latin: 'khairun' },
          ],
          [
            { arabic: 'لَمْ', latin: 'lam', note: 'Mim mati tidak memantul' },
            { arabic: 'قُلْ', latin: 'qul', note: 'Lam mati tidak memantul' },
            { arabic: 'مِنْ', latin: 'min', note: 'Nun mati jelas' },
            { arabic: 'عَنْ', latin: "'an" },
          ],
          [
            { arabic: 'أَنْعَمْتَ', latin: "an'amta" },
            { arabic: 'الْحَمْدُ', latin: 'al-hamdu' },
            { arabic: 'نَعْبُدُ', latin: "na'budu" },
            { arabic: 'نَسْتَعِيْنُ', latin: "nasta'iinu" },
          ],
        ],
      },
      {
        pageNum: 3,
        title: 'Qalqalah Dasar (بْ جْ دْ طْ قْ)',
        instruction: 'Pantulkan bunyi secara lembut dan cepat hanya pada 5 huruf qalqalah saat sukun.',
        tip: 'Ingat singkatan "BaJu Di ToQo" (ب ج د ط ق). Selain 5 huruf ini dilarang dipantulkan.',
        rows: [
          [
            { arabic: 'أَبْ  أَجْ  أَدْ', latin: 'ab - aj - ad' },
            { arabic: 'أَطْ  أَقْ', latin: 'ath - aq' },
            { arabic: 'حَبْلٌ', latin: 'hablun' },
            { arabic: 'أَجْرٌ', latin: 'ajrun' },
          ],
          [
            { arabic: 'يَلِدْ', latin: 'yalid', note: 'Qalqalah pada Dal' },
            { arabic: 'يَقْتُلُ', latin: 'yaqtulu', note: 'Qalqalah pada Qaf' },
            { arabic: 'يَطْمَعُ', latin: "yathma'u", note: 'Qalqalah pada Tha' },
            { arabic: 'يَجْعَلُ', latin: "yaj'alu", note: 'Qalqalah pada Jim' },
          ],
          [
            { arabic: 'لَمْ يَلِدْ', latin: 'lam yalid' },
            { arabic: 'وَلَمْ يُوْلَدْ', latin: 'walam yuulad' },
            { arabic: 'يَدْخُلُوْنَ', latin: 'yadkhuluuna' },
            { arabic: 'فَأَبْصَرَ', latin: "fa-abshara" },
          ],
          [
            { arabic: 'خَلَقْنَا', latin: 'khalaqnaa' },
            { arabic: 'جَعَلْنَا', latin: "ja'alnaa", note: 'Lam TIDAK dipantulkan' },
            { arabic: 'سَبْعًا', latin: "sab'an" },
            { arabic: 'عَدْلٍ', latin: "'adlin" },
          ],
        ],
      },
      {
        pageNum: 4,
        title: 'Evaluasi Campuran (Tahap 4)',
        instruction: 'Baca rangkaian kata ber-tanwin, sukun, lin, dan qalqalah dengan tertib.',
        tip: 'Pastikan setiap panjang-pendek tetap stabil meski sudah bertemu huruf sukun.',
        rows: [
          [
            { arabic: 'يَوْمَئِذٍ', latin: 'yauma-idzin' },
            { arabic: 'قُرَيْشٍ', latin: 'quraisyin' },
            { arabic: 'فَصَلِّ', latin: 'fashalli' },
            { arabic: 'وَتَبَّ', latin: 'watabba' },
          ],
          [
            { arabic: 'قَوْمٌ صَالِحٌ', latin: 'qaumun shaalihun' },
            { arabic: 'بَيْتٍ مَعْمُوْرٍ', latin: "baitin ma'muurin" },
            { arabic: 'قُلْ أَعُوْذُ', latin: "qul a'uudzu" },
            { arabic: 'مِنْ خَوْفٍ', latin: 'min khaufin' },
          ],
          [
            { arabic: 'رَبُّ الْفَلَقِ', latin: 'rabbul falaqi' },
            { arabic: 'مَغْضُوْبِ', latin: 'maghdhuubi' },
            { arabic: 'مِنْ عِلْمٍ', latin: "min 'ilmin" },
            { arabic: 'عَلَيْهِمْ', latin: "'alaihim" },
          ],
          [
            { arabic: 'لَمْ يَكُنْ', latin: 'lam yakun' },
            { arabic: 'أَلَمْ نَشْرَحْ', latin: 'alam nasyrah' },
            { arabic: 'يَدْعُوْا', latin: "yad'uu" },
            { arabic: 'إِقْرَأْ', latin: 'iqra-' },
          ],
        ],
      },
    ],
  },
  {
    jilid: 5,
    lessonId: 'iqro-5',
    title: 'Tahap 5',
    subtitle: 'Alif lam, tasydid, ghunnah, idgham, lam jalalah & mad',
    goal: 'Menguasai bacaan waqaf, alif lam qamariyah/syamsiyah, tasydid, ghunnah, dan kaidah idgham.',
    badgeColor: 'gold',
    pages: [
      {
        pageNum: 1,
        title: 'Alif Lam Qamariyah & Syamsiyah',
        instruction: 'Qamariyah dibaca jelas bunyi "L" (الْ). Syamsiyah langsung masuk ke huruf bertasydid.',
        tip: 'Amati tanda sukun di atas lam (Qamariyah) vs tasydid di huruf sesudahnya (Syamsiyah).',
        rows: [
          [
            { arabic: 'الْحَمْدُ', latin: 'al-hamdu', note: 'Qamariyah (lam jelas)' },
            { arabic: 'الْعَالَمِيْنَ', latin: "al-'aalamiina", note: 'Qamariyah' },
            { arabic: 'الْفَلَقِ', latin: 'al-falaqi', note: 'Qamariyah' },
            { arabic: 'الْكَوْثَرَ', latin: 'al-kautsara', note: 'Qamariyah' },
          ],
          [
            { arabic: 'الرَّحْمٰنِ', latin: 'ar-rahmaani', note: 'Syamsiyah (masuk ke Ra)' },
            { arabic: 'الرَّحِيْمِ', latin: 'ar-rahiimi', note: 'Syamsiyah' },
            { arabic: 'النَّاسِ', latin: 'an-naasi', note: 'Syamsiyah + ghunnah' },
            { arabic: 'الشَّمْسِ', latin: 'asy-syamsi', note: 'Syamsiyah' },
          ],
          [
            { arabic: 'وَالْعَصْرِ', latin: "wal-'ashri" },
            { arabic: 'وَالتِّيْنِ', latin: 'wat-tiini' },
            { arabic: 'وَالضُّحٰى', latin: 'wadh-dhuhaa' },
            { arabic: 'وَالشَّمْسِ', latin: 'wasy-syamsi' },
          ],
          [
            { arabic: 'رَبُّ الْعَالَمِيْنَ', latin: "rabbul-'aalamiina" },
            { arabic: 'إِلٰهِ النَّاسِ', latin: 'ilaahin-naasi' },
            { arabic: 'بِرَبِّ الْفَلَقِ', latin: 'birabbil-falaqi' },
            { arabic: 'مَلِكِ النَّاسِ', latin: 'malikin-naasi' },
          ],
        ],
      },
      {
        pageNum: 2,
        title: 'Tasydid & Ghunnah (نّ / مّ)',
        instruction: 'Tekan huruf bertasydid. Khusus نّ dan مّ wajib berdengung 2 harakat di rongga hidung.',
        tip: 'Rasakan getaran lembut di pangkal hidung saat menahan bunyi نّ dan مّ.',
        rows: [
          [
            { arabic: 'إِنَّ', latin: 'inna', note: 'Ghunnah 2 harakat' },
            { arabic: 'عَمَّ', latin: "'amma", note: 'Ghunnah 2 harakat' },
            { arabic: 'ثُمَّ', latin: 'tsumma', note: 'Ghunnah 2 harakat' },
            { arabic: 'أَنَّ', latin: 'anna', note: 'Ghunnah 2 harakat' },
          ],
          [
            { arabic: 'إِنَّا أَعْطَيْنَاكَ', latin: "innaa a'thainaaka" },
            { arabic: 'النَّاسِ', latin: 'an-naasi' },
            { arabic: 'مِنَ الْجِنَّةِ', latin: 'minal-jinnati' },
            { arabic: 'جَهَنَّمَ', latin: 'jahannama' },
          ],
          [
            { arabic: 'رَبِّ', latin: 'rabbi', note: 'Tasydid non-ghunnah' },
            { arabic: 'تَبَّتْ', latin: 'tabbat' },
            { arabic: 'كَلَّا', latin: 'kallaa' },
            { arabic: 'حَتّٰى', latin: 'hattaa' },
          ],
          [
            { arabic: 'إِيَّاكَ', latin: 'iyyaaka' },
            { arabic: 'صَلَّى', latin: 'shallaa' },
            { arabic: 'الَّذِيْ', latin: 'alladzii' },
            { arabic: 'الْحَقُّ', latin: 'al-haqqu' },
          ],
        ],
      },
      {
        pageNum: 3,
        title: 'Idgham Bighunnah & Bilaghunnah',
        instruction: 'Bighunnah (ي ن م و): lebur dengan dengung 2 harakat. Bilaghunnah (ل ر): lebur tanpa dengung.',
        tip: 'Pastikan Idgham Bighunnah hanya berlaku bila nun sukun/tanwin dan huruf bertemu di beda kata.',
        rows: [
          [
            { arabic: 'فَمَنْ يَعْمَلْ', latin: "famay-ya'mal", note: 'Bighunnah (ي)' },
            { arabic: 'مِنْ مَّسَدٍ', latin: 'mim-masadin', note: 'Bighunnah (م)' },
            { arabic: 'مِنْ وَالٍ', latin: 'miw-waalin', note: 'Bighunnah (و)' },
            { arabic: 'مِنْ نِّعْمَةٍ', latin: "min-ni'matin", note: 'Bighunnah (ن)' },
          ],
          [
            { arabic: 'مِنْ رَّبِّهِمْ', latin: 'mir-rabbihim', note: 'Bilaghunnah (ر)' },
            { arabic: 'وَيْلٌ لِّكُلِّ', latin: 'wailul-likulli', note: 'Bilaghunnah (ل)' },
            { arabic: 'غَفُوْرٌ رَّحِيْمٌ', latin: 'ghafuurur-rahiim', note: 'Bilaghunnah (ر)' },
            { arabic: 'هُدًى لِّلْمُتَّقِيْنَ', latin: 'hudal-lilmuttaqiin', note: 'Bilaghunnah (ل)' },
          ],
          [
            { arabic: 'لَهَبٍ وَّتَبَّ', latin: 'lahabiw-watabba' },
            { arabic: 'حَبْلٌ مِّنْ', latin: 'hablum-min' },
            { arabic: 'خَيْرٌ لَّكُمْ', latin: 'khairul-lakum' },
            { arabic: 'عَيْنٍ اٰنِيَةٍ', latin: "'ainin aaniyah", note: 'Izhar (bukan idgham)' },
          ],
          [
            { arabic: 'اَلدُّنْيَا', latin: 'ad-dunyaa', note: 'Satu kata = Izhar Mutlaq' },
            { arabic: 'بُنْيَانٌ', latin: 'bunyaanun', note: 'Satu kata = Izhar Mutlaq' },
            { arabic: 'صِنْوَانٌ', latin: 'shinwaanun', note: 'Satu kata = Izhar Mutlaq' },
            { arabic: 'قِنْوَانٌ', latin: 'qinwaanun', note: 'Satu kata = Izhar Mutlaq' },
          ],
        ],
      },
      {
        pageNum: 4,
        title: 'Lam Jalalah & Mad Panjang (4–5 Harakat)',
        instruction: 'Lafadz اللَّه dibaca tebal bila didahului fathah/dhammah, tipis bila didahului kasrah.',
        tip: 'Jika melihat tanda bendera (~) di atas huruf mad, panjangkan bacaan 4–5 harakat.',
        rows: [
          [
            { arabic: 'قُلْ هُوَ اللَّهُ', latin: 'qul huwallaahu', note: 'Tafkhim (tebal)' },
            { arabic: 'نَصْرُ اللَّهِ', latin: 'nashrullaahi', note: 'Tafkhim (tebal)' },
            { arabic: 'بِسْمِ اللَّهِ', latin: 'bismillaahi', note: 'Tarqiq (tipis)' },
            { arabic: 'لِلَّهِ', latin: 'lillaahi', note: 'Tarqiq (tipis)' },
          ],
          [
            { arabic: 'إِذَا جَآءَ', latin: 'idzaa jaa-a', note: 'Mad Wajib (4–5 harakat)' },
            { arabic: 'وَلَآ أَنْتُمْ', latin: 'walaa antum', note: 'Mad Jaiz (4–5 harakat)' },
            { arabic: 'يَآ أَيُّهَا', latin: 'yaa ayyuhaa', note: 'Mad Jaiz (4–5 harakat)' },
            { arabic: 'السَّمَآءِ', latin: 'as-samaa-i', note: 'Mad Wajib (4–5 harakat)' },
          ],
          [
            { arabic: 'وَلَا الضَّآلِّيْنَ', latin: 'waladh-dhaalliin', note: 'Mad Lazim (6 harakat)' },
            { arabic: 'ءَآلْئٰنَ', latin: 'aal-aana', note: 'Mad Lazim (6 harakat)' },
            { arabic: 'أَفْوَاجًا', latin: 'afwaajaa', note: 'Waqaf: Mad Iwadh 2 harakat' },
            { arabic: 'قَارِعَةٌ', latin: 'qaari’ah', note: 'Ta marbuthah jadi H' },
          ],
          [
            { arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', latin: 'qul huwallaahu ahad' },
            { arabic: 'اللَّهُ الصَّمَدُ', latin: 'allaahush-shamad' },
            { arabic: 'لَمْ يَلِدْ وَلَمْ يُوْلَدْ', latin: 'lam yalid walam yuulad' },
            { arabic: 'عَبْدُ اللَّهِ', latin: "'abdullaahi" },
          ],
        ],
      },
    ],
  },
  {
    jilid: 6,
    lessonId: 'iqro-6',
    title: 'Tahap 6',
    subtitle: 'Iqlab, Ikhfa Haqiqi, tanda waqaf, huruf muqatha’ah & ayat Al-Qur’an',
    goal: 'Siap membaca Mushaf Al-Qur’an secara mandiri dengan penerapan tajwid yang tertib.',
    badgeColor: 'teal',
    pages: [
      {
        pageNum: 1,
        title: 'Hukum Iqlab (نْ / Tanwin bertemu ب)',
        instruction: 'Ubah bunyi nun sukun/tanwin menjadi mim samar dengan dengung lembut 2 harakat.',
        tip: 'Rapatkan kedua bibir secara ringan tanpa ditekan kuat ketika mengucapkan Iqlab.',
        rows: [
          [
            { arabic: 'مِنْۢ بَعْدِ', latin: "mim-ba'di" },
            { arabic: 'لَيُنْۢبَذَنَّ', latin: 'layumbadzanna' },
            { arabic: 'سَمِيْعٌۢ بَصِيْرٌ', latin: "samii'um-bashiir" },
            { arabic: 'عَلِيْمٌۢ بِذَاتِ', latin: "'aliimum-bidzaati" },
          ],
          [
            { arabic: 'ذَنۢبِهِمْ', latin: 'dzambihim' },
            { arabic: 'أَنْۢبِئْهُمْ', latin: 'ambi-hum' },
            { arabic: 'مِنْۢ بَيْنِ', latin: 'mim-baini' },
            { arabic: 'كِرَامٍۢ بَرَرَةٍ', latin: 'kiraamim-bararah' },
          ],
          [
            { arabic: 'بِرَاسِهِ', latin: 'bira-sihi', note: 'Pembanding bukan Iqlab' },
            { arabic: 'صُمٌّۢ بُكْمٌ', latin: 'shummum-bukmun' },
            { arabic: 'يُؤْمِنُوْنَ بِالْغَيْبِ', latin: 'yu-minuuna bil-ghaibi' },
            { arabic: 'تَرْمِيْهِمْ بِحِجَارَةٍ', latin: 'tarmiihim-bihijaarah', note: 'Ikhfa Syafawi' },
          ],
          [
            { arabic: 'مِنْۢ بَعْدِ مَا', latin: "mim-ba'di maa" },
            { arabic: 'أَحَدٌۢ بَصِيْرٌ', latin: 'ahadum-bashiir' },
            { arabic: 'مِنْۢ بُيُوْتِكُمْ', latin: 'mim-buyuutikum' },
            { arabic: 'لَخَبِيْرٌۢ بِمَا', latin: 'lakhabiirum-bimaa' },
          ],
        ],
      },
      {
        pageNum: 2,
        title: 'Hukum Ikhfa Haqiqi (15 Huruf)',
        instruction: 'Samarkan bunyi nun sukun/tanwin di antara izhar dan idgham disertai dengung 2 harakat.',
        tip: 'Posisikan lidah bersiap menuju makhraj huruf sesudahnya saat mendengungkan ikhfa.',
        rows: [
          [
            { arabic: 'مِنْ شَرِّ', latin: 'min syarri', note: 'Ikhfa (ش)' },
            { arabic: 'أَنْفُسَهُمْ', latin: 'anfusahum', note: 'Ikhfa (ف)' },
            { arabic: 'مِنْ قَبْلِ', latin: 'min qabli', note: 'Ikhfa (ق)' },
            { arabic: 'مِنْ طَيِّبَاتِ', latin: 'min thayyibaati', note: 'Ikhfa (ط)' },
          ],
          [
            { arabic: 'عَنْ صَلَاتِهِمْ', latin: "'an shalaatihim", note: 'Ikhfa (ص)' },
            { arabic: 'مِنْ تَحْتِهَا', latin: 'min tahtihaa', note: 'Ikhfa (ت)' },
            { arabic: 'مِنْ دُوْنِ', latin: 'min duuni', note: 'Ikhfa (د)' },
            { arabic: 'يَنْطِقُ', latin: 'yanthiqu', note: 'Ikhfa (ط)' },
          ],
          [
            { arabic: 'مِنْ كُلِّ', latin: 'min kulli', note: 'Ikhfa (ك)' },
            { arabic: 'مِنْ جُوْعٍ', latin: "min juu'in", note: 'Ikhfa (ج)' },
            { arabic: 'أَنْتُمْ', latin: 'antum', note: 'Ikhfa (ت)' },
            { arabic: 'كُنْتُمْ', latin: 'kuntum', note: 'Ikhfa (ت)' },
          ],
          [
            { arabic: 'مِنْ ثَمَرَةٍ', latin: 'min tsamaratin', note: 'Ikhfa (ث)' },
            { arabic: 'مِنْ ذَهَبٍ', latin: 'min dzahabin', note: 'Ikhfa (ذ)' },
            { arabic: 'مِنْ زَوْجٍ', latin: 'min zaujin', note: 'Ikhfa (ز)' },
            { arabic: 'مَنْ ضَلَّ', latin: 'man dhalla', note: 'Ikhfa (ض)' },
          ],
        ],
      },
      {
        pageNum: 3,
        title: 'Huruf Muqatha’ah & Tanda Waqaf',
        instruction: 'Huruf pembuka surat dibaca sesuai nama hurufnya. Kenali tanda berhenti mushaf.',
        tip: 'مـ wajib berhenti · لا dilarang berhenti · قلى berhenti lebih utama · صلى terus lebih utama.',
        rows: [
          [
            { arabic: 'اٰلٓمّٓ', latin: 'alif laam miim', note: 'QS. Al-Baqarah: 1' },
            { arabic: 'يٰسٓ', latin: 'yaa siin', note: 'QS. Yasin: 1' },
            { arabic: 'حٰمٓ', latin: 'haa miim', note: 'QS. Ghafir: 1' },
            { arabic: 'طٰهٰ', latin: 'thaa haa', note: 'QS. Thaha: 1' },
          ],
          [
            { arabic: 'قٓ', latin: 'qaaf', note: 'QS. Qaf: 1 (6 harakat)' },
            { arabic: 'نٓ', latin: 'nuun', note: 'QS. Al-Qalam: 1 (6 harakat)' },
            { arabic: 'صٓ', latin: 'shaad', note: 'QS. Shad: 1 (6 harakat)' },
            { arabic: 'الٓرٰ', latin: 'alif laam raa', note: 'QS. Yunus: 1' },
          ],
          [
            { arabic: 'مـ  (Waqaf Lazim)', latin: 'Wajib berhenti' },
            { arabic: 'لا  (La Waqfa)', latin: 'Dilarang berhenti' },
            { arabic: 'ج  (Waqaf Jaiz)', latin: 'Boleh berhenti / terus' },
            { arabic: '∴ ... ∴', latin: 'Berhenti salah satu saja' },
          ],
          [
            { arabic: 'قلى', latin: 'Berhenti lebih utama' },
            { arabic: 'صلى', latin: 'Terus lebih utama' },
            { arabic: 'سكتة (س)', latin: 'Berhenti sejenak tanpa napas' },
            { arabic: '۞', latin: 'Tanda permulaan maqra' },
          ],
        ],
      },
      {
        pageNum: 4,
        title: "Latihan Ayat Al-Qur'an (Lulus Tahap 6)",
        instruction: 'Terapkan seluruh kaidah Tahap 1–6 saat membaca ayat-ayat pilihan Juz Amma.',
        tip: 'Bila sudah lancar dan tepat, lanjutkan berlatih bersama guru dan buka Level 7: Mushaf Juz Amma.',
        rows: [
          [
            { arabic: 'بِسْمِ اللَّهِ الرَّحْمٰنِ الرَّحِيْمِ', latin: 'bismillaahir-rahmaanir-rahiim', note: 'QS. Al-Fatihah: 1' },
            { arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِيْنَ', latin: "al-hamdulillaahi rabbil-'aalamiin", note: 'QS. Al-Fatihah: 2' },
          ],
          [
            { arabic: 'إِنَّآ أَعْطَيْنٰكَ الْكَوْثَرَ', latin: "innaa a'thainaakal-kautsar", note: 'QS. Al-Kautsar: 1' },
            { arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', latin: 'fashalli lirabbika wanhar', note: 'QS. Al-Kautsar: 2' },
          ],
          [
            { arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', latin: 'qul huwallaahu ahad', note: 'QS. Al-Ikhlas: 1' },
            { arabic: 'وَلَمْ يَكُنْ لَّهُ كُفُوًا أَحَدٌ', latin: 'walam yakul-lahuu kufuwan ahad', note: 'QS. Al-Ikhlas: 4' },
          ],
          [
            { arabic: 'قُلْ أَعُوْذُ بِرَبِّ الْفَلَقِ', latin: "qul a'uudzu birabbil-falaq", note: 'QS. Al-Falaq: 1' },
            { arabic: 'مِنْ شَرِّ مَا خَلَقَ', latin: 'min syarri maa khalaq', note: 'QS. Al-Falaq: 2' },
          ],
        ],
      },
    ],
  },
];
