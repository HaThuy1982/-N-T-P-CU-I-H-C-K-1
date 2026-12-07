import { ArrowRight, BookOpen, Compass, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { CURRICULUM_META, STAGES } from '../data/curriculumData';
import { CompanionPyBot } from './CompanionPyBot';

interface WelcomeScreenProps {
  playerName: string;
  playerClass: string;
  onChangeName: (name: string) => void;
  onChangeClass: (cls: string) => void;
  freeExploreMode: boolean;
  onToggleFreeExplore: (val: boolean) => void;
  timerEnabled: boolean;
  onToggleTimer: (val: boolean) => void;
  hasSavedProgress: boolean;
  completedStagesCount: number;
  onStart: () => void;
}

export function WelcomeScreen({
  playerName,
  playerClass,
  onChangeName,
  onChangeClass,
  freeExploreMode,
  onToggleFreeExplore,
  timerEnabled,
  onToggleTimer,
  hasSavedProgress,
  completedStagesCount,
  onStart,
}: WelcomeScreenProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        {/* Left: Hero Editorial Content */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            {/* Clean unboxed auto-detected curriculum metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
              <span className="font-semibold text-blue-700">{CURRICULUM_META.subject}</span>
              <span aria-hidden="true">·</span>
              <span>{CURRICULUM_META.grade}</span>
              <span aria-hidden="true">·</span>
              <span>{CURRICULUM_META.educationLevel}</span>
              <span aria-hidden="true">·</span>
              <span>{CURRICULUM_META.examScope}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.14]">
              Hành Trình Chinh Phục Kiến Thức Tin Học 10
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Chuyển hoá trọn vẹn đề cương <strong className="font-semibold text-slate-800">{CURRICULUM_META.textbook}</strong> gồm{' '}
              <strong className="font-semibold text-slate-800">{CURRICULUM_META.totalLessons} bài học</strong> (Bài 1, 2, 7 và 16–25) thành cuộc phiêu lưu vượt 5 chặng thử thách cùng trợ lý PyBot. Trả lời đa dạng dạng bài, tích luỹ ngôi sao, thu thập huy hiệu và mở khoá Rương Kho Báu cuối hành trình.
            </p>

            {/* Companion welcome note */}
            <div className="mt-6">
              <CompanionPyBot
                mood="idle"
                size="md"
                label="PyBot · Bạn đồng hành Tin học 10"
                message="Chào nhà thám hiểm! Tớ đã nạp đầy đủ 13 bài học từ đề cương cuối học kì I. Nhập tên của bạn và chọn chế độ chinh phục để cùng mở bản đồ hành trình nhé!"
              />
            </div>

            {/* Player setup inputs */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="player-name" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Tên nhà thám hiểm
                </label>
                <input
                  id="player-name"
                  type="text"
                  value={playerName}
                  onChange={(e) => onChangeName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  maxLength={40}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
              <div>
                <label htmlFor="player-class" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Lớp học
                </label>
                <input
                  id="player-class"
                  type="text"
                  value={playerClass}
                  onChange={(e) => onChangeClass(e.target.value)}
                  placeholder="Ví dụ: 10A1"
                  maxLength={15}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            {/* Interactive Mode Controls */}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <div className="mb-2 text-xs font-semibold text-slate-700">Lộ trình mở khoá chặng</div>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/70 p-1">
                  <button
                    type="button"
                    onClick={() => onToggleFreeExplore(false)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      !freeExploreMode
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Phiêu lưu tuần tự
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFreeExplore(true)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      freeExploreMode
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Ôn tập tự do
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                <div className="mb-2 text-xs font-semibold text-slate-700">Đồng hồ thử thách</div>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/70 p-1">
                  <button
                    type="button"
                    onClick={() => onToggleTimer(true)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      timerEnabled
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Có tính giờ
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleTimer(false)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      !timerEnabled
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Thoải mái
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div className="text-xs text-slate-500">
              40 thử thách · 4 dạng câu hỏi · Chấm điểm & giải thích tức thì
            </div>
            <button
              type="button"
              onClick={onStart}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {hasSavedProgress
                  ? `Tiếp tục hành trình (${completedStagesCount}/5 chặng)`
                  : 'Bắt đầu hành trình'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Right: Auto-detected Curriculum Blueprint & 5-Stage Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#0F172A] p-6 text-slate-100 sm:p-7 lg:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs font-medium text-sky-400">Hồ sơ nhận diện tài liệu</div>
                <h2 className="mt-1 text-lg font-bold text-white">Bản đồ 5 Chặng Kiến Thức</h2>
              </div>
              <Compass className="h-6 w-6 text-sky-400" />
            </div>

            <ol className="mt-5 space-y-3.5">
              {STAGES.map((stage, idx) => (
                <li
                  key={stage.id}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-800/90 bg-slate-900/70 p-3.5"
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold text-white"
                    style={{ backgroundColor: stage.accentColor }}
                  >
                    0{idx + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">{stage.title}</h3>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400">
                        {stage.lessonSummary}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{stage.subtitle}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-800 pt-5 text-center">
            <div className="rounded-xl bg-slate-900/80 px-2 py-2.5">
              <BookOpen className="mx-auto h-4 w-4 text-sky-400" />
              <div className="mt-1.5 font-mono text-base font-bold text-white tabular-nums">13 bài</div>
              <div className="text-[11px] text-slate-400">Bám sát 100%</div>
            </div>
            <div className="rounded-xl bg-slate-900/80 px-2 py-2.5">
              <ShieldCheck className="mx-auto h-4 w-4 text-emerald-400" />
              <div className="mt-1.5 font-mono text-base font-bold text-white tabular-nums">8 huy hiệu</div>
              <div className="text-[11px] text-slate-400">Thành tích</div>
            </div>
            <div className="rounded-xl bg-slate-900/80 px-2 py-2.5">
              <Trophy className="mx-auto h-4 w-4 text-amber-400" />
              <div className="mt-1.5 font-mono text-base font-bold text-white tabular-nums">15 sao</div>
              <div className="text-[11px] text-slate-400">&amp; Kho báu</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
