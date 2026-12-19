import { useState } from 'react';
import { MathFormula } from '../common/MathFormula';
import { PracticeCard } from '../common/PracticeCard';
import { isMathAnswerCorrect } from '../../utils/math';
import { fireCelebrationConfetti } from '../../utils/celebration';

interface ApplicationsSectionProps {
  practiceCompleted: Record<string, boolean>;
  onMarkPracticeDone: (key: string) => void;
}

export function ApplicationsSection({
  practiceCompleted,
  onMarkPracticeDone,
}: ApplicationsSectionProps) {
  // Problem 1: River crossing MB = 24 m
  const [ans1, setAns1] = useState('');
  const [att1, setAtt1] = useState(false);
  const [fb1, setFb1] = useState<{ type: 'correct' | 'incorrect' | 'invalid'; message: string; detail?: string } | null>(null);

  // Problem 2: Roof truss AN = 3 m
  const [ans2, setAns2] = useState('');
  const [att2, setAtt2] = useState(false);
  const [fb2, setFb2] = useState<{ type: 'correct' | 'incorrect' | 'invalid'; message: string; detail?: string } | null>(null);

  // Problem 3: A-frame bookshelf parallel check
  const [ans3, setAns3] = useState<string | null>(null);
  const [att3, setAtt3] = useState(false);
  const [fb3, setFb3] = useState<{ type: 'correct' | 'incorrect' | 'invalid'; message: string; detail?: string } | null>(null);

  const check1 = () => {
    setAtt1(true);
    const res = isMathAnswerCorrect(ans1, 24, 0.05);
    if (res.status === 'empty') {
      setFb1({ type: 'invalid', message: 'Em hãy nhập độ dài MB trước khi kiểm tra nhé.' });
      return;
    }
    if (res.status === 'invalid') {
      setFb1({ type: 'invalid', message: 'Hãy nhập một số hợp lệ (ví dụ: 24).' });
      return;
    }
    if (res.status === 'correct') {
      setFb1({
        type: 'correct',
        message: 'Chính xác! Khoảng cách MB qua sông là 24 m!',
        detail: 'Áp dụng định lí Thalès: AM/MB = AN/NC ⇒ 18/MB = 12/16 ⇒ MB = (18 · 16) : 12 = 24 m.',
      });
      if (!practiceCompleted['app_p1']) {
        onMarkPracticeDone('app_p1');
        fireCelebrationConfetti('small');
      }
    } else {
      setFb1({
        type: 'incorrect',
        message: 'Chưa đúng rồi! Hãy kiểm tra lại cách ghép tỉ số tương ứng nhé.',
        detail: 'AM tương ứng với AN, còn MB tương ứng với NC.',
      });
    }
  };

  const check2 = () => {
    setAtt2(true);
    const res = isMathAnswerCorrect(ans2, 3, 0.02);
    if (res.status === 'empty') {
      setFb2({ type: 'invalid', message: 'Em hãy nhập độ dài AN trước khi kiểm tra nhé.' });
      return;
    }
    if (res.status === 'invalid') {
      setFb2({ type: 'invalid', message: 'Hãy nhập một số hợp lệ (có thể dùng dấu phẩy hoặc dấu chấm).' });
      return;
    }
    if (res.status === 'correct') {
      setFb2({
        type: 'correct',
        message: 'Tuyệt vời! Độ dài đoạn AN đúng bằng 3 m!',
        detail: 'Vì MN ∥ BC nên AM/AB = AN/AC ⇒ 2,4/6 = AN/7,5 ⇒ AN = (2,4 · 7,5) : 6 = 3 m.',
      });
      if (!practiceCompleted['app_p2']) {
        onMarkPracticeDone('app_p2');
        fireCelebrationConfetti('small');
      }
    } else {
      setFb2({
        type: 'incorrect',
        message: 'Chưa chính xác! Chú ý đề bài cho cả cạnh AB = 6 m và AC = 7,5 m.',
        detail: 'Em hãy dùng hệ thức AM/AB = AN/AC nhé.',
      });
    }
  };

  const check3 = () => {
    setAtt3(true);
    if (!ans3) {
      setFb3({ type: 'invalid', message: 'Em hãy chọn một nhận định trước khi kiểm tra nhé.' });
      return;
    }
    if (ans3 === 'parallel') {
      setFb3({
        type: 'correct',
        message: 'Chuẩn xác! Thanh kệ MN song song với mặt sàn BC!',
        detail: 'Ta có AM/MB = 30/45 = 2/3 và AN/NC = 36/54 = 2/3. Theo định lí Thalès đảo, MN ∥ BC nên đặt sách sẽ không bị nghiêng!',
      });
      if (!practiceCompleted['app_p3']) {
        onMarkPracticeDone('app_p3');
        fireCelebrationConfetti('small');
      }
    } else {
      setFb3({
        type: 'incorrect',
        message: 'Chưa đúng rồi! Em thử rút gọn hai phân số 30/45 và 36/54 xem nhé.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-600">Mục 6 · Vận dụng thực tế</p>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Ứng dụng định lí Thalès trong cuộc sống
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          Hãy giải quyết ba tình huống thực tế sau bằng chính kiến thức định lí Thalès thuận và đảo vừa học!
        </p>
      </div>

      {/* Real-world problem 1: River */}
      <PracticeCard
        badge="Bài toán thực tế 1 · Đo đạc gián tiếp"
        title="Tính khoảng cách MB giữa hai bên bờ sông"
        prompt={
          <div className="space-y-2">
            <p>
              Người ta cần tính khoảng cách từ cột mốc <strong>M</strong> (bờ bên này) đến cột mốc <strong>B</strong> (bờ bên kia) qua một khúc sông. Dọc theo con đường/cầu thẳng <MathFormula tex="AC" />, các kĩ sư xác định được hai đường ngắm song song <MathFormula tex="MN \parallel BC" /> (<MathFormula tex="M \in AB,\; N \in AC" />) và đo được trực tiếp:
            </p>
            <p className="font-medium text-slate-900">
              <MathFormula tex="AM = 18\text{ m},\quad AN = 12\text{ m},\quad NC = 16\text{ m}" />.
            </p>
            <p>Hãy tính khoảng cách <MathFormula tex="MB" /> (đơn vị: mét).</p>
          </div>
        }
        diagram={
          <svg viewBox="0 0 320 235" className="w-full max-w-[320px] block rounded-lg overflow-hidden" role="img" aria-label="Sơ đồ đo khoảng cách MB qua sông bằng định lí Thalès">
            {/* Ground */}
            <rect x="0" y="0" width="320" height="235" fill="#DCFCE7" />
            {/* River channel running horizontally between M and B */}
            <path d="M0 124 Q80 116 160 126 T320 120 L320 176 Q240 184 160 174 T0 180 Z" fill="#7DD3FC" />
            <path d="M22 148 Q52 142 82 148" stroke="#E0F2FE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M180 154 Q212 148 244 154" stroke="#E0F2FE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Concrete walkway along AC */}
            <line x1="150" y1="24" x2="275" y2="205" stroke="#E2E8F0" strokeWidth="14" strokeLinecap="round" />
            <line x1="150" y1="24" x2="275" y2="205" stroke="#94A3B8" strokeWidth="1" strokeDasharray="4 4" />
            {/* Triangle edges */}
            <line x1="150" y1="24" x2="97" y2="108" stroke="#2563EB" strokeWidth="3" />
            <line x1="97" y1="108" x2="38" y2="205" stroke="#E11D48" strokeWidth="3.5" strokeDasharray="6 4" />
            <line x1="150" y1="24" x2="210" y2="108" stroke="#2563EB" strokeWidth="3" />
            <line x1="210" y1="108" x2="275" y2="205" stroke="#7C3AED" strokeWidth="3" />
            {/* Parallel segments MN & BC */}
            <line x1="97" y1="108" x2="210" y2="108" stroke="#059669" strokeWidth="3" />
            <line x1="38" y1="205" x2="275" y2="205" stroke="#059669" strokeWidth="3" />
            <path d="M149 104 L155 108 L149 112" fill="none" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
            <path d="M149 201 L155 205 L149 209" fill="none" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
            {/* Labels */}
            <text x="108" y="64" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#1D4ED8" fontFamily="IBM Plex Mono, monospace">18 m</text>
            <text x="58" y="156" textAnchor="end" fontSize="12" fontWeight="800" fill="#BE123C" fontFamily="IBM Plex Mono, monospace">MB = ?</text>
            <text x="194" y="64" textAnchor="start" fontSize="11.5" fontWeight="700" fill="#1D4ED8" fontFamily="IBM Plex Mono, monospace">12 m</text>
            <text x="255" y="156" textAnchor="start" fontSize="11.5" fontWeight="700" fill="#6D28D9" fontFamily="IBM Plex Mono, monospace">16 m</text>
            <text x="152" y="123" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">MN ∥ BC</text>
            <text x="152" y="224" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">Đường bờ bên kia sông (cầu đi dọc AC)</text>
            {/* Points */}
            {[
              { x: 150, y: 24, l: 'A', dx: 0, dy: -10 },
              { x: 97, y: 108, l: 'M', dx: -14, dy: -2 },
              { x: 210, y: 108, l: 'N', dx: 15, dy: -2 },
              { x: 38, y: 205, l: 'B', dx: -13, dy: 6 },
              { x: 275, y: 205, l: 'C', dx: 13, dy: 6 },
            ].map((p) => (
              <g key={p.l}>
                <circle cx={p.x} cy={p.y} r="4.5" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x={p.x + p.dx} y={p.y + p.dy} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0F172A">{p.l}</text>
              </g>
            ))}
          </svg>
        }
        completed={Boolean(practiceCompleted['app_p1'])}
        hasAttempted={att1}
        feedback={fb1}
        onCheck={check1}
        onReset={() => {
          setAns1('');
          setAtt1(false);
          setFb1(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Xác định công cụ',
            content: 'Trong tam giác ABC có MN ∥ BC, ta áp dụng định lí Thalès thuận để tính đoạn chưa biết.',
          },
          {
            level: 2,
            title: 'Lập tỉ lệ thức',
            content: 'Ghép hai cặp đoạn thẳng tương ứng trên AB và AC:',
            tex: `\\dfrac{AM}{MB} = \\dfrac{AN}{NC} \\implies \\dfrac{18}{MB} = \\dfrac{12}{16}`,
          },
          {
            level: 3,
            title: 'Tính giá trị MB',
            content: 'Nhân chéo rồi chia cho 12:',
            tex: `MB = \\dfrac{18 \\cdot 16}{12}`,
          },
        ]}
        fullSolution={
          <div className="space-y-1.5">
            <p>Xét <MathFormula tex="\triangle ABC" /> có <MathFormula tex="MN \parallel BC" /> (<MathFormula tex="M \in AB,\; N \in AC" />).</p>
            <p>Theo định lí Thalès:</p>
            <MathFormula tex={`\\dfrac{AM}{MB} = \\dfrac{AN}{NC} \\implies \\dfrac{18}{MB} = \\dfrac{12}{16} \\implies MB = \\dfrac{18 \\cdot 16}{12} = 24\\text{ (m)}`} block />
            <p>Vậy khoảng cách giữa hai cột mốc M và B là <strong>24 m</strong>.</p>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="app-p1-input" className="text-sm font-semibold text-slate-700">
            <MathFormula tex="MB =" />
          </label>
          <input
            id="app-p1-input"
            type="text"
            value={ans1}
            onChange={(e) => setAns1(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') check1(); }}
            placeholder="Nhập số..."
            className="w-36 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono font-semibold text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-100"
          />
          <span className="text-sm text-slate-600 font-medium">m</span>
        </div>
      </PracticeCard>

      {/* Real-world problem 2: Roof truss */}
      <PracticeCard
        badge="Bài toán thực tế 2 · Thiết kế công trình"
        title="Tính vị trí gắn thanh giằng trên giàn mái thép"
        prompt={
          <div className="space-y-2">
            <p>
              Một khung vì kèo mái nhà có dạng tam giác <MathFormula tex="ABC" />. Kĩ sư lắp thanh giằng ngang <MathFormula tex="MN" /> song song với dầm đáy <MathFormula tex="BC" /> (<MathFormula tex="M \in AB,\; N \in AC" />).
            </p>
            <p className="font-medium text-slate-900">
              Biết <MathFormula tex="AM = 2{,}4\text{ m},\quad AB = 6\text{ m},\quad AC = 7{,}5\text{ m}" />.
            </p>
            <p>Tính độ dài đoạn kèo <MathFormula tex="AN" /> để đánh dấu đúng vị trí hàn điểm N (đơn vị: mét).</p>
          </div>
        }
        diagram={
          <svg viewBox="0 0 320 220" className="w-full max-w-[320px] block rounded-lg overflow-hidden" role="img" aria-label="Sơ đồ giàn mái thép tam giác ABC có thanh giằng ngang MN song song BC">
            <rect x="0" y="0" width="320" height="220" fill="#F8FAFC" />
            {/* Roof shading */}
            <polygon points="145,28 32,182 288,182" fill="#EFF6FF" />
            {/* Steel beams */}
            <line x1="145" y1="28" x2="32" y2="182" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
            <line x1="145" y1="28" x2="288" y2="182" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
            <line x1="32" y1="182" x2="288" y2="182" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
            {/* Highlighted AM & AN */}
            <line x1="145" y1="28" x2="100" y2="90" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" />
            <line x1="145" y1="28" x2="202" y2="90" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" />
            {/* Horizontal brace MN */}
            <line x1="100" y1="90" x2="202" y2="90" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
            <text x="151" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">MN ∥ BC</text>
            {/* Support pillar stub lines */}
            <rect x="28" y="182" width="12" height="20" fill="#94A3B8" />
            <rect x="280" y="182" width="12" height="20" fill="#94A3B8" />
            {/* Labels */}
            <text x="114" y="57" textAnchor="end" fontSize="11" fontWeight="700" fill="#1D4ED8" fontFamily="IBM Plex Mono, monospace">2,4 m</text>
            <text x="64" y="128" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#334155" fontFamily="IBM Plex Mono, monospace">AB=6m</text>
            <text x="184" y="57" textAnchor="start" fontSize="11" fontWeight="700" fill="#6D28D9" fontFamily="IBM Plex Mono, monospace">AN=?</text>
            <text x="255" y="128" textAnchor="start" fontSize="10.5" fontWeight="600" fill="#334155" fontFamily="IBM Plex Mono, monospace">AC=7,5m</text>
            {/* Vertices */}
            {[
              { x: 145, y: 28, l: 'A', dx: 0, dy: -11 },
              { x: 32, y: 182, l: 'B', dx: -14, dy: 4 },
              { x: 288, y: 182, l: 'C', dx: 14, dy: 4 },
              { x: 100, y: 90, l: 'M', dx: -15, dy: -2 },
              { x: 202, y: 90, l: 'N', dx: 15, dy: -2 },
            ].map((p) => (
              <g key={p.l}>
                <circle cx={p.x} cy={p.y} r="4.5" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
                <text x={p.x + p.dx} y={p.y + p.dy} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0F172A">{p.l}</text>
              </g>
            ))}
          </svg>
        }
        completed={Boolean(practiceCompleted['app_p2'])}
        hasAttempted={att2}
        feedback={fb2}
        onCheck={check2}
        onReset={() => {
          setAns2('');
          setAtt2(false);
          setFb2(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Chọn đúng hệ thức Thalès',
            content: 'Vì đề bài cho độ dài toàn bộ cạnh AB và AC, hãy chọn hệ thức có AB và AC ở mẫu số.',
          },
          {
            level: 2,
            title: 'Thay số vào tỉ lệ thức',
            content: 'Viết tỉ lệ thức AM/AB = AN/AC:',
            tex: `\\dfrac{AM}{AB} = \\dfrac{AN}{AC} \\implies \\dfrac{2{,}4}{6} = \\dfrac{AN}{7{,}5}`,
          },
          {
            level: 3,
            title: 'Tính giá trị AN',
            content: 'Nhớ rằng 2,4 / 6 = 0,4. Hãy nhân 0,4 với 7,5.',
            tex: `AN = 0{,}4 \\cdot 7{,}5 = 3`,
          },
        ]}
        fullSolution={
          <div className="space-y-1.5">
            <p>Trong <MathFormula tex="\triangle ABC" />, do <MathFormula tex="MN \parallel BC" /> nên theo định lí Thalès:</p>
            <MathFormula tex={`\\dfrac{AM}{AB} = \\dfrac{AN}{AC} \\implies \\dfrac{2{,}4}{6} = \\dfrac{AN}{7{,}5} \\implies AN = \\dfrac{2{,}4 \\cdot 7{,}5}{6} = 3\\text{ (m)}`} block />
            <p>Vậy cần đánh dấu điểm N cách đỉnh A một đoạn <strong>3 m</strong>.</p>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="app-p2-input" className="text-sm font-semibold text-slate-700">
            <MathFormula tex="AN =" />
          </label>
          <input
            id="app-p2-input"
            type="text"
            value={ans2}
            onChange={(e) => setAns2(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') check2(); }}
            placeholder="Nhập số..."
            className="w-36 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono font-semibold text-slate-900 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-100"
          />
          <span className="text-sm text-slate-600 font-medium">m</span>
        </div>
      </PracticeCard>

      {/* Real-world problem 3: A-frame bookshelf using Converse Thales */}
      <PracticeCard
        badge="Bài toán thực tế 3 · Vận dụng định lí đảo"
        title="Kiểm tra thanh kệ sách chữ A có song song mặt sàn không"
        prompt={
          <div className="space-y-2">
            <p>
              Một chiếc giá sách chữ A có khung dạng tam giác <MathFormula tex="ABC" /> đặt trên mặt sàn <MathFormula tex="BC" />. Sau khi gắn thanh gỗ đỡ <MathFormula tex="MN" />, bạn An đo được:
            </p>
            <p className="font-medium text-slate-900">
              <MathFormula tex="AM = 30\text{ cm},\; MB = 45\text{ cm},\; AN = 36\text{ cm},\; NC = 54\text{ cm}" />.
            </p>
            <p>Hỏi thanh kệ <MathFormula tex="MN" /> đã nằm song song với mặt sàn <MathFormula tex="BC" /> chưa?</p>
          </div>
        }
        completed={Boolean(practiceCompleted['app_p3'])}
        hasAttempted={att3}
        feedback={fb3}
        onCheck={check3}
        onReset={() => {
          setAns3(null);
          setAtt3(false);
          setFb3(null);
        }}
        hints={[
          {
            level: 1,
            title: 'Dùng định lí Thalès đảo',
            content: 'Để kiểm tra MN có song song với BC hay không, hãy so sánh hai tỉ số AM/MB và AN/NC.',
          },
          {
            level: 2,
            title: 'Rút gọn AM/MB',
            content: 'Chia cả tử và mẫu của 30/45 cho 15.',
            tex: `\\dfrac{AM}{MB} = \\dfrac{30}{45} = \\dfrac{2}{3}`,
          },
          {
            level: 3,
            title: 'Rút gọn AN/NC và so sánh',
            content: 'Chia cả tử và mẫu của 36/54 cho 18 rồi so sánh với 2/3.',
            tex: `\\dfrac{AN}{NC} = \\dfrac{36}{54} = \\dfrac{2}{3}`,
          },
        ]}
        fullSolution={
          <p>
            Ta có <MathFormula tex="\dfrac{AM}{MB} = \dfrac{30}{45} = \dfrac{2}{3}" /> và <MathFormula tex="\dfrac{AN}{NC} = \dfrac{36}{54} = \dfrac{2}{3}" />.
            Vì <MathFormula tex="\dfrac{AM}{MB} = \dfrac{AN}{NC} = \dfrac{2}{3}" /> nên theo định lí Thalès đảo, thanh kệ <strong>MN ∥ BC</strong> (đã song song với mặt sàn).
          </p>
        }
      >
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { id: 'parallel', text: 'Rồi, vì AM/MB = AN/NC = 2/3 nên MN ∥ BC.' },
            { id: 'not_parallel', text: 'Chưa song song, vì AM ≠ AN và MB ≠ NC.' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setAns3(opt.id)}
              className={`text-left rounded-xl border p-3.5 text-sm transition font-semibold ${
                ans3 === opt.id
                  ? 'border-violet-500 bg-violet-50 text-violet-950 ring-2 ring-violet-100'
                  : 'border-slate-200 bg-slate-50/50 text-slate-800 hover:bg-white hover:border-violet-300'
              }`}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </PracticeCard>
    </div>
  );
}
