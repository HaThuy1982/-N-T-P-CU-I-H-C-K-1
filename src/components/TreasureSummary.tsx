import {
  Award,
  BookOpen,
  CheckCircle2,
  Map,
  RotateCcw,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  BADGES,
  CURRICULUM_META,
  getExplorerTitle,
  LESSON_REVIEW_NOTES,
  STAGES,
} from '../data/curriculumData';
import { QuestionAttempt, StageProgress } from '../types/game';
import { soundEngine } from '../utils/sound';
import { BadgeIcon } from './AdventureMap';
import { CompanionPyBot } from './CompanionPyBot';

interface TreasureSummaryProps {
  playerName: string;
  playerClass: string;
  totalScore: number;
  totalStars: number;
  totalTimeSec: number;
  stageProgress: Record<number, StageProgress>;
  unlockedBadgeIds: string[];
  latestAttemptsByQuestion: Record<string, QuestionAttempt>;
  treasureOpened: boolean;
  onUnlockTreasure: () => void;
  onBackToMap: () => void;
  onReviewWrong: () => void;
  onResetGame: () => void;
}

export function TreasureSummary({
  playerName,
  playerClass,
  totalScore,
  totalStars,
  totalTimeSec,
  stageProgress,
  unlockedBadgeIds,
  latestAttemptsByQuestion,
  treasureOpened,
  onUnlockTreasure,
  onBackToMap,
  onReviewWrong,
  onResetGame,
}: TreasureSummaryProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const allAttempts = Object.values(latestAttemptsByQuestion);
  const fullyCorrectCount = allAttempts.filter((a) => a.isFullyCorrect).length;
  const wrongAttempts = allAttempts.filter((a) => !a.isFullyCorrect);
  const totalAnswered = allAttempts.length;
  const overallAccuracy =
    totalAnswered > 0
      ? Math.round(
          (allAttempts.reduce((sum, a) => sum + a.accuracy, 0) / totalAnswered) * 100
        )
      : 0;

  const explorerRank = getExplorerTitle(overallAccuracy, totalStars);

  // Identify weak lessons needing additional study
  const weakLessonNumbers = Array.from(
    new Set(wrongAttempts.map((a) => a.lessonNumber))
  ).sort((a, b) => a - b);

  const mins = Math.floor(totalTimeSec / 60);
  const secs = totalTimeSec % 60;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Phase 1: Interactive Treasure Chest Gate */}
      {!treasureOpened ? (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-xs sm:p-10"
        >
          <div className="text-xs font-semibold text-amber-700">
            Hoàn tất 5/5 Chặng · {CURRICULUM_META.subject} {CURRICULUM_META.grade}
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Kho Báu Cuối Hành Trình Đã Xuất Hiện
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Chúc mừng <strong className="text-slate-900">{playerName || 'Nhà thám hiểm'}</strong> đã vượt qua toàn bộ 5 chặng kiến thức từ Bài 1 đến Bài 25. Nhấn vào Rương Kho Báu bên dưới để mở khoá danh hiệu và nhận báo cáo tổng kết chi tiết!
          </p>

          {/* Interactive SVG Treasure Chest */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              soundEngine.treasureFanfare();
              onUnlockTreasure();
            }}
            aria-label="Mở Rương Kho Báu"
            className="group mx-auto mt-8 block cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/50 rounded-2xl p-3"
          >
            <svg viewBox="0 0 220 180" className="mx-auto h-44 w-56 drop-shadow-md">
              {/* Soft golden halo */}
              <circle cx="110" cy="95" r="76" fill="#FEF3C7" opacity="0.7" />
              <circle cx="110" cy="95" r="58" fill="#FDE68A" opacity="0.55" />

              {/* Chest Base */}
              <rect
                x="35"
                y="84"
                width="150"
                height="68"
                rx="10"
                fill="#92400E"
                stroke="#451A03"
                strokeWidth="4"
              />
              {/* Chest Lid */}
              <path
                d="M35 84 C35 46, 185 46, 185 84 Z"
                fill="#B45309"
                stroke="#451A03"
                strokeWidth="4"
              />
              {/* Gold Straps */}
              <rect x="56" y="54" width="16" height="98" fill="#F59E0B" stroke="#451A03" strokeWidth="3" />
              <rect x="148" y="54" width="16" height="98" fill="#F59E0B" stroke="#451A03" strokeWidth="3" />
              <rect x="35" y="79" width="150" height="12" fill="#FBBF24" stroke="#451A03" strokeWidth="3" />

              {/* Central Gold Lock */}
              <rect
                x="96"
                y="72"
                width="28"
                height="32"
                rx="6"
                fill="#FDE047"
                stroke="#451A03"
                strokeWidth="3.5"
              />
              <circle cx="110" cy="85" r="4" fill="#451A03" />
              <path d="M108 87 L106 96 H114 L112 87 Z" fill="#451A03" />
            </svg>
            <div className="mt-3 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-amber-500 px-7 py-3 text-sm font-bold text-white shadow-xs transition-colors group-hover:bg-amber-600">
              <Trophy className="h-4 w-4" />
              <span>Mở Rương Kho Báu Ngay</span>
            </div>
          </motion.button>
        </motion.div>
      ) : (
        /* Phase 2: Opened Treasure & Full Final Analytics */
        <div className="space-y-6">
          {/* Victory Certificate Hero */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-amber-200 bg-gradient-to-br from-[#0F172A] via-[#172554] to-[#0F172A] p-6 text-white sm:p-8"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-amber-300">
                  <span>{explorerRank.tier}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {CURRICULUM_META.subject} {CURRICULUM_META.grade}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Kho Báu Đã Mở Khoá</span>
                </div>

                <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Danh hiệu: {explorerRank.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {explorerRank.subtitle}
                </p>

                <div className="mt-4 text-sm text-slate-300">
                  Nhà thám hiểm:{' '}
                  <strong className="font-semibold text-white">
                    {playerName || 'Học sinh Lớp 10'}
                  </strong>
                  {playerClass ? ` · Lớp ${playerClass}` : ''}
                </div>
              </div>

              <div className="flex justify-center lg:col-span-4 lg:justify-end">
                <CompanionPyBot
                  mood="victory"
                  size="lg"
                  label="PyBot chúc mừng!"
                  message="Bạn đã mở khoá Rương Kho Báu Học Giả Python 10! Cùng xem bảng thống kê chi tiết bên dưới nhé."
                />
              </div>
            </div>

            {/* 4 KPI Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-4">
              <div className="rounded-xl bg-white/10 p-4">
                <div className="text-xs text-slate-300">Tổng điểm tích luỹ</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-amber-300 tabular-nums">
                  {totalScore}
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <div className="text-xs text-slate-300">Ngôi sao chinh phục</div>
                <div className="mt-1 flex items-center gap-1.5 font-mono text-2xl font-extrabold text-white tabular-nums">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  <span>{totalStars}/15</span>
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <div className="text-xs text-slate-300">Câu đúng / Cần ôn</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-emerald-300 tabular-nums">
                  {fullyCorrectCount}{' '}
                  <span className="text-base font-semibold text-slate-300">
                    / {wrongAttempts.length} sai
                  </span>
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <div className="text-xs text-slate-300">Độ chính xác · Thời gian</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-sky-300 tabular-nums">
                  {overallAccuracy}%{' '}
                  <span className="text-sm font-medium text-slate-300">
                    ({mins}:{String(secs).padStart(2, '0')})
                  </span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* 2-Column Analytics: Stage Results + Earned Badges */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Stage Breakdown */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <h2 className="text-lg font-bold text-slate-900">Thống Kê Theo 5 Chặng Kiến Thức</h2>
              <div className="mt-4 space-y-3.5">
                {STAGES.map((stage) => {
                  const prog = stageProgress[stage.id];
                  const acc = prog?.accuracy ?? 0;
                  const stars = prog?.stars ?? 0;
                  return (
                    <div
                      key={stage.id}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-slate-900">
                            {stage.code}: {stage.title}
                          </div>
                          <div className="text-xs text-slate-500">{stage.lessonSummary}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3].map((sIdx) => (
                              <Star
                                key={sIdx}
                                className={`h-4 w-4 ${
                                  sIdx <= stars
                                    ? 'fill-amber-400 text-amber-500'
                                    : 'text-slate-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                            {acc}%
                          </span>
                        </div>
                      </div>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${acc}%`,
                            backgroundColor: acc >= 75 ? '#059669' : acc >= 50 ? '#D97706' : '#DC2626',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Unlocked Badges */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Huy Hiệu Đạt Được</h2>
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                  {unlockedBadgeIds.length}/{BADGES.length}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {BADGES.map((badge) => {
                  const earned = unlockedBadgeIds.includes(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`flex items-start gap-2.5 rounded-xl border p-3 ${
                        earned
                          ? 'border-amber-200 bg-amber-50/50 text-slate-900'
                          : 'border-slate-200 bg-slate-50/60 text-slate-400'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          earned ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        <BadgeIcon iconKey={badge.iconKey} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold">{badge.name}</div>
                        <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                          {badge.description}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Personalized Revision Plan: Nội dung cần ôn tập thêm */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Nội Dung Cần Ôn Tập Thêm</h2>
                  <p className="text-xs text-slate-500">
                    Hệ thống tự động tổng hợp các bài học và câu hỏi bạn chưa đạt điểm tối đa
                  </p>
                </div>
              </div>

              {wrongAttempts.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.click();
                    onReviewWrong();
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Luyện lại ngay {wrongAttempts.length} câu chưa đúng</span>
                </button>
              )}
            </div>

            {weakLessonNumbers.length === 0 ? (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <div className="font-bold">Thành tích tuyệt đối! Không có lỗ hổng kiến thức nào.</div>
                  <p className="mt-1 text-emerald-800">
                    Bạn đã trả lời đúng hoàn toàn tất cả các thử thách trong hành trình. Hãy duy trì phong độ này trong bài kiểm tra cuối học kì I nhé!
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-5">
                {/* Key takeaways by weak lesson */}
                <div className="grid gap-4 md:grid-cols-2">
                  {weakLessonNumbers.map((lessonNum) => {
                    const note = LESSON_REVIEW_NOTES[lessonNum];
                    if (!note) return null;
                    return (
                      <div
                        key={lessonNum}
                        className="rounded-xl border border-amber-200 bg-amber-50/40 p-4"
                      >
                        <div className="text-sm font-bold text-slate-900">{note.title}</div>
                        <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700">
                          {note.keyTakeaways.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                {/* Specific missed questions */}
                <div>
                  <h3 className="mb-3 text-sm font-bold text-slate-900">
                    Chi tiết các câu hỏi cần xem lại ({wrongAttempts.length} câu)
                  </h3>
                  <div className="space-y-3">
                    {wrongAttempts.map((item) => (
                      <div
                        key={item.questionId}
                        className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-blue-700">
                            Bài {item.lessonNumber}: {item.lessonTitle}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                            <XCircle className="h-3.5 w-3.5" />
                            <span>Đạt {Math.round(item.accuracy * 100)}%</span>
                          </span>
                        </div>
                        <div className="mt-1.5 font-semibold text-slate-900">{item.prompt}</div>
                        <div className="mt-2 text-xs font-semibold text-emerald-800">
                          Đáp án đúng: {item.correctSummary}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Bottom Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                onBackToMap();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Map className="h-4 w-4" />
              <span>Quay lại bản đồ hành trình</span>
            </button>

            <div className="flex items-center gap-3">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.click();
                    setConfirmReset(true);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Chơi lại từ đầu</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5">
                  <span className="text-xs font-semibold text-red-800">Xoá tiến độ cũ?</span>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.click();
                      setConfirmReset(false);
                      onResetGame();
                    }}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                  >
                    Xác nhận
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    Huỷ
                  </button>
                </div>
              )}

              <div className="hidden items-center gap-1.5 text-xs text-slate-500 sm:flex">
                <Award className="h-4 w-4 text-amber-500" />
                <span>Chúc bạn đạt điểm 10 cuối học kì I!</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
