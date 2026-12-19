import { useState } from 'react';
import { Bookmark, ArrowUp, ArrowDown, GripVertical, CheckCircle2 } from 'lucide-react';
import { MathFormula } from '../common/MathFormula';
import { ThalesDynamicSVG } from '../geometry/ThalesDynamicSVG';
import { StaticTriangleDiagram } from '../geometry/StaticTriangleDiagram';
import { StepByStepExample } from '../common/StepByStepExample';
import { PracticeCard } from '../common/PracticeCard';
import { OwlTip } from '../common/OwlMascot';
import { isMathAnswerCorrect } from '../../utils/math';
import { fireCelebrationConfetti } from '../../utils/celebration';

interface Lesson3ThalesProps {
  practiceCompleted: Record<string, boolean>;
  onMarkPracticeDone: (key: string) => void;
}

const PROOF_STEPS_CORRECT = [
  { id: 'cond', text: 'Xét tam giác ABC có M thuộc AB, N thuộc AC và MN ∥ BC.' },
  { id: 'ratio', text: 'Áp dụng định lí Thalès, ta có: AM/MB = AN/NC.' },
  { id: 'sub', text: 'Thay số: 4/6 = 8/NC.' },
  { id: 'calc', text: 'Suy ra NC = (6 · 8) / 4 = 12 (cm).' },
  { id: 'done', text: 'Kết luận: Vậy độ dài đoạn thẳng NC là 12 cm.' },
];

