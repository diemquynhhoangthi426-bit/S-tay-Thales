import { useState } from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
import { OwlTip } from '../common/OwlMascot';

interface WarmupSectionProps {
  selectedPrediction: string | null;
  onSelectPrediction: (id: string) => void;
}

const OPTIONS = [
  {
    id: 'swim',
    title: 'Bơi qua sông kéo dây thước đo trực tiếp',
    feedback:
      'Cách này vừa nguy hiểm vì dòng nước chảy, vừa rất khó căng thẳng dây thước để đo chính xác. Các nhà toán học cổ đại đã nghĩ ra cách an toàn hơn nhiều!',
    tone: 'amber' as const,
  },
  {
    id: 'guess',
    title: 'Ước lượng khoảng cách bằng mắt thường',
    feedback:
      'Ước lượng bằng mắt thường có thể sai lệch rất lớn. Khi thiết kế cầu hay đo đạc địa hình, chúng ta cần một phương pháp tính toán chính xác bằng hình học.',
    tone: 'amber' as const,
  },
  {
    id: 'triangle',
    title: 'Dựng tam giác, kẻ đường thẳng song song và dùng tỉ số các đoạn thẳng',
    feedback:
      'Dự đoán rất xuất sắc! Nhờ dựng các đoạn thẳng song song và tính tỉ số trên bờ đất bằng phẳng, chúng ta có thể suy ra chính xác khoảng cách bên kia sông mà không cần lội nước. Đó chính là sức mạnh của Định lí Thalès!',
    tone: 'emerald' as const,
  },
  {
    id: 'photo',
    title: 'Chụp ảnh rồi đo trực tiếp trên màn hình điện thoại',
    feedback:
      'Đo trên ảnh chụp sẽ phụ thuộc vào tỉ lệ thu nhỏ — mà muốn biết tỉ lệ thu nhỏ thì lại cần chính tư duy tỉ số và hình học tương tự đấy! Hãy cùng khám phá bài học ngay nhé.',
    tone: 'blue' as const,
  },
];

