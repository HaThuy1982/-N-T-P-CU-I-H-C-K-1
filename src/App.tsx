import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AdventureMap } from './components/AdventureMap';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { QuizArena } from './components/QuizArena';
import { StageClearModal } from './components/StageClearModal';
import { StudyHandbook } from './components/StudyHandbook';
import { TreasureSummary } from './components/TreasureSummary';
import { WelcomeScreen } from './components/WelcomeScreen';
import { getQuestionsByStage, QUESTIONS, STAGES } from './data/curriculumData';
import { GameQuestion, QuestionAttempt, StageProgress } from './types/game';
import { soundEngine } from './utils/sound';

type AppView = 'welcome' | 'map' | 'playing' | 'review_wrong' | 'handbook' | 'treasure';

interface PersistedState {
  playerName: string;
  playerClass: string;
  freeExploreMode: boolean;
  timerEnabled: boolean;
  stageProgress: Record<number, StageProgress>;
  unlockedBadgeIds: string[];
  latestAttemptsByQuestion: Record<string, QuestionAttempt>;
  totalTimeSec: number;
  treasureOpened: boolean;
}

const STORAGE_KEY = 'tinhoc10_adventure_progress_v1';

const DEFAULT_PERSISTED: PersistedState = {
  playerName: '',
  playerClass: '10A1',
  freeExploreMode: false,
  timerEnabled: true,
  stageProgress: {},
  unlockedBadgeIds: [],
  latestAttemptsByQuestion: {},
  totalTimeSec: 0,
  treasureOpened: false,
};

function loadPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED,
      ...parsed,
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

interface StageClearData {
  stageId: number;
  score: number;
  accuracyPercent: number;
  starsEarned: 0 | 1 | 2 | 3;
  correctCount: number;
  totalCount: number;
  timeSpentSec: number;
  newlyUnlockedBadgeIds: string[];
}

