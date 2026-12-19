import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Send,
  ArrowRight,
} from 'lucide-react';
import { QUIZ_QUESTIONS, QuizOption } from '../../data/quizQuestions';
import { QuizAttempt, QuizAttemptQuestionResult } from '../../types';
import { shuffleArray, formatDecimalVN } from '../../utils/math';
import { MathFormula } from '../common/MathFormula';
import { StaticTriangleDiagram } from '../geometry/StaticTriangleDiagram';
import { fireCelebrationConfetti } from '../../utils/celebration';

interface QuizSectionProps {
  draftAnswers: Record<string, string>;
  quizAttempt: QuizAttempt | null;
  onUpdateDraft: (answers: Record<string, string>) => void;
  onSubmitAttempt: (attempt: QuizAttempt) => void;
  onClearAttemptForRetry: () => void;
  onGoToSummary: () => void;
}

interface ShuffledItem {
  questionIndex: number; // reference into QUIZ_QUESTIONS
  options: QuizOption[];
}

function buildInitialDeck(shuffle: boolean): ShuffledItem[] {
  const base = QUIZ_QUESTIONS.map((q, idx) => ({
    questionIndex: idx,
    options: shuffle ? shuffleArray(q.options) : q.options,
  }));
  return shuffle ? shuffleArray(base) : base;
}

