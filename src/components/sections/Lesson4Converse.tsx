import { useState } from 'react';
import { Bookmark, ArrowLeftRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { MathFormula } from '../common/MathFormula';
import { ConverseThalesSVG } from '../geometry/ConverseThalesSVG';
import { StaticTriangleDiagram } from '../geometry/StaticTriangleDiagram';
import { StepByStepExample } from '../common/StepByStepExample';
import { PracticeCard } from '../common/PracticeCard';
import { fireCelebrationConfetti } from '../../utils/celebration';

interface Lesson4ConverseProps {
  practiceCompleted: Record<string, boolean>;
  onMarkPracticeDone: (key: string) => void;
}

const SORT_ITEMS = [
  { id: 'c1', text: 'Giả thiết: Biết MN ∥ BC', target: 'thuan' as const },
  { id: 'c2', text: 'Kết luận: Suy ra AM/MB = AN/NC', target: 'thuan' as const },
  { id: 'c3', text: 'Giả thiết: Biết AM/MB = AN/NC', target: 'dao' as const },
  { id: 'c4', text: 'Kết luận: Suy ra MN ∥ BC', target: 'dao' as const },
];

export function Lesson4Converse({ practiceCompleted, onMarkPracticeDone }: Lesson4ConverseProps) {
  // Practice 1: AM=3, MB=5, AN=6, NC=10
  const [choice, setChoice] = useState<string | null>(null);
  const [hasAttempted1, setHasAttempted1] = useState(false);
  const [feedback1, setFeedback1] = useState<{
    type: 'correct' | 'incorrect' | 'invalid';
    message: string;
    detail?: string;
  } | null>(null);

  // Compare & classify activity
  const [assigned, setAssigned] = useState<Record<string, 'thuan' | 'dao' | ''>>({
    c1: '',
    c2: '',
    c3: '',
    c4: '',
  });
  const [sortChecked, setSortChecked] = useState(false);

  const checkPractice1 = () => {
    setHasAttempted1(true);
    if (!choice) {
      setFeedback1({ type: 'invalid', message: 'Em hãy chọn một câu trả lời trước khi kiểm tra nhé.' });
      return;
    }
    if (choice === 'yes_35') {
      setFeedback1({
        type: 'correct',
        message: 'Chính xác! MN song song với BC!',
        detail: 'Ta có AM/MB = 3/5 và AN/NC = 6/10 = 3/5. Theo định lí Thalès đảo, suy ra MN ∥ BC.',
      });
      if (!practiceCompleted['converse_p1']) {
        onMarkPracticeDone('converse_p1');
        fireCelebrationConfetti('small');
      }
    } else {
      setFeedback1({
        type: 'incorrect',
        message: 'Chưa chính xác! Hãy tính và rút gọn hai tỉ số AM/MB và AN/NC nhé.',
        detail: 'So sánh 3/5 và 6/10 sau khi rút gọn 6/10 cho 2.',
      });
    }
  };

  const allAssigned = SORT_ITEMS.every((i) => assigned[i.id] !== '');
  const sortAllCorrect = SORT_ITEMS.every((i) => assigned[i.id] === i.target);

  const handleCheckSort = () => {
    setSortChecked(true);
    if (sortAllCorrect && !practiceCompleted['converse_sort']) {
      onMarkPracticeDone('converse_sort');
      fireCelebrationConfetti('small');
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-600">Mục 5 · Kiến thức 4</p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Định lí Thalès đảo
        </h2>
      </div>

      {/* Exact Theorem */}
      <div className="rounded-2xl border border-violet-200/90 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <p className="text-xs font-semibold text-violet-700">Định lí Thalès đảo</p>
        <p className="text-sm sm:text-base leading-relaxed text-slate-800">
          Nếu một đường thẳng cắt hai cạnh của một tam giác và định ra trên hai cạnh đó những đoạn thẳng <strong>tương ứng tỉ lệ</strong> thì đường thẳng đó <strong>song song</strong> với cạnh còn lại của tam giác.
        </p>

        <div className="rounded-xl bg-violet-50/75 border border-violet-200/80 p-4">
          <MathFormula
            tex={`\\text{Trong } \\triangle ABC,\\; M \\in AB,\\; N \\in AC:\\quad \\text{Nếu } \\dfrac{AM}{MB} = \\dfrac{AN}{NC} \\implies MN \\parallel BC`}
            block
          />
        </div>
      </div>

      {/* Interactive Converse Geometry Lab */}
      <ConverseThalesSVG />

      {/* Worked Example */}
      <StepByStepExample
        title="Chứng minh MN song song với BC"
        problem={
          <>
            Cho tam giác <MathFormula tex="ABC" /> có <MathFormula tex="M \in AB,\; N \in AC" />, biết <MathFormula tex="AM = 2\text{ cm},\; MB = 3\text{ cm},\; AN = 4\text{ cm},\; NC = 6\text{ cm}" />. Chứng minh <MathFormula tex="MN \parallel BC" />.
          </>
        }
        diagram={
          <StaticTriangleDiagram
            am="2 cm"
            mb="3 cm"
            an="4 cm"
            nc="6 cm"
            parallel={true}
            t={0.4}
            caption="Cần chứng minh MN ∥ BC"
          />
        }
        steps={[
          {
            label: 'Tính tỉ số trên cạnh AB',
            text: 'Lập tỉ số giữa AM và MB:',
            tex: `\\dfrac{AM}{MB} = \\dfrac{2}{3}`,
          },
          {
            label: 'Tính tỉ số trên cạnh AC',
            text: 'Lập tỉ số giữa AN và NC rồi rút gọn:',
            tex: `\\dfrac{AN}{NC} = \\dfrac{4}{6} = \\dfrac{2}{3}`,
          },
          {
            label: 'So sánh hai tỉ số',
            text: 'Hai tỉ số cùng bằng 2/3 nên bằng nhau:',
            tex: `\\dfrac{AM}{MB} = \\dfrac{AN}{NC}`,
          },
          {
            label: 'Áp dụng định lí Thalès đảo và kết luận',
            text: 'Vì M thuộc cạnh AB, N thuộc cạnh AC và AM/MB = AN/NC nên theo định lí Thalès đảo ta suy ra MN ∥ BC.',
          },
        ]}
        conclusion="Đã chứng minh được MN ∥ BC (điều phải chứng minh)."
      />

      {/* Practice 1 */}
      <PracticeCard
        title="Kiểm tra xem MN có song song với BC không"
        prompt={
          <>
            Cho <MathFormula tex="\triangle ABC" /> với <MathFormula tex="M \in AB,\; N \in AC" />, biết <MathFormula tex="AM = 3\text{ cm},\; MB = 5\text{ cm},\; AN = 6\text{ cm},\; NC = 10\text{ cm}" />. Hỏi <MathFormula tex="MN" /> có song song với <MathFormula tex="BC" /> không? Vì sao?
          </>
        }
        diagram={
          <StaticTriangleDiagram
            am="3 cm"
            mb="5 cm"
            an="6 cm"
            nc="10 cm"
            parallel={false}
            t={0.38}
            caption="MN ? BC"
          />
        }
        completed={Boolean(practiceCompleted['converse_p1'])}
        hasAttempted={hasAttempted1}
        feedback={feedback1}
        onCheck={checkPractice1}
        onReset={() => {
          setChoice(null);
          setHasAttempted1(false);
          setFeedback1(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Nhắc lại định lí đảo',
            content: 'Muốn kết luận MN ∥ BC, ta cần kiểm tra xem AM/MB có bằng AN/NC hay không.',
          },
          {
            level: 2,
            title: 'Tính từng tỉ số',
            content: 'Thay các độ dài đã cho vào hai tỉ số:',
            tex: `\\dfrac{AM}{MB} = \\dfrac{3}{5}, \\quad \\dfrac{AN}{NC} = \\dfrac{6}{10}`,
          },
          {
            level: 3,
            title: 'Rút gọn phân số 6/10',
            content: 'Chia tử và mẫu của 6/10 cho 2 để so sánh với 3/5.',
            tex: `\\dfrac{6}{10} = \\dfrac{3}{5} = \\dfrac{AM}{MB}`,
          },
        ]}
        fullSolution={
          <p>
            Ta có <MathFormula tex="\dfrac{AM}{MB} = \dfrac{3}{5}" /> và <MathFormula tex="\dfrac{AN}{NC} = \dfrac{6}{10} = \dfrac{3}{5}" />.
            Vì <MathFormula tex="\dfrac{AM}{MB} = \dfrac{AN}{NC} = \dfrac{3}{5}" /> nên theo định lí Thalès đảo, <strong>MN ∥ BC</strong>.
          </p>
        }
      >
        <div className="space-y-2.5">
          {[
            { id: 'yes_35', text: 'Có, vì AM/MB = AN/NC = 3/5 (theo định lí Thalès đảo).' },
            { id: 'yes_sum', text: 'Có, vì AM + AN = 9 cm và MB + NC = 15 cm.' },
            { id: 'no_diff', text: 'Không, vì 3 ≠ 6 và 5 ≠ 10.' },
            { id: 'no_ratio', text: 'Không, vì AM/MB ≠ AN/NC.' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setChoice(opt.id)}
              className={`w-full text-left rounded-xl border p-3.5 text-sm transition flex items-center gap-3 ${
                choice === opt.id
                  ? 'border-violet-500 bg-violet-50 text-violet-950 font-semibold ring-2 ring-violet-100'
                  : 'border-slate-200 bg-slate-50/50 text-slate-800 hover:bg-white hover:border-violet-300'
              }`}
            >
              <span
                className={`h-4 w-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                  choice === opt.id ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-white'
                }`}
              >
                {choice === opt.id && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
              <span>{opt.text}</span>
            </button>
          ))}
        </div>
      </PracticeCard>

      {/* Comparison Table & Two-Way Diagram: Forward vs Converse */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-blue-600">So sánh trọng tâm</p>
          <h3 className="text-xl font-bold text-slate-900">
            Phân biệt định lí Thalès thuận và định lí Thalès đảo
          </h3>
        </div>

        {/* Two-way visual arrow */}
        <div className="rounded-xl border border-slate-200/80 bg-gradient-to-r from-sky-50 via-white to-violet-50 p-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <div className="rounded-xl bg-blue-600 text-white px-4 py-2.5 text-sm font-bold shadow-sm">
            MN ∥ BC
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-[11px] font-bold text-blue-700">Định lí thuận →</span>
            <ArrowLeftRight className="h-5 w-5 text-slate-500" />
            <span className="text-[11px] font-bold text-violet-700">← Định lí đảo</span>
          </div>
          <div className="rounded-xl bg-violet-600 text-white px-4 py-2.5 text-sm font-bold shadow-sm">
            <MathFormula tex="\dfrac{AM}{MB} = \dfrac{AN}{NC}" />
          </div>
        </div>

        {/* Crisp table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700">
                <th className="text-left font-bold p-3 border border-slate-200">Tiêu chí</th>
                <th className="text-left font-bold p-3 border border-slate-200 text-blue-800">Định lí Thalès (thuận)</th>
                <th className="text-left font-bold p-3 border border-slate-200 text-violet-800">Định lí Thalès đảo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 border border-slate-200 font-semibold text-slate-700">Giả thiết (Đã biết)</td>
                <td className="p-3 border border-slate-200">Hai đường thẳng <strong>song song</strong> (<MathFormula tex="MN \parallel BC" />)</td>
                <td className="p-3 border border-slate-200">Các đoạn thẳng <strong>tương ứng tỉ lệ</strong> (<MathFormula tex="\frac{AM}{MB}=\frac{AN}{NC}" />)</td>
              </tr>
              <tr className="bg-slate-50/40">
                <td className="p-3 border border-slate-200 font-semibold text-slate-700">Kết luận (Suy ra)</td>
                <td className="p-3 border border-slate-200">Các đoạn thẳng <strong>tương ứng tỉ lệ</strong></td>
                <td className="p-3 border border-slate-200">Hai đường thẳng <strong>song song</strong> (<MathFormula tex="MN \parallel BC" />)</td>
              </tr>
              <tr>
                <td className="p-3 border border-slate-200 font-semibold text-slate-700">Ứng dụng chính</td>
                <td className="p-3 border border-slate-200">Tính độ dài đoạn thẳng chưa biết</td>
                <td className="p-3 border border-slate-200">Chứng minh hai đường thẳng song song</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Interactive sorting activity */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3">
          <p className="text-sm font-bold text-slate-900">
            Hoạt động phân loại: Chọn định lí tương ứng với từng mệnh đề
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {SORT_ITEMS.map((item) => {
              const val = assigned[item.id];
              const isRight = sortChecked && val === item.target;
              const isWrong = sortChecked && val !== '' && val !== item.target;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border p-3 bg-white space-y-2 ${
                    isRight
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : isWrong
                      ? 'border-rose-300 bg-rose-50/40'
                      : 'border-slate-200'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-800">{item.text}</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAssigned((prev) => ({ ...prev, [item.id]: 'thuan' }));
                        setSortChecked(false);
                      }}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-semibold border transition ${
                        val === 'thuan'
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-blue-50'
                      }`}
                    >
                      Định lí thuận
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAssigned((prev) => ({ ...prev, [item.id]: 'dao' }));
                        setSortChecked(false);
                      }}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-semibold border transition ${
                        val === 'dao'
                          ? 'bg-violet-600 text-white border-violet-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-violet-50'
                      }`}
                    >
                      Định lí đảo
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={!allAssigned}
              onClick={handleCheckSort}
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-45 transition"
            >
              Kiểm tra phân loại
            </button>
            {sortChecked && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                  sortAllCorrect ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {sortAllCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Tuyệt vời! Em đã phân biệt rất rõ định lí thuận và định lí đảo!
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-4 w-4" />
                    Còn mệnh đề bị xếp nhầm, em kiểm tra lại các ô màu đỏ nhé!
                  </>
                )}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Memory Box */}
      <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-50/90 p-5 flex items-start gap-3.5 shadow-sm">
        <span className="h-9 w-9 rounded-xl bg-amber-400 text-amber-950 flex items-center justify-center shrink-0">
          <Bookmark className="h-5 w-5" />
        </span>
        <div className="space-y-1 text-sm text-amber-950">
          <p className="font-extrabold">Ghi nhớ</p>
          <p className="leading-relaxed">
            <strong>Thuận:</strong> Song song ⇒ Tỉ lệ (dùng để <em>tính độ dài</em>). <strong>Đảo:</strong> Tỉ lệ ⇒ Song song (dùng để <em>chứng minh song song</em>). Hai định lí này là “chìa khóa đôi” không thể thiếu!
          </p>
        </div>
      </div>
    </div>
  );
}
