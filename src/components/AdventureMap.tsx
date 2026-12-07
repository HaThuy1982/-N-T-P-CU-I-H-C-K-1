import {
  Award,
  CheckCircle2,
  Cpu,
  Crown,
  Flame,
  GitBranch,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Star,
  Terminal,
  Trophy,
  Type,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BADGES, STAGES } from '../data/curriculumData';
import { BadgeConfig, StageProgress } from '../types/game';
import { soundEngine } from '../utils/sound';
import { CompanionPyBot } from './CompanionPyBot';

interface AdventureMapProps {
  playerName: string;
  playerClass: string;
  stageProgress: Record<number, StageProgress>;
  unlockedBadgeIds: string[];
  totalScore: number;
  totalStars: number;
  freeExploreMode: boolean;
  onToggleFreeExplore: (val: boolean) => void;
  onStartStage: (stageId: number) => void;
  onOpenTreasure: () => void;
  wrongAttemptsCount: number;
  onStartReviewWrong: () => void;
}

export function BadgeIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: BadgeConfig['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'cpu':
      return <Cpu className={className} />;
    case 'terminal':
      return <Terminal className={className} />;
    case 'git-branch':
      return <GitBranch className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'type':
      return <Type className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'crown':
      return <Crown className={className} />;
  }
}