export function WarmupSection({ selectedPrediction, onSelectPrediction }: WarmupSectionProps) {
  const [showHintLines, setShowHintLines] = useState(true);
  const activeOption = OPTIONS.find((o) => o.id === selectedPrediction);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-600">Mục 1 · Khởi động</p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Làm sao để đo khoảng cách qua hai bờ sông?
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          Trên một khúc sông rộng, có một cái cây ở bờ bên kia (điểm <strong>A</strong>) và hai cột mốc ở bờ bên này. Chúng ta không thể căng thước qua mặt nước, nhưng vẫn cần tìm đúng khoảng cách cần đo.
        </p>
      </div>

      {/* Animated River Illustration Card */}
      <div className="rounded-2xl border border-sky-200/80 bg-white p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-sky-800 inline-flex items-center gap-1.5">
            <Compass className="h-4 w-4" />
            Tình huống thực tế bên bờ sông
          </p>
          <button
            type="button"
            onClick={() => setShowHintLines((v) => !v)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition whitespace-nowrap shrink-0"
          >
            {showHintLines ? 'Ẩn đường ngắm gợi ý' : 'Hiện đường ngắm gợi ý'}
          </button>
        </div>

        <div className="rounded-xl overflow-hidden border border-sky-100 bg-sky-50/40">
          <svg
            viewBox="0 0 680 300"
            className="w-full block"
            role="img"
            aria-label="Hình minh họa dòng sông, cây cối ở hai bờ và tam giác đo khoảng cách"
          >
            {/* Far bank grass */}
            <rect x="0" y="0" width="680" height="118" fill="#DCFCE7" />
            {/* River water */}
            <path
              d="M0 112 Q170 96 340 114 T680 110 L680 198 Q510 214 340 196 T0 202 Z"
              fill="#7DD3FC"
            />
            {/* Water shimmer waves */}
            <path d="M55 142 Q90 134 125 142" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M240 162 Q285 154 330 162" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M445 140 Q485 132 525 140" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M540 176 Q580 168 620 176" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" fill="none" />

            {/* Near bank grass */}
            <path d="M0 202 Q170 194 340 196 T680 198 L680 300 L0 300 Z" fill="#BBF7D0" />

            {/* Bank soil edges */}
            <path d="M0 112 Q170 96 340 114 T680 110" stroke="#86EFAC" strokeWidth="6" fill="none" />
            <path d="M0 202 Q170 194 340 196 T680 198" stroke="#4ADE80" strokeWidth="6" fill="none" />

            {/* Label "Dòng sông" */}
            <text x="115" y="168" fontSize="15" fontWeight="700" fill="#0369A1" opacity="0.85">
              Dòng sông
            </text>

            {/* Decorative trees on far bank */}
            {[
              { x: 96, y: 74, s: 1 },
              { x: 145, y: 60, s: 0.85 },
              { x: 545, y: 66, s: 1.05 },
              { x: 605, y: 78, s: 0.8 },
            ].map((tree, idx) => (
              <g key={idx} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}>
                <rect x="-4" y="10" width="8" height="18" rx="2" fill="#92400E" />
                <circle cx="0" cy="4" r="18" fill="#16A34A" />
                <circle cx="-6" cy="-2" r="10" fill="#22C55E" />
              </g>
            ))}

            {/* Key landmark tree at A (far bank) */}
            <g transform="translate(340, 48)">
              <rect x="-5" y="12" width="10" height="22" rx="2" fill="#78350F" />
              <circle cx="0" cy="3" r="21" fill="#15803D" />
              <circle cx="-7" cy="-3" r="11" fill="#22C55E" />
            </g>

            {/* Helper geometric sightlines */}
            {showHintLines && (
              <>
                <line x1="340" y1="74" x2="210" y2="262" stroke="#1D4ED8" strokeWidth="2.8" strokeDasharray="7 5" />
                <line x1="340" y1="74" x2="495" y2="262" stroke="#1D4ED8" strokeWidth="2.8" strokeDasharray="7 5" />
                {/* Parallel lines MN (on near shoreline) and BC (inland) */}
                <line x1="252" y1="201" x2="444" y2="201" stroke="#059669" strokeWidth="3.2" />
                <line x1="210" y1="262" x2="495" y2="262" stroke="#059669" strokeWidth="3.2" />
                {/* Parallel chevrons */}
                <path d="M342 196 L349 201 L342 206" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M342 257 L349 262 L342 267" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <text x="352" y="218" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
                  MN ∥ BC
                </text>
              </>
            )}

            {/* Question mark across the river */}
            <g transform="translate(278, 140)">
              <rect x="-18" y="-15" width="36" height="30" rx="15" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
              <text x="0" y="6" textAnchor="middle" fontSize="17" fontWeight="800" fill="#854D0E">
                ?
              </text>
            </g>

            {/* Points A, M, N, B, C */}
            {[
              { x: 340, y: 74, l: 'A (bờ xa)', dx: 48, dy: -2, c: '#1E293B' },
              { x: 252, y: 201, l: 'M', dx: -16, dy: 4, c: '#059669' },
              { x: 444, y: 201, l: 'N', dx: 18, dy: 4, c: '#059669' },
              { x: 210, y: 262, l: 'B', dx: -16, dy: 6, c: '#7C3AED' },
              { x: 495, y: 262, l: 'C', dx: 16, dy: 6, c: '#7C3AED' },
            ].map((p) => (
              <g key={p.l}>
                <circle cx={p.x} cy={p.y} r="6.5" fill={p.c} stroke="#FFFFFF" strokeWidth="2.5" />
                <text
                  x={p.x + p.dx}
                  y={p.y + p.dy}
                  textAnchor="middle"
                  fontSize="13.5"
                  fontWeight="800"
                  fill="#0F172A"
                >
                  {p.l}
                </text>
              </g>
            ))}

            {/* Small wooden stakes label */}
            <text x="352" y="286" textAnchor="middle" fontSize="12" fontWeight="600" fill="#166534">
              Bờ bên này (đo được trực tiếp bằng thước)
            </text>
          </svg>
        </div>
      </div>

      {/* Guiding Question */}
      <div className="rounded-2xl border border-violet-200/80 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-violet-700">Câu hỏi gợi mở</p>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900">
            “Làm thế nào để tính được một khoảng cách mà chúng ta không thể trực tiếp đo bằng thước?”
          </h3>
          <p className="text-sm text-slate-600">Hãy chọn phương án em dự đoán nhé (chọn đáp án nào cũng giúp em khám phá bài học):</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {OPTIONS.map((opt) => {
            const isSelected = selectedPrediction === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectPrediction(opt.id)}
                className={`text-left rounded-xl border p-4 transition flex items-start gap-3 ${
                  isSelected
                    ? opt.id === 'triangle'
                      ? 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200/60'
                      : 'border-blue-400 bg-sky-50 ring-2 ring-blue-200/60'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-white hover:border-blue-300'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                    isSelected
                      ? opt.id === 'triangle'
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  ✓
                </span>
                <span className="text-sm font-semibold text-slate-800 leading-snug">{opt.title}</span>
              </button>
            );
          })}
        </div>

        {activeOption && (
          <div className="animate-page-enter pt-2">
            <OwlTip
              mood={activeOption.id === 'triangle' ? 'happy' : 'hint'}
              tone={activeOption.tone}
              title={
                activeOption.id === 'triangle'
                  ? 'Tuyệt vời! Em đã đi đúng hướng rồi!'
                  : 'Ý tưởng rất thú vị! Hãy nghe Cú gợi ý nhé:'
              }
            >
              <p>{activeOption.feedback}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Em đã hoàn thành mục Khởi động — bấm “Tiếp theo” để vào Bài 1 nhé!
              </p>
            </OwlTip>
          </div>
        )}
      </div>
    </div>
  );
}
