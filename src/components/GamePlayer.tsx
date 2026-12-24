import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Star,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import { HIJAIYAH_LETTERS } from '../data/hijaiyah';
import {
  QUIZ_BANKS,
  SEQUENCE_PUZZLES,
  SPOT_GRIDS,
  WORD_BUILD_PUZZLES,
  type GenericChoiceItem,
} from '../data/gamesData';
import { speakArabic } from '../lib/audio';
import { useApp } from '../context/AppContext';
import type { Difficulty, GameConfig } from '../types';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const DOT_CLUES: Array<{ arabic: string; clue: string; siblings: string[]; explanation: string }> = [
  { arabic: 'ب', clue: 'Memiliki 1 titik di bawah badan huruf berbentuk perahu.', siblings: ['ب', 'ت', 'ث', 'ن'], explanation: "Ba' (ب) memiliki 1 titik di bawah." },
  { arabic: 'ت', clue: 'Memiliki 2 titik di atas badan huruf berbentuk perahu.', siblings: ['ب', 'ت', 'ث', 'ي'], explanation: "Ta' (ت) memiliki 2 titik di atas." },
  { arabic: 'ث', clue: 'Memiliki 3 titik di atas badan huruf berbentuk perahu.', siblings: ['ت', 'ث', 'ن', 'ب'], explanation: "Tsa' (ث) memiliki 3 titik di atas." },
  { arabic: 'ن', clue: 'Mangkuk dalam dengan 1 titik di atas tengah.', siblings: ['ن', 'ب', 'ت', 'ي'], explanation: 'Nun (ن) berbentuk mangkuk dengan 1 titik di atas.' },
  { arabic: 'ي', clue: 'Di awal dan tengah kata memiliki 2 titik di bawah.', siblings: ['ي', 'ت', 'ب', 'ن'], explanation: "Ya' (ي) memiliki 2 titik di bawah." },
  { arabic: 'ج', clue: 'Satu titik berada di tengah/bawah perut huruf.', siblings: ['ج', 'ح', 'خ', 'ع'], explanation: 'Jim (ج) memiliki 1 titik di tengah.' },
  { arabic: 'ح', clue: 'Bersaudara dengan Jim dan Kha, namun TANPA titik sama sekali.', siblings: ['ح', 'ج', 'خ', 'غ'], explanation: "Ha' (ح) tidak memiliki titik." },
  { arabic: 'خ', clue: 'Satu titik berada di atas kepala huruf.', siblings: ['خ', 'ح', 'ج', 'ذ'], explanation: "Kha' (خ) memiliki 1 titik di atas." },
  { arabic: 'ذ', clue: 'Bentuk seperti Dal namun ditambah 1 titik di atas.', siblings: ['ذ', 'د', 'ر', 'ز'], explanation: 'Dzal (ذ) memiliki 1 titik di atas.' },
  { arabic: 'ز', clue: 'Bentuk melengkung seperti Ra dengan 1 titik di atas.', siblings: ['ز', 'ر', 'ذ', 'د'], explanation: 'Zay (ز) memiliki 1 titik di atas.' },
  { arabic: 'ش', clue: 'Tiga gigi kecil disertai 3 titik di atasnya.', siblings: ['ش', 'س', 'ث', 'ص'], explanation: 'Syin (ش) memiliki 3 titik di atas.' },
  { arabic: 'ض', clue: 'Bentuk seperti Shad ditambah 1 titik di atas.', siblings: ['ض', 'ص', 'ط', 'ظ'], explanation: 'Dhad (ض) memiliki 1 titik di atas.' },
  { arabic: 'ظ', clue: 'Bentuk seperti Tha ditambah 1 titik di atas.', siblings: ['ظ', 'ط', 'ض', 'ص'], explanation: "Zha' (ظ) memiliki 1 titik di atas." },
  { arabic: 'غ', clue: 'Bentuk seperti Ain ditambah 1 titik di atas.', siblings: ['غ', 'ع', 'خ', 'ف'], explanation: 'Ghain (غ) memiliki 1 titik di atas.' },
  { arabic: 'ف', clue: 'Kepala bulat bertangkai dengan 1 titik di atas.', siblings: ['ف', 'ق', 'غ', 'ن'], explanation: "Fa' (ف) memiliki 1 titik di atas." },
  { arabic: 'ق', clue: 'Kepala bulat bermangkuk dalam dengan 2 titik di atas.', siblings: ['ق', 'ف', 'ت', 'ن'], explanation: 'Qaf (ق) memiliki 2 titik di atas.' },
];

const SIMILAR_PAIRS: Array<{ targetArabic: string; targetName: string; pairArabic: string; pairName: string; clue: string; explanation: string }> = [
  { targetArabic: 'ص', targetName: 'Shad (ص)', pairArabic: 'س', pairName: 'Sin (س)', clue: 'Manakah huruf tebal (tafkhim) yang terdengar dari audio?', explanation: 'Shad (ص) dibaca tebal, sedangkan Sin (س) tipis.' },
  { targetArabic: 'س', targetName: 'Sin (س)', pairArabic: 'ص', pairName: 'Shad (ص)', clue: 'Manakah huruf berdesis tipis (tarqiq) yang terdengar?', explanation: 'Sin (س) ringan dan tipis, berbeda dari Shad (ص).' },
  { targetArabic: 'ط', targetName: "Tha' (ط)", pairArabic: 'ت', pairName: "Ta' (ت)", clue: 'Dengarkan bunyinya: manakah yang tebal & kuat?', explanation: "Tha' (ط) sangat tebal dan kuat, bukan Ta' (ت) yang tipis." },
  { targetArabic: 'ض', targetName: 'Dhad (ض)', pairArabic: 'د', pairName: 'Dal (د)', clue: 'Dengarkan: manakah huruf dari tepi lidah yang tebal?', explanation: 'Dhad (ض) keluar dari sisi lidah dengan bunyi tebal.' },
  { targetArabic: 'ظ', targetName: "Zha' (ظ)", pairArabic: 'ذ', pairName: 'Dzal (ذ)', clue: 'Dengarkan: manakah saudara tebal dari huruf Dzal?', explanation: "Zha' (ظ) dibaca tebal dengan pangkal lidah terangkat." },
  { targetArabic: 'ح', targetName: "Ha' (ح)", pairArabic: 'ه', pairName: 'Ha (ه)', clue: 'Dengarkan: huruf bersih dari tengah tenggorokan?', explanation: "Ha' (ح) berasal dari tengah tenggorokan seperti embusan napas hangat." },
  { targetArabic: 'ع', targetName: "'Ain (ع)", pairArabic: 'ا', pairName: 'Alif / Hamzah (أ)', clue: 'Dengarkan: manakah bunyi jernih dari tengah tenggorokan?', explanation: "'Ain (ع) keluar dari tengah tenggorokan, bukan pangkal seperti hamzah." },
  { targetArabic: 'ق', targetName: 'Qaf (ق)', pairArabic: 'ك', pairName: 'Kaf (ك)', clue: 'Dengarkan: manakah yang tebal di pangkal lidah?', explanation: 'Qaf (ق) tebal dan memantul saat sukun, sedangkan Kaf (ك) tipis.' },
  { targetArabic: 'ث', targetName: "Tsa' (ث)", pairArabic: 'س', pairName: 'Sin (س)', clue: 'Dengarkan: ujung lidah sedikit keluar bertemu gigi atas?', explanation: "Tsa' (ث) lembut seperti 'th', berbeda dari desis tajam Sin (س)." },
];

