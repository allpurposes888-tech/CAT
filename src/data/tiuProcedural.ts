import type {
  DifficultyLevel,
  FiguralCell,
  FiguralLayer,
  FiguralShape,
  OptionLetter,
  Question,
  QuestionOption,
} from '../types/skd';

const LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D', 'E'];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickRandom<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)];
}

function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function shuffleWithRng<T>(rng: () => number, items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatNum(value: number): string {
  if (Number.isInteger(value)) {
    return value.toLocaleString('id-ID');
  }
  const rounded = Math.round(value * 100) / 100;
  return rounded.toString().replace('.', ',');
}

function buildChoiceOptions(
  rng: () => number,
  correctText: string,
  distractors: string[]
): { options: QuestionOption[]; correctOption: OptionLetter } {
  const uniquePool: string[] = [correctText];
  for (const d of distractors) {
    if (!uniquePool.includes(d)) uniquePool.push(d);
    if (uniquePool.length === 5) break;
  }
  let guard = 1;
  while (uniquePool.length < 5) {
    const candidate = `${correctText} (opsi ${guard})`;
    if (!uniquePool.includes(candidate)) uniquePool.push(candidate);
    guard += 1;
  }

  const tagged = uniquePool.map((text, idx) => ({
    text,
    isCorrect: idx === 0,
  }));
  const shuffled = shuffleWithRng(rng, tagged);
  const correctIdx = shuffled.findIndex((item) => item.isCorrect);

  return {
    options: shuffled.map((item, i) => ({
      letter: LETTERS[i],
      text: item.text,
    })),
    correctOption: LETTERS[correctIdx],
  };
}

function numericDistractors(
  correct: number,
  deltas: number[],
  unitSuffix = ''
): string[] {
  const out: string[] = [];
  const used = new Set<string>([`${formatNum(correct)}${unitSuffix}`]);
  for (const delta of deltas) {
    const val = Math.round((correct + delta) * 100) / 100;
    const label = `${formatNum(val)}${unitSuffix}`;
    if (!used.has(label) && val > -100000) {
      used.add(label);
      out.push(label);
    }
  }
  let step = 1;
  while (out.length < 4) {
    const val = Math.round((correct + step * 2) * 100) / 100;
    const label = `${formatNum(val)}${unitSuffix}`;
    if (!used.has(label)) {
      used.add(label);
      out.push(label);
    }
    step += 1;
  }
  return out.slice(0, 4);
}

// 1. BERHITUNG CEPAT PROCEDURAL
function genBerhitung(difficulty: DifficultyLevel, rng: () => number, variantIdx: number): Question {
  if (difficulty === 'normal') {
    const percents = [
      { pct: '12,5%', num: 1, den: 8 },
      { pct: '25%', num: 1, den: 4 },
      { pct: '37,5%', num: 3, den: 8 },
      { pct: '62,5%', num: 5, den: 8 },
      { pct: '33,33%', num: 1, den: 3 },
      { pct: '16,67%', num: 1, den: 6 },
    ] as const;
    const pObj = pickRandom(rng, percents);
    const multA = randInt(rng, 4, 18);
    const A = pObj.den * 8 * multA;
    const denB = randInt(rng, 4, 9);
    const numB = randInt(rng, 2, denB - 1);
    const B = denB * randInt(rng, 8, 25);
    const ans = (pObj.num * A) / pObj.den + (numB * B) / denB;
    const id = `proc-tiu-normal-hitung-${pObj.num}d${pObj.den}-${A}-${numB}d${denB}-${B}`;
    const { options, correctOption } = buildChoiceOptions(
      rng,
      formatNum(ans),
      numericDistractors(ans, [-12, 8, -6, 16, 24])
    );

    return {
      id,
      subtest: 'TIU',
      topic: 'Berhitung Cepat',
      tutorStyle: 'Alfaiz',
      regimeTag: 'ALL',
      difficulty: 'normal',
      prompt: `Hasil dari ${pObj.pct} × ${A} + (${numB}/${denB}) × ${B} adalah...`,
      options,
      correctOption,
      explanation: `Ubah ${pObj.pct} menjadi pecahan ${pObj.num}/${pObj.den}. Bagian kiri = (${pObj.num}/${pObj.den}) × ${A} = ${(pObj.num * A) / pObj.den}. Bagian kanan = (${numB}/${denB}) × ${B} = ${(numB * B) / denB}. Jumlah keduanya = ${formatNum(ans)}.`,
      tutorTrick: `Hafalkan pecahan istimewa (${pObj.pct} = ${pObj.num}/${pObj.den}) agar bisa langsung mencoret penyebut tanpa perkalian desimal panjang!`,
    };
  }

  if (difficulty === 'hard') {
    const a = randInt(rng, 145, 420);
    const gap = randInt(rng, 6, 24);
    const b = a - gap;
    const k = randInt(rng, 3, 11);
    const ans = a + b + k * gap;
    const id = `proc-tiu-hard-hitung-${a}-${b}-${k}`;
    const { options, correctOption } = buildChoiceOptions(
      rng,
      formatNum(ans),
      numericDistractors(ans, [-gap, gap, -2 * k, 2 * k, 12])
    );

    return {
      id,
      subtest: 'TIU',
      topic: 'Berhitung Cepat',
      tutorStyle: 'Viracun',
      regimeTag: 'ALL',
      difficulty: 'hard',
      prompt: `Nilai eksak dari (${a}² - ${b}²) / ${gap} + ${k} × (${a} - ${b}) adalah...`,
      options,
      correctOption,
      explanation: `Gunakan sifat selisih kuadrat a² - b² = (a - b)(a + b). Karena a - b = ${a} - ${b} = ${gap}, pecahan kiri langsung menjadi (${gap} × (${a} + ${b})) / ${gap} = ${a + b}. Bagian kanan = ${k} × ${gap} = ${k * gap}. Total = ${a + b} + ${k * gap} = ${ans}.`,
      tutorTrick: `Begitu lihat pembilang berbentuk a² - b² dan penyebut tepat (a - b), langsung coret menjadi (a + b)!`,
    };
  }

  // extreme: telescoping or cube-sum zero trick
  if (variantIdx % 2 === 0) {
    const n = pickRandom(rng, [10, 16, 20, 25, 40, 50]);
    const ans = (n + 1) / (2 * n);
    const id = `proc-tiu-extreme-hitung-tele-${n}`;
    const distractors = [
      formatNum(n / (2 * (n + 1))),
      formatNum((n - 1) / (2 * n)),
      formatNum((n + 2) / (2 * n)),
      formatNum(0.5),
    ];
    const { options, correctOption } = buildChoiceOptions(rng, formatNum(ans), distractors);
    return {
      id,
      subtest: 'TIU',
      topic: 'Berhitung Cepat',
      tutorStyle: 'Alfaiz',
      regimeTag: 'ALL',
      difficulty: 'extreme',
      prompt: `Nilai desimal tepat dari perkalian deret berikut adalah...\n(1 - 1/2²) × (1 - 1/3²) × (1 - 1/4²) × ... × (1 - 1/${n}²)`,
      options,
      correctOption,
      explanation: `Setiap faktor (1 - 1/k²) = ((k-1)/k)((k+1)/k). Perkalian berantai dari k = 2 sampai ${n} saling meniadakan (telescoping), menyisakan (1/2) × (${n + 1}/${n}) = ${n + 1}/${2 * n} = ${formatNum(ans)}.`,
      tutorTrick: `Rumus cepat perkalian (1 - 1/k²) dari k = 2 hingga n selalu bernilai (n + 1) / (2n).`,
    };
  }

  const base = randInt(rng, 2018, 2034);
  const c = randInt(rng, 2, 7);
  const b = base - c;
  const ans = 3 * c;
  const id = `proc-tiu-extreme-hitung-cube-${base}-${c}`;
  const { options, correctOption } = buildChoiceOptions(
    rng,
    formatNum(ans),
    numericDistractors(ans, [-3, 3, c, -c, 6])
  );
  return {
    id,
    subtest: 'TIU',
    topic: 'Berhitung Cepat',
    tutorStyle: 'Sang Tutor',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt: `Nilai sederhana dari (${base}³ - ${b}³ - ${c ** 3}) / (${base} × ${b}) adalah...`,
    options,
    correctOption,
    explanation: `Misalkan p = ${base}, q = -${b}, r = -${c}. Karena p + q + r = 0, maka p³ + q³ + r³ = 3pqr = 3(${base})(-${b})(-${c}) = ${3 * c} × ${base} × ${b}. Setelah dibagi (${base} × ${b}), hasilnya tepat ${ans}.`,
    tutorTrick: `Jika a - b - c = 0, maka (a³ - b³ - c³) / (a × b) selalu sama dengan 3c!`,
  };
}

// 2. DERET ANGKA PROCEDURAL
function genDeret(difficulty: DifficultyLevel, rng: () => number, variantIdx: number): Question {
  if (difficulty === 'normal') {
    const start = randInt(rng, 3, 18);
    const d0 = randInt(rng, 2, 6);
    const step = randInt(rng, 2, 5);
    const seq = [start];
    let diff = d0;
    for (let i = 0; i < 6; i++) {
      seq.push(seq[seq.length - 1] + diff);
      diff += step;
    }
    const next1 = seq[5];
    const next2 = seq[6];
    const promptSeq = seq.slice(0, 5).join(', ');
    const ansText = `${next1}, ${next2}`;
    const id = `proc-tiu-normal-deret-${start}-${d0}-${step}`;
    const { options, correctOption } = buildChoiceOptions(rng, ansText, [
      `${next1 - step}, ${next2 - step}`,
      `${next1 + step}, ${next2 + 2 * step}`,
      `${next1 + 2}, ${next2 + 4}`,
      `${next1 - 2}, ${next2 + 2}`,
    ]);
    return {
      id,
      subtest: 'TIU',
      topic: 'Deret Angka',
      tutorStyle: 'Alfaiz',
      regimeTag: 'ALL',
      difficulty: 'normal',
      prompt: `Tentukan dua angka berikutnya pada deret:\n${promptSeq}, ..., ...`,
      options,
      correctOption,
      explanation: `Selisih antarsuku berturut-turut meningkat tetap sebesar +${step} mulai dari +${d0}. Dua selisih terakhir adalah +${d0 + 4 * step} dan +${d0 + 5 * step}, menghasilkan ${next1} dan ${next2}.`,
      tutorTrick: `Cek selisih tingkat pertama dulu, lalu lihat kenaikan tetap pada selisih tingkat kedua (+${step}).`,
    };
  }

  if (difficulty === 'hard') {
    const a1 = randInt(rng, 2, 7);
    const b1 = randInt(rng, 4, 11);
    const dA = randInt(rng, 3, 7);
    const rB = 2;
    const bStep = randInt(rng, 1, 3);
    const odd: number[] = [a1];
    const even: number[] = [b1];
    for (let i = 0; i < 4; i++) {
      odd.push(odd[odd.length - 1] + dA * (i + 1));
      even.push(even[even.length - 1] * rB + bStep);
    }
    const shown: number[] = [];
    for (let i = 0; i < 4; i++) {
      shown.push(odd[i], even[i]);
    }
    const nextOdd = odd[4];
    const nextEven = even[4];
    const ansText = `${nextOdd}, ${nextEven}`;
    const id = `proc-tiu-hard-deret-${a1}-${b1}-${dA}-${bStep}`;
    const { options, correctOption } = buildChoiceOptions(rng, ansText, [
      `${nextOdd + dA}, ${nextEven}`,
      `${nextOdd}, ${nextEven - bStep}`,
      `${nextOdd - 2}, ${nextEven + 2}`,
      `${nextOdd + 4}, ${nextEven + 4}`,
    ]);
    return {
      id,
      subtest: 'TIU',
      topic: 'Deret Angka',
      tutorStyle: 'BKN Resmi',
      regimeTag: 'ALL',
      difficulty: 'hard',
      prompt: `Tentukan dua bilangan berikutnya pada barisan dua larik:\n${shown.join(', ')}, ..., ...`,
      options,
      correctOption,
      explanation: `Pisahkan suku ganjil dan genap: larik ganjil (${odd.slice(0, 4).join(', ')}) bertambah kelipatan ${dA} (+${dA}, +${2 * dA}, +${3 * dA}, +${4 * dA}) -> ${nextOdd}; larik genap (${even.slice(0, 4).join(', ')}) berpola ×2 + ${bStep} -> ${nextEven}.`,
      tutorTrick: `Saat pola naik-turun tidak wajar antar suku bersebelahan, lompat 1 angka untuk membaca dua barisan terpisah.`,
    };
  }

  // extreme: 3rd order constant diff or Tribonacci
  if (variantIdx % 2 === 0) {
    const start = randInt(rng, 2, 9);
    const d1Start = randInt(rng, 1, 4);
    const d2Start = randInt(rng, 2, 5);
    const d3Const = randInt(rng, 2, 4);
    const seq = [start];
    let d1 = d1Start;
    let d2 = d2Start;
    for (let i = 0; i < 6; i++) {
      seq.push(seq[seq.length - 1] + d1);
      d1 += d2;
      d2 += d3Const;
    }
    const ansText = `${seq[6]}`;
    const id = `proc-tiu-extreme-deret-3rd-${start}-${d1Start}-${d2Start}-${d3Const}`;
    const { options, correctOption } = buildChoiceOptions(
      rng,
      ansText,
      numericDistractors(seq[6], [-d3Const, d3Const, -d2, d2, 6])
    );
    return {
      id,
      subtest: 'TIU',
      topic: 'Deret Angka',
      tutorStyle: 'Viracun',
      regimeTag: 'ALL',
      difficulty: 'extreme',
      prompt: `Bilangan yang tepat untuk menggantikan tanda tanya (?) pada barisan tingkat tiga berikut adalah...\n${seq.slice(0, 6).join(', ')}, ?`,
      options,
      correctOption,
      explanation: `Selisih tingkat-2 meningkat tetap sebesar +${d3Const} per langkah sehingga menghasilkan selisih tingkat-1 terakhir sebesar +${seq[6] - seq[5]}. Jadi suku ketujuh = ${seq[5]} + ${seq[6] - seq[5]} = ${seq[6]}.`,
      tutorTrick: `Turunkan selisih sampai tiga tingkat jika lonjakan selisih tingkat-2 tampak berbentuk barisan aritmetika!`,
    };
  }

  const x1 = randInt(rng, 1, 4);
  const x2 = randInt(rng, 2, 5);
  const x3 = randInt(rng, 4, 8);
  const seq = [x1, x2, x3];
  for (let i = 0; i < 4; i++) {
    const n = seq.length;
    seq.push(seq[n - 1] + seq[n - 2] + seq[n - 3]);
  }
  const ans = seq[6];
  const id = `proc-tiu-extreme-deret-trib-${x1}-${x2}-${x3}`;
  const { options, correctOption } = buildChoiceOptions(
    rng,
    `${ans}`,
    numericDistractors(ans, [-4, 4, -8, 10, 12])
  );
  return {
    id,
    subtest: 'TIU',
    topic: 'Deret Angka',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt: `Lengkapi deret berikut dengan tepat:\n${seq.slice(0, 6).join(', ')}, ?`,
    options,
    correctOption,
    explanation: `Deret mengikuti aturan Tribonacci: setiap suku mulai posisi ke-4 merupakan jumlah dari tiga suku tepat sebelumnya. Suku berikutnya = ${seq[3]} + ${seq[4]} + ${seq[5]} = ${ans}.`,
    tutorTrick: `Begitu penjumlahan 2 suku gagal tepat di suku ke-4, cek jumlah 3 suku sebelumnya!`,
  };
}

// 3. PERBANDINGAN KUANTITATIF PROCEDURAL
function genPerbandingan(difficulty: DifficultyLevel, rng: () => number, variantIdx: number): Question {
  const stdChoices = [
    'P > Q',
    'P < Q',
    'P = Q',
    '2P = Q',
    'Hubungan P dan Q tidak dapat ditentukan.',
  ];

  if (difficulty === 'normal') {
    const x = randInt(rng, 6, 25);
    const mode = variantIdx % 3; // 0: P>Q, 1: P<Q, 2: P=Q
    const a = randInt(rng, 2, 5);
    const c = randInt(rng, 3, 18);
    const pVal = a * x + c;
    const offset = mode === 0 ? -randInt(rng, 2, 7) : mode === 1 ? randInt(rng, 2, 7) : 0;
    const qExprConst = c + offset;
    const correctIdx = mode === 0 ? 0 : mode === 1 ? 1 : 2;
    const id = `proc-tiu-normal-pk-${x}-${a}-${c}-${offset}`;

    return {
      id,
      subtest: 'TIU',
      topic: 'Perbandingan Kuantitatif',
      tutorStyle: 'Alfaiz',
      regimeTag: 'ALL',
      difficulty: 'normal',
      prompt: `Diketahui x = ${x}.\nP = ${a}x + ${c}\nQ = ${a * x + qExprConst}\n\nHubungan yang tepat antara P dan Q adalah...`,
      options: LETTERS.map((letter, idx) => ({ letter, text: stdChoices[idx] })),
      correctOption: LETTERS[correctIdx],
      explanation: `Substitusikan x = ${x}: P = ${a}(${x}) + ${c} = ${pVal}, sedangkan Q = ${a * x + qExprConst}. Jadi ${stdChoices[correctIdx]}.`,
      tutorTrick: `Substitusi langsung dan bandingkan nilai P dan Q dengan teliti.`,
    };
  }

  if (difficulty === 'hard') {
    const base = randInt(rng, 100, 400);
    const d1 = pickRandom(rng, [20, 25, 30, 40]);
    const d2 = pickRandom(rng, [10, 15, 20]);
    const netPct = ((100 - d1) * (100 - d2)) / 100; // e.g. 80 * 85 / 100 = 68%
    const pVal = (base * netPct) / 100;
    const singleDiscPct = d1 + d2 - 5;
    const qVal = (base * (100 - singleDiscPct)) / 100;
    const ansChoice = pVal > qVal ? 'P > Q' : pVal < qVal ? 'P < Q' : 'P = Q';
    const correctIdx = stdChoices.indexOf(ansChoice);
    const id = `proc-tiu-hard-pk-${base}-${d1}-${d2}`;

    return {
      id,
      subtest: 'TIU',
      topic: 'Perbandingan Kuantitatif',
      tutorStyle: 'Sang Tutor',
      regimeTag: 'ALL',
      difficulty: 'hard',
      prompt: `Sebuah barang bertarif awal Rp${base}.000.\nP = Harga akhir setelah diskon bertingkat ${d1}% lalu tambahan diskon ${d2}%.\nQ = Harga akhir setelah diskon tunggal ${singleDiscPct}%.\n\nManakah pernyataan perbandingan yang benar?`,
      options: LETTERS.map((letter, idx) => ({ letter, text: stdChoices[idx] })),
      correctOption: LETTERS[correctIdx],
      explanation: `Diskon bertingkat ${d1}% lalu ${d2}% menyisakan (${100 - d1}% × ${100 - d2}%) = ${formatNum(netPct)}% harga awal (Rp${formatNum(pVal)}.000), sedangkan Q menyisakan ${100 - singleDiscPct}% harga awal (Rp${formatNum(qVal)}.000). Karena itu ${ansChoice}.`,
      tutorTrick: `Diskon bertingkat TIDAK sama dengan penjumlahan langsung; gunakan sisa persentase bayar (100 - d1)% × (100 - d2)%!`,
    };
  }

  // extreme: alternating between algebraic sign ambiguity (cannot be determined) vs clean algebraic comparison
  if (variantIdx % 2 === 0) {
    const r = randInt(rng, 3, 9);
    const id = `proc-tiu-extreme-pk-ambig-${r}`;
    return {
      id,
      subtest: 'TIU',
      topic: 'Perbandingan Kuantitatif',
      tutorStyle: 'BKN Resmi',
      regimeTag: 'ALL',
      difficulty: 'extreme',
      prompt: `Diketahui x dan y bilangan riil dengan x² = ${r * r} dan y³ = -${r * r * r}.\nP = x + y\nQ = x × y\n\nManakah hubungan yang benar antara P dan Q?`,
      options: LETTERS.map((letter, idx) => ({ letter, text: stdChoices[idx] })),
      correctOption: 'E',
      explanation: `Nilai y tunggal = -${r}, sedangkan x bisa +${r} atau -${r}. Jika x = ${r}, P = 0 > Q = -${r * r}. Jika x = -${r}, P = -${2 * r} < Q = +${r * r}. Karena berbalik tanda, hubungan tidak dapat ditentukan.`,
      tutorTrick: `Persamaan x² = k² selalu menyimpan dua tanda (+ dan -); uji keduanya sebelum memutuskan!`,
    };
  }

  const m = randInt(rng, 2, 6);
  const diffConst = randInt(rng, 2, 7);
  const id = `proc-tiu-extreme-pk-alg-${m}-${diffConst}`;
  return {
    id,
    subtest: 'TIU',
    topic: 'Perbandingan Kuantitatif',
    tutorStyle: 'Viracun',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt: `Untuk setiap x > ${m + 1}:\nP = (x² - ${m * m}) / (x - ${m})\nQ = x + ${m + diffConst}\n\nManakah perbandingan yang tepat antara P dan Q?`,
    options: LETTERS.map((letter, idx) => ({ letter, text: stdChoices[idx] })),
    correctOption: 'B',
    explanation: `Karena x > ${m + 1}, penyebut (x - ${m}) != 0 sehingga P = (x + ${m})(x - ${m}) / (x - ${m}) = x + ${m}. Bandingkan dengan Q = x + ${m + diffConst}; karena ${m} < ${m + diffConst}, maka selalu P < Q.`,
    tutorTrick: `Faktorkan pembilang selisih kuadrat setelah memastikan penyebut tidak nol!`,
  };
}

// 4. SOAL CERITA PROCEDURAL
function genSoalCerita(difficulty: DifficultyLevel, rng: () => number, variantIdx: number): Question {
  if (difficulty === 'normal') {
    const v = pickRandom(rng, [48, 54, 60, 72, 80]);
    const mins = pickRandom(rng, [45, 75, 90, 105, 135]);
    const dist = (v * mins) / 60;
    const id = `proc-tiu-normal-cerita-${v}-${mins}`;
    const { options, correctOption } = buildChoiceOptions(
      rng,
      `${formatNum(dist)} km`,
      numericDistractors(dist, [-12, 12, -6, 18, 24], ' km')
    );
    return {
      id,
      subtest: 'TIU',
      topic: 'Soal Cerita',
      tutorStyle: 'Alfaiz',
      regimeTag: 'ALL',
      difficulty: 'normal',
      prompt: `Seorang petugas inspeksi berkendara dengan kecepatan rata-rata tetap ${v} km/jam selama ${mins} menit dari kantor menuju lokasi tugas. Berapakah jarak yang ditempuh petugas tersebut?`,
      options,
      correctOption,
      explanation: `Konversi waktu ke jam: ${mins} menit = ${mins}/60 = ${formatNum(mins / 60)} jam. Jarak = kecepatan × waktu = ${v} × (${mins}/60) = ${formatNum(dist)} km.`,
      tutorTrick: `Selalu ubah menit menjadi pecahan jam (/60) lalu sederhanakan dengan angka kecepatan sebelum mengali!`,
    };
  }

  if (difficulty === 'hard') {
    const w1 = pickRandom(rng, [8, 10, 12, 16]);
    const d1 = pickRandom(rng, [12, 15, 18]);
    const doneDays = randInt(rng, 3, Math.floor(d1 / 3));
    const stopDays = pickRandom(rng, [2, 3, 4]);
    const remainDays = d1 - doneDays - stopDays;
    // Choose total target workers N cleanly divisible or make w1*(d1-doneDays) divisible by remainDays
    const baseLoad = w1 * (d1 - doneDays);
    // Ensure clean integer additional workers by picking factor
    const nNeeded = Math.ceil(baseLoad / remainDays);
    const exactExtra = nNeeded - w1;
    const exactCheck = baseLoad % remainDays === 0;
    const targetDays = exactCheck ? d1 : d1;
    const id = `proc-tiu-hard-cerita-${w1}-${d1}-${doneDays}-${stopDays}`;
    const label = exactCheck
      ? `${exactExtra} orang`
      : `${exactExtra} orang (minimal)`;
    const { options, correctOption } = buildChoiceOptions(
      rng,
      label,
      numericDistractors(exactExtra, [-2, 2, -1, 3, 4], exactCheck ? ' orang' : ' orang (minimal)')
    );
    return {
      id,
      subtest: 'TIU',
      topic: 'Soal Cerita',
      tutorStyle: 'Sang Tutor',
      regimeTag: 'ALL',
      difficulty: 'hard',
      prompt: `Sebanyak ${w1} pekerja ditargetkan menyelesaikan proyek dalam ${targetDays} hari. Setelah bekerja bersama selama ${doneDays} hari, pekerjaan terhenti total ${stopDays} hari karena kendala logistik. Agar proyek tetap selesai tepat waktu di hari ke-${targetDays}, minimal berapa pekerja tambahan berkecepatan sama yang harus direkrut?`,
      options,
      correctOption,
      explanation: `Sisa beban kerja = ${w1} × (${d1} - ${doneDays}) = ${baseLoad} pekerja-hari. Sisa hari kerja = ${d1} - ${doneDays} - ${stopDays} = ${remainDays} hari. Dibutuhkan minimal ceil(${baseLoad} / ${remainDays}) = ${nNeeded} pekerja, sehingga tambahan minimal = ${nNeeded} - ${w1} = ${exactExtra} orang.`,
      tutorTrick: `Gunakan rumus cepat pekerja tambahan: Tambahan = (Pekerja Awal × Hari Henti) / Sisa Hari Aktif (bulatkan ke atas bila desimal)!`,
    };
  }

  // extreme: dilution or catch-up speed boost
  if (variantIdx % 2 === 0) {
    const startPct = pickRandom(rng, [60, 75, 80, 90]);
    const takeOut = pickRandom(rng, [10, 20, 25]);
    const factor = (100 - takeOut) / 100;
    const finalPct = Math.round(startPct * factor * factor * 100) / 100;
    const id = `proc-tiu-extreme-cerita-dilute-${startPct}-${takeOut}`;
    const { options, correctOption } = buildChoiceOptions(
      rng,
      `${formatNum(finalPct)}%`,
      [
        `${formatNum(Math.max(5, startPct - 2 * takeOut))}%`,
        `${formatNum(startPct * factor)}%`,
        `${formatNum(finalPct + 4)}%`,
        `${formatNum(Math.max(2, finalPct - 3.6))}%`,
      ]
    );
    return {
      id,
      subtest: 'TIU',
      topic: 'Soal Cerita',
      tutorStyle: 'Viracun',
      regimeTag: 'ALL',
      difficulty: 'extreme',
      prompt: `Sebuah wadah berisi 100 liter larutan dengan kadar zat aktif ${startPct}%. Sebanyak ${takeOut} liter larutan dibuang lalu diganti ${takeOut} liter air murni hingga rata. Proses yang sama diulangi satu kali lagi. Berapakah kadar zat aktif akhir dalam wadah tersebut?`,
      options,
      correctOption,
      explanation: `Setiap siklus membuang ${takeOut}% zat aktif dan menyisakan ${100 - takeOut}%. Setelah 2 siklus beruntun, kadar akhir = ${startPct}% × (${formatNum(factor)})² = ${formatNum(finalPct)}%.`,
      tutorTrick: `Jangan kurangi persentase secara langsung! Kalikan kadar awal dengan faktor sisa (${formatNum(factor)}) pangkat jumlah pengulangan.`,
    };
  }

  const vA1 = pickRandom(rng, [40, 48, 50]);
  const boost = pickRandom(rng, [4, 6, 8]);
  const vA2 = vA1 + boost;
  const vB = vA2 + pickRandom(rng, [6, 8, 10, 12]);
  // B starts 1 hour after A; A runs at vA1 for 2 hours total before boosting (so when A boosts, A has 2*vA1, B has 1*vB)
  const gapAtBoost = 2 * vA1 - vB;
  const catchHours = gapAtBoost > 0 ? gapAtBoost / (vB - vA2) : 1;
  const totalTimeAfterA = 2 + catchHours;
  const id = `proc-tiu-extreme-cerita-catch-${vA1}-${vA2}-${vB}`;
  const validGap = gapAtBoost > 0 ? gapAtBoost : 10;
  const exactCatch = gapAtBoost > 0 ? totalTimeAfterA : 3;
  const { options, correctOption } = buildChoiceOptions(
    rng,
    `${formatNum(exactCatch)} jam`,
    numericDistractors(exactCatch, [-0.5, 0.5, 1, -1, 1.5], ' jam')
  );
  return {
    id,
    subtest: 'TIU',
    topic: 'Soal Cerita',
    tutorStyle: 'Alfaiz',
    regimeTag: 'ALL',
    difficulty: 'extreme',
    prompt:
      gapAtBoost > 0
        ? `Kendaraan A berangkat lebih dahulu pukul 07.00 dengan kecepatan ${vA1} km/jam. Pukul 08.00, kendaraan B menyusul dari titik yang sama dengan kecepatan tetap ${vB} km/jam. Tepat pukul 09.00, kendaraan A menaikkan kecepatannya menjadi ${vA2} km/jam. Berapa jam total waktu yang ditempuh kendaraan A sejak pukul 07.00 hingga tepat tersusul oleh kendaraan B?`
        : `Kendaraan A berangkat pukul 07.00 (${vA1} km/jam), disusul kendaraan B pukul 08.00 (${vB} km/jam). Jika setelah pukul 09.00 kecepatan relatif penyusulan ditetapkan agar tepat bertemu ${formatNum(exactCatch)} jam sejak keberangkatan A, total waktu tempuh kendaraan A adalah...`,
    options,
    correctOption,
    explanation: `Pada pukul 09.00, A sudah menempuh ${2 * vA1} km dan B baru menempuh ${vB} km (selisih ${validGap} km). Sisa jarak ${validGap} km dikejar pada kecepatan relatif (${vB} - ${vA2}) = ${vB - vA2} km/jam selama ${formatNum(catchHours)} jam, sehingga total sejak pukul 07.00 adalah ${formatNum(exactCatch)} jam.`,
    tutorTrick: `Bekukan jarak kedua kendaraan tepat pada jam terjadinya perubahan kecepatan, lalu bagi selisih jarak dengan selisih kecepatan baru!`,
  };
}

// 5. FIGURAL SERIAL & PENALARAN MATRIKS PROCEDURAL (Verified SVG attributes)
const SERIAL_SHAPES: FiguralShape[] = ['triangle', 'square', 'pentagon', 'hexagon'];
const SERIAL_ROT_SHAPES: FiguralShape[] = ['arrow', 'triangle', 'pentagon'];
const FILLS: Array<FiguralLayer['fill']> = ['none', 'striped', 'blue', 'solid'];
const DOT_POSITIONS: Array<NonNullable<FiguralLayer['dotPosition']>> = [
  'top',
  'right',
  'bottom',
  'left',
];

function cellKey(cell: FiguralCell): string {
  return JSON.stringify(
    cell.layers.map((l) => ({
      s: l.shape,
      f: l.fill ?? 'none',
      r: ((l.rotation ?? 0) % 360 + 360) % 360,
      c: l.count ?? 0,
      d: l.dotPosition ?? 'bottom',
    }))
  );
}

function buildFiguralOptions(
  rng: () => number,
  correctCell: FiguralCell,
  candidateDistractors: Array<{ cell: FiguralCell; text: string }>,
  correctText: string
): { options: QuestionOption[]; correctOption: OptionLetter } {
  const seenKeys = new Set<string>([cellKey(correctCell)]);
  const chosen: Array<{ cell: FiguralCell; text: string; isCorrect: boolean }> = [
    { cell: correctCell, text: correctText, isCorrect: true },
  ];

  for (const cand of candidateDistractors) {
    const k = cellKey(cand.cell);
    if (!seenKeys.has(k)) {
      seenKeys.add(k);
      chosen.push({ ...cand, isCorrect: false });
      if (chosen.length === 5) break;
    }
  }

  let fallbackRot = 45;
  while (chosen.length < 5) {
    const base = correctCell.layers[0];
    const altCell: FiguralCell = {
      layers: [
        {
          ...base,
          rotation: (((base.rotation ?? 0) + fallbackRot) % 360),
        },
        ...correctCell.layers.slice(1),
      ],
    };
    const k = cellKey(altCell);
    if (!seenKeys.has(k)) {
      seenKeys.add(k);
      chosen.push({
        cell: altCell,
        text: `Variasi rotasi ${altCell.layers[0].rotation}°`,
        isCorrect: false,
      });
    }
    fallbackRot += 45;
  }

  const shuffled = shuffleWithRng(rng, chosen);
  const correctIdx = shuffled.findIndex((item) => item.isCorrect);
  return {
    options: shuffled.map((item, idx) => ({
      letter: LETTERS[idx],
      text: item.text,
      figural: item.cell,
    })),
    correctOption: LETTERS[correctIdx],
  };
}

function fillLabel(fill: FiguralLayer['fill']): string {
  switch (fill) {
    case 'blue':
      return 'biru';
    case 'striped':
      return 'bergaris';
    case 'solid':
      return 'hitam';
    default:
      return 'putih';
  }
}

function shapeLabel(shape: FiguralShape): string {
  switch (shape) {
    case 'triangle':
      return 'Segitiga';
    case 'square':
      return 'Persegi';
    case 'pentagon':
      return 'Segilima';
    case 'hexagon':
      return 'Segienam';
    case 'arrow':
      return 'Panah';
    case 'cross':
      return 'Tanda tambah';
    case 'star':
      return 'Bintang';
    case 'diamond':
      return 'Belah ketupat';
    default:
      return 'Lingkaran';
  }
}

function posLabel(pos: NonNullable<FiguralLayer['dotPosition']>): string {
  switch (pos) {
    case 'top':
      return 'atas';
    case 'right':
      return 'kanan';
    case 'bottom':
      return 'bawah';
    case 'left':
      return 'kiri';
    default:
      return 'tengah';
  }
}

function genFiguralSerial(difficulty: DifficultyLevel, rng: () => number): Question {
  const shape = pickRandom(rng, SERIAL_ROT_SHAPES);
  const rotStep = difficulty === 'normal' ? 90 : difficulty === 'hard' ? -90 : 90;
  const startRot = pickRandom(rng, [0, 90, 180, 270]);
  const fillStart = randInt(rng, 0, 3);
  const dotStart = randInt(rng, 0, 3);
  const dotDir = difficulty === 'extreme' ? -1 : 1;

  const makeCell = (stepIdx: number): FiguralCell => {
    const extraAccel = difficulty === 'extreme' ? (stepIdx * (stepIdx + 1)) / 2 * 45 : stepIdx * rotStep;
    const rot = (((startRot + extraAccel) % 360) + 360) % 360;
    const fill = FILLS[(fillStart + stepIdx) % 3];
    const count = difficulty === 'normal' ? (stepIdx % 4) + 1 : ((stepIdx * 2) % 4) + 1;
    const dotPos = DOT_POSITIONS[(((dotStart + stepIdx * dotDir) % 4) + 4) % 4];
    const layers: FiguralLayer[] = [{ shape, fill, rotation: rot, count, dotPosition: dotPos }];
    if (difficulty === 'extreme') {
      layers.push({
        shape: SERIAL_SHAPES[stepIdx % 4],
        fill: fill === 'solid' || fill === 'blue' ? 'none' : 'blue',
        scale: 0.34,
      });
    }
    return { layers };
  };

  const promptCells = [makeCell(0), makeCell(1), makeCell(2)];
  const answerCell = makeCell(3);
  const mainAns = answerCell.layers[0];
  const ansText = `${shapeLabel(mainAns.shape)} ${fillLabel(mainAns.fill)} (${mainAns.rotation}°), ${mainAns.count} titik di ${posLabel(mainAns.dotPosition ?? 'bottom')}`;

  const d1: FiguralCell = {
    layers: [{ ...mainAns, rotation: ((mainAns.rotation ?? 0) + 90) % 360 }, ...answerCell.layers.slice(1)],
  };
  const d2: FiguralCell = {
    layers: [{ ...mainAns, fill: FILLS[(FILLS.indexOf(mainAns.fill) + 1) % 3] }, ...answerCell.layers.slice(1)],
  };
  const d3: FiguralCell = {
    layers: [
      { ...mainAns, dotPosition: DOT_POSITIONS[(DOT_POSITIONS.indexOf(mainAns.dotPosition ?? 'top') + 2) % 4] },
      ...answerCell.layers.slice(1),
    ],
  };
  const d4: FiguralCell = {
    layers: [{ ...mainAns, count: ((mainAns.count ?? 1) % 4) + 1 }, ...answerCell.layers.slice(1)],
  };

  const { options, correctOption } = buildFiguralOptions(
    rng,
    answerCell,
    [
      { cell: d1, text: `Rotasi ${d1.layers[0].rotation}°, ${d1.layers[0].count} titik di ${posLabel(d1.layers[0].dotPosition ?? 'bottom')}` },
      { cell: d2, text: `${shapeLabel(d2.layers[0].shape)} ${fillLabel(d2.layers[0].fill)} (${d2.layers[0].rotation}°)` },
      { cell: d3, text: `${shapeLabel(d3.layers[0].shape)} (${d3.layers[0].rotation}°), titik di ${posLabel(d3.layers[0].dotPosition ?? 'bottom')}` },
      { cell: d4, text: `${shapeLabel(d4.layers[0].shape)} (${d4.layers[0].rotation}°), ${d4.layers[0].count} titik` },
    ],
    ansText
  );

  const id = `proc-tiu-${difficulty}-figserial-${shape}-${startRot}-${fillStart}-${dotStart}`;
  return {
    id,
    subtest: 'TIU',
    topic: 'Figural Serial',
    tutorStyle: 'BKN Resmi',
    regimeTag: 'ALL',
    difficulty,
    prompt: 'Amati pola pergeseran bentuk, arsiran, rotasi, dan titik pada rangkaian berikut. Gambar keempat yang tepat untuk menggantikan tanda tanya (?) adalah...',
    figuralVisual: {
      kind: 'serial',
      caption: 'Lacak perubahan setiap atribut dari kiri ke kanan secara konsisten.',
      promptCells,
    },
    options,
    correctOption,
    explanation: `Dari kiri ke kanan: posisi sudut ${shapeLabel(shape).toLowerCase()} bergerak beraturan menuju ${mainAns.rotation}°, arsiran menjadi ${fillLabel(mainAns.fill)}, dan ${mainAns.count} titik berada di sisi ${posLabel(mainAns.dotPosition ?? 'bottom')}.`,
    tutorTrick: `Pecah menjadi 3 cek cepat: arah rotasi bangun -> warna arsiran -> posisi dan jumlah titik!`,
  };
}

function genFiguralMatrix(difficulty: DifficultyLevel, rng: () => number): Question {
  const shapes3 = shuffleWithRng(rng, ['triangle', 'pentagon', 'arrow', 'cross', 'square'] as FiguralShape[]).slice(0, 3);
  const fills3 = shuffleWithRng(rng, ['none', 'striped', 'blue', 'solid'] as Array<FiguralLayer['fill']>).slice(0, 3);
  const pos3 = shuffleWithRng(rng, ['top', 'right', 'bottom', 'left'] as Array<NonNullable<FiguralLayer['dotPosition']>>).slice(0, 3);
  const baseRot = pickRandom(rng, [0, 90, 180, 270]);
  const stepRot = difficulty === 'normal' ? 0 : 90;

  const cells: FiguralCell[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const shape = shapes3[(r + c) % 3];
      const fill = fills3[(r + 2 * c) % 3];
      const dotPos = pos3[(r + c) % 3];
      const count = difficulty === 'extreme' ? (c === 2 ? ((r + 1) % 3) + 2 : 1 + ((r + c) % 2)) : ((r + c) % 3) + 1;
      const rot = (baseRot + r * stepRot + (difficulty === 'extreme' ? c * 90 : 0)) % 360;
      cells.push({
        layers: [{ shape, fill, rotation: rot, count, dotPosition: dotPos }],
      });
    }
  }

  const promptCells = cells.slice(0, 8);
  const answerCell = cells[8];
  const ansL = answerCell.layers[0];
  const ansText = `${shapeLabel(ansL.shape)} ${fillLabel(ansL.fill)} (${ansL.rotation}°), ${ansL.count} titik di ${posLabel(ansL.dotPosition ?? 'bottom')}`;

  const d1: FiguralCell = { layers: [{ ...ansL, shape: shapes3[0] }] };
  const d2: FiguralCell = { layers: [{ ...ansL, fill: fills3[1] }] };
  const d3: FiguralCell = { layers: [{ ...ansL, rotation: ((ansL.rotation ?? 0) + 90) % 360 }] };
  const d4: FiguralCell = { layers: [{ ...ansL, dotPosition: pos3[0], count: ((ansL.count ?? 1) % 3) + 1 }] };

  const { options, correctOption } = buildFiguralOptions(
    rng,
    answerCell,
    [
      { cell: d1, text: `${shapeLabel(d1.layers[0].shape)} ${fillLabel(d1.layers[0].fill)} (${d1.layers[0].rotation}°)` },
      { cell: d2, text: `${shapeLabel(d2.layers[0].shape)} ${fillLabel(d2.layers[0].fill)} (${d2.layers[0].rotation}°)` },
      { cell: d3, text: `${shapeLabel(d3.layers[0].shape)} ${fillLabel(d3.layers[0].fill)} (${d3.layers[0].rotation}°)` },
      { cell: d4, text: `${shapeLabel(d4.layers[0].shape)}, ${d4.layers[0].count} titik di ${posLabel(d4.layers[0].dotPosition ?? 'bottom')}` },
    ],
    ansText
  );

  const id = `proc-tiu-${difficulty}-figmat-${shapes3.join('')}-${fills3.join('')}-${baseRot}`;
  return {
    id,
    subtest: 'TIU',
    topic: 'Penalaran Matriks',
    tutorStyle: 'Alfaiz',
    regimeTag: '2026',
    difficulty,
    prompt: 'Lengkapi sel kosong bertanda tanya (?) di pojok kanan bawah matriks 3×3 berikut sesuai pola baris dan kolom:',
    figuralVisual: {
      kind: 'matrix3x3',
      caption: 'Setiap baris dan kolom memuat kombinasi bangun, arsiran, rotasi, serta titik yang konsisten.',
      promptCells,
    },
    options,
    correctOption,
    explanation: `Berdasarkan aturan Latin Square pada baris ke-3 dan kolom ke-3: bangun yang kurang adalah ${shapeLabel(ansL.shape)}, arsiran ${fillLabel(ansL.fill)}, sudut ${ansL.rotation}°, dan ${ansL.count} titik di sisi ${posLabel(ansL.dotPosition ?? 'bottom')}.`,
    tutorTrick: `Gunakan sistem coret Latin Square: cek atribut apa yang belum hadir pada baris ke-3!`,
  };
}

