import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  HelpCircle,
  Link2,
  Pause,
  Play,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CompanionMood,
  GameQuestion,
  MatchingQuestion,
  QuestionAttempt,
  StageConfig,
} from '../types/game';
import { soundEngine } from '../utils/sound';
import { CodeBlock } from './CodeBlock';
import { CompanionPyBot } from './CompanionPyBot';

interface QuizArenaProps {
  stage?: StageConfig;
  mode: 'stage' | 'review';
  questions: GameQuestion[];
  timerEnabled: boolean;
  initialStreak: number;
  onExitToMap: () => void;
  onQuestionAnswered: (attempt: QuestionAttempt, newStreak: number) => void;
  onFinishSession: (attempts: QuestionAttempt[], totalTimeSec: number, maxStreakReached: number) => void;
}

const QUESTION_TYPE_LABELS: Record<GameQuestion['type'], string> = {
  mcq: 'Trắc nghiệm 4 lựa chọn',
  true_false: 'Trắc nghiệm Đúng / Sai (4 ý)',
  fill_blank: 'Điền kết quả / Lệnh ngắn',
  matching: 'Ghép cặp kiến thức',
};

const BASE_POINTS: Record<GameQuestion['difficulty'], number> = {
  Biết: 100,
  Hiểu: 120,
  'Vận dụng': 150,
};

const QUESTION_TIME_LIMIT = 60;