export function QuizSection({
  draftAnswers,
  quizAttempt,
  onUpdateDraft,
  onSubmitAttempt,
  onClearAttemptForRetry,
  onGoToSummary,
}: QuizSectionProps) {
  const [deck, setDeck] = useState<ShuffledItem[]>(() => buildInitialDeck(false));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [submitWarning, setSubmitWarning] = useState<string | null>(null);

  const isReviewMode = quizAttempt !== null;
  const answeredCount = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => Boolean(draftAnswers[q.id])).length,
    [draftAnswers]
  );

  const activeItem = deck[currentIdx];
  const activeQuestion = QUIZ_QUESTIONS[activeItem.questionIndex];
  const selectedForActive = draftAnswers[activeQuestion.id] || '';

  const handleSelectOption = (optionId: string) => {
    if (isReviewMode) return;
    setSubmitWarning(null);
    onUpdateDraft({
      ...draftAnswers,
      [activeQuestion.id]: optionId,
    });
  };

  const handleSubmit = () => {
    const unansweredIndexes: number[] = [];
    deck.forEach((item, displayPos) => {
      const q = QUIZ_QUESTIONS[item.questionIndex];
      if (!draftAnswers[q.id]) {
        unansweredIndexes.push(displayPos + 1);
      }
    });

    if (unansweredIndexes.length > 0) {
      setSubmitWarning(
        `Em còn ${unansweredIndexes.length} câu chưa trả lời (câu ${unansweredIndexes.join(', ')}). Hãy hoàn thành tất cả các câu trước khi nộp bài nhé!`
      );
      return;
    }

    const results: QuizAttemptQuestionResult[] = QUIZ_QUESTIONS.map((q) => {
      const chosen = draftAnswers[q.id];
      return {
        questionId: q.id,
        topic: q.topic,
        level: q.level,
        selectedOptionId: chosen,
        correctOptionId: q.correctOptionId,
        isCorrect: chosen === q.correctOptionId,
      };
    });

    const correctCount = results.filter((r) => r.isCorrect).length;
    const score = Number((correctCount * 1.25).toFixed(2));
    const attempt: QuizAttempt = {
      score,
      correctCount,
      totalQuestions: QUIZ_QUESTIONS.length,
      submittedAt: new Date().toISOString(),
      results,
    };
    setSubmitWarning(null);
    onSubmitAttempt(attempt);
    if (score >= 6.25) {
      fireCelebrationConfetti('big');
    } else {
      fireCelebrationConfetti('small');
    }
  };

  const handleRetry = () => {
    setDeck(buildInitialDeck(true));
    setCurrentIdx(0);
    setSubmitWarning(null);
    onClearAttemptForRetry();
  };

  // Post-submission review screen
  if (isReviewMode) {
    const wrongCount = quizAttempt.totalQuestions - quizAttempt.correctCount;
    const remark =
      quizAttempt.score >= 8.75
        ? 'Xuất sắc! Em đã làm chủ hoàn toàn kiến thức Định lí Thalès!'
        : quizAttempt.score >= 6.25
        ? 'Rất tốt! Em nắm vững kiến thức trọng tâm, chỉ cần ôn thêm vài chi tiết nhỏ.'
        : quizAttempt.score >= 5
        ? 'Khá tốt! Em hãy xem kỹ lời giải bên dưới để củng cố thêm nhé.'
        : 'Đừng nản nhé! Em hãy xem lại từng câu và ôn tập các bài học trước rồi thử làm lại.';

    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-blue-600">Mục 7 · Kết quả kiểm tra củng cố</p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Kết quả bài kiểm tra của em
          </h2>
        </div>

        {/* Score summary card */}
        <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm space-y-5">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-sky-50 border border-sky-200/80 p-4 text-center">
              <p className="text-xs font-semibold text-sky-700">Tổng điểm</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-blue-700 tabular-nums">
                {formatDecimalVN(quizAttempt.score, 2)} / 10
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200/80 p-4 text-center">
              <p className="text-xs font-semibold text-emerald-700">Số câu đúng</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-emerald-700 tabular-nums">
                {quizAttempt.correctCount}
              </p>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-200/80 p-4 text-center">
              <p className="text-xs font-semibold text-rose-700">Số câu sai</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-rose-700 tabular-nums">
                {wrongCount}
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base font-semibold text-slate-800 text-center">{remark}</p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGoToSummary}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition"
            >
              Xem tổng kết & thẻ thành tích
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại bài kiểm tra (xáo trộn đề)
            </button>
          </div>
        </div>

        {/* Detailed explanations for every question */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Giải thích chi tiết từng câu</h3>
          {QUIZ_QUESTIONS.map((q, idx) => {
            const res = quizAttempt.results.find((r) => r.questionId === q.id);
            const isCorrect = res?.isCorrect ?? false;
            const userOpt = q.options.find((o) => o.id === res?.selectedOptionId);
            const rightOpt = q.options.find((o) => o.id === q.correctOptionId);

            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-5 bg-white space-y-3 ${
                  isCorrect ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-slate-500">
                    Câu {idx + 1} · {q.levelLabel} · {q.topicLabel}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> Đúng (+1,25đ)
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" /> Sai (0đ)
                      </>
                    )}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-900">{q.prompt}</p>

                <div className="grid sm:grid-cols-2 gap-2.5 text-sm">
                  <div className={`rounded-xl p-3 border ${isCorrect ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'}`}>
                    <span className="text-xs font-semibold block text-slate-600">Em đã chọn:</span>
                    <span className="font-semibold text-slate-900">{userOpt?.text || '—'}</span>
                  </div>
                  {!isCorrect && (
                    <div className="rounded-xl p-3 border bg-emerald-50/70 border-emerald-200">
                      <span className="text-xs font-semibold block text-emerald-700">Đáp án đúng:</span>
                      <span className="font-semibold text-emerald-950">{rightOpt?.text}</span>
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-sky-50/70 border border-sky-200/70 p-3.5 text-sm text-slate-800 space-y-1">
                  <p className="text-xs font-bold text-blue-700">Giải thích:</p>
                  <p>{q.explanation}</p>
                  {q.explanationTex && <MathFormula tex={q.explanationTex} block />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active quiz taking mode (NO hints, NO answers shown)
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-blue-600">Mục 7 · Kiểm tra củng cố</p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Bài kiểm tra cuối bài (8 câu · 10 điểm)
          </h2>
          <p className="text-sm text-slate-600">
            Mỗi câu trả lời đúng được 1,25 điểm. Trong quá trình làm bài không hiển thị gợi ý hay đáp án.
          </p>
        </div>
        <span className="font-mono text-sm font-bold text-blue-700 tabular-nums">
          Đã trả lời {answeredCount}/{QUIZ_QUESTIONS.length} câu
        </span>
      </div>

      {/* Question number navigator */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {deck.map((item, displayIdx) => {
            const q = QUIZ_QUESTIONS[item.questionIndex];
            const isAnswered = Boolean(draftAnswers[q.id]);
            const isCurrent = displayIdx === currentIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(displayIdx)}
                className={`h-10 w-10 rounded-xl font-mono text-sm font-bold border transition ${
                  isCurrent
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : isAnswered
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {displayIdx + 1}
              </button>
            );
          })}
          <span className="ml-auto text-xs text-slate-500 hidden sm:inline">
            Xanh lá: Đã chọn · Xanh dương: Đang xem
          </span>
        </div>
      </div>

      {/* Current Question Card */}
      <div className="rounded-3xl border-2 border-rose-200/90 bg-white overflow-hidden shadow-[0_12px_34px_-16px_rgba(244,63,94,0.28)]">
        <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-white">
          <span>
            Câu {currentIdx + 1} / {QUIZ_QUESTIONS.length}
          </span>
          <span className="bg-white/20 px-3 py-1 rounded-full">
            {activeQuestion.levelLabel} · {activeQuestion.topicLabel}
          </span>
        </div>
        <div className="p-5 sm:p-7 space-y-5">

        <div className={`grid gap-6 ${activeQuestion.diagramProps ? 'lg:grid-cols-[1.15fr_0.85fr] items-start' : ''}`}>
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
              {activeQuestion.prompt}
            </h3>

            <div className="space-y-2.5">
              {activeItem.options.map((opt, optIdx) => {
                const letter = ['A', 'B', 'C', 'D'][optIdx] || String(optIdx + 1);
                const isSelected = selectedForActive === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full text-left rounded-xl border p-4 transition flex items-center gap-3.5 ${
                      isSelected
                        ? 'border-blue-500 bg-sky-50 ring-2 ring-blue-100 text-blue-950'
                        : 'border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-300 text-slate-800'
                    }`}
                  >
                    <span
                      className={`h-8 w-8 rounded-lg font-bold text-sm shrink-0 flex items-center justify-center border ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base font-medium">
                      {opt.tex ? <MathFormula tex={opt.tex} /> : opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeQuestion.diagramProps && (
            <div className="rounded-xl border border-slate-200/70 bg-slate-50/60 p-3">
              <StaticTriangleDiagram {...activeQuestion.diagramProps} />
            </div>
          )}
        </div>

        {submitWarning && (
          <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="font-medium">{submitWarning}</p>
          </div>
        )}

        {/* Quiz footer controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition"
          >
            <ChevronLeft className="h-4 w-4" />
            Câu trước
          </button>

          <div className="flex items-center gap-2.5">
            {currentIdx < deck.length - 1 && (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(deck.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
              >
                Câu tiếp theo
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 transition"
            >
              <Send className="h-4 w-4" />
              Nộp bài
            </button>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
