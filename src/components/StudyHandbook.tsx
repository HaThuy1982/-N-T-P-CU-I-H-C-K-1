import { ArrowLeft, BookOpen, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { CURRICULUM_META, LESSON_REVIEW_NOTES, STAGES } from '../data/curriculumData';
import { soundEngine } from '../utils/sound';

interface StudyHandbookProps {
  onBackToMap: () => void;
  onJumpToStage: (stageId: number) => void;
}

export function StudyHandbook({ onBackToMap, onJumpToStage }: StudyHandbookProps) {
  const [selectedStageFilter, setSelectedStageFilter] = useState<number | 'all'>('all');

  const visibleStages =
    selectedStageFilter === 'all'
      ? STAGES
      : STAGES.filter((s) => s.id === selectedStageFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-slate-500">
            {CURRICULUM_META.subject} {CURRICULUM_META.grade} · {CURRICULUM_META.textbook}
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Sổ Tay Kiến Thức Trọng Tâm (13 Bài)
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.click();
            onBackToMap();
          }}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay về bản đồ</span>
        </button>
      </div>

      {/* Stage Filter Segmented Control */}
      <div className="mt-5 flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-200/70 p-1.5">
        <button
          type="button"
          onClick={() => {
            soundEngine.click();
            setSelectedStageFilter('all');
          }}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            selectedStageFilter === 'all'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Tất cả 5 chặng (13 bài)
        </button>
        {STAGES.map((stage) => (
          <button
            key={stage.id}
            type="button"
            onClick={() => {
              soundEngine.click();
              setSelectedStageFilter(stage.id);
            }}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              selectedStageFilter === stage.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {stage.code} ({stage.lessons.map((l) => `B${l}`).join(', ')})
          </button>
        ))}
      </div>

      {/* Stage & Lesson Study Cards */}
      <div className="mt-6 space-y-6">
        {visibleStages.map((stage) => (
          <motion.section
            key={stage.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-semibold" style={{ color: stage.accentColor }}>
                  {stage.code} · {stage.lessonSummary}
                </div>
                <h2 className="mt-0.5 text-lg font-bold text-slate-900">{stage.title}</h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.click();
                  onJumpToStage(stage.id);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Luyện chặng này</span>
              </button>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stage.lessons.map((lessonNum) => {
                const note = LESSON_REVIEW_NOTES[lessonNum];
                if (!note) return null;
                return (
                  <div
                    key={lessonNum}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                  >
                    <div className="flex items-start gap-2">
                      <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <h3 className="text-sm font-bold leading-snug text-slate-900">
                        {note.title}
                      </h3>
                    </div>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                      {note.keyTakeaways.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
