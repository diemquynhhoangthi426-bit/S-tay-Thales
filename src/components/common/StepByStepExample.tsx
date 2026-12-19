import { useState } from 'react';
import { Eye, RotateCcw, ChevronRight, CheckCircle2 } from 'lucide-react';
import { MathFormula } from './MathFormula';

export interface ExampleStep {
  label: string;
  text: string;
  tex?: string;
}

interface StepByStepExampleProps {
  title: string;
  problem: React.ReactNode;
  diagram?: React.ReactNode;
  steps: ExampleStep[];
  conclusion?: string;
}

export function StepByStepExample({
  title,
  problem,
  diagram,
  steps,
  conclusion,
}: StepByStepExampleProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const allShown = visibleCount >= steps.length;

  return (
    <div className="rounded-3xl border-2 border-sky-200/90 bg-white overflow-hidden shadow-[0_10px_30px_-14px_rgba(14,165,233,0.28)]">
      <div className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-white">
        <div>
          <p className="text-xs font-semibold text-sky-100">Ví dụ minh họa</p>
          <h4 className="text-lg font-extrabold tracking-tight">{title}</h4>
        </div>
        <span className="text-xs font-bold text-white/95 bg-white/20 px-3 py-1 rounded-full tabular-nums">
          Đã mở {visibleCount}/{steps.length} bước
        </span>
      </div>

      <div className={`p-5 sm:p-6 grid gap-5 ${diagram ? 'lg:grid-cols-[1.1fr_0.9fr] items-start' : ''}`}>
        <div className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-50/70 border border-sky-200/80 p-4 text-sm sm:text-base leading-relaxed text-slate-900">
            {problem}
          </div>

          <div className="space-y-3">
            {steps.slice(0, visibleCount).map((step, idx) => (
              <div
                key={idx}
                className="animate-page-enter rounded-2xl border border-blue-200/80 bg-gradient-to-r from-sky-50/90 to-blue-50/60 p-4"
              >
                <p className="text-xs font-extrabold text-blue-700">
                  Bước {idx + 1}. {step.label}
                </p>
                <p className="mt-1 text-sm text-slate-800 leading-relaxed">{step.text}</p>
                {step.tex && (
                  <div className="mt-2 rounded-xl bg-white border border-blue-200/70 px-3 py-2 text-slate-900 shadow-sm">
                    <MathFormula tex={step.tex} block />
                  </div>
                )}
              </div>
            ))}

            {allShown && conclusion && (
              <div className="animate-page-enter flex items-start gap-2.5 rounded-2xl border-2 border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 text-sm font-bold text-emerald-950">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{conclusion}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {!allShown ? (
              <button
                type="button"
                onClick={() => setVisibleCount((c) => Math.min(steps.length, c + 1))}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-500/25 hover:from-sky-600 hover:to-blue-700 active:scale-[0.99] transition whitespace-nowrap shrink-0"
              >
                {visibleCount === 0 ? (
                  <>
                    <Eye className="h-4 w-4" />
                    Xem bước đầu tiên
                  </>
                ) : (
                  <>
                    Xem bước tiếp theo
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(0)}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-bold text-sky-800 hover:bg-sky-100 transition whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" />
                Ẩn lời giải để tự thử lại
              </button>
            )}

            {visibleCount > 0 && !allShown && (
              <button
                type="button"
                onClick={() => setVisibleCount(steps.length)}
                className="rounded-xl px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50 transition whitespace-nowrap shrink-0"
              >
                Hiện toàn bộ
              </button>
            )}
          </div>
        </div>

        {diagram && (
          <div className="rounded-2xl border-2 border-sky-100 bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/60 p-3 flex items-center justify-center">
            {diagram}
          </div>
        )}
      </div>
    </div>
  );
}