export default function App() {
  const [saved, setSaved] = useState<PersistedState>(() => loadPersistedState());
  const [view, setView] = useState<AppView>('welcome');
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [quizSessionKey, setQuizSessionKey] = useState<number>(1);
  const [muted, setMuted] = useState<boolean>(false);
  const [confettiState, setConfettiState] = useState<{ key: number; intensity: 'normal' | 'grand' }>({
    key: 0,
    intensity: 'normal',
  });
  const [stageClearData, setStageClearData] = useState<StageClearData | null>(null);
  const [reviewNotice, setReviewNotice] = useState<string | null>(null);
  const [globalStreak, setGlobalStreak] = useState<number>(0);

  // Persist to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // ignore storage quota errors
    }
  }, [saved]);

  // Auto-hide transient toast notice
  useEffect(() => {
    if (!reviewNotice) return;
    const timer = window.setTimeout(() => setReviewNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [reviewNotice]);

  const completedStagesCount = useMemo(
    () => STAGES.filter((s) => saved.stageProgress[s.id]?.completed).length,
    [saved.stageProgress]
  );

  const allStagesCompleted = completedStagesCount === STAGES.length;

  const totalStars = useMemo(
    () =>
      STAGES.reduce((sum, s) => sum + (saved.stageProgress[s.id]?.stars ?? 0), 0),
    [saved.stageProgress]
  );

  const totalScore = useMemo(
    () =>
      STAGES.reduce((sum, s) => sum + (saved.stageProgress[s.id]?.bestScore ?? 0), 0),
    [saved.stageProgress]
  );

  const wrongQuestions: GameQuestion[] = useMemo(() => {
    const wrongIds = new Set(
      Object.values(saved.latestAttemptsByQuestion)
        .filter((a) => !a.isFullyCorrect)
        .map((a) => a.questionId)
    );
    return QUESTIONS.filter((q) => wrongIds.has(q.id));
  }, [saved.latestAttemptsByQuestion]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next) {
      soundEngine.click();
    }
  };

  const triggerConfetti = (intensity: 'normal' | 'grand' = 'normal') => {
    setConfettiState((prev) => ({ key: prev.key + 1, intensity }));
  };

  const startStage = (stageId: number) => {
    setActiveStageId(stageId);
    setStageClearData(null);
    setQuizSessionKey((k) => k + 1);
    setView('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startReviewWrong = () => {
    if (wrongQuestions.length === 0) {
      setReviewNotice('Bạn không còn câu hỏi nào làm sai để ôn lại!');
      return;
    }
    setStageClearData(null);
    setQuizSessionKey((k) => k + 1);
    setView('review_wrong');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuestionAnswered = (attempt: QuestionAttempt, newStreak: number) => {
    setGlobalStreak(newStreak);
    setSaved((prev) => {
      const nextBadges = [...prev.unlockedBadgeIds];
      if (newStreak >= 5 && !nextBadges.includes('badge_streak')) {
        nextBadges.push('badge_streak');
      }
      return {
        ...prev,
        unlockedBadgeIds: nextBadges,
        latestAttemptsByQuestion: {
          ...prev.latestAttemptsByQuestion,
          [attempt.questionId]: attempt,
        },
      };
    });
  };

  const handleFinishStage = (
    attempts: QuestionAttempt[],
    sessionTimeSec: number,
    maxStreakReached: number
  ) => {
    const stage = STAGES.find((s) => s.id === activeStageId);
    if (!stage) return;

    const totalCount = attempts.length;
    const avgAccuracy =
      totalCount > 0
        ? attempts.reduce((sum, a) => sum + a.accuracy, 0) / totalCount
        : 0;
    const accuracyPercent = Math.round(avgAccuracy * 100);
    const correctCount = attempts.filter((a) => a.isFullyCorrect).length;
    const stageScore = attempts.reduce((sum, a) => sum + a.earnedPoints, 0);

    const starsEarned: 0 | 1 | 2 | 3 =
      accuracyPercent >= 90 ? 3 : accuracyPercent >= 75 ? 2 : accuracyPercent >= 50 ? 1 : 0;

    const newlyUnlocked: string[] = [];
    setSaved((prev) => {
      const existingProg = prev.stageProgress[stage.id];
      const nextProgress: StageProgress = {
        completed: true,
        stars: Math.max(existingProg?.stars ?? 0, starsEarned) as 0 | 1 | 2 | 3,
        bestScore: Math.max(existingProg?.bestScore ?? 0, stageScore),
        accuracy: Math.max(existingProg?.accuracy ?? 0, accuracyPercent),
        correctCount: Math.max(existingProg?.correctCount ?? 0, correctCount),
        totalCount,
      };

      const nextBadges = new Set(prev.unlockedBadgeIds);
      if (!nextBadges.has(stage.badgeId)) {
        nextBadges.add(stage.badgeId);
        newlyUnlocked.push(stage.badgeId);
      }
      if (maxStreakReached >= 5 && !nextBadges.has('badge_streak')) {
        nextBadges.add('badge_streak');
        newlyUnlocked.push('badge_streak');
      }
      if (accuracyPercent >= 85 && sessionTimeSec <= 180 && !nextBadges.has('badge_speed')) {
        nextBadges.add('badge_speed');
        newlyUnlocked.push('badge_speed');
      }

      return {
        ...prev,
        stageProgress: {
          ...prev.stageProgress,
          [stage.id]: nextProgress,
        },
        unlockedBadgeIds: Array.from(nextBadges),
        totalTimeSec: prev.totalTimeSec + sessionTimeSec,
      };
    });

    soundEngine.stageClear();
    triggerConfetti(starsEarned === 3 ? 'grand' : 'normal');

    setStageClearData({
      stageId: stage.id,
      score: stageScore,
      accuracyPercent,
      starsEarned,
      correctCount,
      totalCount,
      timeSpentSec: sessionTimeSec,
      newlyUnlockedBadgeIds: newlyUnlocked,
    });
  };

  const handleFinishReviewWrong = (attempts: QuestionAttempt[], sessionTimeSec: number) => {
    const fixedCount = attempts.filter((a) => a.isFullyCorrect).length;
    setSaved((prev) => ({
      ...prev,
      totalTimeSec: prev.totalTimeSec + sessionTimeSec,
    }));
    soundEngine.stageClear();
    triggerConfetti('normal');
    setReviewNotice(
      `Hoàn tất lượt ôn tập! Bạn đã khắc phục trọn vẹn ${fixedCount}/${attempts.length} câu hỏi.`
    );
    setView(allStagesCompleted ? 'treasure' : 'map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlockTreasure = () => {
    setSaved((prev) => {
      const nextBadges = prev.unlockedBadgeIds.includes('badge_treasure')
        ? prev.unlockedBadgeIds
        : [...prev.unlockedBadgeIds, 'badge_treasure'];
      return {
        ...prev,
        treasureOpened: true,
        unlockedBadgeIds: nextBadges,
      };
    });
    triggerConfetti('grand');
  };

  const handleResetGame = () => {
    setSaved({
      ...DEFAULT_PERSISTED,
      playerName: saved.playerName,
      playerClass: saved.playerClass,
    });
    setGlobalStreak(0);
    setStageClearData(null);
    setView('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeStage = STAGES.find((s) => s.id === activeStageId) ?? STAGES[0];
  const stageQuestions = useMemo(() => getQuestionsByStage(activeStageId), [activeStageId]);

  const handleNavTreasure = () => {
    soundEngine.click();
    if (allStagesCompleted) {
      setView('treasure');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setView('map');
      setReviewNotice(
        `Hãy hoàn thành đủ 5/5 chặng (hiện tại ${completedStagesCount}/5) để mở Kho Báu Cuối Hành Trình!`
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-slate-900 flex flex-col">
      {/* Global Confetti Layer */}
      <ConfettiCanvas burstKey={confettiState.key} intensity={confettiState.intensity} />

      {/* Clean 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setView('welcome');
            }}
            className="font-display text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer hover:text-blue-700 transition-colors sm:text-lg"
          >
            Chinh Phục Tin 10
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                setView('welcome');
              }}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-slate-900 ${
                view === 'welcome' ? 'font-semibold text-blue-700' : ''
              }`}
            >
              Giới thiệu
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                setView('map');
              }}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-slate-900 ${
                view === 'map' || view === 'playing' ? 'font-semibold text-blue-700' : ''
              }`}
            >
              Bản đồ 5 chặng
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                setView('handbook');
              }}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-slate-900 ${
                view === 'handbook' ? 'font-semibold text-blue-700' : ''
              }`}
            >
              Sổ tay 13 bài
            </button>
            <button
              type="button"
              onClick={handleNavTreasure}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-slate-900 ${
                view === 'treasure' ? 'font-semibold text-amber-700' : ''
              }`}
            >
              Kho báu
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action (Sound Toggle) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {muted ? (
                <>
                  <VolumeX className="h-4 w-4 text-slate-500" />
                  <span>Âm thanh: Tắt</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-blue-600" />
                  <span>Âm thanh: Bật</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Compact Mobile Nav Row (keeps total mobile sticky height well under 15% cap) */}
        <nav
          aria-label="Điều hướng di động"
          className="flex items-center justify-around border-t border-slate-100 px-2 py-1.5 text-xs font-medium text-slate-600 md:hidden"
        >
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setView('welcome');
            }}
            className={`px-2 py-1 whitespace-nowrap ${view === 'welcome' ? 'font-bold text-blue-700' : ''}`}
          >
            Giới thiệu
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setView('map');
            }}
            className={`px-2 py-1 whitespace-nowrap ${
              view === 'map' || view === 'playing' ? 'font-bold text-blue-700' : ''
            }`}
          >
            Bản đồ
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              setView('handbook');
            }}
            className={`px-2 py-1 whitespace-nowrap ${view === 'handbook' ? 'font-bold text-blue-700' : ''}`}
          >
            Sổ tay
          </button>
          <button
            type="button"
            onClick={handleNavTreasure}
            className={`px-2 py-1 whitespace-nowrap ${view === 'treasure' ? 'font-bold text-amber-700' : ''}`}
          >
            Kho báu
          </button>
        </nav>
      </header>

      {/* Non-intrusive inline toast banner */}
      {reviewNotice && (
        <div className="mx-auto mt-4 w-full max-w-4xl px-4">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-semibold text-blue-900">
            <span>{reviewNotice}</span>
            <button
              type="button"
              onClick={() => setReviewNotice(null)}
              className="text-blue-700 hover:underline cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex-1">
        {view === 'welcome' && (
          <WelcomeScreen
            playerName={saved.playerName}
            playerClass={saved.playerClass}
            onChangeName={(name) => setSaved((prev) => ({ ...prev, playerName: name }))}
            onChangeClass={(cls) => setSaved((prev) => ({ ...prev, playerClass: cls }))}
            freeExploreMode={saved.freeExploreMode}
            onToggleFreeExplore={(val) =>
              setSaved((prev) => ({ ...prev, freeExploreMode: val }))
            }
            timerEnabled={saved.timerEnabled}
            onToggleTimer={(val) => setSaved((prev) => ({ ...prev, timerEnabled: val }))}
            hasSavedProgress={completedStagesCount > 0}
            completedStagesCount={completedStagesCount}
            onStart={() => {
              soundEngine.click();
              setView('map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'map' && (
          <AdventureMap
            playerName={saved.playerName}
            playerClass={saved.playerClass}
            stageProgress={saved.stageProgress}
            unlockedBadgeIds={saved.unlockedBadgeIds}
            totalScore={totalScore}
            totalStars={totalStars}
            freeExploreMode={saved.freeExploreMode}
            onToggleFreeExplore={(val) =>
              setSaved((prev) => ({ ...prev, freeExploreMode: val }))
            }
            onStartStage={startStage}
            onOpenTreasure={() => {
              setView('treasure');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            wrongAttemptsCount={wrongQuestions.length}
            onStartReviewWrong={startReviewWrong}
          />
        )}

        {view === 'playing' && (
          <QuizArena
            key={`stage-${activeStageId}-${quizSessionKey}`}
            stage={activeStage}
            mode="stage"
            questions={stageQuestions}
            timerEnabled={saved.timerEnabled}
            initialStreak={globalStreak}
            onExitToMap={() => setView('map')}
            onQuestionAnswered={handleQuestionAnswered}
            onFinishSession={handleFinishStage}
          />
        )}

        {view === 'review_wrong' && (
          <QuizArena
            key={`review-${quizSessionKey}`}
            mode="review"
            questions={wrongQuestions}
            timerEnabled={false}
            initialStreak={globalStreak}
            onExitToMap={() => setView('map')}
            onQuestionAnswered={handleQuestionAnswered}
            onFinishSession={(attempts, sec) => handleFinishReviewWrong(attempts, sec)}
          />
        )}

        {view === 'handbook' && (
          <StudyHandbook
            onBackToMap={() => setView('map')}
            onJumpToStage={(stageId) => {
              setSaved((prev) => ({ ...prev, freeExploreMode: true }));
              startStage(stageId);
            }}
          />
        )}

        {view === 'treasure' && (
          <TreasureSummary
            playerName={saved.playerName}
            playerClass={saved.playerClass}
            totalScore={totalScore}
            totalStars={totalStars}
            totalTimeSec={saved.totalTimeSec}
            stageProgress={saved.stageProgress}
            unlockedBadgeIds={saved.unlockedBadgeIds}
            latestAttemptsByQuestion={saved.latestAttemptsByQuestion}
            treasureOpened={saved.treasureOpened}
            onUnlockTreasure={handleUnlockTreasure}
            onBackToMap={() => {
              setView('map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onReviewWrong={startReviewWrong}
            onResetGame={handleResetGame}
          />
        )}
      </main>

      {/* Stage Clear Celebration Modal */}
      {stageClearData && (
        <StageClearModal
          stage={STAGES.find((s) => s.id === stageClearData.stageId) ?? STAGES[0]}
          score={stageClearData.score}
          accuracyPercent={stageClearData.accuracyPercent}
          starsEarned={stageClearData.starsEarned}
          correctCount={stageClearData.correctCount}
          totalCount={stageClearData.totalCount}
          timeSpentSec={stageClearData.timeSpentSec}
          newlyUnlockedBadgeIds={stageClearData.newlyUnlockedBadgeIds}
          allStagesCompleted={allStagesCompleted}
          hasNextStage={stageClearData.stageId < STAGES.length}
          onRetryStage={() => startStage(stageClearData.stageId)}
          onNextStage={() => startStage(stageClearData.stageId + 1)}
          onBackToMap={() => {
            setStageClearData(null);
            setView('map');
          }}
          onOpenTreasure={() => {
            setStageClearData(null);
            setView('treasure');
          }}
        />
      )}

      {/* Quiet Editorial Footer */}
      <footer className="mt-8 border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:px-6">
          <div>
            Ôn tập cuối học kì I · Tin học 10 – Kết nối tri thức (Bài 1, 2, 7, 16–25)
          </div>
          <div>Tiến độ học tập được tự động lưu trên trình duyệt của bạn</div>
        </div>
      </footer>
    </div>
  );
}
