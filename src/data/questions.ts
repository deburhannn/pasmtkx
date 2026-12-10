import { Question } from '../types/exam';

export const CHAPTER_TITLES = {
  spltv: 'Sistem Persamaan Linear Tiga Variabel',
  eksponen_akar_log: 'Eksponen, Bentuk Akar, dan Logaritma',
  barisan_deret: 'Barisan dan Deret',
  trigonometri: 'Perbandingan Trigonometri',
  fungsi_kuadrat: 'Persamaan dan Fungsi Kuadrat',
} as const;

export const EXAM_QUESTIONS: Question[] = [
  // =========================================================================
  // BAB 1: SPLTV (6 Soal: 3 Mudah, 2 Sedang, 1 Sulit)
  // Membuat model matematika; mencari nilai variabel hanya salah satu saja.
  // =========================================================================
  {
    id: 'spltv-1',
    chapterId: 'spltv',
    chapterTitle: CHAPTER_TITLES.spltv,
    subtopic: 'Model Matematika SPLTV',
    difficulty: 'Mudah',
    prompt:
      'Di koperasi sekolah, Andi membeli 2 buku tulis, 1 pensil, dan 1 penghapus seharga Rp13.000. Budi membeli 1 buku tulis, 2 pensil, dan 1 penghapus seharga Rp11.000. Citra membeli 3 buku tulis, 1 pensil, dan 2 penghapus seharga Rp20.000. Jika harga 1 buku tulis = x, 1 pensil = y, dan 1 penghapus = z, model matematika yang tepat adalah ...',
    options: [
      { key: 'A', text: '2x + y + z = 13.000 ; x + 2y + z = 11.000 ; 3x + y + 2z = 20.000' },
      { key: 'B', text: '2x + y + z = 11.000 ; x + 2y + z = 13.000 ; 3x + 2y + z = 20.000' },
      { key: 'C', text: 'x + 2y + z = 13.000 ; 2x + y + z = 11.000 ; 3x + y + 2z = 20.000' },
      { key: 'D', text: '2x + y + 2z = 13.000 ; x + 2y + z = 11.000 ; 3x + y + z = 20.000' },
      { key: 'E', text: '2x + 2y + z = 13.000 ; x + y + 2z = 11.000 ; 3x + y + 2z = 20.000' },
    ],
    correctKey: 'A',
  },
  {
    id: 'spltv-2',
    chapterId: 'spltv',
    chapterTitle: CHAPTER_TITLES.spltv,
    subtopic: 'Model Matematika SPLTV',
    difficulty: 'Mudah',
    prompt:
      'Ibu membeli 2 kg apel, 3 kg jeruk, dan 1 kg mangga dengan total harga Rp115.000. Bibi membeli 1 kg apel, 2 kg jeruk, dan 2 kg mangga seharga Rp95.000. Kakak membeli 3 kg apel dan 1 kg mangga (tanpa jeruk) seharga Rp100.000. Jika a, j, dan m menyatakan harga per kilogram apel, jeruk, dan mangga, model matematika yang benar adalah ...',
    options: [
      { key: 'A', text: '2a + 3j + m = 115.000 ; a + 2j + 2m = 95.000 ; 3a + j + m = 100.000' },
      { key: 'B', text: '2a + 3j + m = 115.000 ; a + 2j + 2m = 95.000 ; 3a + m = 100.000' },
      { key: 'C', text: '2a + 3j + m = 115.000 ; 2a + j + 2m = 95.000 ; 3a + m = 100.000' },
      { key: 'D', text: '3a + 2j + m = 115.000 ; a + 2j + 2m = 95.000 ; 3a + j = 100.000' },
      { key: 'E', text: '2a + 3j + 2m = 115.000 ; a + 2j + m = 95.000 ; 3a + m = 100.000' },
    ],
    correctKey: 'B',
  },
  {
    id: 'spltv-3',
    chapterId: 'spltv',
    chapterTitle: CHAPTER_TITLES.spltv,
    subtopic: 'Menentukan Nilai Satu Variabel',
    difficulty: 'Mudah',
    prompt: 'Perhatikan sistem persamaan linear tiga variabel berikut:',
    equations: ['x = 4', 'x + y = 9', 'x + y + z = 15'],
    options: [
      { key: 'A', text: 'Nilai z = 4' },
      { key: 'B', text: 'Nilai z = 5' },
      { key: 'C', text: 'Nilai z = 6' },
      { key: 'D', text: 'Nilai z = 7' },
      { key: 'E', text: 'Nilai z = 9' },
    ],
    correctKey: 'C',
  },
  {
    id: 'spltv-4',
    chapterId: 'spltv',
    chapterTitle: CHAPTER_TITLES.spltv,
    subtopic: 'Menentukan Nilai Satu Variabel',
    difficulty: 'Sedang',
    prompt:
      'Diketahui sistem persamaan linear tiga variabel di bawah ini. Tentukan nilai variabel x saja yang memenuhi sistem tersebut.',
    equations: ['x + y + z = 12', '2x - y + z = 7', 'x + 2y - z = 6'],
    options: [
      { key: 'A', text: '2' },
      { key: 'B', text: '3' },
      { key: 'C', text: '4' },
      { key: 'D', text: '5' },
      { key: 'E', text: '6' },
    ],
    correctKey: 'B',
  },
  {
    id: 'spltv-5',
    chapterId: 'spltv',
    chapterTitle: CHAPTER_TITLES.spltv,
    subtopic: 'Penerapan SPLTV (Satu Variabel)',
    difficulty: 'Sedang',
    prompt:
      'Di kantin sekolah tersedia tiga paket makan siang. Paket 1 berisi 1 bakso, 1 mi ayam, dan 1 es teh seharga Rp32.000. Paket 2 berisi 2 bakso, 1 mi ayam, dan 3 es teh seharga Rp57.000. Paket 3 berisi 1 bakso, 2 mi ayam, dan 1 es teh seharga Rp44.000. Berapakah harga 1 porsi bakso saja?',
    options: [
      { key: 'A', text: 'Rp10.000' },
      { key: 'B', text: 'Rp12.000' },
      { key: 'C', text: 'Rp14.000' },
      { key: 'D', text: 'Rp15.000' },
      { key: 'E', text: 'Rp18.000' },
    ],
    correctKey: 'D',
  },
  {
    id: 'spltv-6',
    chapterId: 'spltv',
    chapterTitle: CHAPTER_TITLES.spltv,
    subtopic: 'Soal Cerita SPLTV (Satu Variabel)',
    difficulty: 'Sulit',
    prompt:
      'Jumlah umur Ayah, Ibu, dan Raka saat ini adalah 88 tahun. Umur Ayah 4 tahun lebih tua daripada umur Ibu. Lima tahun yang lalu, umur Ayah sama dengan tiga kali umur Raka saat itu. Berapakah umur Raka saat ini?',
    options: [
      { key: 'A', text: '12 tahun' },
      { key: 'B', text: '14 tahun' },
      { key: 'C', text: '16 tahun' },
      { key: 'D', text: '18 tahun' },
      { key: 'E', text: '20 tahun' },
    ],
    correctKey: 'C',
  },

  // =========================================================================
  // BAB 2: EKSPONEN (2), BENTUK AKAR (2), LOGARITMA (2) — 3 Mudah, 2 Sedang, 1 Sulit
  // =========================================================================
  {
    id: 'eal-1',
    chapterId: 'eksponen_akar_log',
    chapterTitle: CHAPTER_TITLES.eksponen_akar_log,
    subtopic: 'Eksponen',
    difficulty: 'Mudah',
    prompt: 'Nilai sederhana dari \\frac{2^5 \\times 2^4}{2^6} adalah ...',
    options: [
      { key: 'A', text: '4' },
      { key: 'B', text: '8' },
      { key: 'C', text: '16' },
      { key: 'D', text: '32' },
      { key: 'E', text: '64' },
    ],
    correctKey: 'B',
  },
  {
    id: 'eal-2',
    chapterId: 'eksponen_akar_log',
    chapterTitle: CHAPTER_TITLES.eksponen_akar_log,
    subtopic: 'Bentuk Akar',
    difficulty: 'Mudah',
    prompt: 'Bentuk paling sederhana dari \\sqrt{500} adalah ...',
    options: [
      { key: 'A', text: '10\\sqrt{5}' },
      { key: 'B', text: '5\\sqrt{10}' },
      { key: 'C', text: '25\\sqrt{2}' },
      { key: 'D', text: '10\\sqrt{50}' },
      { key: 'E', text: '50\\sqrt{2}' },
    ],
    correctKey: 'A',
  },
  {
    id: 'eal-3',
    chapterId: 'eksponen_akar_log',
    chapterTitle: CHAPTER_TITLES.eksponen_akar_log,
    subtopic: 'Logaritma',
    difficulty: 'Mudah',
    prompt: 'Nilai dari ^{2}\\log 32 + ^{3}\\log 27 adalah ...',
    options: [
      { key: 'A', text: '5' },
      { key: 'B', text: '6' },
      { key: 'C', text: '7' },
      { key: 'D', text: '8' },
      { key: 'E', text: '9' },
    ],
    correctKey: 'D',
  },
  {
    id: 'eal-4',
    chapterId: 'eksponen_akar_log',
    chapterTitle: CHAPTER_TITLES.eksponen_akar_log,
    subtopic: 'Eksponen',
    difficulty: 'Sedang',
    prompt: 'Hasil dari 27^{\\frac{2}{3}} + 16^{\\frac{3}{4}} - 8^{\\frac{2}{3}} adalah ...',
    options: [
      { key: 'A', text: '9' },
      { key: 'B', text: '11' },
      { key: 'C', text: '13' },
      { key: 'D', text: '15' },
      { key: 'E', text: '21' },
    ],
    correctKey: 'C',
  },
  {
    id: 'eal-5',
    chapterId: 'eksponen_akar_log',
    chapterTitle: CHAPTER_TITLES.eksponen_akar_log,
    subtopic: 'Bentuk Akar',
    difficulty: 'Sedang',
    prompt: 'Hasil operasi bentuk akar 2\\sqrt{45} + \\sqrt{80} - \\sqrt{20} adalah ...',
    options: [
      { key: 'A', text: '6\\sqrt{5}' },
      { key: 'B', text: '8\\sqrt{5}' },
      { key: 'C', text: '10\\sqrt{5}' },
      { key: 'D', text: '12\\sqrt{5}' },
      { key: 'E', text: '14\\sqrt{5}' },
    ],
    correctKey: 'B',
  },
  {
    id: 'eal-6',
    chapterId: 'eksponen_akar_log',
    chapterTitle: CHAPTER_TITLES.eksponen_akar_log,
    subtopic: 'Logaritma',
    difficulty: 'Sulit',
    prompt:
      'Diketahui ^{2}\\log 3 = a dan ^{3}\\log 5 = b. Nilai dari ^{6}\\log 15 jika dinyatakan dalam a dan b adalah ...',
    options: [
      { key: 'A', text: '\\frac{a + b}{a + 1}' },
      { key: 'B', text: '\\frac{1 + ab}{a + 1}' },
      { key: 'C', text: '\\frac{a + b}{1 + ab}' },
      { key: 'D', text: '\\frac{a(1 + b)}{b + 1}' },
      { key: 'E', text: '\\frac{a(1 + b)}{a + 1}' },
    ],
    correctKey: 'E',
  },

  // =========================================================================
  // BAB 3: BARISAN DAN DERET (6 Soal: 3 Mudah, 2 Sedang, 1 Sulit)
  // Pola Aritmetika, Barisan Aritmetika, Pola Geometri, Deret Aritmetika,
  // Geometri Tak Hingga Bola Jatuh, Benda Dilambungkan
  // =========================================================================
  {
    id: 'bd-1',
    chapterId: 'barisan_deret',
    chapterTitle: CHAPTER_TITLES.barisan_deret,
    subtopic: 'Pola Bilangan Aritmetika',
    difficulty: 'Mudah',
    prompt:
      'Perhatikan pola bilangan aritmetika berikut: 5, 9, 13, 17, ... Dua suku berikutnya dari pola bilangan tersebut adalah ...',
    options: [
      { key: 'A', text: '21 dan 25' },
      { key: 'B', text: '20 dan 24' },
      { key: 'C', text: '21 dan 26' },
      { key: 'D', text: '22 dan 26' },
      { key: 'E', text: '23 dan 27' },
    ],
    correctKey: 'A',
  },
  {
    id: 'bd-2',
    chapterId: 'barisan_deret',
    chapterTitle: CHAPTER_TITLES.barisan_deret,
    subtopic: 'Barisan Aritmetika',
    difficulty: 'Mudah',
    prompt:
      'Suatu barisan aritmetika memiliki suku pertama a = 7 dan beda b = 4. Nilai suku ke-15 (U_{15}) barisan tersebut adalah ...',
    options: [
      { key: 'A', text: '59' },
      { key: 'B', text: '61' },
      { key: 'C', text: '63' },
      { key: 'D', text: '67' },
      { key: 'E', text: '71' },
    ],
    correctKey: 'C',
  },
  {
    id: 'bd-3',
    chapterId: 'barisan_deret',
    chapterTitle: CHAPTER_TITLES.barisan_deret,
    subtopic: 'Pola Bilangan Geometri',
    difficulty: 'Mudah',
    prompt:
      'Diketahui pola bilangan geometri: 3, 6, 12, 24, ... Nilai suku ke-7 dari pola bilangan tersebut adalah ...',
    options: [
      { key: 'A', text: '96' },
      { key: 'B', text: '128' },
      { key: 'C', text: '144' },
      { key: 'D', text: '192' },
      { key: 'E', text: '384' },
    ],
    correctKey: 'D',
  },
  {
    id: 'bd-4',
    chapterId: 'barisan_deret',
    chapterTitle: CHAPTER_TITLES.barisan_deret,
    subtopic: 'Deret Aritmetika',
    difficulty: 'Sedang',
    prompt:
      'Di sebuah gedung pertunjukan, baris pertama berisi 20 kursi, baris kedua 24 kursi, baris ketiga 28 kursi, dan seterusnya selalu bertambah 4 kursi setiap baris berikutnya. Jika terdapat 10 baris kursi di gedung tersebut, jumlah seluruh kursi adalah ...',
    options: [
      { key: 'A', text: '340 kursi' },
      { key: 'B', text: '380 kursi' },
      { key: 'C', text: '400 kursi' },
      { key: 'D', text: '420 kursi' },
      { key: 'E', text: '460 kursi' },
    ],
    correctKey: 'B',
  },
  {
    id: 'bd-5',
    chapterId: 'barisan_deret',
    chapterTitle: CHAPTER_TITLES.barisan_deret,
    subtopic: 'Geometri Tak Hingga (Bola Jatuh)',
    difficulty: 'Sedang',
    prompt:
      'Sebuah bola dijatuhkan dari ketinggian 12 meter dan memantul kembali dengan ketinggian \\frac{3}{4} kali dari tinggi sebelumnya secara terus-menerus hingga berhenti. Panjang seluruh lintasan yang ditempuh bola adalah ...',
    options: [
      { key: 'A', text: '48 meter' },
      { key: 'B', text: '72 meter' },
      { key: 'C', text: '84 meter' },
      { key: 'D', text: '96 meter' },
      { key: 'E', text: '108 meter' },
    ],
    correctKey: 'C',
  },
  {
    id: 'bd-6',
    chapterId: 'barisan_deret',
    chapterTitle: CHAPTER_TITLES.barisan_deret,
    subtopic: 'Geometri Tak Hingga (Benda Dilambungkan)',
    difficulty: 'Sulit',
    prompt:
      'Sebuah bola dilambungkan vertikal ke atas dari permukaan tanah hingga mencapai ketinggian maksimum 8 meter, lalu jatuh kembali ke tanah dan memantul setinggi \\frac{3}{5} dari tinggi sebelumnya terus-menerus hingga berhenti. Panjang seluruh lintasan bola adalah ...',
    options: [
      { key: 'A', text: '20 meter' },
      { key: 'B', text: '28 meter' },
      { key: 'C', text: '32 meter' },
      { key: 'D', text: '36 meter' },
      { key: 'E', text: '40 meter' },
    ],
    correctKey: 'E',
  },

  // =========================================================================
  // BAB 4: PERBANDINGAN TRIGONOMETRI (6 Soal: 3 Mudah, 2 Sedang, 1 Sulit)
  // Teorema Pythagoras, sin/cos/tan, tinggi bangunan diketahui nilai tan
  // =========================================================================
  {
    id: 'trig-1',
    chapterId: 'trigonometri',
    chapterTitle: CHAPTER_TITLES.trigonometri,
    subtopic: 'Teorema Pythagoras',
    difficulty: 'Mudah',
    prompt:
      'Perhatikan segitiga siku-siku ABC yang siku-siku di B. Jika panjang sisi AB = 9 cm dan BC = 12 cm, maka panjang sisi miring AC adalah ...',
    diagram: {
      kind: 'right-triangle',
      vertexLabels: ['A', 'B', 'C'],
      sideVertical: '9 cm',
      sideHorizontal: '12 cm',
      sideHypotenuse: 'AC = ?',
    },
    options: [
      { key: 'A', text: '13 cm' },
      { key: 'B', text: '15 cm' },
      { key: 'C', text: '16 cm' },
      { key: 'D', text: '18 cm' },
      { key: 'E', text: '21 cm' },
    ],
    correctKey: 'B',
  },
  {
    id: 'trig-2',
    chapterId: 'trigonometri',
    chapterTitle: CHAPTER_TITLES.trigonometri,
    subtopic: 'Teorema Pythagoras',
    difficulty: 'Mudah',
    prompt:
      'Sebuah segitiga siku-siku KLM (siku-siku di L) memiliki sisi miring KM = 13 cm dan alas LM = 5 cm. Panjang sisi tegak KL adalah ...',
    diagram: {
      kind: 'right-triangle',
      vertexLabels: ['K', 'L', 'M'],
      sideVertical: 'KL = ?',
      sideHorizontal: '5 cm',
      sideHypotenuse: '13 cm',
    },
    options: [
      { key: 'A', text: '12 cm' },
      { key: 'B', text: '10 cm' },
      { key: 'C', text: '9 cm' },
      { key: 'D', text: '8 cm' },
      { key: 'E', text: '7 cm' },
    ],
    correctKey: 'A',
  },
  {
    id: 'trig-3',
    chapterId: 'trigonometri',
    chapterTitle: CHAPTER_TITLES.trigonometri,
    subtopic: 'Perbandingan sin, cos, tan',
    difficulty: 'Mudah',
    prompt:
      'Pada segitiga siku-siku PQR yang siku-siku di Q, panjang sisi di depan sudut \\alpha adalah 8 cm, sisi di samping sudut \\alpha adalah 15 cm, dan sisi miringnya 17 cm. Nilai \\sin \\alpha adalah ...',
    diagram: {
      kind: 'right-triangle',
      vertexLabels: ['P', 'Q', 'R'],
      sideVertical: '8 cm',
      sideHorizontal: '15 cm',
      sideHypotenuse: '17 cm',
      angleLabel: 'α',
    },
    options: [
      { key: 'A', text: '\\frac{8}{15}' },
      { key: 'B', text: '\\frac{15}{17}' },
      { key: 'C', text: '\\frac{8}{17}' },
      { key: 'D', text: '\\frac{17}{8}' },
      { key: 'E', text: '\\frac{15}{8}' },
    ],
    correctKey: 'C',
  },
  {
    id: 'trig-4',
    chapterId: 'trigonometri',
    chapterTitle: CHAPTER_TITLES.trigonometri,
    subtopic: 'Perbandingan sin, cos, tan',
    difficulty: 'Sedang',
    prompt:
      'Diketahui \\alpha adalah sudut lancip pada segitiga siku-siku dengan nilai \\cos \\alpha = \\frac{3}{5}. Nilai dari \\tan \\alpha adalah ...',
    diagram: {
      kind: 'right-triangle',
      vertexLabels: ['A', 'B', 'C'],
      sideVertical: 'depan = ?',
      sideHorizontal: '3',
      sideHypotenuse: '5',
      angleLabel: 'α',
    },
    options: [
      { key: 'A', text: '\\frac{3}{4}' },
      { key: 'B', text: '\\frac{4}{5}' },
      { key: 'C', text: '\\frac{5}{4}' },
      { key: 'D', text: '\\frac{4}{3}' },
      { key: 'E', text: '\\frac{5}{3}' },
    ],
    correctKey: 'D',
  },
  {
    id: 'trig-5',
    chapterId: 'trigonometri',
    chapterTitle: CHAPTER_TITLES.trigonometri,
    subtopic: 'Menghitung Tinggi Bangunan',
    difficulty: 'Sedang',
    prompt:
      'Seorang pengamat berdiri pada jarak 24 meter dari kaki sebuah menara (tinggi pengamat diabaikan) dan melihat puncak menara dengan sudut elevasi \\theta. Jika diketahui \\tan \\theta = \\frac{3}{4}, tinggi menara tersebut adalah ...',
    diagram: {
      kind: 'building-elevation',
      distanceLabel: '24 m',
      angleLabel: 'θ (tan θ = 3/4)',
      heightLabel: 't = ?',
      structureName: 'Menara',
      structureKind: 'tower',
    },
    options: [
      { key: 'A', text: '16 meter' },
      { key: 'B', text: '18 meter' },
      { key: 'C', text: '20 meter' },
      { key: 'D', text: '28 meter' },
      { key: 'E', text: '32 meter' },
    ],
    correctKey: 'B',
  },
  {
    id: 'trig-6',
    chapterId: 'trigonometri',
    chapterTitle: CHAPTER_TITLES.trigonometri,
    subtopic: 'Menghitung Tinggi Bangunan',
    difficulty: 'Sulit',
    prompt:
      'Seorang siswa dengan tinggi mata 1,6 meter berdiri pada jarak 20 meter dari sebuah gedung sekolah dan melihat puncak gedung dengan sudut elevasi \\alpha. Jika diketahui \\tan \\alpha = 0,85, tinggi gedung sekolah tersebut adalah ...',
    diagram: {
      kind: 'building-elevation',
      distanceLabel: '20 m',
      angleLabel: 'α (tan α = 0,85)',
      heightLabel: 'Tinggi = ?',
      eyeHeightLabel: '1,6 m',
      structureName: 'Gedung Sekolah',
      structureKind: 'building',
    },
    options: [
      { key: 'A', text: '15,4 meter' },
      { key: 'B', text: '17,0 meter' },
      { key: 'C', text: '17,6 meter' },
      { key: 'D', text: '18,6 meter' },
      { key: 'E', text: '21,6 meter' },
    ],
    correctKey: 'D',
  },

  // =========================================================================
  // BAB 5: PERSAMAAN DAN FUNGSI KUADRAT (6 Soal: 3 Mudah, 2 Sedang, 1 Sulit)
  // =========================================================================
  {
    id: 'fk-1',
    chapterId: 'fungsi_kuadrat',
    chapterTitle: CHAPTER_TITLES.fungsi_kuadrat,
    subtopic: 'Akar Persamaan Kuadrat',
    difficulty: 'Mudah',
    prompt: 'Akar-akar persamaan kuadrat x^2 - 7x + 12 = 0 adalah ...',
    options: [
      { key: 'A', text: 'x = 3 atau x = 4' },
      { key: 'B', text: 'x = -3 atau x = -4' },
      { key: 'C', text: 'x = 2 atau x = 6' },
      { key: 'D', text: 'x = -2 atau x = 6' },
      { key: 'E', text: 'x = 1 atau x = 12' },
    ],
    correctKey: 'A',
  },
  {
    id: 'fk-2',
    chapterId: 'fungsi_kuadrat',
    chapterTitle: CHAPTER_TITLES.fungsi_kuadrat,
    subtopic: 'Diskriminan Persamaan Kuadrat',
    difficulty: 'Mudah',
    prompt:
      'Nilai diskriminan (D = b^2 - 4ac) dari persamaan kuadrat 2x^2 + 5x - 3 = 0 adalah ...',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '19' },
      { key: 'C', text: '31' },
      { key: 'D', text: '49' },
      { key: 'E', text: '61' },
    ],
    correctKey: 'D',
  },
  {
    id: 'fk-3',
    chapterId: 'fungsi_kuadrat',
    chapterTitle: CHAPTER_TITLES.fungsi_kuadrat,
    subtopic: 'Sumbu Simetri Fungsi Kuadrat',
    difficulty: 'Mudah',
    prompt:
      'Persamaan sumbu simetri dari grafik fungsi kuadrat f(x) = x^2 - 8x + 15 adalah ...',
    options: [
      { key: 'A', text: 'x = -8' },
      { key: 'B', text: 'x = -4' },
      { key: 'C', text: 'x = 4' },
      { key: 'D', text: 'x = 8' },
      { key: 'E', text: 'x = 15' },
    ],
    correctKey: 'C',
  },
  {
    id: 'fk-4',
    chapterId: 'fungsi_kuadrat',
    chapterTitle: CHAPTER_TITLES.fungsi_kuadrat,
    subtopic: 'Titik Puncak Fungsi Kuadrat',
    difficulty: 'Sedang',
    prompt:
      'Koordinat titik puncak (titik balik) dari grafik fungsi kuadrat f(x) = x^2 - 6x + 5 adalah ...',
    options: [
      { key: 'A', text: '(-3, -4)' },
      { key: 'B', text: '(3, -4)' },
      { key: 'C', text: '(3, 4)' },
      { key: 'D', text: '(6, 5)' },
      { key: 'E', text: '(-3, 4)' },
    ],
    correctKey: 'B',
  },
  {
    id: 'fk-5',
    chapterId: 'fungsi_kuadrat',
    chapterTitle: CHAPTER_TITLES.fungsi_kuadrat,
    subtopic: 'Jumlah dan Hasil Kali Akar',
    difficulty: 'Sedang',
    prompt:
      'Jika x_{1} dan x_{2} adalah akar-akar persamaan kuadrat x^2 - 6x + 4 = 0, maka nilai dari x_{1}^2 + x_{2}^2 adalah ...',
    options: [
      { key: 'A', text: '16' },
      { key: 'B', text: '20' },
      { key: 'C', text: '24' },
      { key: 'D', text: '26' },
      { key: 'E', text: '28' },
    ],
    correctKey: 'E',
  },
  {
    id: 'fk-6',
    chapterId: 'fungsi_kuadrat',
    chapterTitle: CHAPTER_TITLES.fungsi_kuadrat,
    subtopic: 'Nilai Maksimum Fungsi Kuadrat',
    difficulty: 'Sulit',
    prompt:
      'Sebuah peluru ditembakkan vertikal ke atas dengan persamaan ketinggian h(t) = 40t - 5t^2 (dalam meter, dengan t dalam detik). Ketinggian maksimum yang dapat dicapai peluru tersebut adalah ...',
    options: [
      { key: 'A', text: '40 meter' },
      { key: 'B', text: '60 meter' },
      { key: 'C', text: '80 meter' },
      { key: 'D', text: '100 meter' },
      { key: 'E', text: '160 meter' },
    ],
    correctKey: 'C',
  },
];
