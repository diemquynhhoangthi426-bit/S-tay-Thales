import { useRef, useState } from 'react';
import { RotateCcw, Move } from 'lucide-react';
import { MathFormula } from '../common/MathFormula';
import { formatDecimalVN } from '../../utils/math';

type HighlightMode = 'am_mb' | 'am_ab' | 'mb_ab';

interface ThalesDynamicSVGProps {
  onExplore?: (tValue: number) => void;
}

// Fixed triangle vertices in SVG coordinate space (460 x 330)
const A = { x: 225, y: 40 };
const B = { x: 64, y: 282 };
const C = { x: 402, y: 282 };

// Scale so AB ≈ 10 cm, AC ≈ 12 cm for intuitive textbook numbers
const AB_REAL = 10;
const AC_REAL = 12;

function lerp(p1: { x: number; y: number }, p2: { x: number; y: number }, t: number) {
  return { x: p1.x + (p2.x - p1.x) * t, y: p1.y + (p2.y - p1.y) * t };
}

function ParallelChevrons({
  x1,
  y1,
  x2,
  y2,
  color,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g transform={`translate(${mx}, ${my}) rotate(${angle})`}>
      <path d="M-7 -5L-1 0L-7 5" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1 -5L7 0L1 5" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function ThalesDynamicSVG({ onExplore }: ThalesDynamicSVGProps) {
  const [t, setT] = useState(0.45);
  const [mode, setMode] = useState<HighlightMode>('am_mb');
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const M = lerp(A, B, t);
  const N = lerp(A, C, t);

  // Underlying exact mathematical lengths (single source of truth)
  const am = AB_REAL * t;
  const mb = AB_REAL * (1 - t);
  const an = AC_REAL * t;
  const nc = AC_REAL * (1 - t);

  const ratioAM_AB = t;
  const ratioAN_AC = t;
  const ratioAM_MB = t / (1 - t);
  const ratioAN_NC = t / (1 - t);
  const ratioMB_AB = 1 - t;
  const ratioNC_AC = 1 - t;

  const updateFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * 460;
    const py = ((clientY - rect.top) / rect.height) * 330;

    // Project onto vector AB
    const vx = B.x - A.x;
    const vy = B.y - A.y;
    const lenSq = vx * vx + vy * vy;
    const rawT = ((px - A.x) * vx + (py - A.y) * vy) / lenSq;
    // Constrain to avoid degenerate triangle or zero denominator
    const clamped = Math.max(0.18, Math.min(0.84, rawT));
    setT(clamped);
    onExplore?.(clamped);
  };

  const handleSlider = (val: number) => {
    setT(val);
    onExplore?.(val);
  };

  // Colors per active highlight equation
  const colorAM = mode === 'am_mb' || mode === 'am_ab' ? '#2563EB' : '#94A3B8';
  const colorAN = mode === 'am_mb' || mode === 'am_ab' ? '#2563EB' : '#94A3B8';
  const colorMB = mode === 'am_mb' ? '#7C3AED' : mode === 'mb_ab' ? '#D97706' : '#94A3B8';
  const colorNC = mode === 'am_mb' ? '#7C3AED' : mode === 'mb_ab' ? '#D97706' : '#94A3B8';
  const widthAM = mode === 'am_mb' || mode === 'am_ab' ? 5.5 : 2.5;
  const widthMB = mode === 'am_mb' || mode === 'mb_ab' ? 5.5 : 2.5;

  return (
    <div className="rounded-3xl border-2 border-indigo-200 bg-white overflow-hidden shadow-[0_10px_30px_-14px_rgba(79,70,229,0.28)]">
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
        <div>
          <p className="text-xs font-semibold text-indigo-100">Hình học động Thalès</p>
          <h4 className="text-lg font-extrabold tracking-tight">
            Kéo điểm M trên cạnh AB (MN luôn song song với BC)
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setT(0.45)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 border border-white/35 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/30 transition whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Đặt lại hình vẽ
        </button>
      </div>
      <div className="p-5 sm:p-6 space-y-5">

      {/* Mode selector tabs to highlight corresponding segments */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Làm nổi bật cặp tỉ số:</span>
        {[
          { id: 'am_mb' as HighlightMode, label: 'AM / MB = AN / NC' },
          { id: 'am_ab' as HighlightMode, label: 'AM / AB = AN / AC' },
          { id: 'mb_ab' as HighlightMode, label: 'MB / AB = NC / AC' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition whitespace-nowrap shrink-0 ${
              mode === tab.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Two-zone layout: Interactive SVG Stage + Real-time readout deck */}
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] items-center">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2 sm:p-3">
          <svg
            ref={svgRef}
            viewBox="0 0 460 330"
            className="w-full max-w-[480px] mx-auto geometry-interactive block"
            onPointerMove={(e) => {
              if (!dragging) return;
              updateFromPointer(e.clientX, e.clientY);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          >
            {/* Subtle triangle interior fill */}
            <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#EFF6FF" fillOpacity="0.65" />
            <polygon points={`${A.x},${A.y} ${M.x},${M.y} ${N.x},${N.y}`} fill="#DBEAFE" fillOpacity="0.55" />

            {/* Side AB segments */}
            <line x1={A.x} y1={A.y} x2={M.x} y2={M.y} stroke={colorAM} strokeWidth={widthAM} strokeLinecap="round" />
            <line x1={M.x} y1={M.y} x2={B.x} y2={B.y} stroke={colorMB} strokeWidth={widthMB} strokeLinecap="round" />

            {/* Side AC segments */}
            <line x1={A.x} y1={A.y} x2={N.x} y2={N.y} stroke={colorAN} strokeWidth={widthAM} strokeLinecap="round" />
            <line x1={N.x} y1={N.y} x2={C.x} y2={C.y} stroke={colorNC} strokeWidth={widthMB} strokeLinecap="round" />

            {/* Outer AB / AC thin highlight bracket cue when mode involves full side */}
            {(mode === 'am_ab' || mode === 'mb_ab') && (
              <>
                <line x1={A.x - 14} y1={A.y - 4} x2={B.x - 14} y2={B.y - 4} stroke="#0F172A" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.45" />
                <line x1={A.x + 14} y1={A.y - 4} x2={C.x + 14} y2={C.y - 4} stroke="#0F172A" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.45" />
              </>
            )}

            {/* Base BC and parallel segment MN */}
            <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
            <line x1={M.x} y1={M.y} x2={N.x} y2={N.y} stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />

            {/* Parallel chevrons */}
            <ParallelChevrons x1={M.x} y1={M.y} x2={N.x} y2={N.y} color="#047857" />
            <ParallelChevrons x1={B.x} y1={B.y} x2={C.x} y2={C.y} color="#047857" />

            {/* Length labels placed clearly outside triangle */}
            <text
              x={(A.x + M.x) / 2 - 22}
              y={(A.y + M.y) / 2 - 2}
              textAnchor="end"
              fontSize="12.5"
              fontWeight="600"
              fill={mode === 'am_mb' || mode === 'am_ab' ? '#1D4ED8' : '#475569'}
              fontFamily="IBM Plex Mono, monospace"
            >
              {formatDecimalVN(am, 1)}
            </text>
            <text
              x={(M.x + B.x) / 2 - 22}
              y={(M.y + B.y) / 2 + 4}
              textAnchor="end"
              fontSize="12.5"
              fontWeight="600"
              fill={mode === 'am_mb' ? '#6D28D9' : mode === 'mb_ab' ? '#B45309' : '#475569'}
              fontFamily="IBM Plex Mono, monospace"
            >
              {formatDecimalVN(mb, 1)}
            </text>
            <text
              x={(A.x + N.x) / 2 + 22}
              y={(A.y + N.y) / 2 - 2}
              textAnchor="start"
              fontSize="12.5"
              fontWeight="600"
              fill={mode === 'am_mb' || mode === 'am_ab' ? '#1D4ED8' : '#475569'}
              fontFamily="IBM Plex Mono, monospace"
            >
              {formatDecimalVN(an, 1)}
            </text>
            <text
              x={(N.x + C.x) / 2 + 22}
              y={(N.y + C.y) / 2 + 4}
              textAnchor="start"
              fontSize="12.5"
              fontWeight="600"
              fill={mode === 'am_mb' ? '#6D28D9' : mode === 'mb_ab' ? '#B45309' : '#475569'}
              fontFamily="IBM Plex Mono, monospace"
            >
              {formatDecimalVN(nc, 1)}
            </text>

            {/* Fixed vertices A, B, C */}
            {[
              { p: A, label: 'A', dx: 0, dy: -16 },
              { p: B, label: 'B', dx: -18, dy: 12 },
              { p: C, label: 'C', dx: 18, dy: 12 },
            ].map((v) => (
              <g key={v.label}>
                <circle cx={v.p.x} cy={v.p.y} r="5.5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={v.p.x + v.dx}
                  y={v.p.y + v.dy}
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="800"
                  fill="#0F172A"
                >
                  {v.label}
                </text>
              </g>
            ))}

            {/* Auto-tracking point N */}
            <circle cx={N.x} cy={N.y} r="6" fill="#059669" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x={N.x + 17} y={N.y - 6} fontSize="14.5" fontWeight="800" fill="#065F46">
              N
            </text>

            {/* Draggable handle M */}
            <g
              onPointerDown={(e) => {
                (e.target as Element).setPointerCapture?.(e.pointerId);
                setDragging(true);
              }}
              style={{ cursor: 'grab' }}
            >
              <circle cx={M.x} cy={M.y} r="22" fill="rgba(37,99,235,0.12)" />
              <circle
                cx={M.x}
                cy={M.y}
                r="9.5"
                fill={dragging ? '#1D4ED8' : '#2563EB'}
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              <text x={M.x - 20} y={M.y - 6} textAnchor="end" fontSize="14.5" fontWeight="800" fill="#1D4ED8">
                M
              </text>
            </g>

            {/* Parallel legend inside canvas bottom */}
            <text
              x={233}
              y={316}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="600"
              fill="#047857"
            >
              Luôn thỏa mãn: MN ∥ BC  (AB = 10 cm, AC = 12 cm)
            </text>
          </svg>

          {/* Accessible slider alternative for touch precision */}
          <div className="mt-2 px-2 pb-1 flex items-center gap-3">
            <Move className="h-4 w-4 text-blue-600 shrink-0" />
            <label htmlFor="thales-m-slider" className="sr-only">
              Vị trí điểm M trên cạnh AB
            </label>
            <input
              id="thales-m-slider"
              type="range"
              min={0.18}
              max={0.84}
              step={0.01}
              value={t}
              onChange={(e) => handleSlider(Number(e.target.value))}
              className="math-slider flex-1"
              style={{ ['--slider-color' as string]: '#2563EB' }}
            />
            <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums w-16 text-right">
              {Math.round(t * 100)}% AB
            </span>
          </div>
        </div>

        {/* Live data deck */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-blue-100 bg-sky-50/70 p-3">
              <p className="text-xs text-blue-700 font-medium">AM / MB</p>
              <p className="font-mono text-lg font-bold text-blue-900 tabular-nums">
                {formatDecimalVN(ratioAM_MB, 3)}
              </p>
            </div>
            <div className="rounded-xl border border-blue-100 bg-sky-50/70 p-3">
              <p className="text-xs text-blue-700 font-medium">AN / NC</p>
              <p className="font-mono text-lg font-bold text-blue-900 tabular-nums">
                {formatDecimalVN(ratioAN_NC, 3)}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-2.5 text-sm">
            <div
              className={`rounded-lg px-3 py-2 border transition ${
                mode === 'am_mb' ? 'bg-violet-50 border-violet-200' : 'bg-white border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <MathFormula tex={`\\dfrac{AM}{MB} = \\dfrac{AN}{NC}`} />
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  {formatDecimalVN(ratioAM_MB, 2)} = {formatDecimalVN(ratioAN_NC, 2)}
                </span>
              </div>
            </div>

            <div
              className={`rounded-lg px-3 py-2 border transition ${
                mode === 'am_ab' ? 'bg-sky-50 border-sky-200' : 'bg-white border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <MathFormula tex={`\\dfrac{AM}{AB} = \\dfrac{AN}{AC}`} />
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  {formatDecimalVN(ratioAM_AB, 2)} = {formatDecimalVN(ratioAN_AC, 2)}
                </span>
              </div>
            </div>

            <div
              className={`rounded-lg px-3 py-2 border transition ${
                mode === 'mb_ab' ? 'bg-amber-50 border-amber-200' : 'bg-white border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <MathFormula tex={`\\dfrac{MB}{AB} = \\dfrac{NC}{AC}`} />
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  {formatDecimalVN(ratioMB_AB, 2)} = {formatDecimalVN(ratioNC_AC, 2)}
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-600 px-1">
            Nhận xét: dù điểm M di chuyển đến đâu trên AB, điểm N vẫn tự động chạy sao cho{' '}
            <strong className="text-emerald-700">MN ∥ BC</strong>, và cả ba cặp tỉ số luôn bằng nhau.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
