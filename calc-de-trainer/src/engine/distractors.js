import { randInt, pick, shuffle } from './random.js';

/**
 * 단일 변수(x) LaTeX 수식을 JavaScript 수치 표현식으로 근사 변환하여
 * 오답이 정답과 수학적으로 동치인지(예: -ln|cos x| === ln|sec x|) 검사합니다.
 * 파싱할 수 없는 복잡한 수식(ODE 일반해 등)은 null을 반환하여 문자열 비교로 안전하게 폴백합니다.
 */
function compileSimpleLatex(latex) {
  let s = latex
    .replace(/\+\s*C\b/g, '')
    .replace(/\\left|\\right/g, '')
    .replace(/\\,/g, '')
    .replace(/\\cdot/g, '*')
    .trim();

  // 방정식 형태(= 포함)나 다변수(y, t, c_1, A 등)는 단순 x-평가에서 제외
  if (/[=yAt]|c_1|c_2/.test(s)) return null;

  // \frac{a}{b} -> ((a)/(b)) 반복 치환
  for (let i = 0; i < 4; i++) {
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))');
  }
  if (s.includes('\\frac')) return null;

  // \sqrt{...} -> Math.sqrt(...)
  s = s.replace(/\\sqrt\{([^{}]+)\}/g, 'Math.sqrt($1)');

  // 절댓값 |...| -> Math.abs(...)
  s = s.replace(/\|([^|]+)\|/g, 'Math.abs($1)');

  // 거듭제곱 지수 표기 변환
  s = s.replace(/e\^\{([^{}]+)\}/g, 'Math.exp($1)');
  s = s.replace(/e\^([a-zA-Z0-9])/g, 'Math.exp($1)');
  s = s.replace(/\\sec\^2\s*\(([^)]+)\)/g, '(1/(Math.cos($1)**2))');
  s = s.replace(/\\csc\^2\s*\(([^)]+)\)/g, '(1/(Math.sin($1)**2))');
  s = s.replace(/\\sec\^2\s*x/g, '(1/(Math.cos(x)**2))');
  s = s.replace(/\\csc\^2\s*x/g, '(1/(Math.sin(x)**2))');

  // 초월함수 치환
  const fnMap = [
    [/\\arcsin/g, 'Math.asin'],
    [/\\arccos/g, 'Math.acos'],
    [/\\arctan/g, 'Math.atan'],
    [/\\sinh/g, 'Math.sinh'],
    [/\\cosh/g, 'Math.cosh'],
    [/\\tanh/g, 'Math.tanh'],
    [/\\sin/g, 'Math.sin'],
    [/\\cos/g, 'Math.cos'],
    [/\\tan/g, 'Math.tan'],
    [/\\sec/g, '__sec'],
    [/\\csc/g, '__csc'],
    [/\\cot/g, '__cot'],
    [/\\ln/g, 'Math.log'],
  ];
  for (const [re, rep] of fnMap) {
    s = s.replace(re, rep);
  }

  // 남은 백슬래시가 있으면 파싱 중단
  if (s.includes('\\')) return null;

  // 함수 인자 괄호 보정 (예: Math.sin x -> Math.sin(x))
  s = s.replace(/(Math\.[a-z]+|__sec|__csc|__cot)\s+x\b/g, '$1(x)');

  // 거듭제곱 ^ -> **
  s = s.replace(/\^\{([^{}]+)\}/g, '**($1)');
  s = s.replace(/\^(\d+)/g, '**$1');
  s = s.replace(/\^x\b/g, '**x');

  // 암묵적 곱셈 보정 (예: 2x -> 2*x, xMath -> x*Math, )Math -> )*Math, 2( -> 2*( )
  s = s.replace(/(\d)(x|\(|Math\.|__)/g, '$1*$2');
  s = s.replace(/(x|\))(Math\.|__|\()/g, '$1*$2');
  s = s.replace(/(\))(x|\d)/g, '$1*$2');

  try {
    const fn = new Function(
      'x',
      `const __sec = (v) => 1 / Math.cos(v);
       const __csc = (v) => 1 / Math.sin(v);
       const __cot = (v) => 1 / Math.tan(v);
       return (${s});`
    );
    const probe = fn(0.65);
    if (typeof probe !== 'number' || !Number.isFinite(probe)) return null;
    return fn;
  } catch {
    return null;
  }
}

