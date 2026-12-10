import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { OptionKey, Question, ViolationReason } from '../types/exam';
import {
  EXAM_DURATION_SECONDS,
  formatCountdown,
  isSignificantResize,
} from '../utils/examLogic';
import { MathText } from './MathText';
import { TrigonometryDiagram } from './TrigonometryDiagram';

interface ExamScreenProps {
  studentName: string;
  questions: Question[];
  disableAntiCheat?: boolean;
  onViolation: (reason: ViolationReason) => void;
  onSubmitExam: (answers: Record<string, OptionKey>) => void;
}

export const ExamScreen: React.FC<ExamScreenProps> = ({
  studentName,
  questions,
  disableAntiCheat = false,
  onViolation,
  onSubmitExam,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(
    EXAM_DURATION_SECONDS
  );
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const answersRef = useRef(answers);
  answersRef.current = answers;

  const isFinishingRef = useRef(false);
  const violationFiredRef = useRef(false);
  const onViolationRef = useRef(onViolation);
  onViolationRef.current = onViolation;
  const onSubmitRef = useRef(onSubmitExam);
  onSubmitRef.current = onSubmitExam;

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questions.length;
  const unansweredCount = totalQuestions - answeredCount;
  const isLowTime = remainingSeconds <= 300;

  const triggerViolation = useCallback((reason: ViolationReason) => {
    if (isFinishingRef.current || violationFiredRef.current) return;
    violationFiredRef.current = true;
    onViolationRef.current(reason);
  }, []);

  const finalizeSubmit = useCallback(() => {
    if (isFinishingRef.current) return;
    isFinishingRef.current = true;
    setShowConfirmModal(false);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {
        // Ignore fullscreen exit errors
      });
    }
    onSubmitRef.current(answersRef.current);
  }, []);

  // Countdown timer
  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          finalizeSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [finalizeSubmit]);

  // Strict Anti-Cheat Listeners: tab switch, window blur, minimize/maximize/resize, fullscreen exit, copy/devtools block
  useEffect(() => {
    if (disableAntiCheat) return;

    let armedForResize = false;
    let enteredFullscreen = Boolean(document.fullscreenElement);
    let baseline = {
      width: window.innerWidth,
      height: window.innerHeight,
    };

    const armTimer = window.setTimeout(() => {
      baseline = {
        width: window.innerWidth,
        height: window.innerHeight,
      };
      enteredFullscreen = Boolean(document.fullscreenElement);
      armedForResize = true;
    }, 450);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerViolation('tab-switch');
      }
    };

    const handleWindowBlur = () => {
      // Allow a brief tick so visibilitychange takes precedence if tab switched
      window.setTimeout(() => {
        if (document.hidden) {
          triggerViolation('tab-switch');
        } else if (!document.hasFocus()) {
          triggerViolation('window-blur');
        }
      }, 60);
    };

    const handleResize = () => {
      if (!armedForResize) return;
      if (
        isSignificantResize(baseline, {
          width: window.innerWidth,
          height: window.innerHeight,
        })
      ) {
        triggerViolation('window-resize');
      }
    };

    const handleFullscreenChange = () => {
      if (document.fullscreenElement) {
        enteredFullscreen = true;
        baseline = {
          width: window.innerWidth,
          height: window.innerHeight,
        };
      } else if (armedForResize && enteredFullscreen) {
        triggerViolation('fullscreen-exit');
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        ((e.ctrlKey || e.metaKey) && ['u', 'c', 'x', 'p', 's'].includes(key))
      ) {
        e.preventDefault();
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!isFinishingRef.current) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('resize', handleResize);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleClipboard);
    document.addEventListener('cut', handleClipboard);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.clearTimeout(armTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleClipboard);
      document.removeEventListener('cut', handleClipboard);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [disableAntiCheat, triggerViolation]);

  const handleSelectOption = (optionKey: OptionKey) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionKey,
    }));
  };

  const chapterIndex =
    currentQuestion.chapterId === 'spltv'
      ? 1
      : currentQuestion.chapterId === 'eksponen_akar_log'
        ? 2
        : currentQuestion.chapterId === 'barisan_deret'
          ? 3
          : currentQuestion.chapterId === 'trigonometri'
            ? 4
            : 5;

  return (
    <div className="min-h-screen bg-[#f4f5f0] text-[#17211c] flex flex-col exam-no-select">
      {/* Top 3-Zone Bar */}
      <header className="sticky top-0 z-20 bg-[#1e3229] text-[#f5f7f0] border-b border-[#2e483c]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-15 sm:h-16 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Single-line title */}
          <div className="font-display font-bold text-sm sm:text-lg tracking-tight whitespace-nowrap shrink-0 truncate max-w-[155px] sm:max-w-none">
            PAS Matematika X
          </div>

          {/* Zone 2: Clean unboxed session metadata */}
          <div className="hidden md:flex items-center gap-2.5 text-sm text-[#d4dfd3] whitespace-nowrap overflow-hidden">
            <span className="truncate max-w-[180px] font-medium text-white">
              {studentName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Soal {currentIndex + 1} / {totalQuestions}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Terjawab {answeredCount} / {totalQuestions}
            </span>
          </div>

          {/* Zone 3: Timer + Primary Submit Action */}
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <div
              className={`flex items-center gap-1 sm:gap-1.5 font-mono text-xs sm:text-base font-semibold tabular-nums whitespace-nowrap ${
                isLowTime ? 'text-[#fca5a5]' : 'text-[#e8eebc]'
              }`}
              aria-label={`Sisa waktu ${formatCountdown(remainingSeconds)}`}
            >
              <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
              <span>{formatCountdown(remainingSeconds)}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-[#dbe2b4] hover:bg-[#e6edb9] text-[#17211c] font-semibold text-xs sm:text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kumpulkan</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile compact summary row (non-sticky so mobile sticky height stays minimal) */}
      <div className="md:hidden bg-[#e9ece3] border-b border-[#d5ddd1] px-4 py-2 text-xs text-[#314239] flex items-center justify-between gap-2">
        <span className="font-semibold truncate">{studentName}</span>
        <span className="tabular-nums whitespace-nowrap">
          Soal {currentIndex + 1}/{totalQuestions} · Terjawab {answeredCount}/{totalQuestions}
        </span>
      </div>

      {/* Main Two-Column Exam Workspace */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-5 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-5 sm:gap-6 items-start">
          {/* Primary Question Panel */}
          <article className="bg-white rounded-2xl border border-[#d8dfd5] p-5 sm:p-7 shadow-[0_2px_12px_rgba(23,33,28,0.04)]">
            {/* Unboxed Question Metadata (Zero Pills) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#54655b] pb-4 border-b border-[#e8ece5]">
              <span className="font-semibold text-[#1e3229] tabular-nums">
                Soal {currentIndex + 1} dari {totalQuestions}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Bab {chapterIndex}: {currentQuestion.chapterTitle}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.subtopic}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#7c4d12]">
                Tingkat {currentQuestion.difficulty}
              </span>
            </div>

            {/* Question Prompt */}
            <div className="pt-5 pb-2">
              <h2 className="font-sans text-[17px] sm:text-[19px] leading-[1.65] font-medium text-[#17211c]">
                <MathText text={currentQuestion.prompt} />
              </h2>

              {/* Optional System of Equations */}
              {currentQuestion.equations && currentQuestion.equations.length > 0 && (
                <div className="mt-4 rounded-xl bg-[#f7f8f4] border border-[#dce3d8] px-5 py-4 space-y-2">
                  {currentQuestion.equations.map((eq, idx) => (
                    <div
                      key={idx}
                      className="font-mono text-[15px] sm:text-base text-[#17211c] flex items-center gap-3"
                    >
                      <span className="text-xs text-[#64756b] tabular-nums">
                        ({idx + 1})
                      </span>
                      <MathText text={eq} />
                    </div>
                  ))}
                </div>
              )}

              {/* Optional Trigonometry SVG Diagram */}
              {currentQuestion.diagram && (
                <TrigonometryDiagram spec={currentQuestion.diagram} />
              )}
            </div>

            {/* Multiple-Choice Options A - E */}
            <fieldset className="mt-4 space-y-2.5">
              <legend className="sr-only">
                Pilihan jawaban untuk soal nomor {currentIndex + 1}
              </legend>
              {currentQuestion.options.map((opt) => {
                const isSelected = answers[currentQuestion.id] === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectOption(opt.key)}
                    className={`w-full min-h-[48px] text-left rounded-xl border px-4 py-2.5 flex items-center gap-3.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3229] ${
                      isSelected
                        ? 'bg-[#edf2e1] border-[#264236] text-[#121f19] shadow-[0_1px_4px_rgba(30,50,41,0.12)]'
                        : 'bg-[#fcfcfa] border-[#d8dfd5] text-[#223029] hover:border-[#8fa594] hover:bg-[#f6f8f2]'
                    }`}
                  >
                    <span
                      className={`h-8 w-8 rounded-lg font-mono text-sm font-bold flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#1e3229] text-[#ffffff]'
                          : 'bg-[#eef1ea] text-[#2c3b33]'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <span className="flex-1 text-[15px] sm:text-base leading-snug">
                      <MathText text={opt.text} />
                    </span>
                    {isSelected && (
                      <Check
                        className="h-5 w-5 text-[#1e3229] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </fieldset>

            {/* Prev / Next Navigation */}
            <div className="mt-6 pt-4 border-t border-[#e8ece5] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => {
                  setCurrentIndex((prev) => Math.max(0, prev - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#cfd8cc] bg-white text-sm font-semibold text-[#23352c] hover:bg-[#f3f5ef] disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#1e3229] hover:bg-[#2a4438] text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <span>Selanjutnya</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(true)}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#9a3412] hover:bg-[#7c2d12] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Selesai &amp; Kumpulkan</span>
                </button>
              )}
            </div>
          </article>

          {/* Right Question Navigator Sidebar */}
          <aside
            aria-label="Navigasi nomor soal"
            className="bg-white rounded-2xl border border-[#d8dfd5] p-5 lg:sticky lg:top-22 shadow-[0_2px_12px_rgba(23,33,28,0.04)]"
          >
            <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#e8ece5]">
              <h3 className="font-display font-bold text-base text-[#17211c]">
                Navigasi Soal
              </h3>
              <span className="text-xs text-[#54655b] tabular-nums">
                {answeredCount}/{totalQuestions} dijawab
              </span>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(answers[q.id]);
                const statusLabel = isCurrent
                  ? 'sedang aktif'
                  : isAnswered
                    ? 'sudah dijawab'
                    : 'belum dijawab';

                return (
                  <button
                    key={q.id}
                    type="button"
                    aria-label={`Soal ${idx + 1}, ${statusLabel}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    onClick={() => {
                      setCurrentIndex(idx);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`h-10 rounded-lg font-mono text-sm tabular-nums cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1e3229] ${
                      isCurrent
                        ? 'bg-[#1e3229] text-white font-bold ring-2 ring-[#b45309] ring-offset-1'
                        : isAnswered
                          ? 'bg-[#dce5c5] text-[#17211c] font-semibold border border-[#96ab79] hover:bg-[#d1ddb4]'
                          : 'bg-[#f6f7f3] text-[#4c5b52] border border-[#dce2d8] hover:border-[#9eb09f]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Clean status legend */}
            <div className="mt-4 pt-4 border-t border-[#e8ece5] grid grid-cols-2 gap-y-2 gap-x-3 text-xs text-[#4b5b52]">
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-[#1e3229] ring-1 ring-[#b45309] shrink-0" />
                <span>Aktif</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-[#dce5c5] border border-[#96ab79] shrink-0" />
                <span>Dijawab</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-[#f6f7f3] border border-[#dce2d8] shrink-0" />
                <span>Belum dijawab</span>
              </div>
            </div>

            {/* Anti-cheat rule reminder */}
            <div className="mt-4 pt-4 border-t border-[#e8ece5] flex items-start gap-2.5 text-xs text-[#55645b] leading-relaxed">
              <ShieldAlert className="h-4 w-4 text-[#b45309] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Pengawasan aktif. Jangan berpindah tab, meminimalkan jendela, atau mengubah ukuran layar agar ujian tidak terulang dari awal.
              </p>
            </div>
          </aside>
        </div>
      </main>

      {/* Confirmation Dialog before final submission */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0d1611]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-submit-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-[#d6ddd3] p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="h-6 w-6 text-[#b45309] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h2
                  id="confirm-submit-title"
                  className="font-display font-bold text-lg text-[#17211c]"
                >
                  Konfirmasi Pengumpulan Jawaban
                </h2>
                <p className="mt-2 text-sm text-[#425249] leading-relaxed">
                  Anda telah menjawab{' '}
                  <strong className="text-[#17211c] tabular-nums">
                    {answeredCount} dari {totalQuestions} soal
                  </strong>
                  .
                  {unansweredCount > 0 && (
                    <>
                      {' '}
                      Masih ada{' '}
                      <strong className="text-[#9a3412] tabular-nums">
                        {unansweredCount} soal yang belum dijawab
                      </strong>
                      .
                    </>
                  )}
                </p>
                <p className="mt-2 text-xs text-[#5d6e64] leading-relaxed">
                  Setelah dikumpulkan, jawaban tidak dapat diubah kembali. Hasil nilai dan kunci jawaban tidak ditampilkan kepada peserta.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[#cfd8cc] bg-white text-sm font-semibold text-[#23352c] hover:bg-[#f3f5ef] cursor-pointer transition-colors"
              >
                Kembali Mengerjakan
              </button>
              <button
                type="button"
                onClick={finalizeSubmit}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#1e3229] hover:bg-[#2a4438] text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                Ya, Kumpulkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
