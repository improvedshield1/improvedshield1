// 하이브리드 문제 출제 엔진 (고정 예제 + PPT 코드 빈칸 + 시드 기반 생성기 + 4지선다 오답 생성)

import { FIXED_CAT1 } from './data/fixed_cat1.js';
import { FIXED_CAT2 } from './data/fixed_cat2.js';
import { FIXED_CAT3 } from './data/fixed_cat3.js';
import { FIXED_CODE_CAT1, FIXED_CODE_CAT2, FIXED_CODE_CAT3 } from './data/fixed_code_blanks.js';
import { CAT1_GENERATORS } from './generators/gen_cat1.js';
import { CAT2_GENERATORS } from './generators/gen_cat2.js';
import { CAT3_GENERATORS } from './generators/gen_cat3.js';
import { genCodeBlankCat1, genCodeBlankCat2, genCodeBlankCat3 } from './generators/gen_code_blanks.js';
import { createRng, pick, makeRandomSeed } from './prng.js';
import { buildFourChoices } from './distractors.js';

export const FIXED_BY_CAT = {
  cat1: [...FIXED_CAT1, ...FIXED_CODE_CAT1],
  cat2: [...FIXED_CAT2, ...FIXED_CODE_CAT2],
  cat3: [...FIXED_CAT3, ...FIXED_CODE_CAT3]
};

export const GENERATORS_BY_CAT = {
  cat1: [...CAT1_GENERATORS, genCodeBlankCat1],
  cat2: [...CAT2_GENERATORS, genCodeBlankCat2],
  cat3: [...CAT3_GENERATORS, genCodeBlankCat3]
};

export const ALL_CODE_FIXED = [...FIXED_CODE_CAT1, ...FIXED_CODE_CAT2, ...FIXED_CODE_CAT3];
export const ALL_CODE_GENERATORS = [genCodeBlankCat1, genCodeBlankCat2, genCodeBlankCat3];

export const ALL_FIXED_PROBLEMS = [
  ...FIXED_BY_CAT.cat1,
  ...FIXED_BY_CAT.cat2,
  ...FIXED_BY_CAT.cat3
];

/**
 * 문제 객체에 4지선다 choices 배열을 부착
 */
export function attachChoices(problem, seed = makeRandomSeed()) {
  const rng = createRng(seed);
  const sameCatPool = FIXED_BY_CAT[problem.category] || ALL_FIXED_PROBLEMS;
  const choices = buildFourChoices(problem, sameCatPool, rng);
  return {
    ...problem,
    choices
  };
}

/**
 * 특정 카테고리에서 다음 문제 1개 생성 (하이브리드 / 고정 위주 / 생성 위주)
 */
export function getNextProblem(categoryId, mixMode = 'hybrid', recentIds = []) {
  const fixedPool = FIXED_BY_CAT[categoryId] || [];
  const genPool = GENERATORS_BY_CAT[categoryId] || [];
  const seed = makeRandomSeed();
  const rng = createRng(seed);

  let useGenerated = false;
  if (mixMode === 'generated') {
    useGenerated = genPool.length > 0;
  } else if (mixMode === 'fixed') {
    useGenerated = false;
  } else {
    // hybrid: 55% 고정 예제(개념 + PPT 코드 빈칸), 45% 시드 기반 자동 생성(계산/추적 + 변형 코드 빈칸)
    useGenerated = genPool.length > 0 && rng() < 0.45;
  }

  let rawProblem;
  if (useGenerated) {
    const genFn = pick(rng, genPool);
    rawProblem = genFn(makeRandomSeed());
  } else {
    const unseen = fixedPool.filter(p => !recentIds.includes(p.id));
    const candidates = unseen.length > 0 ? unseen : fixedPool;
    rawProblem = pick(rng, candidates);
  }

  return attachChoices(rawProblem, makeRandomSeed());
}

/**
 * 전 단원 코드 빈칸 채우기 집중 모드용 문제 1개 생성 (PPT 예제 코드 + 변형 코드)
 */
export function getNextCodeBlankProblem(mixMode = 'hybrid', recentIds = []) {
  const seed = makeRandomSeed();
  const rng = createRng(seed);

  let useGenerated = false;
  if (mixMode === 'generated') useGenerated = true;
  else if (mixMode === 'fixed') useGenerated = false;
  else useGenerated = rng() < 0.45;

  let rawProblem;
  if (useGenerated) {
    const genFn = pick(rng, ALL_CODE_GENERATORS);
    rawProblem = genFn(makeRandomSeed());
  } else {
    const unseen = ALL_CODE_FIXED.filter(p => !recentIds.includes(p.id));
    const candidates = unseen.length > 0 ? unseen : ALL_CODE_FIXED;
    rawProblem = pick(rng, candidates);
  }

  return attachChoices(rawProblem, makeRandomSeed());
}
