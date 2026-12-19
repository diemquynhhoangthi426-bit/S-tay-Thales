import { useState } from 'react';
import { Bookmark, CheckCircle2 } from 'lucide-react';
import { MathFormula } from '../common/MathFormula';
import { ProportionalSegmentsLab } from '../geometry/ProportionalSegmentsLab';
import { StepByStepExample } from '../common/StepByStepExample';
import { PracticeCard } from '../common/PracticeCard';
import { fireCelebrationConfetti } from '../../utils/celebration';

interface Lesson2ProportionalProps {
  practiceCompleted: Record<string, boolean>;
  onMarkPracticeDone: (key: string) => void;
}

const MATCH_PAIRS = [
  { id: 'AB', left: 'AB = 2 cm', right: 'EF = 6 cm', ratioHint: '2/3 = 6/9' },
  { id: 'CD', left: 'CD = 3 cm', right: 'GH = 9 cm', ratioHint: '2/3 = 6/9' },
];

export function Lesson2Proportional({
  practiceCompleted,
  onMarkPracticeDone,
}: Lesson2ProportionalProps) {
  // Practice 1: 3/5 and 9/15
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [hasAttempted1, setHasAttempted1] = useState(false);
  const [feedback1, setFeedback1] = useState<{
    type: 'correct' | 'incorrect' | 'invalid';
    message: string;
    detail?: string;
  } | null>(null);

  // Practice 2: Match corresponding segments
  const [matchAB, setMatchAB] = useState('');
  const [matchCD, setMatchCD] = useState('');
  const [hasAttempted2, setHasAttempted2] = useState(false);
  const [feedback2, setFeedback2] = useState<{
    type: 'correct' | 'incorrect' | 'invalid';
    message: string;
    detail?: string;
  } | null>(null);

  const checkPractice1 = () => {
    setHasAttempted1(true);
    if (!selectedChoice) {
      setFeedback1({
        type: 'invalid',
        message: 'Em hãy chọn một phương án trả lời trước khi kiểm tra nhé!',
      });
      return;
    }
    if (selectedChoice === 'yes_35') {
      setFeedback1({
        type: 'correct',
        message: 'Hoàn toàn chính xác! Em nắm rất chắc khái niệm rồi!',
        detail: 'Ta có AB/CD = 3/5 và EF/GH = 9/15 = 3/5. Vì 3/5 = 9/15 nên hai đoạn thẳng AB, CD tỉ lệ với EF, GH.',
      });
      if (!practiceCompleted['prop_p1']) {
        onMarkPracticeDone('prop_p1');
        fireCelebrationConfetti('small');
      }
    } else {
      setFeedback1({
        type: 'incorrect',
        message: 'Chưa chính xác! Hãy thử rút gọn phân số 9/15 nhé.',
        detail: 'Sau khi rút gọn, em so sánh tỉ số AB/CD và EF/GH xem có bằng nhau không.',
      });
    }
  };

  const checkPractice2 = () => {
    setHasAttempted2(true);
    if (!matchAB || !matchCD) {
      setFeedback2({
        type: 'invalid',
        message: 'Em hãy chọn đầy đủ đoạn thẳng tương ứng cho cả AB và CD nhé.',
      });
      return;
    }
    if (matchAB === 'EF' && matchCD === 'GH') {
      setFeedback2({
        type: 'correct',
        message: 'Ghép cặp chính xác!',
        detail: 'Vì AB/CD = 2/3 và EF/GH = 6/9 = 2/3 nên AB tương ứng với EF, còn CD tương ứng với GH.',
      });
      if (!practiceCompleted['prop_p2']) {
        onMarkPracticeDone('prop_p2');
        fireCelebrationConfetti('small');
      }
    } else {
      setFeedback2({
        type: 'incorrect',
        message: 'Cặp ghép chưa đúng rồi! Kiểm tra lại tỉ số khi đổi thứ tự nhé.',
        detail: 'Thử tính 2/3 so với 6/9 và so với 9/6 xem cặp nào cho hai tỉ số bằng nhau.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-600">Mục 3 · Kiến thức 2</p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Đoạn thẳng tỉ lệ
        </h2>
      </div>

      {/* Definition */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-violet-700">Định nghĩa</p>
          <p className="text-sm sm:text-base leading-relaxed text-slate-800">
            Hai đoạn thẳng <MathFormula tex="AB" /> và <MathFormula tex="CD" /> gọi là <strong>tỉ lệ</strong> với hai đoạn thẳng <MathFormula tex="EF" /> và <MathFormula tex="GH" /> nếu có tỉ lệ thức:
          </p>
          <div className="rounded-xl bg-violet-50/70 border border-violet-200/80 p-4">
            <MathFormula
              tex={`\\dfrac{AB}{CD} = \\dfrac{EF}{GH} \\quad \\text{hay} \\quad \\dfrac{AB}{EF} = \\dfrac{CD}{GH}`}
              block
            />
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Chú ý: Khi viết “hai đoạn thẳng AB, CD tỉ lệ với EF, GH”, cần giữ đúng <strong>thứ tự tương ứng</strong> của các đoạn thẳng.
          </p>
        </div>
      </div>

      {/* Interactive 4-Segment Lab */}
      <ProportionalSegmentsLab />

      {/* Worked Example */}
      <StepByStepExample
        title="Kiểm tra bốn đoạn thẳng có tỉ lệ không"
        problem={
          <>
            Cho <MathFormula tex="AB = 4\text{ cm},\; CD = 6\text{ cm},\; EF = 8\text{ cm},\; GH = 12\text{ cm}" />. Hãy kiểm tra và giải thích vì sao các đoạn thẳng <MathFormula tex="AB, CD" /> tỉ lệ với <MathFormula tex="EF, GH" />.
          </>
        }
        steps={[
          {
            label: 'Tính tỉ số của cặp đoạn thẳng thứ nhất',
            text: 'Vì AB và CD cùng đơn vị cm, ta lập và rút gọn tỉ số:',
            tex: `\\dfrac{AB}{CD} = \\dfrac{4}{6} = \\dfrac{2}{3}`,
          },
          {
            label: 'Tính tỉ số của cặp đoạn thẳng thứ hai',
            text: 'Tương tự, tính tỉ số của EF và GH (chia tử và mẫu cho 4):',
            tex: `\\dfrac{EF}{GH} = \\dfrac{8}{12} = \\dfrac{2}{3}`,
          },
          {
            label: 'So sánh hai tỉ số và kết luận',
            text: 'Hai tỉ số đều bằng 2/3 nên chúng bằng nhau:',
            tex: `\\dfrac{AB}{CD} = \\dfrac{EF}{GH} \\;\\left(=\\dfrac{2}{3}\\right)`,
          },
        ]}
        conclusion="Vậy hai đoạn thẳng AB, CD tỉ lệ với hai đoạn thẳng EF, GH."
      />

      {/* Practice 1 */}
      <PracticeCard
        title="Xác định đoạn thẳng tỉ lệ và chọn lí do đúng"
        prompt={
          <>
            Cho <MathFormula tex="AB = 3\text{ cm},\; CD = 5\text{ cm},\; EF = 9\text{ cm},\; GH = 15\text{ cm}" />. Hỏi hai đoạn thẳng <MathFormula tex="AB, CD" /> có tỉ lệ với <MathFormula tex="EF, GH" /> không? Vì sao?
          </>
        }
        completed={Boolean(practiceCompleted['prop_p1'])}
        hasAttempted={hasAttempted1}
        feedback={feedback1}
        onCheck={checkPractice1}
        onReset={() => {
          setSelectedChoice(null);
          setHasAttempted1(false);
          setFeedback1(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Điều kiện tỉ lệ',
            content: 'AB, CD tỉ lệ với EF, GH khi và chỉ khi hai tỉ số AB/CD và EF/GH bằng nhau.',
          },
          {
            level: 2,
            title: 'Tính từng tỉ số',
            content: 'Tính AB/CD = 3/5 và EF/GH = 9/15.',
            tex: `\\dfrac{AB}{CD} = \\dfrac{3}{5}, \\quad \\dfrac{EF}{GH} = \\dfrac{9}{15}`,
          },
          {
            level: 3,
            title: 'Rút gọn phân số 9/15',
            content: 'Chia cả tử và mẫu của 9/15 cho 3 rồi so sánh với 3/5.',
            tex: `\\dfrac{9}{15} = \\dfrac{9:3}{15:3} = \\dfrac{3}{5}`,
          },
        ]}
        fullSolution={
          <p>
            Ta có <MathFormula tex="\dfrac{AB}{CD} = \dfrac{3}{5}" /> và <MathFormula tex="\dfrac{EF}{GH} = \dfrac{9}{15} = \dfrac{3}{5}" />.
            Vì <MathFormula tex="\dfrac{AB}{CD} = \dfrac{EF}{GH}" /> nên các đoạn thẳng tương ứng <strong>tỉ lệ</strong> với nhau.
          </p>
        }
      >
        <div className="space-y-2.5">
          {[
            { id: 'yes_35', text: 'Có tỉ lệ, vì AB/CD = 3/5 và EF/GH = 9/15 = 3/5 nên AB/CD = EF/GH.' },
            { id: 'yes_add', text: 'Có tỉ lệ, vì hiệu độ dài EF − AB = 6 và GH − CD = 10.' },
            { id: 'no_diff', text: 'Không tỉ lệ, vì 9 ≠ 3 và 15 ≠ 5.' },
            { id: 'no_ratio', text: 'Không tỉ lệ, vì AB/CD ≠ EF/GH.' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedChoice(opt.id)}
              className={`w-full text-left rounded-xl border p-3.5 text-sm transition flex items-center gap-3 ${
                selectedChoice === opt.id
                  ? 'border-violet-500 bg-violet-50 text-violet-950 font-semibold ring-2 ring-violet-100'
                  : 'border-slate-200 bg-slate-50/50 text-slate-800 hover:bg-white hover:border-violet-300'
              }`}
            >
              <span
                className={`h-4 w-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                  selectedChoice === opt.id ? 'border-violet-600 bg-violet-600' : 'border-slate-300 bg-white'
                }`}
              >
                {selectedChoice === opt.id && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
              <span>{opt.text}</span>
            </button>
          ))}
        </div>
      </PracticeCard>

      {/* Practice 2: Matching corresponding segments */}
      <PracticeCard
        badge="Hoạt động ghép cặp"
        title="Ghép các đoạn thẳng tương ứng tỉ lệ"
        prompt={
          <>
            Cho bốn đoạn thẳng <MathFormula tex="AB = 2\text{ cm},\; CD = 3\text{ cm},\; EF = 6\text{ cm},\; GH = 9\text{ cm}" />. Hãy ghép mỗi đoạn ở cột trái với đoạn tương ứng ở cột phải để tạo thành tỉ lệ thức đúng.
          </>
        }
        completed={Boolean(practiceCompleted['prop_p2'])}
        hasAttempted={hasAttempted2}
        feedback={feedback2}
        onCheck={checkPractice2}
        onReset={() => {
          setMatchAB('');
          setMatchCD('');
          setHasAttempted2(false);
          setFeedback2(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Quan sát độ lớn',
            content: 'Đoạn ngắn hơn của cặp này phải tương ứng với đoạn ngắn hơn của cặp kia.',
          },
          {
            level: 2,
            title: 'Tìm hệ số phóng đại',
            content: 'Cặp (6 cm, 9 cm) lớn gấp 3 lần cặp (2 cm, 3 cm).',
          },
          {
            level: 3,
            title: 'Lập tỉ lệ thức',
            content: 'Kiểm tra 2/3 = 6/9 (hay 2/6 = 3/9).',
            tex: `\\dfrac{AB}{EF} = \\dfrac{CD}{GH} \\iff \\dfrac{2}{6} = \\dfrac{3}{9} = \\dfrac{1}{3}`,
          },
        ]}
        fullSolution={
          <p>
            Ghép <strong>AB ↔ EF</strong> và <strong>CD ↔ GH</strong> vì <MathFormula tex="\dfrac{AB}{EF} = \dfrac{2}{6} = \dfrac{1}{3} = \dfrac{3}{9} = \dfrac{CD}{GH}" />.
          </p>
        }
      >
        <div className="grid sm:grid-cols-2 gap-3">
          {MATCH_PAIRS.map((item) => {
            const val = item.id === 'AB' ? matchAB : matchCD;
            const setter = item.id === 'AB' ? setMatchAB : setMatchCD;
            return (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                <p className="text-sm font-bold text-slate-900">{item.left}</p>
                <select
                  value={val}
                  aria-label={`Chọn đoạn tương ứng với ${item.id}`}
                  onChange={(e) => setter(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-100"
                >
                  <option value="">-- Chọn đoạn tương ứng --</option>
                  <option value="EF">EF = 6 cm</option>
                  <option value="GH">GH = 9 cm</option>
                </select>
                {practiceCompleted['prop_p2'] && (
                  <p className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Đã khớp ({item.ratioHint})
                  </p>
                )}
              </div>
            );
          })}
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
            Bốn đoạn thẳng <MathFormula tex="AB, CD, EF, GH" /> lập thành các đoạn thẳng tỉ lệ khi <MathFormula tex="\dfrac{AB}{CD} = \dfrac{EF}{GH}" />. Đừng quên kiểm tra <strong>đơn vị đo</strong> và <strong>thứ tự tương ứng</strong> của từng cặp đoạn thẳng!
          </p>
        </div>
      </div>
    </div>
  );
}
