/**
 * 시드 기반 의사난수 생성기 (Mulberry32)
 * 같은 (generatorId, seed)로 오답 노트에서 동일한 문제를 100% 재현하기 위해 사용합니다.
 */
export function createRng(seed) {
  let a = (seed >>> 0) || 1;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function nonZeroInt(rng, min, max) {
  let v = 0;
  while (v === 0) {
    v = randInt(rng, min, max);
  }
  return v;
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

export function shuffle(rng, list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

/**
 * 기약분수 LaTeX 포맷터
 */
export function fracLatex(num, den) {
  if (num === 0) return '0';
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  const n = Math.abs(num);
  const d = Math.abs(den);
  const g = gcd(n, d);
  const rn = n / g;
  const rd = d / g;
  if (rd === 1) return `${sign}${rn}`;
  return `${sign}\\frac{${rn}}{${rd}}`;
}

/**
 * 곱셈 계수 포맷 (예: coeffTerm(1, "x") -> "x", coeffTerm(-1, "x") -> "-x")
 */
export function coeffTerm(c, body) {
  if (c === 0) return '0';
  if (c === 1) return body;
  if (c === -1) return `-${body}`;
  return `${c}${body}`;
}

/**
 * 부호 포함 항 연결 (예: signedTerm(3, "x", false) -> " + 3x")
 */
export function signedTerm(c, body, isFirst = false) {
  if (c === 0) return '';
  const absC = Math.abs(c);
  const term = body ? (absC === 1 ? body : `${absC}${body}`) : `${absC}`;
  if (isFirst) return c < 0 ? `-${term}` : term;
  return c < 0 ? ` - ${term}` : ` + ${term}`;
}

/**
 * 분수 계수 + 본문 포맷 (예: fracCoeffTerm(1, 2, "e^{2x}") -> "\frac{1}{2}e^{2x}")
 */
export function fracCoeffTerm(num, den, body) {
  if (num === 0) return '0';
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  const g = gcd(Math.abs(num), Math.abs(den));
  const rn = Math.abs(num) / g;
  const rd = Math.abs(den) / g;
  if (rd === 1) {
    if (rn === 1) return `${sign}${body}`;
    return `${sign}${rn}${body}`;
  }
  return `${sign}\\frac{${rn}}{${rd}}${body}`;
}
