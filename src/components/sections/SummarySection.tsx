import {
  Award,
  CheckCircle2,
  AlertCircle,
  Printer,
  RotateCcw,
  BookOpen,
} from 'lucide-react';
import { AppProgressState, SectionId, SECTIONS } from '../../types';
import { formatDecimalVN } from '../../utils/math';
import { OwlMascot } from '../common/OwlMascot';

interface SummarySectionProps {
  state: AppProgressState;
  progressPercent: number;
  onReviewLessons: () => void;
  onRetryQuiz: () => void;
  onJumpToSection: (id: SectionId) => void;
}

const TOPIC_NAMES: Record<string, string> = {
  ratio: 'Tỉ số của hai đoạn thẳng',
  proportional: 'Đoạn thẳng tỉ lệ',
  thales: 'Định lí Thalès thuận trong tam giác',
  converse: 'Định lí Thalès đảo',
  applications: 'Vận dụng thực tế định lí Thalès',
};

export function SummarySection({
  state,
  progressPercent,
  onReviewLessons,
  onRetryQuiz,
  onJumpToSection,
}: SummarySectionProps) {
  const attempt = state.quizAttempt;
  const isFullyComplete = progressPercent === 100 && attempt !== null;

  // Analyze mastered vs needs-review topics from actual quiz attempt
  const masteredTopics: string[] = [];
  const reviewTopics: string[] = [];
  if (attempt) {
    const map: Record<string, { right: number; total: number }> = {};
    attempt.results.forEach((r) => {
      if (!map[r.topic]) map[r.topic] = { right: 0, total: 0 };
      map[r.topic].total += 1;
      if (r.isCorrect) map[r.topic].right += 1;
    });
    Object.entries(map).forEach(([topic, stat]) => {
      const label = TOPIC_NAMES[topic] || topic;
      if (stat.right === stat.total) masteredTopics.push(label);
      else reviewTopics.push(`${label} (${stat.right}/${stat.total} câu đúng)`);
    });
  }

  const remainingSections = SECTIONS.filter(
    (s) => s.id !== 'summary' && state.sectionStatus[s.id] !== 'completed'
  );

  const personalizedComment = !attempt
    ? 'Em chưa nộp bài kiểm tra củng cố. Hãy hoàn thành bài kiểm tra để nhận điểm tổng kết và mở khóa trọn vẹn thẻ thành tích 100% nhé!'
    : attempt.score >= 8.75
    ? 'Xuất sắc! Em có tư duy hình học vững vàng, hiểu sâu cả định lí Thalès thuận, đảo và vận dụng rất tốt vào thực tế.'
    : attempt.score >= 6.25
    ? 'Rất đáng khen! Em đã nắm được nền tảng của bài học. Chỉ cần rà soát thêm những nội dung cần ôn tập để đạt điểm tuyệt đối.'
    : 'Em đã nỗ lực hoàn thành hành trình học tập! Hãy xem lại các mục cần ôn tập và làm lại bài kiểm tra để nâng cao điểm số nhé.';

  return (
    <div className="space-y-6">
      <div className="space-y-1 no-print">
        <p className="text-xs font-semibold text-blue-600">Mục 8 · Tổng kết bài học</p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Tổng kết hành trình học tập
        </h2>
      </div>

      {/* Printable Certificate & Report Surface */}
      <div className="print-surface rounded-3xl border-2 border-amber-200/90 bg-white overflow-hidden shadow-[0_18px_45px_-20px_rgba(245,158,11,0.3)]">
        <div className="h-2.5 w-full rainbow-ribbon" />
        <div className="p-6 sm:p-8 space-y-6">
        {/* Achievement Banner */}
        <div
          className={`rounded-2xl border-2 p-6 flex flex-col sm:flex-row items-center gap-5 ${
            isFullyComplete
              ? 'border-amber-300 bg-gradient-to-r from-amber-100 via-pink-50 to-sky-100 shadow-sm'
              : 'border-sky-300 bg-gradient-to-r from-sky-100 via-indigo-50 to-violet-100'
          }`}
        >
          <OwlMascot mood={isFullyComplete ? 'celebrate' : 'welcome'} size={92} />
          <div className="text-center sm:text-left space-y-1.5 flex-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-900 bg-amber-300/60 px-3 py-1 rounded-full">
              <Award className="h-4 w-4 text-amber-800" />
              <span>Thẻ thành tích · MathBook 8</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              {isFullyComplete
                ? 'Chúc mừng! Em đã hoàn thành hành trình khám phá định lí Thalès.'
                : 'Em đang trên hành trình khám phá định lí Thalès!'}
            </h3>
            <p className="text-sm font-medium text-slate-700">
              Bài 15: Định lí Thalès trong tam giác · Toán 8 (Kết nối tri thức với cuộc sống)
            </p>
          </div>
        </div>

        {/* Student Metadata Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <p className="text-xs text-slate-500 font-medium">Họ và tên học sinh</p>
            <p className="mt-1 text-base font-bold text-slate-900 truncate">
              {state.profile.name || 'Chưa nhập tên'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <p className="text-xs text-slate-500 font-medium">Lớp</p>
            <p className="mt-1 text-base font-bold text-slate-900">
              {state.profile.className || '—'}
            </p>
          </div>
          <div className="rounded-xl border border-blue-200/80 bg-sky-50/70 p-4">
            <p className="text-xs text-blue-700 font-medium">Kết quả kiểm tra</p>
            <p className="mt-1 font-mono text-lg font-extrabold text-blue-800 tabular-nums">
              {attempt ? `${formatDecimalVN(attempt.score, 2)} / 10 điểm` : 'Chưa nộp bài'}
            </p>
            {attempt && (
              <p className="text-xs text-slate-600 tabular-nums">
                Đúng {attempt.correctCount}/{attempt.totalQuestions} câu
              </p>
            )}
          </div>
          <div className="rounded-xl border border-violet-200/80 bg-violet-50/70 p-4">
            <p className="text-xs text-violet-700 font-medium">Tiến độ hoàn thành</p>
            <p className="mt-1 font-mono text-lg font-extrabold text-violet-800 tabular-nums">
              {progressPercent}%
            </p>
            <div className="mt-1.5 h-2 rounded-full bg-white/80 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  progressPercent === 100 ? 'bg-emerald-500' : 'bg-violet-600'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Personalized comment */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-1">
          <p className="text-xs font-bold text-slate-700">Nhận xét kết quả học tập</p>
          <p className="text-sm leading-relaxed text-slate-800">{personalizedComment}</p>
        </div>

        {/* Remaining sections notice if < 100% */}
        {remainingSections.length > 0 && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/75 p-4 space-y-2 no-print">
            <p className="text-xs font-bold text-amber-900">
              Để đạt 100% tiến độ, em cần hoàn thành thêm:
            </p>
            <div className="flex flex-wrap gap-2">
              {remainingSections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onJumpToSection(sec.id)}
                  className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition"
                >
                  {sec.order}. {sec.shortTitle}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Mastered vs Needs Review breakdown */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
              <span>Những kiến thức em đã nắm vững</span>
            </div>
            {masteredTopics.length > 0 ? (
              <ul className="space-y-1.5 text-sm text-emerald-950">
                {masteredTopics.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-emerald-800/80 italic">
                {attempt
                  ? 'Hãy ôn tập thêm và làm lại bài kiểm tra để ghi nhận các chủ đề đạt tuyệt đối nhé!'
                  : 'Hoàn thành bài kiểm tra củng cố để hệ thống phân tích mức độ nắm vững kiến thức.'}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-bold text-rose-900">
              <AlertCircle className="h-4.5 w-4.5 text-rose-600" />
              <span>Những nội dung cần ôn tập thêm</span>
            </div>
            {reviewTopics.length > 0 ? (
              <ul className="space-y-1.5 text-sm text-rose-950">
                {reviewTopics.map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-rose-800/80 italic">
                {attempt
                  ? 'Không có nội dung nào sai — em làm quá đỉnh!'
                  : 'Chưa có dữ liệu bài kiểm tra để đề xuất nội dung ôn tập.'}
              </p>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 no-print">
          <button
            type="button"
            onClick={onReviewLessons}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
          >
            <BookOpen className="h-4 w-4 text-blue-600" />
            Ôn tập lại kiến thức
          </button>

          <button
            type="button"
            onClick={onRetryQuiz}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-violet-700 transition"
          >
            <RotateCcw className="h-4 w-4" />
            Làm lại bài kiểm tra
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition"
          >
            <Printer className="h-4 w-4" />
            In kết quả / Lưu PDF
          </button>
        </div>

        {attempt && (
          <p className="text-center text-[11px] text-slate-400">
            Thời gian nộp bài: {new Date(attempt.submittedAt).toLocaleString('vi-VN')}
          </p>
        )}
        </div>
      </div>
    </div>
  );
}