export function AdventureMap({
  playerName,
  playerClass,
  stageProgress,
  unlockedBadgeIds,
  totalScore,
  totalStars,
  freeExploreMode,
  onToggleFreeExplore,
  onStartStage,
  onOpenTreasure,
  wrongAttemptsCount,
  onStartReviewWrong,
}: AdventureMapProps) {
  const completedCount = STAGES.filter((s) => stageProgress[s.id]?.completed).length;
  const allCompleted = completedCount === STAGES.length;

  const defaultSelectedStage =
    STAGES.find((s) => !stageProgress[s.id]?.completed)?.id ?? STAGES[STAGES.length - 1].id;
  const [selectedStageId, setSelectedStageId] = useState<number>(defaultSelectedStage);

  const isStageUnlocked = (stageId: number): boolean => {
    if (freeExploreMode) return true;
    if (stageId === 1) return true;
    return Boolean(stageProgress[stageId - 1]?.completed);
  };

  const selectedStage = STAGES.find((s) => s.id === selectedStageId) ?? STAGES[0];
  const selectedProgress = stageProgress[selectedStage.id];
  const selectedUnlocked = isStageUnlocked(selectedStage.id);

  const companionCoords = allCompleted
    ? { x: 965, y: 155 }
    : selectedStage.mapPosition;

  const trailPath =
    'M 110 310 C 175 290, 210 175, 280 155 C 350 135, 405 280, 475 295 C 545 310, 595 160, 665 145 C 735 130, 775 265, 830 270 C 890 275, 925 205, 965 155';

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Top Expedition Summary Strip */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-slate-500">
            Nhà thám hiểm: <span className="font-semibold text-slate-800">{playerName || 'Học sinh Lớp 10'}</span>
            {playerClass ? ` · Lớp ${playerClass}` : ''}
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Bản Đồ Hành Trình Tin Học 10
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.click();
              onToggleFreeExplore(!freeExploreMode);
            }}
            className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              freeExploreMode
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {freeExploreMode ? 'Đang bật: Ôn tự do mọi chặng' : 'Chuyển sang: Ôn tự do'}
          </button>

          {wrongAttemptsCount > 0 && (
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                onStartReviewWrong();
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ôn lại {wrongAttemptsCount} câu chưa đúng</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Adventure Map Canvas */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Bản đồ 5 chặng hành trình"
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-3.5 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>
              Tiến độ: <strong className="font-mono text-slate-900 tabular-nums">{completedCount}/5</strong> chặng
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Ngôi sao: <strong className="font-mono text-amber-600 tabular-nums">{totalStars}/15</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Điểm tích luỹ: <strong className="font-mono text-blue-700 tabular-nums">{totalScore}</strong>
            </span>
          </div>
          <div className="text-slate-500">Chọn một trạm trên bản đồ để xem nhiệm vụ và bắt đầu</div>
        </div>

        {/* SVG Winding Expedition Map */}
        <div className="relative overflow-x-auto bg-gradient-to-b from-[#EEF4FB] via-[#F7FAFE] to-[#EEF6F2] p-3 sm:p-5">
          <svg
            viewBox="0 0 1060 410"
            className="mx-auto h-auto min-w-[720px] w-full max-w-[1040px] select-none"
            role="img"
            aria-label="Bản đồ phiêu lưu 5 chặng Tin học 10 và Rương Kho Báu"
          >
            <defs>
              <pattern id="topoGrid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path
                  d="M 44 0 L 0 0 0 44"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            {/* Topographic map backdrop */}
            <rect x="0" y="0" width="1060" height="410" rx="18" fill="url(#topoGrid)" />

            {/* Stylized contour hills */}
            <path
              d="M 0 365 Q 160 285 320 335 T 670 320 T 1060 350 L 1060 410 L 0 410 Z"
              fill="#E2ECE9"
              opacity="0.7"
            />
            <path
              d="M 190 95 Q 290 40 410 90 T 680 75 T 960 95"
              fill="none"
              stroke="#94A3B8"
              strokeOpacity="0.25"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              d="M 60 220 Q 170 180 280 230 T 550 215 T 880 210"
              fill="none"
              stroke="#94A3B8"
              strokeOpacity="0.22"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />

            {/* Compass Rose (subtle cartography watermark) */}
            <g transform="translate(55, 58)" opacity="0.55">
              <circle cx="0" cy="0" r="24" fill="none" stroke="#64748B" strokeWidth="1.2" />
              <path d="M0 -20 L4 -4 L20 0 L4 4 L0 20 L-4 4 L-20 0 L-4 -4 Z" fill="#64748B" opacity="0.28" />
              <text x="0" y="-27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                B
              </text>
            </g>

            {/* Trail Shadow & Base Dashed Track */}
            <path
              d={trailPath}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d={trailPath}
              fill="none"
              stroke="#64748B"
              strokeWidth="3"
              strokeDasharray="9 9"
              strokeLinecap="round"
            />

            {/* Completed Trail Progress Highlight */}
            {completedCount > 0 && (
              <path
                d={trailPath}
                fill="none"
                stroke="#2563EB"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${Math.min(100, completedCount * 20)} 100`}
              />
            )}

            {/* 5 Stage Nodes */}
            {STAGES.map((stage) => {
              const prog = stageProgress[stage.id];
              const unlocked = isStageUnlocked(stage.id);
              const isSelected = selectedStageId === stage.id;
              const completed = Boolean(prog?.completed);
              const stars = prog?.stars ?? 0;

              return (
                <g
                  key={stage.id}
                  transform={`translate(${stage.mapPosition.x}, ${stage.mapPosition.y})`}
                  onClick={() => {
                    soundEngine.click();
                    setSelectedStageId(stage.id);
                  }}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${stage.code}: ${stage.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      soundEngine.click();
                      setSelectedStageId(stage.id);
                    }
                  }}
                >
                  {/* Selection / Active Beacon Ring */}
                  {isSelected && (
                    <circle
                      cx="0"
                      cy="0"
                      r="36"
                      fill="none"
                      stroke={stage.accentColor}
                      strokeWidth="3"
                      opacity="0.45"
                    />
                  )}

                  {/* Main Node Circle */}
                  <circle
                    cx="0"
                    cy="0"
                    r="27"
                    fill={
                      completed
                        ? '#059669'
                        : unlocked
                          ? stage.accentColor
                          : '#94A3B8'
                    }
                    stroke="#FFFFFF"
                    strokeWidth="4"
                  />

                  {/* Stage Number or Check */}
                  <text
                    x="0"
                    y="6"
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="800"
                    fill="#FFFFFF"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {completed ? '✓' : unlocked ? `0${stage.id}` : '🔒'}
                  </text>

                  {/* Stars Row below node */}
                  <g transform="translate(0, 42)">
                    {[1, 2, 3].map((sIdx) => (
                      <text
                        key={sIdx}
                        x={(sIdx - 2) * 16}
                        y="0"
                        textAnchor="middle"
                        fontSize="14"
                        fill={sIdx <= stars ? '#F59E0B' : '#CBD5E1'}
                      >
                        ★
                      </text>
                    ))}
                  </g>

                  {/* Label Card above or below */}
                  <g transform={`translate(0, ${stage.id % 2 === 1 ? 66 : -54})`}>
                    <rect
                      x="-74"
                      y="-18"
                      width="148"
                      height="36"
                      rx="9"
                      fill={isSelected ? '#0F172A' : '#FFFFFF'}
                      stroke={isSelected ? '#0F172A' : '#CBD5E1'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="-3"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill={isSelected ? '#FFFFFF' : '#0F172A'}
                    >
                      {stage.code} · {stage.lessons.map((n) => `B${n}`).join(', ')}
                    </text>
                    <text
                      x="0"
                      y="11"
                      textAnchor="middle"
                      fontSize="10"
                      fill={isSelected ? '#CBD5E1' : '#64748B'}
                    >
                      {completed
                        ? `${prog.accuracy}% đúng`
                        : unlocked
                          ? 'Sẵn sàng thử thách'
                          : 'Chưa mở khoá'}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Final Treasure Sanctuary Node */}
            <g
              transform="translate(965, 155)"
              onClick={() => {
                if (allCompleted) {
                  soundEngine.treasureFanfare();
                  onOpenTreasure();
                } else {
                  soundEngine.click();
                }
              }}
              className={allCompleted ? 'cursor-pointer' : 'cursor-default'}
              role="button"
              tabIndex={0}
              aria-label="Kho báu cuối hành trình"
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && allCompleted) {
                  e.preventDefault();
                  soundEngine.treasureFanfare();
                  onOpenTreasure();
                }
              }}
            >
              {allCompleted && (
                <circle
                  cx="0"
                  cy="0"
                  r="42"
                  fill="#FEF3C7"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                  opacity="0.85"
                />
              )}
              <circle
                cx="0"
                cy="0"
                r="31"
                fill={allCompleted ? '#D97706' : '#334155'}
                stroke="#FFFFFF"
                strokeWidth="4"
              />
              {/* Treasure chest icon in SVG */}
              <rect x="-13" y="-7" width="26" height="17" rx="3" fill={allCompleted ? '#FEF3C7' : '#94A3B8'} />
              <path
                d="M-13 -2 H13"
                stroke={allCompleted ? '#B45309' : '#475569'}
                strokeWidth="2.5"
              />
              <rect
                x="-3"
                y="-5"
                width="6"
                height="7"
                rx="1.5"
                fill={allCompleted ? '#B45309' : '#475569'}
              />

              <g transform="translate(0, 52)">
                <rect
                  x="-64"
                  y="-16"
                  width="128"
                  height="34"
                  rx="8"
                  fill={allCompleted ? '#FEF3C7' : '#FFFFFF'}
                  stroke={allCompleted ? '#F59E0B' : '#CBD5E1'}
                  strokeWidth="1.5"
                />
                <text
                  x="0"
                  y="-1"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={allCompleted ? '#92400E' : '#334155'}
                >
                  Kho Báu Cuối
                </text>
                <text
                  x="0"
                  y="12"
                  textAnchor="middle"
                  fontSize="10"
                  fill={allCompleted ? '#B45309' : '#64748B'}
                >
                  {allCompleted ? 'Nhấn để mở rương!' : `Cần xong 5/5 chặng`}
                </text>
              </g>
            </g>

            {/* Moving PyBot Companion Marker on Map */}
            <g
              transform={`translate(${companionCoords.x - 36}, ${companionCoords.y - 46})`}
              style={{ transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' }}
            >
              <circle cx="14" cy="14" r="15" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
              <rect x="6" y="8" width="16" height="11" rx="3.5" fill="#0F172A" />
              <circle cx="11" cy="13.5" r="1.8" fill="#38BDF8" />
              <circle cx="17" cy="13.5" r="1.8" fill="#38BDF8" />
              <line x1="14" y1="2" x2="14" y2="7" stroke="#2563EB" strokeWidth="2" />
            </g>
          </svg>
        </div>
      </motion.section>

      {/* Bottom 2-Column Workspace: Selected Stage Mission Card + Badges Showcase */}
      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
        {/* Selected Stage Mission Brief */}
        <motion.div
          key={selectedStage.id}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span style={{ color: selectedStage.accentColor }}>{selectedStage.code}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedStage.lessonSummary}</span>
                <span aria-hidden="true">·</span>
                <span>8 thử thách đa dạng</span>
              </div>
              {selectedProgress?.completed && (
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Đã chinh phục ({selectedProgress.accuracy}%)</span>
                </div>
              )}
            </div>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">{selectedStage.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{selectedStage.subtitle}</p>

            <div className="mt-5">
              <CompanionPyBot
                mood={selectedProgress?.completed ? 'happy' : 'idle'}
                size="sm"
                label={`Gợi ý từ PyBot · ${selectedStage.code}`}
                message={selectedStage.companionIntro}
              />
            </div>

            {/* Stage Stats */}
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-sm">
              <div>
                <div className="text-xs text-slate-500">Huy hiệu chặng</div>
                <div className="mt-1 font-semibold text-slate-900">{selectedStage.badgeName}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Số sao đạt được</div>
                <div className="mt-1 flex items-center gap-1">
                  {[1, 2, 3].map((idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx <= (selectedProgress?.stars ?? 0)
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Điểm cao nhất</div>
                <div className="mt-1 font-mono font-bold text-blue-700 tabular-nums">
                  {selectedProgress?.bestScore ?? 0} điểm
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            {allCompleted ? (
              <button
                type="button"
                onClick={() => {
                  soundEngine.treasureFanfare();
                  onOpenTreasure();
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-600 whitespace-nowrap cursor-pointer"
              >
                <Trophy className="h-4 w-4" />
                <span>Mở Kho Báu &amp; Tổng Kết</span>
              </button>
            ) : (
              <span className="text-xs text-slate-500">
                {selectedUnlocked
                  ? 'Đạt ≥ 50% để nhận 1 sao, ≥ 75% nhận 2 sao, ≥ 90% nhận 3 sao.'
                  : `Hoàn thành Chặng ${selectedStage.id - 1} trước hoặc bật chế độ Ôn tự do.`}
              </span>
            )}

            <button
              type="button"
              disabled={!selectedUnlocked}
              onClick={() => {
                soundEngine.click();
                onStartStage(selectedStage.id);
              }}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                selectedUnlocked
                  ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98] cursor-pointer'
                  : 'cursor-not-allowed bg-slate-200 text-slate-500'
              }`}
            >
              {selectedUnlocked ? (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>{selectedProgress?.completed ? 'Chinh phục lại chặng này' : 'Vào thử thách ngay'}</span>
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  <span>Chưa mở khoá</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Badges Collection Showcase */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Bộ Sưu Tập Huy Hiệu</h2>
              <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                {unlockedBadgeIds.length}/{BADGES.length} đã mở
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {BADGES.map((badge) => {
                const earned = unlockedBadgeIds.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`flex items-start gap-2.5 rounded-xl border p-3 transition-colors ${
                      earned
                        ? 'border-amber-200 bg-amber-50/50 text-slate-900'
                        : 'border-slate-200 bg-slate-50/70 text-slate-400'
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
                      <div className="truncate text-xs font-bold leading-snug">{badge.name}</div>
                      <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500">
                        {badge.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
            <Award className="h-4 w-4 shrink-0 text-amber-500" />
            <span>Hoàn thành đủ 5 chặng để mở Rương Kho Báu và nhận báo cáo ôn tập chi tiết.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
