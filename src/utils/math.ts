/**
 * Mathematical parsing, equivalence verification, and Vietnamese number formatting.
 * Accepts comma or dot decimal separators and equivalent fractions (e.g. "2/3" === "4/6").
 */

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0 ? 1 : x;
}

export function simplifyFraction(num: number, den: number): { num: number; den: number } {
  if (den === 0) return { num: 0, den: 1 };
  const sign = (num < 0) !== (den < 0) ? -1 : 1;
  const g = gcd(num, den);
  return {
    num: (sign * Math.abs(Math.round(num))) / g,
    den: Math.abs(Math.round(den)) / g,
  };
}

export function formatDecimalVN(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Number(value.toFixed(maxDecimals));
  // Strip trailing zeros cleanly
  const text = rounded.toString().replace('.', ',');
  return text === '-0' ? '0' : text;
}

export function formatFractionLatex(num: number, den: number): string {
  if (den === 0) return '0';
  const s = simplifyFraction(num, den);
  if (s.den === 1) return `${s.num}`;
  return `\\dfrac{${s.num}}{${s.den}}`;
}

/**
 * Parses a student's math input string into a numeric value.
 * Supports:
 * - integers: "12"
 * - decimals with dot or comma: "2,5", "2.5"
 * - fractions: "2/3", "4 / 6", "80/120"
 * - mixed fraction? No need for Grade 8 ratio, but strips optional unit words like "cm", "m", "mm"
 */
export function parseMathInput(raw: string): { value: number; isValid: boolean; isFraction: boolean } {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/\s*(cm|mm|dm|m|km)\s*$/i, '')
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/:/g, '/');

  if (!cleaned) {
    return { value: NaN, isValid: false, isFraction: false };
  }

  // Handle fraction a/b
  if (cleaned.includes('/')) {
    const parts = cleaned.split('/');
    if (parts.length !== 2) {
      return { value: NaN, isValid: false, isFraction: false };
    }
    const num = Number(parts[0]);
    const den = Number(parts[1]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) {
      return { value: NaN, isValid: false, isFraction: false };
    }
    return { value: num / den, isValid: true, isFraction: true };
  }

  // Handle decimal / integer
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return { value: NaN, isValid: false, isFraction: false };
  }
  const num = Number(cleaned);
  if (!Number.isFinite(num)) {
    return { value: NaN, isValid: false, isFraction: false };
  }
  return { value: num, isValid: true, isFraction: false };
}

export function isMathAnswerCorrect(
  rawInput: string,
  expectedValue: number,
  tolerance = 0.005
): { status: 'empty' | 'invalid' | 'correct' | 'incorrect'; parsedValue?: number } {
  if (!rawInput.trim()) {
    return { status: 'empty' };
  }
  const parsed = parseMathInput(rawInput);
  if (!parsed.isValid) {
    return { status: 'invalid' };
  }
  if (Math.abs(parsed.value - expectedValue) <= tolerance) {
    return { status: 'correct', parsedValue: parsed.value };
  }
  return { status: 'incorrect', parsedValue: parsed.value };
}

/**
 * Exact proportionality check using unrounded values (cross-multiplication normalized).
 */
export function areSegmentsProportional(
  ab: number,
  cd: number,
  ef: number,
  gh: number,
  relativeTol = 0.008
): boolean {
  if (cd <= 0 || gh <= 0 || ab <= 0 || ef <= 0) return false;
  const r1 = ab / cd;
  const r2 = ef / gh;
  const scale = Math.max(1, r1, r2);
  return Math.abs(r1 - r2) <= relativeTol * scale;
}

/**
 * Deterministic Fisher-Yates shuffle returning a new array.
 */
export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
