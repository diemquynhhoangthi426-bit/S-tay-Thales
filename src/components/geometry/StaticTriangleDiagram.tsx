interface StaticTriangleDiagramProps {
  am?: string;
  mb?: string;
  an?: string;
  nc?: string;
  ab?: string;
  ac?: string;
  parallel?: boolean;
  highlight?: 'am' | 'mb' | 'an' | 'nc' | 'none';
  t?: number;
  caption?: string;
}

/**
 * Reusable crisp textbook SVG triangle ABC with M ∈ AB, N ∈ AC.
 * Used in worked examples, practice exercises, and quiz items.
 */
export function StaticTriangleDiagram({
  am,
  mb,
  an,
  nc,
  ab,
  ac,
  parallel = true,
  highlight = 'none',
  t = 0.48,
  caption,
}: StaticTriangleDiagramProps) {
  const A = { x: 150, y: 28 };
  const B = { x: 40, y: 192 };
  const C = { x: 264, y: 192 };

  const M = { x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t };
  const tN = parallel ? t : Math.min(0.8, Math.max(0.2, t + 0.14));
  const N = { x: A.x + (C.x - A.x) * tN, y: A.y + (C.y - A.y) * tN };

  const mnMid = { x: (M.x + N.x) / 2, y: (M.y + N.y) / 2 };
  const bcMid = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };

  return (
    <figure className="w-full max-w-[310px] mx-auto">
      <svg viewBox="0 0 304 228" className="w-full block" role="img" aria-label={caption || 'Hình tam giác ABC có đoạn MN'}>
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="#F8FAFC" stroke="none" />

        {/* Edges */}
        <line
          x1={A.x}
          y1={A.y}
          x2={M.x}
          y2={M.y}
          stroke={highlight === 'am' ? '#2563EB' : '#334155'}
          strokeWidth={highlight === 'am' ? 3.5 : 2.2}
        />
        <line
          x1={M.x}
          y1={M.y}
          x2={B.x}
          y2={B.y}
          stroke={highlight === 'mb' ? '#7C3AED' : '#334155'}
          strokeWidth={highlight === 'mb' ? 3.5 : 2.2}
        />
        <line
          x1={A.x}
          y1={A.y}
          x2={N.x}
          y2={N.y}
          stroke={highlight === 'an' ? '#2563EB' : '#334155'}
          strokeWidth={highlight === 'an' ? 3.5 : 2.2}
        />
        <line
          x1={N.x}
          y1={N.y}
          x2={C.x}
          y2={C.y}
          stroke={highlight === 'nc' ? '#E11D48' : '#334155'}
          strokeWidth={highlight === 'nc' ? 3.5 : 2.2}
        />

        {/* BC and MN */}
        <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={parallel ? '#059669' : '#334155'} strokeWidth="2.6" />
        <line
          x1={M.x}
          y1={M.y}
          x2={N.x}
          y2={N.y}
          stroke={parallel ? '#059669' : '#7C3AED'}
          strokeWidth="2.6"
          strokeDasharray={parallel ? undefined : '5 4'}
        />

        {parallel && (
          <>
            <path
              d={`M${mnMid.x - 4} ${mnMid.y - 4} L${mnMid.x + 1} ${mnMid.y} L${mnMid.x - 4} ${mnMid.y + 4}`}
              fill="none"
              stroke="#047857"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M${bcMid.x - 4} ${bcMid.y - 4} L${bcMid.x + 1} ${bcMid.y} L${bcMid.x - 4} ${bcMid.y + 4}`}
              fill="none"
              stroke="#047857"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {/* Vertices */}
        {[
          { p: A, l: 'A', dx: 0, dy: -11 },
          { p: B, l: 'B', dx: -14, dy: 8 },
          { p: C, l: 'C', dx: 14, dy: 8 },
          { p: M, l: 'M', dx: -14, dy: -2 },
          { p: N, l: 'N', dx: 14, dy: -2 },
        ].map((v) => (
          <g key={v.l}>
            <circle cx={v.p.x} cy={v.p.y} r="3.6" fill="#0F172A" />
            <text
              x={v.p.x + v.dx}
              y={v.p.y + v.dy}
              textAnchor="middle"
              fontSize="13"
              fontWeight="700"
              fill="#0F172A"
            >
              {v.l}
            </text>
          </g>
        ))}

        {/* Side length labels positioned away from segments */}
        {am && (
          <text x={(A.x + M.x) / 2 - 11} y={(A.y + M.y) / 2 + 2} textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily="IBM Plex Mono, monospace">
            {am}
          </text>
        )}
        {mb && (
          <text x={(M.x + B.x) / 2 - 11} y={(M.y + B.y) / 2 + 5} textAnchor="end" fontSize="11.5" fontWeight="600" fill="#6D28D9" fontFamily="IBM Plex Mono, monospace">
            {mb}
          </text>
        )}
        {an && (
          <text x={(A.x + N.x) / 2 + 11} y={(A.y + N.y) / 2 + 2} textAnchor="start" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily="IBM Plex Mono, monospace">
            {an}
          </text>
        )}
        {nc && (
          <text x={(N.x + C.x) / 2 + 11} y={(N.y + C.y) / 2 + 5} textAnchor="start" fontSize="11.5" fontWeight="600" fill="#BE123C" fontFamily="IBM Plex Mono, monospace">
            {nc}
          </text>
        )}

        {ab && (
          <text x={32} y={108} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            AB={ab}
          </text>
        )}
        {ac && (
          <text x={274} y={108} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            AC={ac}
          </text>
        )}

        {caption && (
          <text x={152} y={216} textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
            {caption}
          </text>
        )}
      </svg>
    </figure>
  );
}
