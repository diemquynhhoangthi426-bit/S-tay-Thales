import { useRef, useState } from 'react';
import { RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { MathFormula } from '../common/MathFormula';
import { formatDecimalVN, formatFractionLatex, simplifyFraction } from '../../utils/math';

export function RatioSegmentLab() {
  const [abCm, setAbCm] = useState(6);
  const [cdCm, setCdCm] = useState(9);
  const [cdUnit, setCdUnit] = useState<'cm' | 'mm'>('cm');
  const [dragging, setDragging] = useState<'B' | 'D' | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const startX = 68;
  const pxPerCm = 34; // Max 12 cm => 408px => ends at 476 within 540 viewBox

  const updateFromPointer = (clientX: number, which: 'B' | 'D') => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((clientX - rect.left) / rect.width) * 540;
    const rawCm = (xSvg - startX) / pxPerCm;
    const clamped = Math.max(1, Math.min(12, Math.round(rawCm * 2) / 2));
    if (which === 'B') setAbCm(clamped);
    else setCdCm(clamped);
  };

  const cdDisplayVal = cdUnit === 'cm' ? cdCm : Math.round(cdCm * 10);
  // Multiply by 2 for exact half-cm integers before simplifying
  const frac = simplifyFraction(abCm * 2, cdCm * 2);
  const ratioVal = abCm / cdCm;

  return (
    <div className="rounded-3xl border-2 border-sky-200 bg-white overflow-hidden shadow-[0_10px_30px_-14px_rgba(2,132,199,0.28)]">
      <div className="bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
        <div>
          <p className="text-xs font-semibold text-cyan-100">Phòng thí nghiệm tương tác</p>
          <h4 className="text-lg font-extrabold tracking-tight">
            Kéo thả đầu mút B, D hoặc trượt thanh để khám phá tỉ số
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setAbCm(6);
            setCdCm(9);
            setCdUnit('cm');
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 border border-white/35 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/30 transition whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Đặt lại
        </button>
      </div>
      <div className="p-5 sm:p-6 space-y-5">

      {/* SVG interactive ruler canvas */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2 sm:p-3 overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox="0 0 540 190"
          className="w-full max-w-[600px] mx-auto geometry-interactive block"
          onPointerMove={(e) => {
            if (!dragging) return;
            updateFromPointer(e.clientX, dragging);
          }}
          onPointerUp={() => setDragging(null)}
          onPointerCancel={() => setDragging(null)}
        >
          {/* Ruler grid ticks */}
          {Array.from({ length: 13 }).map((_, i) => {
            const tx = startX + i * pxPerCm;
            return (
              <g key={i}>
                <line x1={tx} y1={24} x2={tx} y2={155} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 4" />
                <text
                  x={tx}
                  y={173}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#64748B"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {i}
                </text>
              </g>
            );
          })}
          <text x={500} y={173} fontSize="11" fill="#64748B" fontFamily="Be Vietnam Pro, sans-serif">
            cm
          </text>

          {/* Segment AB */}
          <line
            x1={startX}
            y1={60}
            x2={startX + abCm * pxPerCm}
            y2={60}
            stroke="#2563EB"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx={startX} cy={60} r="6.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
          <text x={startX - 20} y={64} fontSize="14" fontWeight="700" fill="#1E3A8A" textAnchor="middle">
            A
          </text>
          {/* Draggable B */}
          <g
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              setDragging('B');
            }}
            style={{ cursor: 'ew-resize' }}
          >
            <circle cx={startX + abCm * pxPerCm} cy={60} r="18" fill="transparent" />
            <circle
              cx={startX + abCm * pxPerCm}
              cy={60}
              r="9"
              fill={dragging === 'B' ? '#1D4ED8' : '#2563EB'}
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <text
              x={startX + abCm * pxPerCm + 18}
              y={64}
              fontSize="14"
              fontWeight="700"
              fill="#1E3A8A"
            >
              B
            </text>
          </g>
          <text
            x={startX + (abCm * pxPerCm) / 2}
            y={44}
            textAnchor="middle"
            fontSize="13"
            fontWeight="600"
            fill="#1D4ED8"
            fontFamily="IBM Plex Mono, monospace"
          >
            AB = {formatDecimalVN(abCm, 1)} cm
          </text>

          {/* Segment CD */}
          <line
            x1={startX}
            y1={124}
            x2={startX + cdCm * pxPerCm}
            y2={124}
            stroke="#7C3AED"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx={startX} cy={124} r="6.5" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3" />
          <text x={startX - 20} y={128} fontSize="14" fontWeight="700" fill="#4C1D95" textAnchor="middle">
            C
          </text>
          {/* Draggable D */}
          <g
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              setDragging('D');
            }}
            style={{ cursor: 'ew-resize' }}
          >
            <circle cx={startX + cdCm * pxPerCm} cy={124} r="18" fill="transparent" />
            <circle
              cx={startX + cdCm * pxPerCm}
              cy={124}
              r="9"
              fill={dragging === 'D' ? '#6D28D9' : '#7C3AED'}
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <text
              x={startX + cdCm * pxPerCm + 18}
              y={128}
              fontSize="14"
              fontWeight="700"
              fill="#4C1D95"
            >
              D
            </text>
          </g>
          <text
            x={startX + (cdCm * pxPerCm) / 2}
            y={108}
            textAnchor="middle"
            fontSize="13"
            fontWeight="600"
            fill="#6D28D9"
            fontFamily="IBM Plex Mono, monospace"
          >
            CD = {formatDecimalVN(cdDisplayVal, 1)} {cdUnit}
          </text>
        </svg>
      </div>

      {/* Sliders and unit switcher */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200/80 bg-sky-50/40 p-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="slider-ab" className="font-semibold text-blue-900">
              Độ dài đoạn AB
            </label>
            <span className="font-mono font-semibold text-blue-700 tabular-nums">
              {formatDecimalVN(abCm, 1)} cm
            </span>
          </div>
          <input
            id="slider-ab"
            type="range"
            min={1}
            max={12}
            step={0.5}
            value={abCm}
            onChange={(e) => setAbCm(Number(e.target.value))}
            className="math-slider w-full"
            style={{ ['--slider-color' as string]: '#2563EB' }}
          />
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-violet-50/40 p-4 space-y-2">
          <div className="flex items-center justify-between gap-2 text-sm">
            <label htmlFor="slider-cd" className="font-semibold text-violet-900">
              Độ dài đoạn CD
            </label>
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-violet-700 tabular-nums">
                {formatDecimalVN(cdDisplayVal, 1)} {cdUnit}
              </span>
              <div className="flex rounded-lg bg-white border border-violet-200 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setCdUnit('cm')}
                  className={`px-2 py-0.5 rounded-md font-semibold transition ${
                    cdUnit === 'cm' ? 'bg-violet-600 text-white' : 'text-slate-600 hover:text-violet-700'
                  }`}
                >
                  cm
                </button>
                <button
                  type="button"
                  onClick={() => setCdUnit('mm')}
                  className={`px-2 py-0.5 rounded-md font-semibold transition ${
                    cdUnit === 'mm' ? 'bg-violet-600 text-white' : 'text-slate-600 hover:text-violet-700'
                  }`}
                >
                  mm
                </button>
              </div>
            </div>
          </div>
          <input
            id="slider-cd"
            type="range"
            min={1}
            max={12}
            step={0.5}
            value={cdCm}
            onChange={(e) => setCdCm(Number(e.target.value))}
            className="math-slider w-full"
            style={{ ['--slider-color' as string]: '#7C3AED' }}
          />
        </div>
      </div>

      {/* Live ratio calculation card */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            {cdUnit === 'mm' ? (
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                Khác đơn vị! Đã tự động đổi CD = {cdDisplayVal} mm = {formatDecimalVN(cdCm, 1)} cm
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Cùng đơn vị đo (cm) – Có thể lập tỉ số trực tiếp
              </span>
            )}
          </div>
          <div className="text-slate-900">
            <MathFormula
              tex={`\\dfrac{AB}{CD} = \\dfrac{${formatDecimalVN(abCm, 1)}}{${formatDecimalVN(cdCm, 1)}} = ${formatFractionLatex(frac.num, frac.den)} \\approx ${formatDecimalVN(ratioVal, 3)}`}
            />
          </div>
        </div>
        <div className="text-left sm:text-right shrink-0">
          <p className="text-xs text-slate-500">Tỉ số rút gọn</p>
          <p className="font-mono text-2xl font-bold text-blue-700 tabular-nums">
            {frac.den === 1 ? frac.num : `${frac.num}/${frac.den}`}
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
