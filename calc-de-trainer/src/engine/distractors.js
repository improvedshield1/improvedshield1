import { randInt, pick, shuffle } from './random.js';

/**
 * LaTeX 문자열에서 숫자(정수 리터럴)를 찾아 무작위로 1~2개 변형하거나 부호를 뒤집어
 * 그럴듯한 오답 LaTeX를 생성합니다.
 */
export function perturbLatexNumbers(latex, rng) {
  const strategy = randInt(rng, 0, 2);

  // 전략 0: 선두 부호 반전 또는 내부 +/- 반전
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

  // 전략 1 & 2: 수식 내부의 숫자 토큰 중 하나를 변형 (단, c_1, c_2 같은 상수 첨자는 제외)
  const matches = [];
  const regex = /\b(\d+)\b/g;
  let m;
  while ((m = regex.exec(latex)) !== null) {
    const prev2 = latex.slice(Math.max(0, m.index - 2), m.index);
    if (prev2 === 'c_' || prev2.endsWith('_')) continue;
    matches.push({ index: m.index, value: m[1], length: m[1].length });
  }

  if (matches.length === 0) {
    // 숫자가 없는 수식(예: -\cos x + C)이면 계수나 부호 변형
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
 * - 오답 풀 1: 현재 문제 정답의 숫자/부호 변형 (same_perturbed) + 생성기가 제공한 맞춤형 오답 후보
 * - 오답 풀 2: 동일 카테고리의 다른 문제 정답을 가져와 숫자/부호 변형 (other_perturbed)
 * 위 두 풀에서 랜덤으로 조합해 중복 없는 오답 3개를 만들고, 정답 1개와 함께 셔플합니다.
 */
export function buildFourChoices(problem, otherAnswerPool, rng) {
  const correctLatex = problem.answerLatex;
  const seen = new Set([normalizeLatex(correctLatex)]);
  const distractors = [];

  const tryAdd = (latex, source) => {
    const norm = normalizeLatex(latex);
    if (!norm || seen.has(norm)) return false;
    seen.add(norm);
    distractors.push({ latex, isCorrect: false, source });
    return true;
  };

  // 목표: 현재 문제 변형(1~2개) + 다른 문제 정답 변형(1~2개) 랜덤 배분
  const sameTargetCount = randInt(rng, 1, 2);

  // 1) 생성기가 직접 만든 교육적 오답(자주 하는 실수 변형) 우선 활용
  const customMistakes = shuffle(rng, problem.mistakeCandidates || []);
  for (const cand of customMistakes) {
    if (distractors.length >= sameTargetCount) break;
    tryAdd(cand, 'same_perturbed');
  }

  // 부족하면 현재 정답의 숫자/부호 랜덤 변형으로 보충
  for (let attempt = 0; attempt < 20 && distractors.length < sameTargetCount; attempt++) {
    tryAdd(perturbLatexNumbers(correctLatex, rng), 'same_perturbed');
  }

  // 2) 다른 문제의 정답에서 숫자를 변형해 오답 생성
  const shuffledOthers = shuffle(rng, otherAnswerPool);
  for (let i = 0; i < shuffledOthers.length && distractors.length < 3; i++) {
    const baseOther = shuffledOthers[i];
    if (normalizeLatex(baseOther) === normalizeLatex(correctLatex)) continue;
    const mutated = perturbLatexNumbers(baseOther, rng);
    tryAdd(mutated, 'other_perturbed');
  }

  // 3) 만약 여전히 3개 미만이면 현재 정답 변형으로 최종 보충
  for (let attempt = 0; attempt < 30 && distractors.length < 3; attempt++) {
    tryAdd(perturbLatexNumbers(correctLatex, rng), 'same_perturbed');
  }

  const allChoices = [
    { latex: correctLatex, isCorrect: true, source: 'correct' },
    ...distractors.slice(0, 3),
  ];

  return shuffle(rng, allChoices);
}