function normalizeAnswer(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

function getShuffledRightItems(question: MatchingQuestion): { id: string; text: string }[] {
  // Deterministic non-identity permutation based on question id
  const items = question.pairs.map((p) => ({ id: p.id, text: p.right }));
  const seed = question.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const rotated = [...items];
  const shift = (seed % 3) + 1; // 1, 2, or 3 so it never stays identical
  const result = rotated.map((_, i) => rotated[(i + shift) % rotated.length]);
  // Swap two middle elements if needed for extra variety
  if (seed % 2 === 0) {
    const tmp = result[0];
    result[0] = result[2];
    result[2] = tmp;
  }
  return result;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuizArena({
  stage,
  mode,
  questions,
  timerEnabled,
  initialStreak,
  onExitToMap,
  onQuestionAnswered,
  onFinishSession,
}: QuizArenaProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [streak, setStreak] = useState(initialStreak);
  const [maxStreak, setMaxStreak] = useState(initialStreak);
  const [sessionScore, setSessionScore] = useState(0);
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);
  const [totalSessionTime, setTotalSessionTime] = useState(0);

  // Per-question timer
  const [questionSeconds, setQuestionSeconds] = useState(
    timerEnabled ? QUESTION_TIME_LIMIT : 0
  );
  const questionStartTimeRef = useRef<number>(Date.now());

  // Per-question interactive input states
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [tfSelections, setTfSelections] = useState<Record<string, boolean>>({});
  const [fillValue, setFillValue] = useState('');
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({}); // leftId -> rightId
  const [showHint, setShowHint] = useState(false);

  // Grading state for current question
  const [submitted, setSubmitted] = useState(false);
  const [lastAccuracy, setLastAccuracy] = useState<number>(0);
  const [lastPoints, setLastPoints] = useState<number>(0);
  const [timedOut, setTimedOut] = useState(false);

  const currentQuestion = questions[currentIndex];

  const shuffledRight = useMemo(() => {
    if (currentQuestion?.type === 'matching') {
      return getShuffledRightItems(currentQuestion);
    }
    return [];
  }, [currentQuestion]);

  // Reset per-question state when currentIndex changes
  useEffect(() => {
    setSelectedMcq(null);
    setTfSelections({});
    setFillValue('');
    setActiveLeftId(null);
    setMatches({});
    setShowHint(false);
    setSubmitted(false);
    setLastAccuracy(0);
    setLastPoints(0);
    setTimedOut(false);
    setQuestionSeconds(timerEnabled ? QUESTION_TIME_LIMIT : 0);
    questionStartTimeRef.current = Date.now();
  }, [currentIndex, timerEnabled]);

  // Timer tick effect
  useEffect(() => {
    if (paused || submitted) return;

    const interval = window.setInterval(() => {
      setTotalSessionTime((prev) => prev + 1);
      setQuestionSeconds((prev) => {
        if (!timerEnabled) return prev + 1;
        if (prev <= 1) {
          return 0;
        }
        if (prev <= 11) {
          soundEngine.tick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [paused, submitted, timerEnabled]);

  // Auto-submit when countdown hits 0
  useEffect(() => {
    if (timerEnabled && questionSeconds === 0 && !submitted && !paused) {
      setTimedOut(true);
      gradeCurrentQuestion(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionSeconds, timerEnabled, submitted, paused]);

  const getCorrectSummary = (q: GameQuestion): string => {
    if (q.type === 'mcq') {
      const letter = ['A', 'B', 'C', 'D'][q.correctIndex];
      return `${letter}. ${q.options[q.correctIndex]}`;
    }
    if (q.type === 'true_false') {
      return q.statements
        .map((s) => `${s.key}) ${s.isTrue ? 'Đúng' : 'Sai'}`)
        .join(' · ');
    }
    if (q.type === 'fill_blank') {
      return q.displayAnswer;
    }
    return q.pairs.map((p) => `${p.left} → ${p.right}`).join('; ');
  };

  const gradeCurrentQuestion = (isTimeout = false, overrideMcqIndex?: number) => {
    if (submitted || !currentQuestion) return;

    const timeSpentSec = Math.max(
      1,
      Math.round((Date.now() - questionStartTimeRef.current) / 1000)
    );

    let accuracy = 0;

    if (!isTimeout) {
      if (currentQuestion.type === 'mcq') {
        const chosen = overrideMcqIndex !== undefined ? overrideMcqIndex : selectedMcq;
        accuracy = chosen === currentQuestion.correctIndex ? 1 : 0;
      } else if (currentQuestion.type === 'true_false') {
        let correctCount = 0;
        for (const stmt of currentQuestion.statements) {
          if (tfSelections[stmt.key] === stmt.isTrue) {
            correctCount += 1;
          }
        }
        accuracy = correctCount / 4;
      } else if (currentQuestion.type === 'fill_blank') {
        const norm = normalizeAnswer(fillValue);
        const matched = currentQuestion.acceptedAnswers.some(
          (ans) => normalizeAnswer(ans) === norm
        );
        accuracy = matched ? 1 : 0;
      } else if (currentQuestion.type === 'matching') {
        let correctCount = 0;
        for (const pair of currentQuestion.pairs) {
          if (matches[pair.id] === pair.id) {
            correctCount += 1;
          }
        }
        accuracy = correctCount / currentQuestion.pairs.length;
      }
    }

    const isFullyCorrect = accuracy === 1;
    const nextStreak = isFullyCorrect ? streak + 1 : 0;
    const base = BASE_POINTS[currentQuestion.difficulty];
    const speedBonus =
      isFullyCorrect && timerEnabled
        ? Math.min(40, Math.round((questionSeconds / QUESTION_TIME_LIMIT) * 40))
        : 0;
    const streakBonus = isFullyCorrect ? Math.min(80, streak * 20) : 0;
    const hintPenalty = showHint ? 15 : 0;

    const earnedPoints = Math.max(
      0,
      Math.round(base * accuracy) + speedBonus + streakBonus - (accuracy > 0 ? hintPenalty : 0)
    );

    if (isFullyCorrect) {
      soundEngine.correct();
    } else if (accuracy > 0) {
      soundEngine.partial();
    } else {
      soundEngine.wrong();
    }

    const attempt: QuestionAttempt = {
      questionId: currentQuestion.id,
      stageId: currentQuestion.stageId,
      lessonNumber: currentQuestion.lessonNumber,
      lessonTitle: currentQuestion.lessonTitle,
      isFullyCorrect,
      accuracy,
      earnedPoints,
      timeSpentSec,
      prompt: currentQuestion.prompt,
      correctSummary: getCorrectSummary(currentQuestion),
      explanation: currentQuestion.explanation,
    };

    setSubmitted(true);
    setLastAccuracy(accuracy);
    setLastPoints(earnedPoints);
    setStreak(nextStreak);
    setMaxStreak((prev) => Math.max(prev, nextStreak));
    setSessionScore((prev) => prev + earnedPoints);
    setAttempts((prev) => [...prev, attempt]);
    onQuestionAnswered(attempt, nextStreak);
  };

  const handleNext = () => {
    soundEngine.click();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onFinishSession(attempts, totalSessionTime, maxStreak);
    }
  };

  const handleMatchLeftClick = (leftId: string) => {
    if (submitted) return;
    soundEngine.click();
    setActiveLeftId((prev) => (prev === leftId ? null : leftId));
  };

  const handleMatchRightClick = (rightId: string) => {
    if (submitted) return;
    soundEngine.click();
    if (!activeLeftId) return;

    setMatches((prev) => {
      const next = { ...prev };
      // Remove any existing left key mapped to this rightId
      for (const key of Object.keys(next)) {
        if (next[key] === rightId) {
          delete next[key];
        }
      }
      next[activeLeftId] = rightId;
      return next;
    });
    setActiveLeftId(null);
  };

  const canSubmit = (() => {
    if (submitted || !currentQuestion) return false;
    if (currentQuestion.type === 'mcq') return selectedMcq !== null;
    if (currentQuestion.type === 'true_false') {
      return Object.keys(tfSelections).length === 4;
    }
    if (currentQuestion.type === 'fill_blank') {
      return fillValue.trim().length > 0;
    }
    if (currentQuestion.type === 'matching') {
      return Object.keys(matches).length === currentQuestion.pairs.length;
    }
    return false;
  })();

  const companionMood: CompanionMood = !submitted
    ? showHint
      ? 'thinking'
      : 'idle'
    : lastAccuracy === 1
      ? 'happy'
      : 'encourage';

  const companionMessage = !submitted
    ? showHint && currentQuestion.hint
      ? `Gợi ý cho bạn: ${currentQuestion.hint}`
      : `Đọc kỹ đề bài thuộc Bài ${currentQuestion.lessonNumber} (${currentQuestion.difficulty}). Bình tĩnh suy luận nhé!`
    : timedOut
      ? 'Hết giờ mất rồi! Hãy xem kỹ lời giải bên dưới để ghi nhớ chắc chắn kiến thức này nhé.'
      : lastAccuracy === 1
        ? streak >= 3
          ? `Xuất sắc! Bạn đang có chuỗi ${streak} câu đúng liên tiếp và nhận thêm điểm thưởng combo!`
          : 'Chính xác tuyệt đối! Bạn đã nắm rất vững kiến thức phần này.'
        : lastAccuracy > 0
          ? `Gần trọn vẹn rồi (${Math.round(lastAccuracy * 100)}%)! Xem lại các ý chưa khớp ở phần giải thích nhé.`
          : 'Chưa chính xác, đừng nản lòng! Đọc kỹ phần giải thích bên dưới — sai một lần là nhớ mãi!';

  const progressPercent = Math.round(((currentIndex + (submitted ? 1 : 0)) / questions.length) * 100);

  // Pair number map for matching UI
  const leftOrderIndex = (leftId: string): number => {
    if (currentQuestion.type !== 'matching') return 0;
    return currentQuestion.pairs.findIndex((p) => p.id === leftId) + 1;
  };

  const getMatchedLeftNumberForRight = (rightId: string): number | null => {
    const entry = Object.entries(matches).find(([, rId]) => rId === rightId);
    if (!entry) return null;
    return leftOrderIndex(entry[0]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Top Arena HUD */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              onExitToMap();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Bản đồ</span>
          </button>

          <div className="text-sm font-bold text-slate-900">
            {mode === 'review' ? 'Chế độ Ôn Lại Câu Làm Sai' : `${stage?.code}: ${stage?.title}`}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          {/* Question Counter */}
          <div className="font-mono text-slate-700 tabular-nums">
            Câu {currentIndex + 1}/{questions.length}
          </div>

          {/* Combo Streak */}
          <div
            className={`inline-flex items-center gap-1 font-mono tabular-nums ${
              streak >= 2 ? 'text-amber-600' : 'text-slate-500'
            }`}
          >
            <Flame className="h-4 w-4" />
            <span>Chuỗi {streak}</span>
          </div>

          {/* Live Score */}
          <div className="font-mono text-blue-700 tabular-nums">{sessionScore} điểm</div>

          {/* Timer */}
          <div
            className={`inline-flex items-center gap-1 font-mono tabular-nums ${
              timerEnabled && questionSeconds <= 10 && !submitted
                ? 'text-red-600'
                : 'text-slate-700'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{formatTimer(questionSeconds)}</span>
          </div>

          {/* Pause Toggle */}
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setPaused((p) => !p);
            }}
            aria-label={paused ? 'Tiếp tục' : 'Tạm dừng'}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{paused ? 'Tiếp tục' : 'Tạm dừng'}</span>
          </button>
        </div>
      </div>

      {/* Clean Progress Bar */}
      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Paused Overlay */}
      {paused ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-slate-200 bg-white p-10 text-center"
        >
          <h2 className="text-xl font-bold text-slate-900">Đang tạm dừng thử thách</h2>
          <p className="mt-2 text-sm text-slate-600">
            Đồng hồ đã dừng lại. Nhấn Tiếp tục khi bạn sẵn sàng quay lại câu hỏi số {currentIndex + 1}.
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setPaused(false);
            }}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Tiếp tục làm bài</span>
          </button>
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
          >
            {/* Unboxed Question Metadata Line */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5 text-xs text-slate-500">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-blue-700">
                  Bài {currentQuestion.lessonNumber}: {currentQuestion.lessonTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-700">Mức độ: {currentQuestion.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span>{QUESTION_TYPE_LABELS[currentQuestion.type]}</span>
              </div>

              {currentQuestion.hint && !submitted && !showHint && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.click();
                    setShowHint(true);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>Gợi ý (-15đ)</span>
                </button>
              )}
            </div>

            {/* Question Prompt */}
            <h2 className="mt-4 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
              {currentQuestion.prompt}
            </h2>

            {/* Optional Python Code Snippet */}
            {currentQuestion.code && <CodeBlock code={currentQuestion.code} />}

            {/* QUESTION TYPE 1: MCQ */}
            {currentQuestion.type === 'mcq' && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((opt, idx) => {
                  const letter = ['A', 'B', 'C', 'D'][idx];
                  const isSelected = selectedMcq === idx;
                  const isCorrectOpt = idx === currentQuestion.correctIndex;

                  let stateClasses =
                    'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                  if (submitted) {
                    if (isCorrectOpt) {
                      stateClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                    } else if (isSelected && !isCorrectOpt) {
                      stateClasses = 'border-red-500 bg-red-50 text-red-950';
                    } else {
                      stateClasses = 'border-slate-200 bg-slate-50/60 text-slate-400';
                    }
                  } else if (isSelected) {
                    stateClasses = 'border-blue-600 bg-blue-50 text-blue-950 ring-1 ring-blue-600';
                  }

                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.2 }}
                      onClick={() => {
                        if (submitted) return;
                        setSelectedMcq(idx);
                        gradeCurrentQuestion(false, idx);
                      }}
                      className={`flex min-h-[58px] w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition-all ${stateClasses} ${
                        submitted ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                          submitted && isCorrectOpt
                            ? 'bg-emerald-600 text-white'
                            : submitted && isSelected && !isCorrectOpt
                              ? 'bg-red-600 text-white'
                              : isSelected
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="flex-1 leading-relaxed font-medium">{opt}</span>
                      {submitted && isCorrectOpt && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      )}
                      {submitted && isSelected && !isCorrectOpt && (
                        <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* QUESTION TYPE 2: TRUE / FALSE (4 statements) */}
            {currentQuestion.type === 'true_false' && (
              <div className="mt-5 space-y-3">
                {currentQuestion.statements.map((stmt, idx) => {
                  const chosen = tfSelections[stmt.key];
                  const isStmtCorrect = submitted && chosen === stmt.isTrue;
                  const isStmtWrong = submitted && chosen !== stmt.isTrue;

                  return (
                    <motion.div
                      key={stmt.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.2 }}
                      className={`flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${
                        isStmtCorrect
                          ? 'border-emerald-300 bg-emerald-50/70'
                          : isStmtWrong
                            ? 'border-red-300 bg-red-50/70'
                            : 'border-slate-200 bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 text-sm text-slate-800">
                        <span className="font-mono font-bold text-slate-500">{stmt.key})</span>
                        <span className="leading-relaxed">{stmt.text}</span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          disabled={submitted}
                          onClick={() => {
                            soundEngine.click();
                            setTfSelections((prev) => ({ ...prev, [stmt.key]: true }));
                          }}
                          className={`min-h-[40px] min-w-[74px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            chosen === true
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          Đúng
                        </button>
                        <button
                          type="button"
                          disabled={submitted}
                          onClick={() => {
                            soundEngine.click();
                            setTfSelections((prev) => ({ ...prev, [stmt.key]: false }));
                          }}
                          className={`min-h-[40px] min-w-[74px] rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            chosen === false
                              ? 'border-blue-600 bg-blue-600 text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          Sai
                        </button>

                        {submitted && (
                          <span
                            className={`ml-1 inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap ${
                              isStmtCorrect ? 'text-emerald-700' : 'text-red-700'
                            }`}
                          >
                            {isStmtCorrect ? (
                              <>
                                <CheckCircle2 className="h-4 w-4" />
                                <span>Đúng</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="h-4 w-4" />
                                <span>Đáp án: {stmt.isTrue ? 'Đúng' : 'Sai'}</span>
                              </>
                            )}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* QUESTION TYPE 3: FILL IN THE BLANK */}
            {currentQuestion.type === 'fill_blank' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (canSubmit) gradeCurrentQuestion(false);
                }}
                className="mt-5"
              >
                <label htmlFor="fill-answer" className="mb-2 block text-xs font-semibold text-slate-600">
                  Nhập câu trả lời của bạn:
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[220px]">
                    <input
                      id="fill-answer"
                      type="text"
                      disabled={submitted}
                      value={fillValue}
                      onChange={(e) => setFillValue(e.target.value)}
                      placeholder={currentQuestion.placeholder}
                      autoComplete="off"
                      className={`w-full rounded-xl border px-4 py-3 font-mono text-base font-semibold transition-colors focus:outline-none focus:ring-2 ${
                        submitted
                          ? lastAccuracy === 1
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                            : 'border-red-500 bg-red-50 text-red-900'
                          : 'border-slate-300 bg-slate-50 text-slate-900 focus:border-blue-600 focus:bg-white focus:ring-blue-600/20'
                      }`}
                    />
                    {currentQuestion.unit && (
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-sm font-semibold text-slate-500">
                        {currentQuestion.unit}
                      </span>
                    )}
                  </div>

                  {!submitted && (
                    <button
                      type="submit"
                      disabled={!canSubmit}
                      className={`min-h-[48px] rounded-xl px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
                        canSubmit
                          ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                          : 'cursor-not-allowed bg-slate-200 text-slate-500'
                      }`}
                    >
                      Kiểm tra đáp án
                    </button>
                  )}
                </div>

                {submitted && lastAccuracy < 1 && (
                  <div className="mt-3 text-sm font-semibold text-emerald-700">
                    Đáp án đúng: <span className="font-mono">{currentQuestion.displayAnswer}</span>
                  </div>
                )}
              </form>
            )}

            {/* QUESTION TYPE 4: MATCHING PAIRS */}
            {currentQuestion.type === 'matching' && (
              <div className="mt-5">
                <div className="mb-3 flex items-center gap-2 text-xs text-slate-600">
                  <Link2 className="h-4 w-4 text-blue-600" />
                  <span>
                    Bước 1: Chọn một mục ở cột trái · Bước 2: Chọn mô tả tương ứng ở cột phải để ghép cặp.
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {/* Left column */}
                  <div className="space-y-2.5">
                    {currentQuestion.pairs.map((pair, idx) => {
                      const isActive = activeLeftId === pair.id;
                      const matchedRightId = matches[pair.id];
                      const isCorrectMatch = submitted && matchedRightId === pair.id;
                      const isWrongMatch = submitted && matchedRightId !== pair.id;

                      return (
                        <button
                          key={pair.id}
                          type="button"
                          disabled={submitted}
                          onClick={() => handleMatchLeftClick(pair.id)}
                          className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-all ${
                            isCorrectMatch
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                              : isWrongMatch
                                ? 'border-red-500 bg-red-50 text-red-950'
                                : isActive
                                  ? 'border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-600/30'
                                  : matchedRightId
                                    ? 'border-blue-300 bg-blue-50/40 text-slate-900'
                                    : 'border-slate-200 bg-white text-slate-800 hover:border-blue-400'
                          } ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-900 font-mono text-xs font-bold text-white">
                              {idx + 1}
                            </span>
                            <span className="font-mono text-[13px] font-semibold">{pair.left}</span>
                          </div>
                          {matchedRightId && !submitted && (
                            <span className="text-[11px] font-semibold text-blue-700">Đã ghép</span>
                          )}
                          {isCorrectMatch && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                          {isWrongMatch && <XCircle className="h-4 w-4 shrink-0 text-red-600" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Right column (shuffled) */}
                  <div className="space-y-2.5">
                    {shuffledRight.map((item) => {
                      const pairedLeftNum = getMatchedLeftNumberForRight(item.id);
                      const matchedEntry = Object.entries(matches).find(([, rId]) => rId === item.id);
                      const isCorrectPair = submitted && matchedEntry?.[0] === item.id;
                      const isWrongPair = submitted && (!matchedEntry || matchedEntry[0] !== item.id);

                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={submitted || !activeLeftId}
                          onClick={() => handleMatchRightClick(item.id)}
                          className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-all ${
                            isCorrectPair
                              ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                              : isWrongPair
                                ? 'border-red-300 bg-red-50/60 text-slate-800'
                                : activeLeftId
                                  ? 'border-blue-300 bg-white text-slate-800 hover:border-blue-600 hover:bg-blue-50/50 cursor-pointer'
                                  : pairedLeftNum
                                    ? 'border-blue-200 bg-blue-50/30 text-slate-800'
                                    : 'border-slate-200 bg-slate-50/60 text-slate-700'
                          }`}
                        >
                          <span className="leading-snug">{item.text}</span>
                          {pairedLeftNum !== null && (
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold text-white ${
                                submitted
                                  ? isCorrectPair
                                    ? 'bg-emerald-600'
                                    : 'bg-red-600'
                                  : 'bg-blue-600'
                              }`}
                            >
                              {pairedLeftNum}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {submitted && lastAccuracy < 1 && (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs text-emerald-950">
                    <div className="mb-1.5 font-bold">Cặp ghép đúng:</div>
                    <ul className="space-y-1">
                      {currentQuestion.pairs.map((p, i) => (
                        <li key={p.id}>
                          <span className="font-mono font-bold">{i + 1}. {p.left}</span> → {p.right}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Submit button for true_false and matching */}
            {!submitted && (currentQuestion.type === 'true_false' || currentQuestion.type === 'matching') && (
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  disabled={!canSubmit}
                  onClick={() => gradeCurrentQuestion(false)}
                  className={`min-h-[46px] rounded-xl px-6 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                    canSubmit
                      ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                      : 'cursor-not-allowed bg-slate-200 text-slate-500'
                  }`}
                >
                  Kiểm tra đáp án
                </button>
              </div>
            )}

            {/* Instant Answer Reveal & Explanation Panel (Fly In) */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={`mt-6 rounded-xl border p-5 ${
                    lastAccuracy === 1
                      ? 'border-emerald-200 bg-emerald-50/70'
                      : lastAccuracy > 0
                        ? 'border-amber-200 bg-amber-50/70'
                        : 'border-red-200 bg-red-50/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {lastAccuracy === 1 ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          <span className="text-emerald-900">Chính xác!</span>
                        </>
                      ) : lastAccuracy > 0 ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-amber-600" />
                          <span className="text-amber-900">
                            Đúng một phần ({Math.round(lastAccuracy * 100)}%)
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-red-600" />
                          <span className="text-red-900">
                            {timedOut ? 'Hết thời gian' : 'Chưa chính xác'}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="font-mono text-sm font-bold text-blue-700 tabular-nums">
                      +{lastPoints} điểm
                    </div>
                  </div>

                  <div className="mt-3 text-sm leading-relaxed text-slate-800">
                    <span className="font-semibold text-slate-900">Giải thích kiến thức: </span>
                    {currentQuestion.explanation}
                  </div>

                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                    >
                      <span>
                        {currentIndex + 1 < questions.length
                          ? 'Câu tiếp theo'
                          : mode === 'review'
                            ? 'Hoàn tất ôn tập'
                            : 'Hoàn thành chặng'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Companion Live Reaction Strip */}
            <div className="mt-6 border-t border-slate-100 pt-5">
              <CompanionPyBot
                mood={companionMood}
                size="sm"
                label="PyBot · Trợ lý đồng hành"
                message={companionMessage}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