function areMathematicallyEquivalent(latexA, latexB, category) {
  if (category === 'ode') return false;
  const fnA = compileSimpleLatex(latexA);
  const fnB = compileSimpleLatex(latexB);
  if (!fnA || !fnB) return false;

  const pts = [0.43, 0.71, 1.19];
  const diffs = [];
  for (const x of pts) {
    try {
      const a = fnA(x);
      const b = fnB(x);
      if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
      diffs.push(a - b);
    } catch {
      return false;
    }
  }

  if (category === 'int') {
    // 부정적분은 상수 C 차이만 나면 수학적으로 동치
    const maxSpread = Math.max(...diffs) - Math.min(...diffs);
    return maxSpread < 1e-4;
  }

  // 미분은 모든 점에서 값이 같으면 동치
  return diffs.every((d) => Math.abs(d) < 1e-4);
}

/**
 * LaTeX 문자열에서 숫자(정수 리터럴)를 찾아 무작위로 1~2개 변형하거나 부호를 뒤집어
 * 그럴듯한 오답 LaTeX를 생성합니다.
 */
export function perturbLatexNumbers(latex, rng) {
  const strategy = randInt(rng, 0, 2);

  if (strategy === 0) {
    if (latex.startsWith('-')) {
      return latex.slice(1);
    }
    if (latex.includes(' + ')) {
      return latex.replace(' + ', ' - ');
    }
    if (latex.includes(' - ')) {
      return latex.replace(' - ', ' + ');
    }
    return `-${latex}`;
  }

  const matches = [];
  const regex = /\b(\d+)\b/g;
  let m;
  while ((m = regex.exec(latex)) !== null) {
    const prev2 = latex.slice(Math.max(0, m.index - 2), m.index);
    if (prev2 === 'c_' || prev2.endsWith('_')) continue;
    matches.push({ index: m.index, value: m[1], length: m[1].length });
  }

  if (matches.length === 0) {
    const coef = pick(rng, ['2', '\\frac{1}{2}', '-']);
    if (coef === '-') {
      return latex.startsWith('-') ? latex.slice(1) : `-${latex}`;
    }
    return `${coef}${latex}`;
  }

  const target = pick(rng, matches);
  const origNum = parseInt(target.value, 10);
  const candidates = [
    origNum + 1,
    origNum + 2,
    Math.max(1, origNum - 1),
    origNum * 2,
  ].filter((n) => n !== origNum && n > 0);

  const newNum = pick(rng, candidates);
  return (
    latex.slice(0, target.index) +
    String(newNum) +
    latex.slice(target.index + target.length)
  );
}

function normalizeLatex(s) {
  return s.replace(/\s+/g, '');
}

/**
 * 4지선다 오답 생성기
 * - 오답 풀 1: 현재 문제 정답의 숫자/부호 변형 (same_perturbed) + 맞춤형 오답 후보
 * - 오답 풀 2: 동일 카테고리의 다른 문제 정답에서 숫자/부호 변형 (other_perturbed)
 * - 중복 문자열 + 수치적 동치 오답 자동 제거 후 4지선다 셔플
 */
export function buildFourChoices(problem, otherAnswerPool, rng) {
  const correctLatex = problem.answerLatex;
  const category = problem.category;
  const seen = new Set([normalizeLatex(correctLatex)]);
  const acceptedLatex = [correctLatex];
  const distractors = [];

  const tryAdd = (latex, source) => {
    const norm = normalizeLatex(latex);
    if (!norm || seen.has(norm)) return false;
    // 정답 또는 이미 채택된 보기와 수학적으로 동치이면 제외
    for (const existing of acceptedLatex) {
      if (areMathematicallyEquivalent(latex, existing, category)) {
        return false;
      }
    }
    seen.add(norm);
    acceptedLatex.push(latex);
    distractors.push({ latex, isCorrect: false, source });
    return true;
  };

  const sameTargetCount = randInt(rng, 1, 2);

  const customMistakes = shuffle(rng, problem.mistakeCandidates || []);
  for (const cand of customMistakes) {
    if (distractors.length >= sameTargetCount) break;
    tryAdd(cand, 'same_perturbed');
  }

  for (let attempt = 0; attempt < 24 && distractors.length < sameTargetCount; attempt++) {
    tryAdd(perturbLatexNumbers(correctLatex, rng), 'same_perturbed');
  }

  const shuffledOthers = shuffle(rng, otherAnswerPool);
  for (let i = 0; i < shuffledOthers.length && distractors.length < 3; i++) {
    const baseOther = shuffledOthers[i];
    if (normalizeLatex(baseOther) === normalizeLatex(correctLatex)) continue;
    const mutated = perturbLatexNumbers(baseOther, rng);
    tryAdd(mutated, 'other_perturbed');
  }

  for (let attempt = 0; attempt < 30 && distractors.length < 3; attempt++) {
    tryAdd(perturbLatexNumbers(correctLatex, rng), 'same_perturbed');
  }

  const allChoices = [
    { latex: correctLatex, isCorrect: true, source: 'correct' },
    ...distractors.slice(0, 3),
  ];

  return shuffle(rng, allChoices);
}
