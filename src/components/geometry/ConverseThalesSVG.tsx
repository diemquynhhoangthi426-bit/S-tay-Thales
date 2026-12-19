import { useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, Crosshair, RotateCcw } from 'lucide-react';
import { formatDecimalVN } from '../../utils/math';

const A = { x: 225, y: 40 };
const B = { x: 64, y: 282 };
const C = { x: 402, y: 282 };

const AB_REAL = 10;
const AC_REAL = 12;

function lerp(p1: { x: number; y: number }, p2: { x: number; y: number }, t: number) {
  return { x: p1.x + (p2.x - p1.x) * t, y: p1.y + (p2.y - p1.y) * t };
}

function projectT(px: number, py: number, p1: { x: number; y: number }, p2: { x: number; y: number }) {
  const vx = p2.x - p1.x;
  const vy = p2.y - p1.y;
  const raw = ((px - p1.x) * vx + (py - p1.y) * vy) / (vx * vx + vy * vy);
  return Math.max(0.18, Math.min(0.84, raw));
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
      <path d="M-7 -5L-1 0L-7 5" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1 -5L7 0L1 5" fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function ConverseThalesSVG() {
  const [tM, setTM] = useState(0.4);
  const [tN, setTN] = useState(0.62);
  const [dragging, setDragging] = useState<'M' | 'N' | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const M = lerp(A, B, tM);
  const N = lerp(A, C, tN);

  // Underlying EXACT unrounded values used for parallel verification!
  const am = AB_REAL * tM;
  const mb = AB_REAL * (1 - tM);
  const an = AC_REAL * tN;
  const nc = AC_REAL * (1 - tN);

  const rawRatioM = tM / (1 - tM);
  const rawRatioN = tN / (1 - tN);
  // Compare exact underlying parameters with small geometric tolerance (never compare rounded strings!)
  const isParallel = Math.abs(tM - tN) < 0.015;

  const updatePointer = (clientX: number, clientY: number, which: 'M' | 'N') => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * 460;
    const py = ((clientY - rect.top) / rect.height) * 330;
    if (which === 'M') setTM(projectT(px, py, A, B));
    else setTN(projectT(px, py, A, C));
  };

  return (
    <div className="rounded-3xl border-2 border-emerald-200 bg-white overflow-hidden shadow-[0_10px_30px_-14px_rgba(5,150,105,0.28)]">
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
        <div>
          <p className="text-xs font-semibold text-emerald-100">Thí nghiệm định lí đảo</p>
          <h4 className="text-lg font-extrabold tracking-tight">
            Kéo độc lập hai điểm M và N để kiểm tra MN có song song BC không
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTN(tM)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-3 py-1.5 text-xs font-extrabold text-amber-950 hover:bg-amber-200 transition whitespace-nowrap shrink-0"
          >
            <Crosshair className="h-3.5 w-3.5" />
            Đưa về vị trí song song
          </button>
          <button
            type="button"
            onClick={() => {
              setTM(0.4);
              setTN(0.62);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 border border-white/35 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/30 transition whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Đặt lại
          </button>
        </div>
      </div>
      <div className="p-5 sm:p-6 space-y-5">

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] items-center">
        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-2 sm:p-3">
          <svg
            ref={svgRef}
            viewBox="0 0 460 330"
            className="w-full max-w-[480px] mx-auto geometry-interactive block"
            onPointerMove={(e) => {
              if (!dragging) return;
              updatePointer(e.clientX, e.clientY, dragging);
            }}
            onPointerUp={() => setDragging(null)}
            onPointerCancel={() => setDragging(null)}
          >
            <polygon
              points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
              fill={isParallel ? '#ECFDF5' : '#F5F3FF'}
              fillOpacity="0.6"
            />

            {/* Sides AB and AC */}
            <line x1={A.x} y1={A.y} x2={M.x} y2={M.y} stroke="#2563EB" strokeWidth="3.5" />
            <line x1={M.x} y1={M.y} x2={B.x} y2={B.y} stroke="#7C3AED" strokeWidth="3.5" />
            <line x1={A.x} y1={A.y} x2={N.x} y2={N.y} stroke="#2563EB" strokeWidth="3.5" />
            <line x1={N.x} y1={N.y} x2={C.x} y2={C.y} stroke="#7C3AED" strokeWidth="3.5" />

            {/* BC and MN highlighted when parallel */}
            <line
              x1={B.x}
              y1={B.y}
              x2={C.x}
              y2={C.y}
              stroke={isParallel ? '#059669' : '#475569'}
              strokeWidth={isParallel ? 5 : 3}
              strokeLinecap="round"
            />
            <line
              x1={M.x}
              y1={M.y}
              x2={N.x}
              y2={N.y}
              stroke={isParallel ? '#059669' : '#E11D48'}
              strokeWidth={isParallel ? 5 : 3.5}
              strokeDasharray={isParallel ? undefined : '7 5'}
              strokeLinecap="round"
            />

            {isParallel && (
              <>
                <ParallelChevrons x1={M.x} y1={M.y} x2={N.x} y2={N.y} color="#047857" />
                <ParallelChevrons x1={B.x} y1={B.y} x2={C.x} y2={C.y} color="#047857" />
              </>
            )}

            {/* Live side lengths */}
            <text x={(A.x + M.x) / 2 - 20} y={(A.y + M.y) / 2} textAnchor="end" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily="IBM Plex Mono, monospace">
              {formatDecimalVN(am, 2)}
            </text>
            <text x={(M.x + B.x) / 2 - 20} y={(M.y + B.y) / 2 + 5} textAnchor="end" fontSize="12" fontWeight="600" fill="#6D28D9" fontFamily="IBM Plex Mono, monospace">
              {formatDecimalVN(mb, 2)}
            </text>
            <text x={(A.x + N.x) / 2 + 20} y={(A.y + N.y) / 2} textAnchor="start" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily="IBM Plex Mono, monospace">
              {formatDecimalVN(an, 2)}
            </text>
            <text x={(N.x + C.x) / 2 + 20} y={(N.y + C.y) / 2 + 5} textAnchor="start" fontSize="12" fontWeight="600" fill="#6D28D9" fontFamily="IBM Plex Mono, monospace">
              {formatDecimalVN(nc, 2)}
            </text>

            {/* Fixed vertices */}
            {[
              { p: A, label: 'A', dx: 0, dy: -16 },
              { p: B, label: 'B', dx: -18, dy: 12 },
              { p: C, label: 'C', dx: 18, dy: 12 },
            ].map((v) => (
              <g key={v.label}>
                <circle cx={v.p.x} cy={v.p.y} r="5.5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
                <text x={v.p.x + v.dx} y={v.p.y + v.dy} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F172A">
                  {v.label}
                </text>
              </g>
            ))}

            {/* Draggable M */}
            <g
              onPointerDown={(e) => {
                (e.target as Element).setPointerCapture?.(e.pointerId);
                setDragging('M');
              }}
              style={{ cursor: 'grab' }}
            >
              <circle cx={M.x} cy={M.y} r="22" fill="rgba(37,99,235,0.12)" />
              <circle cx={M.x} cy={M.y} r="9" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3" />
              <text x={M.x - 19} y={M.y - 5} textAnchor="end" fontSize="14.5" fontWeight="800" fill="#1D4ED8">
                M
              </text>
            </g>

            {/* Draggable N */}
            <g
              onPointerDown={(e) => {
                (e.target as Element).setPointerCapture?.(e.pointerId);
                setDragging('N');
              }}
              style={{ cursor: 'grab' }}
            >
              <circle cx={N.x} cy={N.y} r="22" fill="rgba(124,58,237,0.12)" />
              <circle cx={N.x} cy={N.y} r="9" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="3" />
              <text x={N.x + 19} y={N.y - 5} textAnchor="start" fontSize="14.5" fontWeight="800" fill="#6D28D9">
                N
              </text>
            </g>

            <text
              x={233}
              y={316}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              fill={isParallel ? '#047857' : '#BE123C'}
            >
              {isParallel ? 'MN ∥ BC (Đã thỏa mãn định lí Thalès đảo)' : 'MN chưa song song với BC'}
            </text>
          </svg>

          {/* Dual sliders */}
          <div className="mt-2 grid sm:grid-cols-2 gap-3 px-2 pb-1">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-blue-800">
                <label htmlFor="conv-m-slider">Vị trí điểm M</label>
                <span className="font-mono tabular-nums">{formatDecimalVN(am, 2)} / {formatDecimalVN(mb, 2)}</span>
              </div>
              <input
                id="conv-m-slider"
                type="range"
                min={0.18}
                max={0.84}
                step={0.01}
                value={tM}
                onChange={(e) => setTM(Number(e.target.value))}
                className="math-slider w-full"
                style={{ ['--slider-color' as string]: '#2563EB' }}
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold text-violet-800">
                <label htmlFor="conv-n-slider">Vị trí điểm N</label>
                <span className="font-mono tabular-nums">{formatDecimalVN(an, 2)} / {formatDecimalVN(nc, 2)}</span>
              </div>
              <input
                id="conv-n-slider"
                type="range"
                min={0.18}
                max={0.84}
                step={0.01}
                value={tN}
                onChange={(e) => setTN(Number(e.target.value))}
                className="math-slider w-full"
                style={{ ['--slider-color' as string]: '#7C3AED' }}
              />
            </div>
          </div>
        </div>

        {/* Status panel */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-blue-200/70 bg-sky-50/70 p-3.5">
              <p className="text-xs font-semibold text-blue-700">Tỉ số AM / MB</p>
              <p className="mt-1 font-mono text-xl font-bold text-blue-950 tabular-nums">
                {formatDecimalVN(rawRatioM, 3)}
              </p>
            </div>
            <div className="rounded-xl border border-violet-200/70 bg-violet-50/70 p-3.5">
              <p className="text-xs font-semibold text-violet-700">Tỉ số AN / NC</p>
              <p className="mt-1 font-mono text-xl font-bold text-violet-950 tabular-nums">
                {formatDecimalVN(rawRatioN, 3)}
              </p>
            </div>
          </div>

          <div
            role="status"
            className={`rounded-xl border p-4 space-y-1.5 text-sm transition-colors ${
              isParallel
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {isParallel ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>Hai tỉ số bằng nhau ⇒ MN ∥ BC</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
                  <span>Chưa thỏa mãn định lí Thalès đảo</span>
                </>
              )}
            </div>
            <p className="text-xs leading-relaxed opacity-90">
              {isParallel
                ? 'Sai lệch giữa hai tỉ số nằm trong ngưỡng cho phép hình học (< 0,015 theo vị trí gốc). Hai đoạn thẳng MN và BC đã được đánh dấu song song!'
                : `Chênh lệch vị trí tỉ lệ hiện tại là ${formatDecimalVN(Math.abs(rawRatioM - rawRatioN), 3)}. Hãy kéo M hoặc N sao cho AM/MB = AN/NC nhé!`}
            </p>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed px-1">
            Lưu ý: Ứng dụng kiểm tra song song bằng giá trị tính toán gốc (chưa làm tròn) để đảm bảo chính xác toán học.
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}
