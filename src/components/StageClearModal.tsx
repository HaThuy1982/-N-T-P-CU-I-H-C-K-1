import { ArrowRight, Award, Map, RotateCcw, Star, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { BADGES } from '../data/curriculumData';
import { StageConfig } from '../types/game';
import { soundEngine } from '../utils/sound';
import { BadgeIcon } from './AdventureMap';
import { CompanionPyBot } from './CompanionPyBot';

interface StageClearModalProps {
  stage: StageConfig;
  score: number;
  accuracyPercent: number;
  starsEarned: 0 | 1 | 2 | 3;
  correctCount: number;
  totalCount: number;
  timeSpentSec: number;
  newlyUnlockedBadgeIds: string[];
  allStagesCompleted: boolean;
  hasNextStage: boolean;
  onRetryStage: () => void;
  onNextStage: () => void;
  onBackToMap: () => void;
  onOpenTreasure: () => void;
}

export function StageClearModal({
  stage,
  score,
  accuracyPercent,
  starsEarned,
  correctCount,
  totalCount,
  timeSpentSec,
  newlyUnlockedBadgeIds,
  allStagesCompleted,
  hasNextStage,
  onRetryStage,
  onNextStage,
  onBackToMap,
  onOpenTreasure,
}: StageClearModalProps) {
  const newBadges = BADGES.filter((b) => newlyUnlockedBadgeIds.includes(b.id));
  const mins = Math.floor(timeSpentSec / 60);
  const secs = timeSpentSec % 60;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
      >
        <div className="text-center">
          <div className="text-xs font-semibold text-blue-700">
            Hoàn thành {stage.code} · {stage.lessonSummary}
          </div>
          <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {stage.title}
          </h2>

          {/* Animated Stars Row */}
          <div className="mt-5 flex items-center justify-center gap-3">
            {[1, 2, 3].map((idx) => {
              const lit = idx <= starsEarned;
              return (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, rotate: -25 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.12 * idx, type: 'spring', stiffness: 260, damping: 16 }}
                >
                  <Star
                    className={`h-11 w-11 ${
                      lit ? 'fill-amber-400 text-amber-500' : 'text-slate-200'
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
          <div className="mt-2 text-xs font-semibold text-slate-500">
            Đạt {starsEarned}/3 ngôi sao ở chặng này
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-center">
          <div>
            <div className="text-xs text-slate-500">Điểm chặng</div>
            <div className="mt-1 font-mono text-xl font-bold text-blue-700 tabular-nums">
              {score}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Độ chính xác</div>
            <div className="mt-1 font-mono text-xl font-bold text-emerald-700 tabular-nums">
              {accuracyPercent}%
            </div>
            <div className="text-[11px] text-slate-500 tabular-nums">
              ({correctCount}/{totalCount} trọn vẹn)
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Thời gian</div>
            <div className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
              {mins}:{String(secs).padStart(2, '0')}
            </div>
          </div>
        </div>

        {/* Newly Unlocked Badges */}
        {newBadges.length > 0 && (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-amber-900">
              <Award className="h-4 w-4 text-amber-600" />
              <span>Huy hiệu mới mở khoá</span>
            </div>
            <div className="space-y-2">
              {newBadges.map((b) => (
                <div key={b.id} className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white">
                    <BadgeIcon iconKey={b.iconKey} className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{b.name}</div>
                    <div className="text-xs text-slate-600">{b.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Companion Feedback */}
        <div className="mt-5">
          <CompanionPyBot
            mood={starsEarned >= 2 ? 'victory' : 'encourage'}
            size="sm"
            message={
              allStagesCompleted
                ? 'Tuyệt vời! Bạn đã vượt qua trọn vẹn cả 5 chặng! Rương Kho Báu Cuối Hành Trình đang chờ bạn mở khoá!'
                : starsEarned === 3
                  ? 'Đỉnh cao! 3 sao trọn vẹn ở chặng này. Tiến thẳng tới chặng tiếp theo thôi nào!'
                  : starsEarned >= 1
                    ? 'Chúc mừng bạn đã vượt qua chặng! Bạn có thể tiến tiếp hoặc chinh phục lại để đạt tối đa 3 sao.'
                    : 'Bạn đã hoàn thành chặng này! Hãy thử chinh phục lại để nâng cao độ chính xác và rinh sao vàng nhé.'
            }
          />
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                onBackToMap();
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <Map className="h-4 w-4" />
              <span>Về bản đồ</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                onRetryStage();
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Làm lại</span>
            </button>
          </div>

          {allStagesCompleted ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.treasureFanfare();
                onOpenTreasure();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 whitespace-nowrap cursor-pointer"
            >
              <Trophy className="h-4 w-4" />
              <span>Mở Kho Báu Cuối</span>
            </button>
          ) : hasNextStage ? (
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                onNextStage();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 whitespace-nowrap cursor-pointer"
            >
              <span>Chặng tiếp theo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
