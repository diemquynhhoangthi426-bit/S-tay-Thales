import { useState } from 'react';
import { Bookmark, AlertTriangle } from 'lucide-react';
import { MathFormula } from '../common/MathFormula';
import { RatioSegmentLab } from '../geometry/RatioSegmentLab';
import { StepByStepExample } from '../common/StepByStepExample';
import { PracticeCard } from '../common/PracticeCard';
import { isMathAnswerCorrect } from '../../utils/math';
import { fireCelebrationConfetti } from '../../utils/celebration';

interface Lesson1RatioProps {
  practiceCompleted: Record<string, boolean>;
  onMarkPracticeDone: (key: string) => void;
}

export function Lesson1Ratio({ practiceCompleted, onMarkPracticeDone }: Lesson1RatioProps) {
  const [answer, setAnswer] = useState('');
  const [hasAttempted, setHasAttempted] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'incorrect' | 'invalid';
    message: string;
    detail?: string;
  } | null>(null);

  const checkPractice1 = () => {
    setHasAttempted(true);
    const result = isMathAnswerCorrect(answer, 2 / 3, 0.008);
    if (result.status === 'empty') {
      setFeedback({
        type: 'invalid',
        message: 'Em chưa nhập đáp án.',
        detail: 'Hãy nhập một phân số như 2/3 hoặc số thập phân nhé!',
      });
      return;
    }
    if (result.status === 'invalid') {
      setFeedback({
        type: 'invalid',
        message: 'Định dạng đáp án chưa hợp lệ.',
        detail: 'Ví dụ hợp lệ: 2/3, 8/12, 0,67 hoặc 0.67.',
      });
      return;
    }
    if (result.status === 'correct') {
      setFeedback({
        type: 'correct',
        message: 'Chính xác! Làm tốt lắm!',
        detail: 'Đổi CD = 120 mm = 12 cm, khi đó AB/CD = 8/12 = 2/3 (các phân số tương đương như 8/12 hay 80/120 đều đúng!).',
      });
      if (!practiceCompleted['ratio_p1']) {
        onMarkPracticeDone('ratio_p1');
        fireCelebrationConfetti('small');
      }
    } else {
      setFeedback({
        type: 'incorrect',
        message: 'Chưa đúng rồi, em thử kiểm tra lại đơn vị đo nhé!',
        detail: 'Đoạn AB đang tính theo cm còn đoạn CD tính theo mm. Em có thể mở nút Gợi ý để xem từng bước.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-600">Mục 2 · Kiến thức 1</p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Tỉ số của hai đoạn thẳng
        </h2>
      </div>

      {/* Definition & formula */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-blue-600">Định nghĩa</p>
          <p className="text-sm sm:text-base leading-relaxed text-slate-800">
            <strong>Tỉ số của hai đoạn thẳng</strong> là tỉ số độ dài của chúng theo <strong>cùng một đơn vị đo</strong>.
          </p>
          <div className="rounded-xl bg-sky-50/70 border border-sky-200/70 p-4">
            <MathFormula tex={`\\text{Tỉ số của } AB \\text{ và } CD \\text{ là } \\dfrac{AB}{CD}`} block />
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Lưu ý quan trọng:</strong> Trước khi lập tỉ số của hai đoạn thẳng, bắt buộc phải đổi độ dài của hai đoạn thẳng về <strong>cùng một đơn vị đo</strong> (ví dụ cùng là cm hoặc cùng là mm). Tỉ số của hai đoạn thẳng không có đơn vị đo!
          </p>
        </div>
      </div>

      {/* Interactive Segment Lab */}
      <RatioSegmentLab />

      {/* Worked Example */}
      <StepByStepExample
        title="Tính tỉ số của hai đoạn thẳng AB và CD"
        problem={
          <>
            Cho hai đoạn thẳng <MathFormula tex="AB = 6\text{ cm}" /> và <MathFormula tex="CD = 9\text{ cm}" />. Tính tỉ số <MathFormula tex="\dfrac{AB}{CD}" />.
          </>
        }
        steps={[
          {
            label: 'Kiểm tra đơn vị đo',
            text: 'Hai đoạn thẳng AB và CD đều có đơn vị là cm (cùng đơn vị đo), nên có thể lập tỉ số trực tiếp.',
          },
          {
            label: 'Lập tỉ số và thay số',
            text: 'Thay AB = 6 và CD = 9 vào công thức:',
            tex: `\\dfrac{AB}{CD} = \\dfrac{6}{9}`,
          },
          {
            label: 'Rút gọn phân số về tối giản',
            text: 'Chia cả tử và mẫu cho ước chung lớn nhất là 3:',
            tex: `\\dfrac{AB}{CD} = \\dfrac{6 : 3}{9 : 3} = \\dfrac{2}{3}`,
          },
        ]}
        conclusion="Vậy tỉ số của hai đoạn thẳng AB và CD là 2/3."
      />

      {/* Practice 1 */}
      <PracticeCard
        title="Tính tỉ số khi hai đoạn thẳng khác đơn vị đo"
        prompt={
          <>
            Cho hai đoạn thẳng <MathFormula tex="AB = 8\text{ cm}" /> và <MathFormula tex="CD = 120\text{ mm}" />. Tính tỉ số <MathFormula tex="\dfrac{AB}{CD}" /> (nhập dạng phân số tối giản, ví dụ: <code>1/2</code>).
          </>
        }
        completed={Boolean(practiceCompleted['ratio_p1'])}
        hasAttempted={hasAttempted}
        feedback={feedback}
        onCheck={checkPractice1}
        onReset={() => {
          setAnswer('');
          setHasAttempted(false);
          setFeedback(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Nhắc lại kiến thức',
            content: 'Muốn tính tỉ số của hai đoạn thẳng, ta phải đổi hai độ dài về cùng một đơn vị đo trước khi chia.',
          },
          {
            level: 2,
            title: 'Đổi đơn vị đo',
            content: 'Nhớ rằng 1 cm = 10 mm. Hãy đổi 120 mm sang đơn vị cm trước nhé.',
            tex: `120\\text{ mm} = 12\\text{ cm}`,
          },
          {
            level: 3,
            title: 'Lập tỉ số và rút gọn',
            content: 'Lấy AB (8 cm) chia cho CD (12 cm), rồi chia cả tử và mẫu cho 4 để được phân số tối giản.',
            tex: `\\dfrac{AB}{CD} = \\dfrac{8}{12} = \\dfrac{8:4}{12:4}`,
          },
        ]}
        fullSolution={
          <div className="space-y-1.5">
            <p>Đổi <MathFormula tex="CD = 120\text{ mm} = 12\text{ cm}" />.</p>
            <p>Khi đó hai đoạn thẳng đã cùng đơn vị là cm, ta tính:</p>
            <MathFormula tex={`\\dfrac{AB}{CD} = \\dfrac{8}{12} = \\dfrac{2}{3}`} block />
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="ratio-p1-input" className="text-sm font-semibold text-slate-700">
            <MathFormula tex="\dfrac{AB}{CD} =" />
          </label>
          <input
            id="ratio-p1-input"
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') checkPractice1();
            }}
            placeholder="Ví dụ: 2/3"
            className="w-40 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono font-semibold text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-100"
          />
          <span className="text-xs text-slate-500">Chấp nhận cả phân số tương đương (vd: 8/12)</span>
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
            Tỉ số của hai đoạn thẳng <MathFormula tex="AB" /> và <MathFormula tex="CD" /> là tỉ số độ dài của chúng theo <strong>cùng một đơn vị đo</strong>. Tỉ số này không phụ thuộc vào cách chọn đơn vị đo (chỉ cần chọn giống nhau cho cả hai đoạn).
          </p>
        </div>
      </div>
    </div>
  );
}