export function Lesson3Thales({ practiceCompleted, onMarkPracticeDone }: Lesson3ThalesProps) {
  const [exploredPositions, setExploredPositions] = useState<Set<number>>(new Set());
  const [discoveryChoice, setDiscoveryChoice] = useState<string | null>(null);

  // Practice 1: NC = 12 cm
  const [ncAnswer, setNcAnswer] = useState('');
  const [hasAttempted1, setHasAttempted1] = useState(false);
  const [feedback1, setFeedback1] = useState<{
    type: 'correct' | 'incorrect' | 'invalid';
    message: string;
    detail?: string;
  } | null>(null);

  // Practice 2: Reorder proof steps
  const [order, setOrder] = useState<string[]>(['ratio', 'done', 'cond', 'calc', 'sub']);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [hasAttempted2, setHasAttempted2] = useState(false);
  const [feedback2, setFeedback2] = useState<{
    type: 'correct' | 'incorrect' | 'invalid';
    message: string;
    detail?: string;
  } | null>(null);

  const handleExplore = (tVal: number) => {
    const bucket = Math.round(tVal * 10);
    setExploredPositions((prev) => {
      if (prev.has(bucket)) return prev;
      const next = new Set(prev);
      next.add(bucket);
      return next;
    });
  };

  const checkPractice1 = () => {
    setHasAttempted1(true);
    const result = isMathAnswerCorrect(ncAnswer, 12, 0.01);
    if (result.status === 'empty') {
      setFeedback1({ type: 'invalid', message: 'Em chưa nhập đáp án độ dài đoạn NC.' });
      return;
    }
    if (result.status === 'invalid') {
      setFeedback1({ type: 'invalid', message: 'Hãy nhập một số hợp lệ (ví dụ: 12).' });
      return;
    }
    if (result.status === 'correct') {
      setFeedback1({
        type: 'correct',
        message: 'Xuất sắc! NC = 12 cm là đáp án chính xác!',
        detail: 'Vì MN ∥ BC nên AM/MB = AN/NC ⇒ 4/6 = 8/NC ⇒ NC = (6 · 8) : 4 = 12 cm.',
      });
      if (!practiceCompleted['thales_p1']) {
        onMarkPracticeDone('thales_p1');
        fireCelebrationConfetti('small');
      }
    } else {
      setFeedback1({
        type: 'incorrect',
        message: 'Chưa đúng rồi, em kiểm tra lại phép nhân chéo nhé!',
        detail: 'Gợi ý: từ 4/6 = 8/NC, hãy chú ý xem tử số tăng gấp mấy lần từ 4 lên 8.',
      });
    }
  };

  const moveStep = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
  };

  const handleDropStep = (targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) {
      setDragIdx(null);
      return;
    }
    const next = [...order];
    const [moved] = next.splice(dragIdx, 1);
    next.splice(targetIdx, 0, moved);
    setOrder(next);
    setDragIdx(null);
  };

  const checkPractice2 = () => {
    setHasAttempted2(true);
    const correctIds = PROOF_STEPS_CORRECT.map((s) => s.id);
    const isExact = order.every((id, idx) => id === correctIds[idx]);
    if (isExact) {
      setFeedback2({
        type: 'correct',
        message: 'Chính xác tuyệt đối! Trình tự chứng minh của em rất chuẩn sách giáo khoa!',
        detail: 'Luôn nhớ: Nêu điều kiện song song trước → Lập tỉ lệ thức → Thay số → Tính → Kết luận.',
      });
      if (!practiceCompleted['thales_p2']) {
        onMarkPracticeDone('thales_p2');
        fireCelebrationConfetti('small');
      }
    } else {
      setFeedback2({
        type: 'incorrect',
        message: 'Một vài bước chưa đúng thứ tự. Em thử đọc lại mạch lập luận nhé!',
        detail: 'Phải nêu giả thiết MN ∥ BC trước khi được phép áp dụng định lí Thalès.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-600">Mục 4 · Kiến thức 3</p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Định lí Thalès trong tam giác
        </h2>
      </div>

      {/* Exact Theorem statement */}
      <div className="rounded-2xl border border-blue-200/90 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <p className="text-xs font-semibold text-blue-700">Định lí Thalès (thuận)</p>
        <p className="text-sm sm:text-base leading-relaxed text-slate-800">
          Nếu một đường thẳng <strong>song song</strong> với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng <strong>tương ứng tỉ lệ</strong>.
        </p>

        <div className="rounded-xl bg-sky-50/75 border border-sky-200/80 p-4 space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-slate-700">
            Cụ thể, trong <MathFormula tex="\triangle ABC" />, có <MathFormula tex="M \in AB,\; N \in AC" /> và <MathFormula tex="MN \parallel BC" /> thì:
          </p>
          <div className="grid sm:grid-cols-3 gap-3">
            {[
              `\\dfrac{AM}{AB} = \\dfrac{AN}{AC}`,
              `\\dfrac{AM}{MB} = \\dfrac{AN}{NC}`,
              `\\dfrac{MB}{AB} = \\dfrac{NC}{AC}`,
            ].map((tex, idx) => (
              <div key={idx} className="rounded-xl bg-white border border-blue-100 py-3 px-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <MathFormula tex={tex} block />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Interactive Geometry Lab */}
      <ThalesDynamicSVG onExplore={handleExplore} />

      {/* Guided Discovery Activity */}
      <div className="rounded-2xl border border-violet-200/80 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-violet-700">Hoạt động khám phá</p>
            <h4 className="text-base sm:text-lg font-bold text-slate-900">
              “Em có nhận xét gì về hai tỉ số AM/MB và AN/NC khi MN luôn song song với BC?”
            </h4>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Đã thử {exploredPositions.size} vị trí M
          </span>
        </div>

        <div className="grid sm:grid-cols-3 gap-2.5">
          {[
            { id: 'equal', label: 'Hai tỉ số luôn bằng nhau dù kéo M đi đâu' },
            { id: 'greater', label: 'AM/MB luôn lớn hơn AN/NC' },
            { id: 'random', label: 'Hai tỉ số thay đổi ngẫu nhiên, không có quy luật' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDiscoveryChoice(opt.id)}
              className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition ${
                discoveryChoice === opt.id
                  ? opt.id === 'equal'
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                    : 'border-amber-400 bg-amber-50 text-amber-950'
                  : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-white hover:border-blue-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {discoveryChoice && (
          <div className="animate-page-enter">
            <OwlTip
              mood={discoveryChoice === 'equal' ? 'happy' : 'hint'}
              tone={discoveryChoice === 'equal' ? 'emerald' : 'amber'}
              title={
                discoveryChoice === 'equal'
                  ? 'Chính xác! Em vừa tự khám phá ra định lí Thalès!'
                  : 'Hãy kéo điểm M thêm vài vị trí và nhìn lại hai ô xanh nhé!'
              }
            >
              {discoveryChoice === 'equal'
                ? 'Khi MN ∥ BC, hai đoạn thẳng AM, MB và AN, NC luôn tạo ra hai tỉ số bằng nhau. Đó chính là nội dung cốt lõi của định lí Thalès trong tam giác!'
                : 'Quan sát hai con số AM/MB và AN/NC phía bên phải hình vẽ: dù M ở gần A hay gần B, hai giá trị đó luôn luôn bằng nhau!'}
            </OwlTip>
          </div>
        )}
      </div>

      {/* Worked Example */}
      <StepByStepExample
        title="Tính độ dài đoạn thẳng NC bằng định lí Thalès"
        problem={
          <>
            Cho tam giác <MathFormula tex="ABC" /> có <MathFormula tex="M" /> thuộc cạnh <MathFormula tex="AB" />, <MathFormula tex="N" /> thuộc cạnh <MathFormula tex="AC" /> và <MathFormula tex="MN \parallel BC" />. Biết <MathFormula tex="AM = 3\text{ cm},\; MB = 2\text{ cm},\; AN = 6\text{ cm}" />. Tính độ dài <MathFormula tex="NC" />.
          </>
        }
        diagram={
          <StaticTriangleDiagram
            am="3 cm"
            mb="2 cm"
            an="6 cm"
            nc="?"
            highlight="nc"
            t={0.6}
            caption="MN ∥ BC"
          />
        }
        steps={[
          {
            label: 'Xác định điều kiện áp dụng định lí Thalès',
            text: 'Xét tam giác ABC có M ∈ AB, N ∈ AC và MN ∥ BC (theo giả thiết).',
          },
          {
            label: 'Lập tỉ lệ thức tương ứng',
            text: 'Áp dụng định lí Thalès trong tam giác ABC, ta có:',
            tex: `\\dfrac{AM}{MB} = \\dfrac{AN}{NC}`,
          },
          {
            label: 'Thay số đã biết',
            text: 'Thay AM = 3 cm, MB = 2 cm, AN = 6 cm vào tỉ lệ thức:',
            tex: `\\dfrac{3}{2} = \\dfrac{6}{NC}`,
          },
          {
            label: 'Tìm độ dài NC',
            text: 'Nhân chéo và chia để tìm NC:',
            tex: `NC = \\dfrac{2 \\cdot 6}{3} = \\dfrac{12}{3} = 4\\text{ (cm)}`,
          },
          {
            label: 'Kết luận',
            text: 'Vậy độ dài đoạn thẳng NC bằng 4 cm.',
          },
        ]}
        conclusion="Vậy NC = 4 cm."
      />

      {/* Practice 1 */}
      <PracticeCard
        title="Tính độ dài NC khi biết MN ∥ BC"
        prompt={
          <>
            Cho tam giác <MathFormula tex="ABC" /> có <MathFormula tex="MN \parallel BC" /> (<MathFormula tex="M \in AB,\; N \in AC" />). Biết <MathFormula tex="AM = 4\text{ cm},\; MB = 6\text{ cm},\; AN = 8\text{ cm}" />. Tính độ dài <MathFormula tex="NC" /> (cm).
          </>
        }
        diagram={
          <StaticTriangleDiagram
            am="4 cm"
            mb="6 cm"
            an="8 cm"
            nc="?"
            highlight="nc"
            t={0.4}
            caption="MN ∥ BC"
          />
        }
        completed={Boolean(practiceCompleted['thales_p1'])}
        hasAttempted={hasAttempted1}
        feedback={feedback1}
        onCheck={checkPractice1}
        onReset={() => {
          setNcAnswer('');
          setHasAttempted1(false);
          setFeedback1(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Định lí liên quan',
            content: 'Vì MN ∥ BC nên ta áp dụng được định lí Thalès trong tam giác ABC để lập tỉ lệ thức giữa AM, MB, AN, NC.',
          },
          {
            level: 2,
            title: 'Lập tỉ lệ thức',
            content: 'Viết tỉ lệ thức với 4 đoạn thẳng AM, MB, AN và NC:',
            tex: `\\dfrac{AM}{MB} = \\dfrac{AN}{NC} \\implies \\dfrac{4}{6} = \\dfrac{8}{NC}`,
          },
          {
            level: 3,
            title: 'Thực hiện phép tính',
            content: 'Nhân chéo để tính NC:',
            tex: `NC = \\dfrac{6 \\cdot 8}{4}`,
          },
        ]}
        fullSolution={
          <div className="space-y-1.5">
            <p>Xét <MathFormula tex="\triangle ABC" /> có <MathFormula tex="MN \parallel BC" /> nên theo định lí Thalès:</p>
            <MathFormula tex={`\\dfrac{AM}{MB} = \\dfrac{AN}{NC} \\implies \\dfrac{4}{6} = \\dfrac{8}{NC} \\implies NC = \\dfrac{6 \\cdot 8}{4} = 12\\text{ (cm)}`} block />
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="thales-p1-input" className="text-sm font-semibold text-slate-700">
            <MathFormula tex="NC =" />
          </label>
          <input
            id="thales-p1-input"
            type="text"
            value={ncAnswer}
            onChange={(e) => setNcAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') checkPractice1();
            }}
            placeholder="Nhập số..."
            className="w-36 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono font-semibold text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-100"
          />
          <span className="text-sm font-medium text-slate-600">cm</span>
        </div>
      </PracticeCard>

      {/* Practice 2: Drag & drop / button reorder proof steps */}
      <PracticeCard
        badge="Kéo thả / sắp xếp"
        title="Sắp xếp các bước giải theo đúng trình tự"
        prompt={
          <>
            Kéo thả (hoặc bấm nút mũi tên lên/xuống) để sắp xếp 5 bước giải bài toán tính <MathFormula tex="NC" /> ở trên theo đúng trình tự lập luận toán học.
          </>
        }
        completed={Boolean(practiceCompleted['thales_p2'])}
        hasAttempted={hasAttempted2}
        feedback={feedback2}
        onCheck={checkPractice2}
        onReset={() => {
          setOrder(['ratio', 'done', 'cond', 'calc', 'sub']);
          setHasAttempted2(false);
          setFeedback2(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Bước mở đầu',
            content: 'Mọi lời giải hình học đều bắt đầu bằng việc xét tam giác và chỉ ra điều kiện giả thiết (song song).',
          },
          {
            level: 2,
            title: 'Từ công thức đến con số',
            content: 'Viết tỉ lệ thức bằng chữ trước, sau đó mới thay số vào.',
          },
          {
            level: 3,
            title: 'Kết thúc bài toán',
            content: 'Tính ra NC = 12 rồi mới viết câu “Kết luận”.',
          },
        ]}
        fullSolution={
          <ol className="list-decimal list-inside space-y-1">
            {PROOF_STEPS_CORRECT.map((s) => (
              <li key={s.id}>{s.text}</li>
            ))}
          </ol>
        }
      >
        <div className="space-y-2">
          {order.map((id, idx) => {
            const step = PROOF_STEPS_CORRECT.find((s) => s.id === id)!;
            return (
              <div
                key={id}
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDropStep(idx)}
                className={`flex items-center gap-3 rounded-xl border bg-slate-50/80 p-3 text-sm text-slate-800 transition select-none cursor-grab active:cursor-grabbing ${
                  dragIdx === idx ? 'border-blue-400 bg-sky-50 opacity-80' : 'border-slate-200 hover:border-violet-300 hover:bg-white'
                }`}
              >
                <GripVertical className="h-4 w-4 text-slate-400 shrink-0" />
                <span className="font-mono text-xs font-bold text-violet-700 w-5 shrink-0">{idx + 1}.</span>
                <span className="flex-1 leading-snug">{step.text}</span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Chuyển lên"
                    disabled={idx === 0}
                    onClick={() => moveStep(idx, -1)}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Chuyển xuống"
                    disabled={idx === order.length - 1}
                    onClick={() => moveStep(idx, 1)}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
          {practiceCompleted['thales_p2'] && (
            <p className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1 pt-1">
              <CheckCircle2 className="h-4 w-4" /> Trình tự đã chuẩn xác!
            </p>
          )}
        </div>
      </PracticeCard>

      {/* Memory Box */}
      <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-50/90 p-5 flex items-start gap-3.5 shadow-sm">
        <span className="h-9 w-9 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center shrink-0">
          <Bookmark className="h-5 w-5" />
        </span>
        <div className="space-y-1 text-sm text-amber-950">
          <p className="font-extrabold">Ghi nhớ</p>
          <p className="leading-relaxed">
            Trong tam giác <MathFormula tex="ABC" />, hễ có <MathFormula tex="MN \parallel BC" /> (<MathFormula tex="M \in AB,\; N \in AC" />) thì ta suy ra được ngay ba hệ thức tương ứng tỉ lệ: <MathFormula tex="\frac{AM}{AB}=\frac{AN}{AC}" />, <MathFormula tex="\frac{AM}{MB}=\frac{AN}{NC}" />, <MathFormula tex="\frac{MB}{AB}=\frac{NC}{AC}" />.
          </p>
        </div>
      </div>
    </div>
  );
}
