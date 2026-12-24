import { useMemo, useState } from 'react';
import { Award, CheckCircle2, GraduationCap, Printer, RotateCcw, XCircle } from 'lucide-react';
import { QUIZZES } from '../data/quizzes';
import { useApp } from '../context/AppContext';
import { getFullBrandTitle } from '../lib/branding';
import type { QuizDefinition, QuizQuestion } from '../types';

const CERT_BG = '/src/assets/images/certificate_bg_1797825890847.jpg';

function evaluateQuestion(q: QuizQuestion, answer: unknown): boolean {
  if (q.type === 'mcq') return answer === q.correctIndex;
  if (q.type === 'boolean') return answer === q.correctBoolean;
  if (q.type === 'order') {
    const arr = Array.isArray(answer) ? (answer as string[]) : [];
    const target = q.sequenceItems || [];
    return arr.length === target.length && arr.every((v, i) => v === target[i]);
  }
  if (q.type === 'match') {
    const map = (answer && typeof answer === 'object' ? answer : {}) as Record<string, string>;
    const pairs = q.matchPairs || [];
    return pairs.every((p) => map[p.left] === p.right);
  }
  return false;
}

export function QuizPage() {
  const { recordQuizResult, quizResults, profile, branding } = useApp();
  const fullBrand = getFullBrandTitle(branding);
  const [tab, setTab] = useState<'quizzes' | 'certificate'>('quizzes');
  const [activeQuiz, setActiveQuiz] = useState<QuizDefinition | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [submitted, setSubmitted] = useState(false);

  const passedLevels = useMemo(() => {
    const set = new Set<number>();
    quizResults.forEach((r) => {
      if (r.passed) set.add(r.level);
    });
    return set;
  }, [quizResults]);

  const startQuiz = (quiz: QuizDefinition) => {
    setActiveQuiz(quiz);
    setQIndex(0);
    setAnswers({});
    setSubmitted(false);
  };

  const finishQuiz = () => {
    if (!activeQuiz) return;
    let right = 0;
    activeQuiz.questions.forEach((q) => {
      if (evaluateQuestion(q, answers[q.id])) right++;
    });
    const pct = Math.round((right / activeQuiz.questions.length) * 100);
    const passed = pct >= activeQuiz.passingScore;
    setSubmitted(true);
    recordQuizResult(activeQuiz.id, activeQuiz.title, activeQuiz.level, pct, activeQuiz.questions.length, passed);
  };

  const currentQuestion = activeQuiz?.questions[qIndex];

  const shuffledOrderPool = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== 'order' || !currentQuestion.sequenceItems) return [];
    return [...currentQuestion.sequenceItems].sort(() => 0.5 - Math.random());
  }, [currentQuestion]);

  const shuffledMatchRights = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== 'match' || !currentQuestion.matchPairs) return [];
    return [...currentQuestion.matchPairs.map((p) => p.right)].sort();
  }, [currentQuestion]);

  const allLevelsPassed = [1, 2, 3, 4, 5, 6, 7].every((lv) => passedLevels.has(lv));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#B48A3E] mb-1">Evaluasi & Ujian Kenaikan Level</p>
          <h1 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
            Kuis, Ujian & Sertifikat
          </h1>
          <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0] mt-1">
            Pilihan ganda, benar/salah, menyusun urutan, dan mencocokkan hukum tajwid dengan penilaian otomatis serta pembahasan.
          </p>
        </div>

        <div className="flex gap-1 p-1 bg-[#EFEAE0] dark:bg-[#182A23] rounded-lg shrink-0 w-fit">
          <button
            type="button"
            onClick={() => { setTab('quizzes'); setActiveQuiz(null); }}
            className={`px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              tab === 'quizzes' ? 'bg-white dark:bg-[#047857] text-[#13221C] dark:text-white shadow-sm' : 'text-[#4A5E56] dark:text-[#A8B8B0]'
            }`}
          >
            Daftar Ujian ({passedLevels.size}/7)
          </button>
          <button
            type="button"
            onClick={() => { setTab('certificate'); setActiveQuiz(null); }}
            className={`px-4 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
              tab === 'certificate' ? 'bg-white dark:bg-[#047857] text-[#13221C] dark:text-white shadow-sm' : 'text-[#4A5E56] dark:text-[#A8B8B0]'
            }`}
          >
            Sertifikat Digital
          </button>
        </div>
      </div>

      {tab === 'certificate' ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B]">
            <div className="text-sm">
              <p className="font-semibold text-[#13221C] dark:text-[#F1EFE9]">
                {allLevelsPassed
                  ? 'Selamat! Seluruh 7 level ujian telah selesai.'
                  : `Progres sertifikat: ${passedLevels.size} dari 7 ujian level telah lulus.`}
              </p>
              <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
                Pratinjau sertifikat tersedia di bawah ini. Selesaikan semua ujian level untuk pengakuan penuh dalam aplikasi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Cetak / Simpan PDF
            </button>
          </div>

          <div
            id="printable-certificate"
            className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden border border-[#DCD5C7] shadow-lg aspect-[16/10] bg-[#FDFBF5] text-[#13221C] flex items-center justify-center p-8 sm:p-14"
          >
            <img
              src={CERT_BG}
              alt={`Bingkai sertifikat ${fullBrand}`}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 text-center max-w-xl space-y-3 sm:space-y-4">
              <Award className="w-9 h-9 sm:w-11 sm:h-11 text-[#B48A3E] mx-auto" />
              <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#047857]">
                {fullBrand}
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#13221C]">
                Sertifikat Penyelesaian Pembelajaran
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5E56]">Diberikan dengan penuh apresiasi kepada</p>
              <p className="font-display text-2xl sm:text-4xl font-semibold text-[#064E3B] border-b border-[#B48A3E]/60 pb-2">
                {profile.displayName}
              </p>
              <p className="text-xs sm:text-sm text-[#3C5048] leading-relaxed">
                Telah mempelajari kurikulum Al-Qur’an bertahap ({passedLevels.size} dari 7 ujian level lulus · {profile.xp} XP · {profile.stars} bintang) dengan standar Riwayat Hafs 'an Ashim.
              </p>
              <p className="text-[11px] sm:text-xs text-[#6A7F76] pt-2">
                {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} ·
                Status: {allLevelsPassed ? 'Lulus Lengkap' : 'Pratinjau Progres'}
              </p>
              <p className="text-[10px] text-[#7A6B4D] max-w-md mx-auto leading-snug pt-1">
                Catatan penting: Dokumen ini adalah sertifikat penyelesaian pembelajaran aplikasi {fullBrand} (original by Mas Chalil), bukan sertifikasi kompetensi tilawah resmi maupun sanad qira’at.
              </p>
            </div>
          </div>
        </div>
      ) : activeQuiz && submitted ? (
        <div className="max-w-3xl mx-auto space-y-5">
          {(() => {
            const rightCount = activeQuiz.questions.filter((q) => evaluateQuestion(q, answers[q.id])).length;
            const pct = Math.round((rightCount / activeQuiz.questions.length) * 100);
            const passed = pct >= activeQuiz.passingScore;
            return (
              <>
                <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] text-center space-y-3">
                  <GraduationCap className={`w-10 h-10 mx-auto ${passed ? 'text-[#047857]' : 'text-[#B48A3E]'}`} />
                  <h2 className="font-display text-3xl font-semibold">
                    {passed ? 'Alhamdulillah, Lulus!' : 'Belum Memenuhi Batas Lulus'}
                  </h2>
                  <p className="text-4xl font-display font-semibold tabular-nums text-[#047857] dark:text-emerald-400">
                    {pct}%
                  </p>
                  <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0]">
                    {rightCount} dari {activeQuiz.questions.length} soal benar · Syarat lulus {activeQuiz.passingScore}%
                  </p>
                  <div className="flex justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => startQuiz(activeQuiz)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#DCD5C7] dark:border-[#243B32] text-sm font-medium cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Ulangi Ujian
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveQuiz(null)}
                      className="px-4 py-2 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer"
                    >
                      Kembali ke Daftar
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-base text-[#13221C] dark:text-[#F1EFE9]">Pembahasan Setiap Jawaban</h3>
                  {activeQuiz.questions.map((q, idx) => {
                    const ok = evaluateQuestion(q, answers[q.id]);
                    return (
                      <div key={q.id} className="p-5 rounded-xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-2">
                        <div className="flex items-start gap-2.5">
                          {ok ? (
                            <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                          )}
                          <div className="space-y-1">
                            <p className="text-sm font-medium">
                              {idx + 1}. {q.prompt}
                            </p>
                            {q.arabicPrompt && <p className="font-mushaf text-3xl text-[#047857] dark:text-emerald-300">{q.arabicPrompt}</p>}
                            <p className="text-xs text-[#4A5E56] dark:text-[#B4C2BC]">{q.explanation}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      ) : activeQuiz && currentQuestion ? (
        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-6">
          <div className="flex items-center justify-between text-xs text-[#4A5E56] dark:text-[#A8B8B0] tabular-nums">
            <span>{activeQuiz.title}</span>
            <span>Soal {qIndex + 1} / {activeQuiz.questions.length}</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-medium text-[#13221C] dark:text-[#F1EFE9]">{currentQuestion.prompt}</h2>
            {currentQuestion.arabicPrompt && (
              <p className="font-mushaf text-5xl text-center text-[#047857] dark:text-emerald-300 py-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B]">
                {currentQuestion.arabicPrompt}
              </p>
            )}

            {currentQuestion.type === 'mcq' && (
              <div className="space-y-2.5">
                {currentQuestion.options?.map((opt, idx) => {
                  const chosen = answers[currentQuestion.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [currentQuestion.id]: idx }))}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                        chosen
                          ? 'bg-[#ECFDF5] dark:bg-[#0E3629] border-[#047857] text-[#065F46] dark:text-emerald-300'
                          : 'bg-[#FAF8F3] dark:bg-[#0B1411] border-[#DCD5C7] dark:border-[#243B32] hover:border-[#047857]'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {currentQuestion.type === 'boolean' && (
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Benar', value: true },
                  { label: 'Salah', value: false },
                ].map((opt) => {
                  const chosen = answers[currentQuestion.id] === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [currentQuestion.id]: opt.value }))}
                      className={`py-4 rounded-xl border text-base font-semibold transition-colors cursor-pointer ${
                        chosen
                          ? 'bg-[#047857] border-[#047857] text-white'
                          : 'bg-[#FAF8F3] dark:bg-[#0B1411] border-[#DCD5C7] dark:border-[#243B32] hover:border-[#047857]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}

            {currentQuestion.type === 'order' && (() => {
              const selectedArr = (answers[currentQuestion.id] as string[]) || [];
              const remaining = shuffledOrderPool.filter((it) => !selectedArr.includes(it));
              return (
                <div className="space-y-4">
                  <div className="min-h-[68px] p-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-dashed border-[#B48A3E] flex flex-wrap gap-2" dir="rtl">
                    {selectedArr.length === 0 ? (
                      <span className="text-xs text-[#6A7F76]" dir="ltr">Ketuk item di bawah untuk menyusun urutan...</span>
                    ) : (
                      selectedArr.map((it) => (
                        <button
                          key={it}
                          type="button"
                          onClick={() => setAnswers((p) => ({ ...p, [currentQuestion.id]: selectedArr.filter((x) => x !== it) }))}
                          className="px-3.5 py-2 rounded-lg bg-[#047857] text-white font-arabic text-2xl cursor-pointer"
                        >
                          {it}
                        </button>
                      ))
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2" dir="rtl">
                    {remaining.map((it) => (
                      <button
                        key={it}
                        type="button"
                        onClick={() => setAnswers((p) => ({ ...p, [currentQuestion.id]: [...selectedArr, it] }))}
                        className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#182A23] border border-[#DCD5C7] dark:border-[#2B473D] font-arabic text-2xl cursor-pointer"
                      >
                        {it}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

            {currentQuestion.type === 'match' && (() => {
              const map = (answers[currentQuestion.id] as Record<string, string>) || {};
              return (
                <div className="space-y-3">
                  {currentQuestion.matchPairs?.map((pair) => (
                    <div key={pair.left} className="flex items-center justify-between gap-4 p-3 rounded-xl bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#E5DFD3] dark:border-[#1E332B]">
                      <span className="font-arabic text-3xl text-[#047857] dark:text-emerald-300 min-w-[70px] text-center">
                        {pair.left}
                      </span>
                      <select
                        value={map[pair.left] || ''}
                        onChange={(e) =>
                          setAnswers((p) => ({
                            ...p,
                            [currentQuestion.id]: { ...map, [pair.left]: e.target.value },
                          }))
                        }
                        className="flex-1 max-w-xs py-2 px-3 rounded-lg bg-white dark:bg-[#12201B] border border-[#DCD5C7] dark:border-[#243B32] text-sm"
                      >
                        <option value="">Pilih pasangan...</option>
                        {shuffledMatchRights.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-[#E5DFD3] dark:border-[#1E332B]">
            <button
              type="button"
              onClick={() => (qIndex > 0 ? setQIndex(qIndex - 1) : setActiveQuiz(null))}
              className="px-4 py-2 rounded-lg border border-[#DCD5C7] dark:border-[#243B32] text-sm font-medium cursor-pointer"
            >
              {qIndex > 0 ? 'Sebelumnya' : 'Batal'}
            </button>
            {qIndex + 1 < activeQuiz.questions.length ? (
              <button
                type="button"
                onClick={() => setQIndex(qIndex + 1)}
                className="px-5 py-2 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer"
              >
                Berikutnya
              </button>
            ) : (
              <button
                type="button"
                onClick={finishQuiz}
                className="px-5 py-2 rounded-lg bg-[#B48A3E] hover:bg-[#9E7630] text-white text-sm font-medium cursor-pointer"
              >
                Selesai & Nilai
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {QUIZZES.map((quiz) => {
            const passed = passedLevels.has(quiz.level);
            const bestAttempt = quizResults
              .filter((r) => r.quizId === quiz.id)
              .reduce((max, r) => Math.max(max, r.score), 0);
            return (
              <div
                key={quiz.id}
                className="p-5 rounded-xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#4A5E56] dark:text-[#A8B8B0] mb-1.5">
                    <span className="font-mono text-[#B48A3E]">Level {quiz.level}</span>
                    {passed ? (
                      <span className="inline-flex items-center gap-1 text-[#047857] dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Lulus ({bestAttempt}%)
                      </span>
                    ) : (
                      <span className="tabular-nums">{quiz.questions.length} soal · Min {quiz.passingScore}%</span>
                    )}
                  </div>
                  <h2 className="font-display text-lg font-semibold text-[#13221C] dark:text-[#F1EFE9]">
                    {quiz.title.replace(/^Ujian Level \d+: |^Ujian Akhir Level \d+: /, '')}
                  </h2>
                  <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] mt-1 leading-relaxed">{quiz.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => startQuiz(quiz)}
                  className="w-full py-2.5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {passed ? 'Ulangi Ujian' : 'Mulai Ujian'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