const HARAKAT_COMBOS = [
  { mark: '\u064E', vowel: 'a', label: 'fathah' },
  { mark: '\u0650', vowel: 'i', label: 'kasrah' },
  { mark: '\u064F', vowel: 'u', label: 'dhammah' },
  { mark: '\u064B', vowel: 'an', label: 'fathatain' },
  { mark: '\u064D', vowel: 'in', label: 'kasratain' },
  { mark: '\u064C', vowel: 'un', label: 'dhammatain' },
];

function syllableFor(letterLatin: string, letterId: string, vowel: string): string {
  const base = letterId === 'alif' ? '' : letterLatin.toLowerCase();
  if (letterId === 'alif') {
    if (vowel === 'a') return 'a';
    if (vowel === 'i') return 'i';
    if (vowel === 'u') return 'u';
    return vowel;
  }
  return `${base}${vowel}`;
}

function makeBlitzItem(): GenericChoiceItem {
  const target = HIJAIYAH_LETTERS[Math.floor(Math.random() * HIJAIYAH_LETTERS.length)];
  const distractors = shuffle(HIJAIYAH_LETTERS.filter((l) => l.id !== target.id)).slice(0, 3);
  const opts = shuffle([target, ...distractors]);
  return {
    prompt: 'Huruf apakah ini?',
    arabic: target.arabic,
    speakText: `${target.arabic}\u064E`,
    options: opts.map((o) => o.name),
    answerIdx: opts.findIndex((o) => o.id === target.id),
    explanation: `${target.arabic} adalah ${target.name}.`,
  };
}

function buildChoiceQuestions(gameId: string, difficulty: Difficulty): GenericChoiceItem[] {
  const count = difficulty === 'Pemula' ? 5 : difficulty === 'Menengah' ? 7 : 9;

  if (gameId === 'g01-tebak-hijaiyah' || gameId === 'g05-pilih-bunyi') {
    const audioFirst = gameId === 'g05-pilih-bunyi';
    const picked = shuffle(HIJAIYAH_LETTERS).slice(0, count);
    return picked.map((target) => {
      const distractors = shuffle(HIJAIYAH_LETTERS.filter((l) => l.id !== target.id)).slice(0, 3);
      const opts = shuffle([target, ...distractors]);
      return {
        prompt: audioFirst
          ? 'Dengarkan audio lalu pilih huruf Arab yang tepat:'
          : 'Huruf Hijaiyah manakah ini?',
        arabic: audioFirst ? undefined : target.arabic,
        speakText: `${target.arabic}\u064E`,
        audioFirst,
        options: opts.map((o) => (audioFirst ? `${o.arabic} (${o.name})` : o.name)),
        answerIdx: opts.findIndex((o) => o.id === target.id),
        explanation: `Huruf tersebut adalah ${target.name} (${target.arabic}). ${target.tip}`,
      };
    });
  }

  if (gameId === 'g21-tebak-bentuk-posisi') {
    const positions: Array<{ key: 'initial' | 'medial' | 'final'; label: string }> = [
      { key: 'initial', label: 'awal kata' },
      { key: 'medial', label: 'tengah kata' },
      { key: 'final', label: 'akhir kata' },
    ];
    const picked = shuffle(HIJAIYAH_LETTERS).slice(0, count);
    return picked.map((target) => {
      const pos = positions[Math.floor(Math.random() * positions.length)];
      const distractors = shuffle(HIJAIYAH_LETTERS.filter((l) => l.id !== target.id)).slice(0, 3);
      const opts = shuffle([target, ...distractors]);
      return {
        prompt: `Bentuk huruf di ${pos.label} berikut adalah huruf...`,
        arabic: target[pos.key],
        speakText: `${target.arabic}\u064E`,
        options: opts.map((o) => `${o.name} (${o.arabic})`),
        answerIdx: opts.findIndex((o) => o.id === target.id),
        explanation: `Bentuk ${target[pos.key]} merupakan posisi ${pos.label} dari huruf ${target.name} (${target.isolated}).`,
      };
    });
  }

  if (gameId === 'g22-tebak-titik-huruf') {
    const picked = shuffle(DOT_CLUES).slice(0, Math.min(count, DOT_CLUES.length));
    return picked.map((item) => {
      const shuf = shuffle(item.siblings);
      const labelOf = (ar: string) => {
        const found = HIJAIYAH_LETTERS.find((l) => l.arabic === ar);
        return found ? `${ar} (${found.name})` : ar;
      };
      return {
        prompt: item.clue,
        options: shuf.map(labelOf),
        answerIdx: shuf.findIndex((s) => s === item.arabic),
        explanation: item.explanation,
      };
    });
  }

  if (gameId === 'g23-tebak-sambung-putus') {
    const nonConn = HIJAIYAH_LETTERS.filter((l) => !l.connectsLeft);
    const conn = shuffle(HIJAIYAH_LETTERS.filter((l) => l.connectsLeft));
    const mix = shuffle([
      ...nonConn.slice(0, Math.ceil(count / 2)),
      ...conn.slice(0, Math.floor(count / 2)),
    ]).slice(0, count);
    return mix.map((target) => {
      const canConnect = target.connectsLeft;
      return {
        prompt: `Apakah huruf ${target.name} (${target.arabic}) bisa disambung ke kiri dengan huruf sesudahnya?`,
        arabic: target.arabic,
        speakText: `${target.arabic}\u064E`,
        options: [
          'Bisa disambung ke kiri',
          'Tidak bisa disambung ke kiri (putus)',
        ],
        answerIdx: canConnect ? 0 : 1,
        explanation: canConnect
          ? `${target.name} (${target.arabic}) termasuk huruf penyambung sehingga dapat bergabung ke kanan maupun ke kiri (${target.medial}).`
          : `${target.name} (${target.arabic}) adalah salah satu dari 6 huruf putus (ا د ذ ر ز و) yang tidak dapat disambung ke kiri.`,
      };
    });
  }

  if (gameId === 'g24-tebak-huruf-mirip') {
    const pool = shuffle(SIMILAR_PAIRS);
    const picked: typeof SIMILAR_PAIRS = [];
    while (picked.length < Math.min(count, SIMILAR_PAIRS.length)) {
      picked.push(pool[picked.length]);
    }
    return picked.map((item) => {
      const others = shuffle(HIJAIYAH_LETTERS.filter((l) => l.arabic !== item.targetArabic && l.arabic !== item.pairArabic)).slice(0, 2);
      const rawOpts = shuffle([
        { label: item.targetName, isAns: true },
        { label: item.pairName, isAns: false },
        ...others.map((o) => ({ label: `${o.name} (${o.arabic})`, isAns: false })),
      ]);
      return {
        prompt: item.clue,
        speakText: `${item.targetArabic}\u064E`,
        audioFirst: true,
        options: rawOpts.map((o) => o.label),
        answerIdx: rawOpts.findIndex((o) => o.isAns),
        explanation: item.explanation,
      };
    });
  }

  if (gameId === 'g25-tebak-hijaiyah-harakat') {
    const picked = shuffle(HIJAIYAH_LETTERS).slice(0, count);
    return picked.map((target) => {
      const combo = HARAKAT_COMBOS[Math.floor(Math.random() * HARAKAT_COMBOS.length)];
      const arabicDisplay = `${target.arabic}${combo.mark}`;
      const correctSyl = syllableFor(target.latin, target.id, combo.vowel);
      const wrongVowels = shuffle(HARAKAT_COMBOS.filter((c) => c.vowel !== combo.vowel)).slice(0, 3);
      const opts = shuffle([
        { text: correctSyl, isAns: true },
        ...wrongVowels.map((wv) => ({ text: syllableFor(target.latin, target.id, wv.vowel), isAns: false })),
      ]);
      return {
        prompt: `Bagaimana bunyi huruf ${target.name} berharakat berikut?`,
        arabic: arabicDisplay,
        speakText: arabicDisplay,
        options: opts.map((o) => o.text),
        answerIdx: opts.findIndex((o) => o.isAns),
        explanation: `Huruf ${target.name} dengan harakat ${combo.label} dibaca "${correctSyl}".`,
      };
    });
  }

  if (gameId === 'g27-tebak-makhraj-hijaiyah') {
    const picked = shuffle(HIJAIYAH_LETTERS).slice(0, count);
    return picked.map((target) => {
      const distractors = shuffle(
        HIJAIYAH_LETTERS.filter((l) => l.id !== target.id && l.makhrajGroup !== target.makhrajGroup)
      ).slice(0, 3);
      const fallback = distractors.length < 3
        ? shuffle(HIJAIYAH_LETTERS.filter((l) => l.id !== target.id)).slice(0, 3)
        : distractors;
      const opts = shuffle([target, ...fallback]);
      return {
        prompt: `Huruf manakah yang keluar dari: ${target.makhraj}?`,
        options: opts.map((o) => `${o.arabic} (${o.name})`),
        answerIdx: opts.findIndex((o) => o.id === target.id),
        explanation: `${target.arabic} (${target.name}) keluar dari kelompok ${target.makhrajGroup}: ${target.makhraj}.`,
      };
    });
  }

  const bank = QUIZ_BANKS[gameId] || QUIZ_BANKS['g08-tebak-tajwid'];
  const repeated: GenericChoiceItem[] = [];
  let pool = shuffle(bank);
  while (repeated.length < Math.min(count, Math.max(bank.length, 5))) {
    if (pool.length === 0) pool = shuffle(bank);
    const next = pool.pop()!;
    // Shuffle option positions safely
    const indexed = next.options.map((text, idx) => ({ text, isAns: idx === next.answerIdx }));
    const shuf = shuffle(indexed);
    repeated.push({
      ...next,
      options: shuf.map((i) => i.text),
      answerIdx: shuf.findIndex((i) => i.isAns),
    });
  }
  return repeated;
}

