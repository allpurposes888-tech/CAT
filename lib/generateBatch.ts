import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

export type DifficultyChoice = 'normal' | 'hard' | 'extreme' | 'ALL';

export interface GenerateBatchBody {
  subtest?: 'TWK' | 'TIU' | 'TKP';
  topic?: string;
  count?: number;
  regime?: '2026' | '2024';
  difficulty?: DifficultyChoice;
  batchLabel?: string;
}

export interface GeneratedSkdQuestion {
  id: string;
  subtest: 'TWK' | 'TIU' | 'TKP';
  topic: string;
  prompt: string;
  options: Array<{
    letter: 'A' | 'B' | 'C' | 'D' | 'E';
    text: string;
    tkpScore?: number;
  }>;
  correctOption?: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
  tutorTrick: string;
  tutorStyle: 'Alfaiz' | 'Sang Tutor' | 'Viracun' | 'BKN Resmi';
  regimeTag: '2026' | '2024';
  difficulty: 'normal' | 'hard' | 'extreme';
}

function createAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY belum dikonfigurasi pada server. Gunakan Paket Instan 110 Soal atau tambahkan GEMINI_API_KEY di Environment Variables.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export async function generateSkdBatch(
  body: GenerateBatchBody
): Promise<GeneratedSkdQuestion[]> {
  const subtest =
    body.subtest === 'TWK' || body.subtest === 'TIU' || body.subtest === 'TKP'
      ? body.subtest
      : 'TWK';
  const count = Math.min(Math.max(Number(body.count) || 5, 1), 15);
  const regime = body.regime === '2024' ? '2024' : '2026';
  const topic = typeof body.topic === 'string' && body.topic.trim() ? body.topic.trim() : 'ALL';
  const rawDiff = body.difficulty;
  const resolvedDiff: 'normal' | 'hard' | 'extreme' =
    rawDiff === 'hard' || rawDiff === 'extreme' ? rawDiff : 'normal';

  const difficultyGuide =
    resolvedDiff === 'extreme'
      ? `TINGKAT KESULITAN: **EXTREME (FINAL BOSS / PREDIKSI TERSULIT BKN)**.
- TWK Extreme: Wajib analisis berlapis (konflik asas hukum lex specialis/superior, Putusan MK vs Perppu, dilema etika diskresi UU Administrasi Pemerintahan vs Tipikor, atau jebakan EYD V lanjutan: kata berpasangan konotatif, partikel pun, tanda baca majemuk). Kelima opsi sangat mirip dan seluruhnya tampak benar sekilas.
- TIU Extreme: Wajib memakai minimal 4 premis atau biimplikasi pada silogisme; analitis 6 entitas × 2 atribut; hitung cepat identitas aljabar bertingkat/teleskopik/akar tak hingga; deret 3 tingkat/Tribonacci; kecukupan data berjebakan ganda (± / pertidaksamaan); soal cerita 2 fase dengan efisiensi berubah.
- TKP Extreme: Wajib menghadirkan benturan DUA nilai positif secara bersamaan (misal kecepatan layanan vs kepatuhan UU PDP/audit; loyalitas vs netralitas/anti-radikalisme). Seluruh 5 opsi harus tampak sopan & profesional agar peserta sulit membedakan skor 4 dan 5.`
      : resolvedDiff === 'hard'
        ? `TINGKAT KESULITAN: **HARD (DI ATAS STANDAR AL FAIZ / ANALISIS BERLAPIS)**.
- TWK Hard: Analisis kasus birokrasi/ketatanegaraan/EYD V 3–4 kalimat dengan pengecualian aturan dan pengecoh semantik tipis.
- TIU Hard: Silogisme 3 premis + De Morgan, analitis melingkar/bersyarat, hitung cepat eksponen/aljabar, deret 3 larik/kuadrat selang-seling, perbandingan kuadratik berakar ganda.
- TKP Hard: Dilema lintas unit/keamanan siber/AI dengan pengecoh poin 4 yang sama-sama proaktif tetapi kalah dampak sistemik dari poin 5.`
        : `TINGKAT KESULITAN: **NORMAL (SETARA HOTS TRYOUT PRIVAT AL FAIZ)**.
- Standar HOTS Privat Al Faiz: kasus nyata 3–4 kalimat, jebakan klasik SKD (rata-rata harmonik, diskon bertingkat, De Morgan, KPST EYD V, selisih tipis TKP 4 vs 5).`;

  const ai = createAiClient();

  const syllabusGuide =
    regime === '2026'
      ? `Acuan resmi KepmenPANRB Nomor 674 Tahun 2026:
- TWK: Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), dan Bahasa Indonesia (EYD V & kalimat efektif).
- TIU: Verbal (Silogisme, Penalaran Analitis, Penalaran Induktif), Numerik (Berhitung Cepat, Deret Angka, Perbandingan Kuantitatif 2-3 variabel, Kecukupan Data, Soal Cerita). Catatan: Untuk soal AI teks, jangan membuat soal gambar figural tanpa gambar, fokus ke Verbal dan Numerik HOTS.
- TKP: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK (termasuk etika AI, keamanan data/phishing, kolaborasi cloud), Profesionalisme, Anti-Radikalisme.`
      : `Acuan resmi KepmenPANRB Nomor 321 Tahun 2024:
- TWK: Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Negara.
- TIU: Verbal (Analogi, Silogisme, Analitis), Numerik (Berhitung, Deret Angka, Perbandingan Kuantitatif, Soal Cerita).
- TKP: Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, Anti-Radikalisme.`;

  const promptText = `Buat tepat ${count} soal latihan SKD CPNS bertipe HOTS untuk subtes ${subtest}${
    topic !== 'ALL' ? ` khusus materi "${topic}"` : ''
  }. DILARANG membuat soal hafalan dangkal atau opsi pengecoh yang terlalu mudah ditebak.

${difficultyGuide}

${syllabusGuide}

Standar Kesulitan HOTS Privat Al Faiz (WAJIB):
- Jika subtes **TWK**: gunakan wacana studi kasus nyata 3–4 kalimat atau analisis pasal/EYD V berlapis. Kelima opsi A–E HARUS sama-sama terdengar positif/masuk akal sehingga peserta harus jeli membedakan ranah (Nasionalisme vs Integritas vs Bela Negara vs Kewenangan UUD 1945 vs kaidah baku EYD V).
- Jika subtes **TIU**:
  • Silogisme wajib memakai minimal 3 premis atau gabungan De Morgan / "hanya jika" / "kecuali" / kontraposisi berantai.
  • Penalaran Analitis wajib berisi 5–6 entitas dengan syarat bersyarat ("jika X... maka...") atau meja bundar.
  • Numerik Berhitung wajib memakai identitas aljabar (mis. a³+b³, a²−b²), pecahan/persen istimewa bertingkat (37,5%, 12,5%, akar), atau SPLDV tanpa mencari variabel satu per satu.
  • Deret Angka wajib 2 tingkat, 2 larik campuran, pangkat kubik/kuadrat, atau selisih bilangan prima.
  • Perbandingan Kuantitatif & Kecukupan Data wajib memuat jebakan klasik (kecepatan rata-rata harmonik 2v₁v₂/(v₁+v₂), diskon bertingkat vs tunggal, 3 besaran P/Q/R, atau akar kuadrat ± pada Kecukupan Data).
  • Soal Cerita wajib bervariasi (proyek terhenti + pekerja keluar, perbandingan usia 2 waktu, bruto-tara-netto, atau peluang kombinasi "minimal 1").
- Jika subtes **TKP**: gunakan kasus dilematis 3–4 kalimat di dunia kerja birokrasi/digital. Opsi bernilai 4 dan opsi bernilai 5 HARUS sama-sama sopan, aktif, dan baik—bedanya opsi skor 5 menambahkan solusi sistemik, kolaborasi nyata, atau kepatuhan SOP/UU PDP tanpa mengorbankan pelayanan.

Aturan Teknis WAJIB:
1. Bahasa Indonesia baku, jelas, realistis, dan bebas dari ambiguitas jawaban.
2. Untuk TWK & TIU: tentukan tepat satu kunci jawaban ("correctOption" antara A-E), dan pastikan seluruh hitungan matematis / logika 100% akurat dan terverifikasi.
3. Untuk TKP: setiap opsi A, B, C, D, E WAJIB memiliki bobot "tkpScore" unik (tepat satu masing-masing bernilai 1, 2, 3, 4, dan 5).
4. Isi "tutorTrick" dengan trik cepat penyelesaian ala tutor SKD (1-2 kalimat padat) dan "explanation" dengan pembahasan tuntas termasuk mengapa opsi pengecoh salah.
5. Gunakan variasi "tutorStyle" di antara "Alfaiz", "Sang Tutor", "Viracun", atau "BKN Resmi".`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: promptText,
    config: {
      systemInstruction:
        'Anda adalah tutor senior SKD CPNS tingkat HOTS (gaya Privat Al Faiz) yang ahli menyusun soal CAT BKN menantang berpengecoh tipis, 100% akurat secara logika/matematika, lengkap dengan trik cepat dan pembahasan tuntas.',
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            subtest: { type: Type.STRING },
            topic: { type: Type.STRING },
            prompt: { type: Type.STRING },
            tutorStyle: { type: Type.STRING },
            correctOption: { type: Type.STRING },
            explanation: { type: Type.STRING },
            tutorTrick: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  letter: { type: Type.STRING },
                  text: { type: Type.STRING },
                  tkpScore: { type: Type.INTEGER },
                },
                required: ['letter', 'text'],
              },
            },
          },
          required: ['subtest', 'topic', 'prompt', 'options', 'explanation', 'tutorTrick'],
        },
      },
    },
  });

  const rawText = (response.text ?? '[]').trim();
  const parsed = JSON.parse(rawText) as Array<{
    subtest?: string;
    topic?: string;
    prompt?: string;
    tutorStyle?: string;
    correctOption?: string;
    explanation?: string;
    tutorTrick?: string;
    options?: Array<{ letter?: string; text?: string; tkpScore?: number }>;
  }>;

  const letters = ['A', 'B', 'C', 'D', 'E'] as const;
  return parsed.slice(0, count).map((item, idx) => {
    const cleanOptions = letters.map((letter, optIdx) => {
      const found = item.options?.find((o) => o.letter === letter) ?? item.options?.[optIdx];
      return {
        letter,
        text: found?.text?.trim() || `Pilihan ${letter}`,
        ...(subtest === 'TKP'
          ? {
              tkpScore:
                typeof found?.tkpScore === 'number'
                  ? Math.min(5, Math.max(1, found.tkpScore))
                  : 5 - optIdx,
            }
          : {}),
      };
    });

    const validCorrect = letters.includes((item.correctOption ?? 'A') as (typeof letters)[number])
      ? (item.correctOption as (typeof letters)[number])
      : 'A';

    const style =
      item.tutorStyle === 'Alfaiz' ||
      item.tutorStyle === 'Sang Tutor' ||
      item.tutorStyle === 'Viracun' ||
      item.tutorStyle === 'BKN Resmi'
        ? item.tutorStyle
        : 'Alfaiz';

    return {
      id: `ai-${subtest.toLowerCase()}-${Date.now()}-${idx}`,
      subtest,
      topic: item.topic?.trim() || (topic !== 'ALL' ? topic : subtest),
      prompt: item.prompt?.trim() || 'Soal latihan SKD CPNS.',
      options: cleanOptions,
      ...(subtest !== 'TKP' ? { correctOption: validCorrect } : {}),
      explanation: item.explanation?.trim() || 'Pembahasan tersedia setelah sesi selesai.',
      tutorTrick: item.tutorTrick?.trim() || 'Fokus pada kata kunci utama pada soal.',
      tutorStyle: style,
      regimeTag: regime,
      difficulty: resolvedDiff,
    };
  });
}
