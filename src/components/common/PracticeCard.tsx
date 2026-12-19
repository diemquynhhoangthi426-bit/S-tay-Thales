import { useState } from 'react';
import { Lightbulb, CheckCircle2, AlertCircle, RotateCcw, BookOpen } from 'lucide-react';
import { MathFormula } from './MathFormula';

export interface HintItem {
  level: 1 | 2 | 3;
  title: string;
  content: string;
  tex?: string;
}

interface PracticeCardProps {
  badge?: string;
  title: string;
  prompt: React.ReactNode;
  diagram?: React.ReactNode;
  hints: [HintItem, HintItem, HintItem];
  fullSolution?: React.ReactNode;
  completed?: boolean;
  children: React.ReactNode;
  feedback?: {
    type: 'correct' | 'incorrect' | 'invalid';
    message: string;
    detail?: string;
  } | null;
  hasAttempted: boolean;
  onCheck: () => void;
  onReset: () => void;
  checkLabel?: string;
}

export function PracticeCard({
  badge = 'Bài luyện tập',
  title,
  prompt,
  diagram,
  hints,
  fullSolution,
  completed = false,
  children,
  feedback,
  hasAttempted,
  onCheck,
  onReset,
  checkLabel = 'Kiểm tra đáp án',
}: PracticeCardProps) {
  const [unlockedHint, setUnlockedHint] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const handleNextHint = () => {
    setUnlockedHint((h) => Math.min(3, h + 1));
  };

  const handleReset = () => {
    setShowSolution(false);
    setUnlockedHint(0);
    onReset();
  };

  return (
    <div className="rounded-3xl border-2 border-violet-200/90 bg-white overflow-hidden shadow-[0_10px_30px_-14px_rgba(124,58,237,0.26)]">
      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-500 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-white">
        <div>
          <p className="text-xs font-semibold text-violet-100">{badge}</p>
          <h4 className="text-lg font-extrabold tracking-tight">{title}</h4>
        </div>
        {completed && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-400/25 border border-emerald-200/60 text-white px-3 py-1 rounded-full">
            <CheckCircle2 className="h-4 w-4 text-emerald-200" />
            Đã hoàn thành
          </span>
        )}
      </div>

      <div className={`p-5 sm:p-6 grid gap-5 ${diagram ? 'lg:grid-cols-[1.15fr_0.85fr] items-start' : ''}`}>
        <div className="space-y-4">
          <div className="text-sm sm:text-base leading-relaxed text-slate-800">{prompt}</div>

          <div>{children}</div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCheck}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-500/25 hover:from-violet-700 hover:to-fuchsia-700 active:scale-[0.99] transition whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="h-4 w-4" />
              {checkLabel}
            </button>

            <button
              type="button"
              onClick={handleNextHint}
              disabled={unlockedHint >= 3}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-amber-300 bg-gradient-to-r from-amber-100 to-yellow-100 px-3.5 py-2.5 text-sm font-bold text-amber-950 hover:from-amber-200 hover:to-yellow-200 disabled:opacity-50 disabled:cursor-not-allowed transition whitespace-nowrap shrink-0"
            >
              <Lightbulb className="h-4 w-4 text-amber-600" />
              {unlockedHint === 0
                ? 'Gợi ý 1'
                : unlockedHint < 3
                ? `Gợi ý ${unlockedHint + 1}`
                : 'Đã mở hết gợi ý'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại
            </button>

            {hasAttempted && fullSolution && (
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2.5 text-sm font-bold text-blue-700 hover:bg-sky-100 transition whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-4 w-4" />
                {showSolution ? 'Ẩn lời giải' : 'Xem lời giải đầy đủ'}
              </button>
            )}
          </div>

          {/* Feedback banner */}
          {feedback && (
            <div
              role="status"
              className={`animate-page-enter flex items-start gap-3 rounded-2xl border-2 p-4 text-sm ${
                feedback.type === 'correct'
                  ? 'border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-950'
                  : feedback.type === 'invalid'
                  ? 'border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-950'
                  : 'border-rose-300 bg-gradient-to-r from-rose-50 to-pink-50 text-rose-950'
              }`}
            >
              {feedback.type === 'correct' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle
                  className={`h-5 w-5 shrink-0 mt-0.5 ${
                    feedback.type === 'invalid' ? 'text-amber-600' : 'text-rose-600'
                  }`}
                />
              )}
              <div className="space-y-1">
                <p className="font-bold">{feedback.message}</p>
                {feedback.detail && <p className="leading-relaxed opacity-95">{feedback.detail}</p>}
              </div>
            </div>
          )}

          {/* 3-level progressive hints */}
          {unlockedHint > 0 && (
            <div className="space-y-2.5 pt-1">
              {hints.slice(0, unlockedHint).map((hint) => (
                <div
                  key={hint.level}
                  className="animate-page-enter rounded-2xl border-2 border-amber-200 bg-gradient-to-r from-amber-50 via-yellow-50/90 to-orange-50/60 p-3.5 text-sm text-amber-950"
                >
                  <p className="text-xs font-extrabold text-amber-800">
                    Gợi ý cấp {hint.level}: {hint.title}
                  </p>
                  <p className="mt-1 leading-relaxed">{hint.content}</p>
                  {hint.tex && (
                    <div className="mt-2 rounded-xl bg-white border border-amber-200 px-3 py-1.5 shadow-sm">
                      <MathFormula tex={hint.tex} block />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Full solution unlocked after attempt */}
          {showSolution && fullSolution && (
            <div className="animate-page-enter rounded-2xl border-2 border-sky-200 bg-gradient-to-r from-sky-50 to-indigo-50/70 p-4 text-sm text-slate-800 space-y-2">
              <p className="text-xs font-extrabold text-blue-700">Lời giải chi tiết</p>
              {fullSolution}
            </div>
          )}
        </div>

        {diagram && (
          <div className="rounded-2xl border-2 border-violet-100 bg-gradient-to-br from-violet-50/70 via-white to-sky-50/60 p-3 flex items-center justify-center">
            {diagram}
          </div>
        )}
      </div>
    </div>
  );
}