export function GamePlayer({ game, onExit }: { game: GameConfig; onExit: () => void }) {
  const { recordGameScore, gameScores } = useApp();
  const [state, setState] = useState<GameState>('TITLE_MENU');
  const [difficulty, setDifficulty] = useState<Difficulty>('Pemula');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalRounds, setTotalRounds] = useState(0);
  const [savedOnce, setSavedOnce] = useState(false);

  // Shared quiz/adventure state
  const [questions, setQuestions] = useState<GenericChoiceItem[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [lives, setLives] = useState(3);

  // Pair match state
  const [pairCards, setPairCards] = useState<Array<{ id: string; side: 'L' | 'R'; pairId: string; text: string; matched: boolean }>>([]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchErrors, setMatchErrors] = useState(0);

  // Memory flip state
  const [memCards, setMemCards] = useState<Array<{ uid: string; pairId: string; text: string; isArabic: boolean; flipped: boolean; matched: boolean }>>([]);
  const [memOpen, setMemOpen] = useState<string[]>([]);
  const [memMoves, setMemMoves] = useState(0);

  // Sequence / Word build state
  const [seqRoundIdx, setSeqRoundIdx] = useState(0);
  const [seqPool, setSeqPool] = useState<Array<{ id: string; text: string }>>([]);
  const [seqChosen, setSeqChosen] = useState<Array<{ id: string; text: string }>>([]);
  const [seqFeedback, setSeqFeedback] = useState<'none' | 'ok' | 'bad'>('none');

  // Spot grid state
  const [spotRoundIdx, setSpotRoundIdx] = useState(0);
  const [spotSelected, setSpotSelected] = useState<number[]>([]);
  const [spotChecked, setSpotChecked] = useState(false);

  // Wheel spin state
  const [wheelAngle, setWheelAngle] = useState(0);
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelCategory, setWheelCategory] = useState<string | null>(null);
  const [wheelQuestion, setWheelQuestion] = useState<GenericChoiceItem | null>(null);
  const [wheelTurns, setWheelTurns] = useState(0);

  // Blitz timer state (g26-tebak-cepat-hijaiyah)
  const [blitzTimeLeft, setBlitzTimeLeft] = useState(60);
  const [blitzItem, setBlitzItem] = useState<GenericChoiceItem | null>(null);
  const [blitzAttempts, setBlitzAttempts] = useState(0);
  const [blitzFlash, setBlitzFlash] = useState<'none' | 'ok' | 'bad'>('none');

  const bestScore = gameScores[game.id]?.bestScore || 0;

  const finishGame = useCallback(
    (finalScore: number, right: number, total: number) => {
      setScore(finalScore);
      setCorrectCount(right);
      setTotalRounds(total);
      setState('GAME_OVER');
      if (!savedOnce) {
        setSavedOnce(true);
        recordGameScore(game.id, game.title, finalScore, difficulty);
      }
    },
    [game.id, game.title, difficulty, recordGameScore, savedOnce]
  );

  const setupSequenceRound = useCallback(
    (idx: number) => {
      if (game.engine === 'word-build') {
        const puzzle = WORD_BUILD_PUZZLES[idx % WORD_BUILD_PUZZLES.length];
        setSeqPool(shuffle(puzzle.parts.map((text, i) => ({ id: `${idx}-${i}`, text }))));
      } else {
        const list = SEQUENCE_PUZZLES[game.id] || SEQUENCE_PUZZLES['g03-susun-hijaiyah'];
        const p = list[idx % list.length];
        setSeqPool(shuffle(p.items.map((text, i) => ({ id: `${idx}-${i}`, text }))));
      }
      setSeqChosen([]);
      setSeqFeedback('none');
    },
    [game.engine, game.id]
  );

  const startGame = useCallback(() => {
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setSavedOnce(false);
    setPickedIdx(null);
    setLives(3);
    setQIdx(0);

    if (game.engine === 'quiz-choice') {
      const qs = buildChoiceQuestions(game.id, difficulty);
      setQuestions(qs);
      setTotalRounds(qs.length);
    } else if (game.engine === 'adventure') {
      const adv = [
        ...buildChoiceQuestions('g01-tebak-hijaiyah', 'Pemula').slice(0, 2),
        ...buildChoiceQuestions('g04-tebak-harakat', 'Pemula').slice(0, 2),
        ...buildChoiceQuestions('g08-tebak-tajwid', 'Pemula').slice(0, 2),
        ...buildChoiceQuestions('g17-kuis-makharij', 'Pemula').slice(0, 2),
        ...buildChoiceQuestions('g19-tantangan-juz-amma', 'Pemula').slice(0, 2),
      ];
      setQuestions(adv);
      setTotalRounds(adv.length);
    } else if (game.engine === 'pair-match') {
      const pairCount = difficulty === 'Pemula' ? 5 : difficulty === 'Menengah' ? 7 : 9;
      const letters = shuffle(HIJAIYAH_LETTERS).slice(0, pairCount);
      const cards = [
        ...letters.map((l) => ({ id: `L-${l.id}`, side: 'L' as const, pairId: l.id, text: l.arabic, matched: false })),
        ...shuffle(letters).map((l) => ({ id: `R-${l.id}`, side: 'R' as const, pairId: l.id, text: l.name, matched: false })),
      ];
      setPairCards(cards);
      setSelectedLeft(null);
      setMatchErrors(0);
      setTotalRounds(pairCount);
    } else if (game.engine === 'memory-flip') {
      const pairCount = difficulty === 'Pemula' ? 4 : difficulty === 'Menengah' ? 6 : 8;
      const letters = shuffle(HIJAIYAH_LETTERS).slice(0, pairCount);
      const deck = shuffle([
        ...letters.map((l) => ({ uid: `A-${l.id}`, pairId: l.id, text: l.arabic, isArabic: true, flipped: false, matched: false })),
        ...letters.map((l) => ({ uid: `B-${l.id}`, pairId: l.id, text: l.name, isArabic: false, flipped: false, matched: false })),
      ]);
      setMemCards(deck);
      setMemOpen([]);
      setMemMoves(0);
      setTotalRounds(pairCount);
    } else if (game.engine === 'sequence-order' || game.engine === 'word-build') {
      setSeqRoundIdx(0);
      const count = difficulty === 'Pemula' ? 3 : difficulty === 'Menengah' ? 4 : 5;
      setTotalRounds(count);
      setupSequenceRound(0);
    } else if (game.engine === 'spot-grid') {
      setSpotRoundIdx(0);
      setSpotSelected([]);
      setSpotChecked(false);
      setTotalRounds((SPOT_GRIDS[game.id] || SPOT_GRIDS['g09-berburu-nun-sukun']).length);
    } else if (game.engine === 'wheel-spin') {
      setWheelTurns(0);
      setWheelCategory(null);
      setWheelQuestion(null);
      setTotalRounds(difficulty === 'Pemula' ? 4 : difficulty === 'Menengah' ? 5 : 6);
    } else if (game.engine === 'blitz-timer') {
      const dur = difficulty === 'Pemula' ? 75 : difficulty === 'Menengah' ? 60 : 45;
      setBlitzTimeLeft(dur);
      setBlitzItem(makeBlitzItem());
      setBlitzAttempts(0);
      setBlitzFlash('none');
      setTotalRounds(0);
    }

    setState('PLAYING');
  }, [game.engine, game.id, difficulty, setupSequenceRound]);

  // Keyboard shortcuts (Enter to start, Escape to pause)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (state === 'TITLE_MENU' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        startGame();
      } else if (e.key === 'Escape' && (state === 'PLAYING' || state === 'PAUSED')) {
        setState((s) => (s === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, startGame]);

  // Countdown timer for blitz-timer engine
  useEffect(() => {
    if (game.engine !== 'blitz-timer' || state !== 'PLAYING') return;
    if (blitzTimeLeft <= 0) {
      finishGame(score, correctCount, Math.max(1, blitzAttempts));
      return;
    }
    const timer = window.setInterval(() => {
      setBlitzTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [game.engine, state, blitzTimeLeft, finishGame, score, correctCount, blitzAttempts]);

  const handleBlitzPick = (idx: number) => {
    if (!blitzItem || blitzFlash !== 'none' || blitzTimeLeft <= 0) return;
    const isRight = idx === blitzItem.answerIdx;
    setBlitzAttempts((a) => a + 1);
    if (isRight) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setCorrectCount((c) => c + 1);
      setScore((s) => s + 15 + Math.min(20, nextStreak * 2));
      setBlitzFlash('ok');
    } else {
      setStreak(0);
      setBlitzFlash('bad');
    }
    window.setTimeout(() => {
      setBlitzFlash('none');
      setBlitzItem(makeBlitzItem());
    }, 320);
  };

  // Engine handlers
  const handleChoicePick = (idx: number) => {
    if (pickedIdx !== null) return;
    const current = questions[qIdx];
    setPickedIdx(idx);
    const isRight = idx === current.answerIdx;
    if (isRight) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setCorrectCount((c) => c + 1);
      setScore((s) => s + 20 + Math.min(15, nextStreak * 3));
    } else {
      setStreak(0);
      if (game.engine === 'adventure') {
        setLives((lv) => lv - 1);
      }
    }
  };

  const handleNextChoice = () => {
    if (game.engine === 'adventure' && lives <= 0) {
      finishGame(score, correctCount, qIdx + 1);
      return;
    }
    if (qIdx + 1 >= questions.length) {
      finishGame(score, correctCount, questions.length);
    } else {
      setQIdx((i) => i + 1);
      setPickedIdx(null);
    }
  };

  const handlePairClick = (cardId: string) => {
    const card = pairCards.find((c) => c.id === cardId);
    if (!card || card.matched) return;
    if (card.side === 'L') {
      setSelectedLeft(card.pairId);
      speakArabic(card.text, 0.85);
      return;
    }
    if (!selectedLeft) return;
    if (selectedLeft === card.pairId) {
      const nextCards = pairCards.map((c) => (c.pairId === selectedLeft ? { ...c, matched: true } : c));
      setPairCards(nextCards);
      setSelectedLeft(null);
      const nextScore = score + 25;
      const nextCorrect = correctCount + 1;
      setScore(nextScore);
      setCorrectCount(nextCorrect);
      if (nextCards.every((c) => c.matched)) {
        const bonus = Math.max(0, 30 - matchErrors * 5);
        setTimeout(() => finishGame(nextScore + bonus, nextCorrect, totalRounds), 350);
      }
    } else {
      setMatchErrors((e) => e + 1);
      setSelectedLeft(null);
    }
  };

  const handleMemClick = (uid: string) => {
    if (memOpen.length >= 2) return;
    const target = memCards.find((c) => c.uid === uid);
    if (!target || target.matched || target.flipped) return;
    const updated = memCards.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    setMemCards(updated);
    const nextOpen = [...memOpen, uid];
    setMemOpen(nextOpen);
    if (target.isArabic) speakArabic(target.text, 0.85);

    if (nextOpen.length === 2) {
      setMemMoves((m) => m + 1);
      const [firstId, secondId] = nextOpen;
      const c1 = updated.find((c) => c.uid === firstId)!;
      const c2 = updated.find((c) => c.uid === secondId)!;
      if (c1.pairId === c2.pairId) {
        const afterMatch = updated.map((c) => (c.pairId === c1.pairId ? { ...c, matched: true } : c));
        setMemCards(afterMatch);
        setMemOpen([]);
        const nextScore = score + 25;
        const nextRight = correctCount + 1;
        setScore(nextScore);
        setCorrectCount(nextRight);
        if (afterMatch.every((c) => c.matched)) {
          setTimeout(() => finishGame(nextScore + 20, nextRight, totalRounds), 400);
        }
      } else {
        setTimeout(() => {
          setMemCards((prev) => prev.map((c) => (c.uid === firstId || c.uid === secondId ? { ...c, flipped: false } : c)));
          setMemOpen([]);
        }, 700);
      }
    }
  };

  const currentSeqMeta = useMemo(() => {
    if (game.engine === 'word-build') {
      const p = WORD_BUILD_PUZZLES[seqRoundIdx % WORD_BUILD_PUZZLES.length];
      return { title: `Kata: "${p.latin}"`, hint: `Arti: ${p.meaning}`, answer: p.parts, joined: p.joined };
    }
    const list = SEQUENCE_PUZZLES[game.id] || SEQUENCE_PUZZLES['g03-susun-hijaiyah'];
    const p = list[seqRoundIdx % list.length];
    return { title: p.title, hint: p.hint, answer: p.items, joined: p.items.join(' ') };
  }, [game.engine, game.id, seqRoundIdx]);

  const checkSequence = () => {
    const isOk =
      seqChosen.length === currentSeqMeta.answer.length &&
      seqChosen.every((c, i) => c.text === currentSeqMeta.answer[i]);
    if (isOk) {
      setSeqFeedback('ok');
      const nextScore = score + 30;
      const nextRight = correctCount + 1;
      setScore(nextScore);
      setCorrectCount(nextRight);
      speakArabic(currentSeqMeta.joined, 0.85);
      setTimeout(() => {
        if (seqRoundIdx + 1 >= totalRounds) finishGame(nextScore, nextRight, totalRounds);
        else {
          const nextIdx = seqRoundIdx + 1;
          setSeqRoundIdx(nextIdx);
          setupSequenceRound(nextIdx);
        }
      }, 950);
    } else {
      setSeqFeedback('bad');
    }
  };

  const spotList = SPOT_GRIDS[game.id] || SPOT_GRIDS['g09-berburu-nun-sukun'];
  const currentSpot = spotList[spotRoundIdx % spotList.length];

  const handleCheckSpot = () => {
    setSpotChecked(true);
    let hits = 0;
    let totalTargets = 0;
    let falseAlarms = 0;
    currentSpot.tiles.forEach((t, i) => {
      if (t.isTarget) totalTargets++;
      if (spotSelected.includes(i) && t.isTarget) hits++;
      if (spotSelected.includes(i) && !t.isTarget) falseAlarms++;
    });
    const roundPts = Math.max(0, hits * 15 - falseAlarms * 10);
    setScore((s) => s + roundPts);
    if (hits === totalTargets && falseAlarms === 0) {
      setCorrectCount((c) => c + 1);
    }
  };

  const wheelSlices = useMemo(
    () => [
      { label: 'Nun Sukun', bank: 'g08-tebak-tajwid', color: '#047857' },
      { label: 'Qalqalah', bank: 'g11-misi-qalqalah', color: '#B48A3E' },
      { label: 'Mad', bank: 'g12-detektif-mad', color: '#065F46' },
      { label: 'Makharij', bank: 'g17-kuis-makharij', color: '#8B6722' },
      { label: 'Waqaf', bank: 'g18-tebak-waqaf', color: '#0F766E' },
      { label: 'Juz Amma', bank: 'g19-tantangan-juz-amma', color: '#14532D' },
    ],
    []
  );

  const spinWheel = () => {
    if (wheelSpinning) return;
    setWheelSpinning(true);
    setWheelQuestion(null);
    setPickedIdx(null);
    const chosenIdx = Math.floor(Math.random() * wheelSlices.length);
    const extraSpins = 360 * 4;
    const targetSliceCenter = chosenIdx * 60 + 30;
    const nextAngle = wheelAngle + extraSpins + (360 - targetSliceCenter - (wheelAngle % 360));
    setWheelAngle(nextAngle);

    setTimeout(() => {
      setWheelSpinning(false);
      const slice = wheelSlices[chosenIdx];
      setWheelCategory(slice.label);
      const bank = QUIZ_BANKS[slice.bank];
      const item = bank[Math.floor(Math.random() * bank.length)];
      const shuf = shuffle(item.options.map((text, idx) => ({ text, isAns: idx === item.answerIdx })));
      setWheelQuestion({
        ...item,
        options: shuf.map((i) => i.text),
        answerIdx: shuf.findIndex((i) => i.isAns),
      });
    }, 1500);
  };

  const handleWheelAnswer = (idx: number) => {
    if (pickedIdx !== null || !wheelQuestion) return;
    setPickedIdx(idx);
    const ok = idx === wheelQuestion.answerIdx;
    if (ok) {
      setScore((s) => s + 30);
      setCorrectCount((c) => c + 1);
    }
  };

  const nextWheelTurn = () => {
    const nextTurn = wheelTurns + 1;
    setWheelTurns(nextTurn);
    if (nextTurn >= totalRounds) finishGame(score, correctCount, totalRounds);
    else {
      setWheelQuestion(null);
      setWheelCategory(null);
      setPickedIdx(null);
    }
  };

  const starsWon = score >= 100 ? 3 : score >= 60 ? 2 : score >= 25 ? 1 : 0;

  return (
    <div className="min-h-[72vh] rounded-2xl bg-[#FAF8F3] dark:bg-[#0E1A16] border border-[#E5DFD3] dark:border-[#1E332B] overflow-hidden flex flex-col">
      {/* Unobtrusive Top Game HUD */}
      <div className="px-4 sm:px-6 py-3.5 bg-white dark:bg-[#12201B] border-b border-[#E5DFD3] dark:border-[#1E332B] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A5E56] dark:text-[#A8B8B0] hover:text-[#047857] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          Daftar Game
        </button>

        {state === 'PLAYING' && (
          <div className="flex items-center gap-4 text-xs sm:text-sm font-mono tabular-nums text-[#13221C] dark:text-[#F1EFE9]">
            <span>Skor: <strong className="text-[#047857] dark:text-emerald-400">{score}</strong></span>
            {game.engine === 'blitz-timer' && (
              <span className={`inline-flex items-center gap-1 font-semibold ${blitzTimeLeft <= 10 ? 'text-red-600' : 'text-[#B48A3E]'}`}>
                <Clock className="w-4 h-4" /> {blitzTimeLeft} dtk
              </span>
            )}
            {game.engine === 'adventure' && (
              <span className="inline-flex items-center gap-1 text-red-600">
                <Heart className="w-4 h-4 fill-red-500" /> {lives}
              </span>
            )}
            {streak > 1 && <span className="text-[#B48A3E]">Kombo ×{streak}</span>}
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {state === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setState('PAUSED')}
              className="p-2 rounded-lg border border-[#DCD5C7] dark:border-[#243B32] hover:border-[#047857] cursor-pointer"
              aria-label="Jeda game"
            >
              <Pause className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Viewport */}
      <div className="flex-1 p-5 sm:p-8 flex flex-col justify-center">
        {/* TITLE_MENU */}
        {state === 'TITLE_MENU' && (
          <div className="max-w-xl mx-auto w-full text-center space-y-6 animate-gentle-pop">
            <p className="text-xs font-mono text-[#B48A3E]">
              Game #{game.number} · {game.category} · Rekor terbaik: {bestScore}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
              {game.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4A5E56] dark:text-[#B4C2BC]">{game.shortDesc}</p>

            <div className="text-left p-5 rounded-xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-2">
              <p className="text-xs font-semibold text-[#047857] dark:text-emerald-400">Aturan Permainan</p>
              <ul className="space-y-1.5 text-sm text-[#3C5048] dark:text-[#C5D2CC] list-disc list-inside">
                {game.rules.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">Pilih Tingkat Kesulitan</p>
              <div className="inline-flex p-1 rounded-lg bg-[#EFEAE0] dark:bg-[#182A23] gap-1">
                {(['Pemula', 'Menengah', 'Mahir'] as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      difficulty === d
                        ? 'bg-white dark:bg-[#047857] text-[#13221C] dark:text-white shadow-sm'
                        : 'text-[#4A5E56] dark:text-[#A8B8B0]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={startGame}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                Mulai Bermain
              </button>
              <p className="text-[11px] text-[#6A7F76] dark:text-[#869B92] mt-3">
                Klik pilihan atau tekan Enter untuk mulai · Esc untuk jeda
              </p>
            </div>
          </div>
        )}

        {/* PAUSED */}
        {state === 'PAUSED' && (
          <div className="max-w-sm mx-auto text-center space-y-5 p-8 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B]">
            <h3 className="font-display text-2xl font-semibold">Permainan Dijeda</h3>
            <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0]">Ambil napas sejenak lalu lanjutkan belajar.</p>
            <div className="flex flex-col gap-2">
              <button type="button" onClick={() => setState('PLAYING')} className="py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer">
                Lanjutkan
              </button>
              <button type="button" onClick={startGame} className="py-2.5 rounded-lg border border-[#DCD5C7] dark:border-[#243B32] text-sm font-medium cursor-pointer">
                Ulang dari Awal
              </button>
              <button type="button" onClick={onExit} className="py-2 text-xs text-[#6A7F76] hover:underline cursor-pointer">
                Keluar ke Daftar Game
              </button>
            </div>
          </div>
        )}

        {/* GAME_OVER */}
        {state === 'GAME_OVER' && (
          <div className="max-w-md mx-auto w-full text-center p-8 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-5 animate-gentle-pop">
            <p className="text-xs font-mono text-[#B48A3E]">Selesai · {difficulty}</p>
            <h3 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
              {score >= 60 ? 'Masya Allah, Hebat!' : 'Latihan yang Baik!'}
            </h3>
            <div className="flex items-center justify-center gap-2 py-2">
              {[1, 2, 3].map((n) => (
                <Star
                  key={n}
                  className={`w-9 h-9 ${n <= starsWon ? 'fill-[#D4AF37] text-[#B48A3E]' : 'text-[#DCD5C7] dark:text-[#2A4037]'}`}
                />
              ))}
            </div>
            <div className="grid grid-cols-3 divide-x divide-[#E5DFD3] dark:divide-[#1E332B] py-3 border-y border-[#E5DFD3] dark:border-[#1E332B]">
              <div>
                <p className="font-display text-2xl font-semibold text-[#047857] dark:text-emerald-400 tabular-nums">{score}</p>
                <p className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0]">Skor Akhir</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tabular-nums">{correctCount}/{totalRounds}</p>
                <p className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0]">Tepat</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#B48A3E] tabular-nums">{Math.max(bestScore, score)}</p>
                <p className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0]">Rekor Terbaik</p>
              </div>
            </div>
            <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
              Hasil telah disimpan ke progres belajar Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={startGame}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Main Lagi
              </button>
              <button
                type="button"
                onClick={onExit}
                className="flex-1 py-2.5 rounded-lg border border-[#DCD5C7] dark:border-[#243B32] text-sm font-medium cursor-pointer"
              >
                Pilih Game Lain
              </button>
            </div>
          </div>
        )}

        {/* PLAYING ENGINES */}
        {state === 'PLAYING' && (game.engine === 'quiz-choice' || game.engine === 'adventure') && questions[qIdx] && (
          <div className="max-w-2xl mx-auto w-full space-y-6">
            <div className="flex items-center justify-between text-xs text-[#4A5E56] dark:text-[#A8B8B0] tabular-nums">
              <span>Soal {qIdx + 1} dari {questions.length}</span>
              <span>{game.engine === 'adventure' ? `Gerbang ${Math.floor(qIdx / 2) + 1} / 5` : game.category}</span>
            </div>
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] text-center space-y-5">
              <p className="text-base sm:text-lg font-medium text-[#13221C] dark:text-[#F1EFE9]">{questions[qIdx].prompt}</p>
              {questions[qIdx].arabic && (
                <p className="font-mushaf text-5xl sm:text-6xl text-[#047857] dark:text-emerald-300 leading-relaxed py-2">
                  {questions[qIdx].arabic}
                </p>
              )}
              {(questions[qIdx].speakText || questions[qIdx].arabic) && (
                <button
                  type="button"
                  onClick={() => speakArabic(questions[qIdx].speakText || questions[qIdx].arabic || '', 0.85)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#ECFDF5] dark:bg-[#0E2B22] text-[#047857] dark:text-emerald-300 text-xs font-medium cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  {questions[qIdx].audioFirst ? 'Putar Audio Soal' : 'Dengar Audio'}
                </button>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {questions[qIdx].options.map((opt, idx) => {
                  const picked = pickedIdx === idx;
                  const right = idx === questions[qIdx].answerIdx;
                  let cls = 'bg-[#FAF8F3] dark:bg-[#0B1411] border-[#DCD5C7] dark:border-[#243B32] hover:border-[#047857]';
                  if (pickedIdx !== null) {
                    if (right) cls = 'bg-emerald-50 dark:bg-emerald-950/60 border-[#047857] text-[#065F46] dark:text-emerald-300';
                    else if (picked) cls = 'bg-red-50 dark:bg-red-950/50 border-red-500 text-red-700 dark:text-red-300';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChoicePick(idx)}
                      className={`min-h-[52px] px-4 py-3 rounded-xl border text-sm sm:text-base font-medium transition-colors cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {pickedIdx !== null && (
                <div className="pt-3 space-y-3 text-left p-4 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B]">
                  <p className="text-sm flex items-center gap-2 font-semibold">
                    {pickedIdx === questions[qIdx].answerIdx ? (
                      <><CheckCircle2 className="w-4 h-4 text-[#047857]" /> <span className="text-[#047857] dark:text-emerald-400">Tepat sekali!</span></>
                    ) : (
                      <><XCircle className="w-4 h-4 text-red-600" /> <span className="text-red-700 dark:text-red-400">Belum tepat</span></>
                    )}
                  </p>
                  <p className="text-xs sm:text-sm text-[#4A5E56] dark:text-[#B4C2BC]">{questions[qIdx].explanation}</p>
                  <button
                    type="button"
                    onClick={handleNextChoice}
                    className="px-5 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium cursor-pointer"
                  >
                    {qIdx + 1 >= questions.length || (game.engine === 'adventure' && lives <= 0) ? 'Lihat Hasil' : 'Lanjut'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {state === 'PLAYING' && game.engine === 'pair-match' && (
          <div className="max-w-3xl mx-auto w-full space-y-4">
            <p className="text-center text-sm text-[#4A5E56] dark:text-[#A8B8B0]">
              Klik huruf Arab di kiri, lalu klik nama Latinnya di kanan. Pasangan selesai: <strong className="tabular-nums">{correctCount}/{totalRounds}</strong>
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2.5">
                {pairCards.filter((c) => c.side === 'L').map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    disabled={c.matched}
                    onClick={() => handlePairClick(c.id)}
                    className={`w-full h-14 rounded-xl border font-arabic text-3xl transition-colors cursor-pointer ${
                      c.matched
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 opacity-50'
                        : selectedLeft === c.pairId
                        ? 'bg-[#047857] border-[#047857] text-white'
                        : 'bg-white dark:bg-[#12201B] border-[#DCD5C7] dark:border-[#243B32] hover:border-[#047857]'
                    }`}
                  >
                    {c.text}
                  </button>
                ))}
              </div>
              <div className="space-y-2.5">
                {pairCards.filter((c) => c.side === 'R').map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    disabled={c.matched}
                    onClick={() => handlePairClick(c.id)}
                    className={`w-full h-14 rounded-xl border text-base font-medium transition-colors cursor-pointer ${
                      c.matched
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 opacity-50'
                        : 'bg-white dark:bg-[#12201B] border-[#DCD5C7] dark:border-[#243B32] hover:border-[#B48A3E]'
                    }`}
                  >
                    {c.text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {state === 'PLAYING' && game.engine === 'memory-flip' && (
          <div className="max-w-2xl mx-auto w-full space-y-4">
            <p className="text-center text-sm text-[#4A5E56] dark:text-[#A8B8B0] tabular-nums">
              Langkah: <strong>{memMoves}</strong> · Pasangan cocok: <strong>{correctCount}/{totalRounds}</strong>
            </p>
            <div className="grid grid-cols-4 gap-3">
              {memCards.map((c) => {
                const show = c.flipped || c.matched;
                return (
                  <button
                    key={c.uid}
                    type="button"
                    onClick={() => handleMemClick(c.uid)}
                    className={`h-24 rounded-xl border transition-transform cursor-pointer flex items-center justify-center ${
                      c.matched
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#047857]'
                        : show
                        ? 'bg-white dark:bg-[#12201B] border-[#B48A3E]'
                        : 'bg-[#064E3B] border-[#064E3B] text-[#D4AF37] hover:scale-[1.02]'
                    }`}
                  >
                    {show ? (
                      <span className={c.isArabic ? 'font-arabic text-4xl text-[#047857] dark:text-emerald-300' : 'text-sm font-semibold'}>
                        {c.text}
                      </span>
                    ) : (
                      <span className="text-xl font-display">۞</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {state === 'PLAYING' && (game.engine === 'sequence-order' || game.engine === 'word-build') && (
          <div className="max-w-2xl mx-auto w-full p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] text-center space-y-6">
            <p className="text-xs font-mono text-[#B48A3E] tabular-nums">Ronde {seqRoundIdx + 1} / {totalRounds}</p>
            <div>
              <h3 className="font-display text-2xl font-semibold">{currentSeqMeta.title}</h3>
              <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-1">{currentSeqMeta.hint}</p>
            </div>

            <div className="min-h-[76px] p-4 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-dashed border-[#B48A3E] flex flex-wrap items-center justify-center gap-2.5" dir="rtl">
              {seqChosen.length === 0 ? (
                <span className="text-xs text-[#6A7F76]" dir="ltr">Ketuk keping di bawah dari urutan pertama...</span>
              ) : (
                seqChosen.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSeqChosen((prev) => prev.filter((x) => x.id !== c.id));
                      setSeqPool((prev) => [...prev, c]);
                      setSeqFeedback('none');
                    }}
                    className="min-w-[56px] px-3 py-2 rounded-lg bg-[#047857] text-white font-arabic text-3xl cursor-pointer"
                  >
                    {c.text}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5" dir="rtl">
              {seqPool.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSeqPool((prev) => prev.filter((x) => x.id !== c.id));
                    setSeqChosen((prev) => [...prev, c]);
                    setSeqFeedback('none');
                  }}
                  className="min-w-[56px] px-4 py-2.5 rounded-lg bg-white dark:bg-[#182A23] border border-[#DCD5C7] dark:border-[#2B473D] hover:border-[#047857] font-arabic text-3xl cursor-pointer"
                >
                  {c.text}
                </button>
              ))}
            </div>

            {seqFeedback === 'ok' && <p className="text-sm font-semibold text-[#047857] dark:text-emerald-400">Benar! Susunan tepat: <span className="font-arabic text-2xl ml-2">{currentSeqMeta.joined}</span></p>}
            {seqFeedback === 'bad' && <p className="text-sm font-medium text-red-600 dark:text-red-400">Urutan belum tepat, silakan susun ulang.</p>}

            <button
              type="button"
              disabled={seqChosen.length !== currentSeqMeta.answer.length}
              onClick={checkSequence}
              className="px-6 py-2.5 rounded-lg bg-[#047857] hover:bg-[#065F46] disabled:opacity-40 text-white text-sm font-medium cursor-pointer"
            >
              Periksa Susunan
            </button>
          </div>
        )}

        {state === 'PLAYING' && game.engine === 'spot-grid' && (
          <div className="max-w-3xl mx-auto w-full space-y-5">
            <div className="p-4 rounded-xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B]">
              <p className="text-xs font-mono text-[#B48A3E]">Misi {spotRoundIdx + 1} / {totalRounds}</p>
              <h3 className="font-semibold text-base sm:text-lg mt-1">{currentSpot.mission}</h3>
              <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] mt-1">{currentSpot.hint}</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {currentSpot.tiles.map((tile, i) => {
                const picked = spotSelected.includes(i);
                let style = 'bg-white dark:bg-[#12201B] border-[#DCD5C7] dark:border-[#243B32]';
                if (!spotChecked && picked) style = 'bg-[#ECFDF5] dark:bg-[#0E3629] border-[#047857]';
                if (spotChecked) {
                  if (tile.isTarget && picked) style = 'bg-emerald-50 dark:bg-emerald-950/60 border-[#047857]';
                  else if (tile.isTarget && !picked) style = 'bg-amber-50 dark:bg-amber-950/40 border-[#B48A3E]';
                  else if (!tile.isTarget && picked) style = 'bg-red-50 dark:bg-red-950/40 border-red-500';
                }
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={spotChecked}
                    onClick={() => {
                      setSpotSelected((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
                    }}
                    className={`min-h-[88px] p-3 rounded-xl border transition-colors cursor-pointer flex flex-col items-center justify-center gap-1 ${style}`}
                  >
                    <span className="font-mushaf text-2xl sm:text-3xl text-[#13221C] dark:text-[#F1EFE9]">{tile.text}</span>
                    {spotChecked && <span className="text-[11px] text-[#4A5E56] dark:text-[#A8B8B0]">{tile.note}</span>}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-center">
              {!spotChecked ? (
                <button type="button" onClick={handleCheckSpot} className="px-6 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer">
                  Periksa Pilihan
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (spotRoundIdx + 1 >= totalRounds) finishGame(score, correctCount, totalRounds);
                    else {
                      setSpotRoundIdx((r) => r + 1);
                      setSpotSelected([]);
                      setSpotChecked(false);
                    }
                  }}
                  className="px-6 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer"
                >
                  {spotRoundIdx + 1 >= totalRounds ? 'Lihat Hasil Akhir' : 'Misi Berikutnya'}
                </button>
              )}
            </div>
          </div>
        )}

        {state === 'PLAYING' && game.engine === 'wheel-spin' && (
          <div className="max-w-3xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 flex flex-col items-center gap-4">
              <div className="relative w-60 h-60">
                <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[16px] border-t-[#B48A3E] absolute left-1/2 -translate-x-1/2 -top-2 z-20" />
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full transition-transform duration-[1500ms] ease-out"
                  style={{ transform: `rotate(${wheelAngle}deg)` }}
                >
                  {wheelSlices.map((sl, i) => {
                    const start = (i * 60 - 90) * (Math.PI / 180);
                    const end = ((i + 1) * 60 - 90) * (Math.PI / 180);
                    const x1 = 100 + 95 * Math.cos(start);
                    const y1 = 100 + 95 * Math.sin(start);
                    const x2 = 100 + 95 * Math.cos(end);
                    const y2 = 100 + 95 * Math.sin(end);
                    const mid = (start + end) / 2;
                    const tx = 100 + 60 * Math.cos(mid);
                    const ty = 100 + 60 * Math.sin(mid);
                    return (
                      <g key={sl.label}>
                        <path d={`M100,100 L${x1},${y1} A95,95 0 0,1 ${x2},${y2} Z`} fill={sl.color} stroke="#FAF8F3" strokeWidth="2" />
                        <text
                          x={tx}
                          y={ty}
                          fill="#FFFFFF"
                          fontSize="10"
                          fontWeight="600"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          transform={`rotate(${i * 60 + 30} ${tx} ${ty})`}
                        >
                          {sl.label}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx="100" cy="100" r="14" fill="#FAF8F3" stroke="#B48A3E" strokeWidth="3" />
                </svg>
              </div>
              <button
                type="button"
                disabled={wheelSpinning || Boolean(wheelQuestion)}
                onClick={spinWheel}
                className="px-6 py-2.5 rounded-lg bg-[#B48A3E] hover:bg-[#9D7630] disabled:opacity-45 text-white text-sm font-medium cursor-pointer"
              >
                {wheelSpinning ? 'Memutar...' : `Putar Roda (${wheelTurns + 1}/${totalRounds})`}
              </button>
            </div>
            <div className="md:col-span-7">
              {wheelQuestion ? (
                <div className="p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-4">
                  <p className="text-xs font-mono text-[#B48A3E]">Topik: {wheelCategory}</p>
                  <p className="text-sm font-medium">{wheelQuestion.prompt}</p>
                  {wheelQuestion.arabic && (
                    <p className="font-mushaf text-4xl text-center text-[#047857] dark:text-emerald-300">{wheelQuestion.arabic}</p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {wheelQuestion.options.map((opt, idx) => {
                      let cls = 'bg-[#FAF8F3] dark:bg-[#0B1411] border-[#DCD5C7] dark:border-[#243B32]';
                      if (pickedIdx !== null) {
                        if (idx === wheelQuestion.answerIdx) cls = 'bg-emerald-50 dark:bg-emerald-950/60 border-[#047857]';
                        else if (pickedIdx === idx) cls = 'bg-red-50 dark:bg-red-950/40 border-red-500';
                      }
                      return (
                        <button key={idx} type="button" onClick={() => handleWheelAnswer(idx)} className={`p-3 rounded-lg border text-sm font-medium cursor-pointer ${cls}`}>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {pickedIdx !== null && (
                    <div className="space-y-2 pt-2">
                      <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">{wheelQuestion.explanation}</p>
                      <button type="button" onClick={nextWheelTurn} className="px-4 py-2 rounded-lg bg-[#047857] text-white text-xs font-medium cursor-pointer">
                        {wheelTurns + 1 >= totalRounds ? 'Lihat Hasil' : 'Putaran Berikutnya'}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-8 rounded-2xl bg-white dark:bg-[#12201B] border border-dashed border-[#DCD5C7] dark:border-[#243B32] text-center text-sm text-[#4A5E56] dark:text-[#A8B8B0]">
                  Tekan tombol <strong>Putar Roda</strong> untuk memunculkan tantangan tajwid berikutnya.
                </div>
              )}
            </div>
          </div>
        )}

        {state === 'PLAYING' && game.engine === 'blitz-timer' && blitzItem && (
          <div className="max-w-xl mx-auto w-full space-y-5">
            <div className="flex items-center justify-between text-xs text-[#4A5E56] dark:text-[#A8B8B0] tabular-nums">
              <span className="inline-flex items-center gap-1 font-medium text-[#047857] dark:text-emerald-400">
                <Zap className="w-3.5 h-3.5" />
                Benar: {correctCount} / {blitzAttempts}
              </span>
              <span className={`font-mono font-semibold ${blitzTimeLeft <= 10 ? 'text-red-600' : 'text-[#B48A3E]'}`}>
                Sisa {blitzTimeLeft} detik
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[#EFEAE0] dark:bg-[#1C3028] overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${blitzTimeLeft <= 10 ? 'bg-red-500' : 'bg-[#047857]'}`}
                style={{
                  width: `${Math.min(
                    100,
                    (blitzTimeLeft / (difficulty === 'Pemula' ? 75 : difficulty === 'Menengah' ? 60 : 45)) * 100
                  )}%`,
                }}
              />
            </div>

            <div
              className={`p-6 sm:p-8 rounded-2xl border text-center space-y-5 transition-colors ${
                blitzFlash === 'ok'
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#047857]'
                  : blitzFlash === 'bad'
                  ? 'bg-red-50 dark:bg-red-950/40 border-red-500'
                  : 'bg-white dark:bg-[#12201B] border-[#E5DFD3] dark:border-[#1E332B]'
              }`}
            >
              <p className="text-sm font-medium text-[#4A5E56] dark:text-[#A8B8B0]">
                {blitzItem.prompt}
              </p>
              <p className="font-mushaf text-7xl sm:text-8xl text-[#047857] dark:text-emerald-300 leading-none py-2">
                {blitzItem.arabic}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {blitzItem.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleBlitzPick(idx)}
                    className="min-h-[54px] px-4 py-3 rounded-xl border bg-[#FAF8F3] dark:bg-[#0B1411] border-[#DCD5C7] dark:border-[#243B32] hover:border-[#047857] text-base font-semibold transition-colors cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => speakArabic(blitzItem.speakText || blitzItem.arabic || '', 0.9)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857] dark:text-emerald-400 hover:underline cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Dengar Bunyi
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