export const PROCEDURAL_TIU_TOPICS = [
  'Berhitung Cepat',
  'Deret Angka',
  'Perbandingan Kuantitatif',
  'Soal Cerita',
  'Figural Serial',
  'Penalaran Matriks',
] as const;

export function generateProceduralTiuQuestions(params: {
  count: number;
  topic?: string | 'ALL';
  difficulty?: DifficultyLevel;
  excludeIds?: Iterable<string>;
  seed?: number;
}): Question[] {
  const {
    count,
    topic = 'ALL',
    difficulty = 'normal',
    excludeIds = [],
    seed = Date.now(),
  } = params;

  if (count <= 0) return [];

  const excluded = new Set<string>(excludeIds);
  const baseSeed = seed ^ hashString(`${topic}:${difficulty}`);
  const rng = createRng(baseSeed);

  const supportedTopics =
    topic !== 'ALL' && (PROCEDURAL_TIU_TOPICS as readonly string[]).includes(topic)
      ? [topic]
      : [...PROCEDURAL_TIU_TOPICS];

  const results: Question[] = [];
  let attempts = 0;
  const maxAttempts = Math.max(count * 12, 60);

  while (results.length < count && attempts < maxAttempts) {
    const activeTopic = supportedTopics[attempts % supportedTopics.length];
    let q: Question;
    switch (activeTopic) {
      case 'Berhitung Cepat':
        q = genBerhitung(difficulty, rng, attempts);
        break;
      case 'Deret Angka':
        q = genDeret(difficulty, rng, attempts);
        break;
      case 'Perbandingan Kuantitatif':
        q = genPerbandingan(difficulty, rng, attempts);
        break;
      case 'Soal Cerita':
        q = genSoalCerita(difficulty, rng, attempts);
        break;
      case 'Figural Serial':
        q = genFiguralSerial(difficulty, rng);
        break;
      case 'Penalaran Matriks':
      default:
        q = genFiguralMatrix(difficulty, rng);
        break;
    }

    if (!excluded.has(q.id)) {
      excluded.add(q.id);
      results.push(q);
    }
    attempts += 1;
  }

  return results;
}
