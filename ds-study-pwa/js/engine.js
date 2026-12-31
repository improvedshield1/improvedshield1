// 하이브리드 문제 출제 엔진 (고정 예제 + 시드 기반 생성기 + 4지선다 오답 생성)

import { FIXED_CAT1 } from './data/fixed_cat1.js';
import { FIXED_CAT2 } from './data/fixed_cat2.js';
import { FIXED_CAT3 } from './data/fixed_cat3.js';
import { CAT1_GENERATORS } from './generators/gen_cat1.js';
import { CAT2_GENERATORS } from './generators/gen_cat2.js';
import { CAT3_GENERATORS } from './generators/gen_cat3.js';
import { createRng, pick, makeRandomSeed } from './prng.js';
import { buildFourChoices } from './distractors.js';

export const FIXED_BY_CAT = {
  cat1: FIXED_CAT1,
  cat2: FIXED_CAT2,
  cat3: FIXED_CAT3
};

export const GENERATORS_BY_CAT = {
  cat1: CAT1_GENERATORS,
  cat2: CAT2_GENERATORS,
  cat3: CAT3_GENERATORS
};

export const ALL_FIXED_PROBLEMS = [...FIXED_CAT1, ...FIXED_CAT2, ...FIXED_CAT3];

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
    // hybrid: 자료구조는 개념(고정) + 계산/추적(생성) 균형 (55% 고정, 45% 생성)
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
