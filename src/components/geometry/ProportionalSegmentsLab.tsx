import { useState } from 'react';
import { CheckCircle2, AlertCircle, Sparkles, RotateCcw } from 'lucide-react';
import { MathFormula } from '../common/MathFormula';
import {
  areSegmentsProportional,
  formatDecimalVN,
  formatFractionLatex,
  simplifyFraction,
} from '../../utils/math';

export function ProportionalSegmentsLab() {
  const [ab, setAb] = useState(4);
  const [cd, setCd] = useState(6);
  const [ef, setEf] = useState(8);
  const [gh, setGh] = useState(12);

  const isProp = areSegmentsProportional(ab, cd, ef, gh);
  const f1 = simplifyFraction(ab, cd);
  const f2 = simplifyFraction(ef, gh);

  const maxLen = 16;
  const segments = [
    { key: 'AB', value: ab, set: setAb, color: '#2563EB', bg: 'bg-sky-50/50', label: 'text-blue-800', max: 12 },
    { key: 'CD', value: cd, set: setCd, color: '#0284C7', bg: 'bg-sky-50/50', label: 'text-sky-800', max: 15 },
    { key: 'EF', value: ef, set: setEf, color: '#7C3AED', bg: 'bg-violet-50/50', label: 'text-violet-800', max: 16 },
    { key: 'GH', value: gh, set: setGh, color: '#D97706', bg: 'bg-amber-50/60', label: 'text-amber-800', max: 16 },
  ];

  const makeProportional = () => {
    const k = Math.max(1, Math.min(2, Math.floor((16 / Math.max(ab, cd)) * 10) / 10));
    const targetEf = Math.max(1, Math.min(16, Math.round(ab * k)));
    const targetGh = Math.max(1, Math.min(16, Math.round(cd * k)));
    // Choose a guaranteed exact integer multiplier if possible
    if (ab * 2 <= 16 && cd * 2 <= 16) {
      setEf(ab * 2);
      setGh(cd * 2);
    } else if (ab * 3 <= 16 && cd * 3 <= 16) {
      setEf(ab * 3);
      setGh(cd * 3);
    } else if (ab % 2 === 0 && cd % 2 === 0) {
      setEf(ab / 2);
      setGh(cd / 2);
    } else {
      setAb(4);
      setCd(6);
      setEf(8);
      setGh(12);
      void targetEf;
      void targetGh;
    }
  };

  return (
    <div className="rounded-3xl border-2 border-violet-200 bg-white overflow-hidden shadow-[0_10px_30px_-14px_rgba(124,58,237,0.28)]">
      <div className="bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
        <div>
          <p className="text-xs font-semibold text-purple-100">Khám phá trực quan</p>
          <h4 className="text-lg font-extrabold tracking-tight">
            So sánh bốn đoạn thẳng AB, CD, EF, GH
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={makeProportional}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-3 py-1.5 text-xs font-extrabold text-amber-950 hover:bg-amber-200 transition whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Tạo bộ tỉ lệ
          </button>
          <button
            type="button"
            onClick={() => {
              setAb(4);
              setCd(6);
              setEf(8);
              setGh(12);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 border border-white/35 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/30 transition whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Đặt lại
          </button>
        </div>
      </div>
      <div className="p-5 sm:p-6 space-y-5">

      {/* Visual bar diagram */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3">
        {segments.map((seg) => (
          <div key={seg.key} className="grid grid-cols-[54px_1fr_68px] items-center gap-3">
            <span className={`font-mono text-sm font-bold ${seg.label}`}>{seg.key}</span>
            <div className="h-7 rounded-lg bg-slate-200/60 overflow-hidden relative flex items-center">
              <div
                className="h-full rounded-lg transition-all duration-150 flex items-center justify-end pr-2"
                style={{
                  width: `${(seg.value / maxLen) * 100}%`,
                  backgroundColor: seg.color,
                  minWidth: '28px',
                }}
              >
                <span className="text-[11px] font-bold text-white font-mono tabular-nums">
                  {seg.value}
                </span>
              </div>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-600 text-right tabular-nums">
              {seg.value} cm
            </span>
          </div>
        ))}
      </div>

      {/* 4 sliders */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {segments.map((seg) => (
          <div key={seg.key} className={`rounded-xl border border-slate-200/70 p-3 space-y-1.5 ${seg.bg}`}>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className={seg.label}>{seg.key}</span>
              <span className="font-mono tabular-nums text-slate-700">{seg.value} cm</span>
            </div>
            <input
              type="range"
              min={1}
              max={seg.max}
              step={1}
              value={seg.value}
              aria-label={`Độ dài đoạn ${seg.key}`}
              onChange={(e) => seg.set(Number(e.target.value))}
              className="math-slider w-full"
              style={{ ['--slider-color' as string]: seg.color }}
            />
          </div>
        ))}
      </div>

      {/* Live proportionality result */}
      <div
        role="status"
        className={`rounded-xl border p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${
          isProp
            ? 'border-emerald-200 bg-emerald-50/85 text-emerald-950'
            : 'border-amber-200 bg-amber-50/85 text-amber-950'
        }`}
      >
        <div className="flex flex-wrap items-center gap-4 text-base">
          <div className="rounded-lg bg-white/90 border border-slate-200/70 px-3 py-1.5">
            <MathFormula
              tex={`\\dfrac{AB}{CD} = \\dfrac{${ab}}{${cd}} = ${formatFractionLatex(f1.num, f1.den)} \\approx ${formatDecimalVN(ab / cd, 2)}`}
            />
          </div>
          <span className="font-bold text-xl">{isProp ? '=' : '≠'}</span>
          <div className="rounded-lg bg-white/90 border border-slate-200/70 px-3 py-1.5">
            <MathFormula
              tex={`\\dfrac{EF}{GH} = \\dfrac{${ef}}{${gh}} = ${formatFractionLatex(f2.num, f2.den)} \\approx ${formatDecimalVN(ef / gh, 2)}`}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 font-bold text-sm shrink-0">
          {isProp ? (
            <>
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>Các đoạn thẳng tương ứng tỉ lệ</span>
            </>
          ) : (
            <>
              <AlertCircle className="h-5 w-5 text-amber-600" />
              <span>Các đoạn thẳng tương ứng chưa tỉ lệ</span>
            </>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
