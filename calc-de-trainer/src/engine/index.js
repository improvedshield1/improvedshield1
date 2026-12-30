import { createRng, pick } from './random.js';
import { buildFourChoices } from './distractors.js';
import { diffGenerators } from './generators/diffGenerators.js';
import { intGenerators } from './generators/intGenerators.js';
import { odeGenerators } from './generators/odeGenerators.js';
import { FIXED_DIFF_INT_PAIRS, FIXED_ODE_EXAMPLES } from '../data/fixedDatasets.js';

const REGISTRY = {
  diff: diffGenerators,
  int: intGenerators,
  ode: odeGenerators,
};

function buildFixedProblem(category, pairOrItem) {
  if (category === 'ode') {
    return {
      ...pairOrItem,
      isFixed: true,
    };
  }

  if (category === 'diff') {
    return {
      id: `fixed_diff_${pairOrItem.id}`,
      category: 'diff',
      subtypeId: 'fixed_diff_pair',
      subtypeName: pairOrItem.subtypeDiff,
      difficulty: pairOrItem.difficulty,
      prompt: '다음 함수를 미분하시오.',
      questionLatex: `\\frac{d}{dx}\\left(${pairOrItem.F}\\right)`,
      answerLatex: pairOrItem.f,
      mistakeCandidates: [`-${pairOrItem.f}`, `2${pairOrItem.f}`],
      hint: {
        conceptTitle: pairOrItem.concept,
        formulaLatex: pairOrItem.formulaDiff,
        strategy: pairOrItem.strategyDiff,
      },
      solutionSteps: pairOrItem.stepsDiff,
      isFixed: true,
    };
  }

  // category === 'int'
  return {
    id: `fixed_int_${pairOrItem.id}`,
    category: 'int',
    subtypeId: 'fixed_int_pair',
    subtypeName: pairOrItem.subtypeInt,
    difficulty: pairOrItem.difficulty,
    prompt: '다음 부정적분을 구하시오.',
    questionLatex: `\\int ${pairOrItem.f}\\,dx`,
    answerLatex: `${pairOrItem.F} + C`,
    mistakeCandidates: [`-${pairOrItem.F} + C`, `${pairOrItem.F}`],
    hint: {
      conceptTitle: pairOrItem.concept,
      formulaLatex: pairOrItem.formulaInt,
      strategy: pairOrItem.strategyInt,
    },
    solutionSteps: pairOrItem.stepsInt,
    isFixed: true,
  };
}

function getOtherAnswerPool(category, rng, seed) {
  const answers = [];
  if (category === 'diff') {
    FIXED_DIFF_INT_PAIRS.forEach((p) => answers.push(p.f));
  } else if (category === 'int') {
    FIXED_DIFF_INT_PAIRS.forEach((p) => answers.push(`${p.F} + C`));
  } else {
    FIXED_ODE_EXAMPLES.forEach((p) => answers.push(p.answerLatex));
  }

  const generators = REGISTRY[category] || [];
  for (let i = 0; i < 6; i++) {
    const otherGen = pick(rng, generators);
    const otherRng = createRng(seed + (i + 1) * 7919);
    const otherProb = otherGen.generate(otherRng);
    answers.push(otherProb.answerLatex);
  }
  return answers;
}

/**
 * 카테고리('diff' | 'int' | 'ode')와 옵션으로
 * [문제 + 4지선다(오답 생성기 포함) + 힌트 + 단계별 풀이]를 생성합니다.
 * - sourceMode: 'mixed' (기본, 고정 35% + 생성 65%) | 'generated' | 'fixed'
 */
export function generateProblem(category, options = {}) {
  const generators = REGISTRY[category];
  if (!generators || generators.length === 0) {
    throw new Error(`Unknown category: ${category}`);
  }

  const seed = options.seed ?? Math.floor(Math.random() * 1_000_000) + 1;
  const rng = createRng(seed);
  const sourceMode = options.sourceMode || 'mixed';

  // 특정 고정 문제 ID로 복원하는 경우 (오답 모아풀기)
  if (options.fixedId) {
    let raw = null;
    if (category === 'ode') {
      const found = FIXED_ODE_EXAMPLES.find((x) => x.id === options.fixedId);
      if (found) raw = buildFixedProblem('ode', found);
    } else {
      const pairId = options.fixedId.replace(/^fixed_(diff|int)_/, '');
      const found = FIXED_DIFF_INT_PAIRS.find((x) => x.id === pairId);
      if (found) raw = buildFixedProblem(category, found);
    }
    if (raw) {
      const otherAnswers = getOtherAnswerPool(category, rng, seed);
      return {
        ...raw,
        seed,
        choices: buildFourChoices(raw, otherAnswers, rng),
      };
    }
  }

  const useFixed =
    !options.generatorId &&
    (sourceMode === 'fixed' || (sourceMode === 'mixed' && rng() < 0.35));

  let rawProblem;
  let generatorId = null;

  if (useFixed) {
    const fixedPool = category === 'ode' ? FIXED_ODE_EXAMPLES : FIXED_DIFF_INT_PAIRS;
    const picked = pick(rng, fixedPool);
    rawProblem = buildFixedProblem(category, picked);
  } else {
    let pool = generators;
    if (options.generatorId) {
      const matched = generators.filter((g) => g.id === options.generatorId);
      if (matched.length > 0) pool = matched;
    } else if (options.difficulty) {
      const matched = generators.filter((g) => g.difficulty <= options.difficulty);
      if (matched.length > 0) pool = matched;
    }
    const chosenGen = pick(rng, pool);
    generatorId = chosenGen.id;
    rawProblem = chosenGen.generate(rng);
  }

  const otherAnswers = getOtherAnswerPool(category, rng, seed);
  const choices = buildFourChoices(rawProblem, otherAnswers, rng);

  return {
    id: rawProblem.isFixed ? rawProblem.id : `${generatorId}:${seed}`,
    seed,
    generatorId,
    fixedId: rawProblem.isFixed ? rawProblem.id : null,
    ...rawProblem,
    choices,
  };
}
