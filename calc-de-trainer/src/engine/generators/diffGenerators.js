import { randInt, nonZeroInt, pick, coeffTerm, signedTerm } from '../random.js';

/**
 * 초월함수 미분 문항 + 단계별 풀이 생성기 모음
 */
export const diffGenerators = [
  // 1. 기본 초월함수 미분 (지수/삼각/쌍곡선 + 일차 합성)
  {
    id: 'diff_basic_transcendental',
    subtypeName: '기본 초월함수 미분',
    difficulty: 1,
    generate(rng) {
      const a = nonZeroInt(rng, -5, 5);
      const k = randInt(rng, 2, 6);
      const templates = [
        {
          fn: `${coeffTerm(a, `e^{${k}x}`)}`,
          ans: `${coeffTerm(a * k, `e^{${k}x}`)}`,
          mistake1: `${coeffTerm(a, `e^{${k}x}`)}`,
          mistake2: `${coeffTerm(-a * k, `e^{${k}x}`)}`,
          concept: '지수함수 미분 & 연쇄법칙',
          formula: '\\frac{d}{dx}e^{kx} = k e^{kx}',
          strategy: '지수함수는 미분해도 형태가 유지되며, 지수 kx의 도함수 k가 앞으로 곱해집니다.',
          steps: [
            { text: '지수함수의 연쇄법칙 공식을 적용합니다.', latex: '\\frac{d}{dx}(a e^{kx}) = a \\cdot k e^{kx}' },
            { text: `a = ${a}, k = ${k}를 대입하여 계수를 정리합니다.`, latex: `y' = ${a} \\cdot ${k} e^{${k}x} = ${coeffTerm(a * k, `e^{${k}x}`)}` },
          ],
        },
        {
          fn: `${coeffTerm(a, `\\sin(${k}x)`)}`,
          ans: `${coeffTerm(a * k, `\\cos(${k}x)`)}`,
          mistake1: `${coeffTerm(-a * k, `\\cos(${k}x)`)}`,
          mistake2: `${coeffTerm(a, `\\cos(${k}x)`)}`,
          concept: '삼각함수 미분 (sin)',
          formula: '\\frac{d}{dx}\\sin(kx) = k\\cos(kx)',
          strategy: 'sin을 미분하면 +cos가 되고, 속함수 kx의 미분 k를 곱합니다.',
          steps: [
            { text: 'sin 함수의 미분 공식을 적용합니다.', latex: '\\frac{d}{dx}\\sin(kx) = k\\cos(kx)' },
            { text: '상수배를 곱해 정리합니다.', latex: `y' = ${a} \\cdot ${k}\\cos(${k}x) = ${coeffTerm(a * k, `\\cos(${k}x)`)}` },
          ],
        },
        {
          fn: `${coeffTerm(a, `\\cos(${k}x)`)}`,
          ans: `${coeffTerm(-a * k, `\\sin(${k}x)`)}`,
          mistake1: `${coeffTerm(a * k, `\\sin(${k}x)`)}`,
          mistake2: `${coeffTerm(-a, `\\sin(${k}x)`)}`,
          concept: '삼각함수 미분 (cos)',
          formula: '\\frac{d}{dx}\\cos(kx) = -k\\sin(kx)',
          strategy: 'c로 시작하는 삼각함수(cos)를 미분하면 마이너스(-) 부호가 붙습니다.',
          steps: [
            { text: 'cos 함수의 미분 공식을 적용합니다.', latex: '\\frac{d}{dx}\\cos(kx) = -k\\sin(kx)' },
            { text: '부호와 계수를 곱해 정리합니다.', latex: `y' = ${a} \\cdot (-${k}\\sin(${k}x)) = ${coeffTerm(-a * k, `\\sin(${k}x)`)}` },
          ],
        },
        {
          fn: `${coeffTerm(a, `\\tan(${k}x)`)}`,
          ans: `${coeffTerm(a * k, `\\sec^2(${k}x)`)}`,
          mistake1: `${coeffTerm(a, `\\sec^2(${k}x)`)}`,
          mistake2: `${coeffTerm(-a * k, `\\sec^2(${k}x)`)}`,
          concept: '삼각함수 미분 (tan)',
          formula: '\\frac{d}{dx}\\tan(kx) = k\\sec^2(kx)',
          strategy: 'tan의 도함수는 sec²이며, 속함수 kx의 미분 k를 곱합니다.',
          steps: [
            { text: 'tan 함수의 미분 공식을 적용합니다.', latex: '\\frac{d}{dx}\\tan(kx) = k\\sec^2(kx)' },
            { text: '상수배를 정리합니다.', latex: `y' = ${coeffTerm(a * k, `\\sec^2(${k}x)`)}` },
          ],
        },
        {
          fn: `${coeffTerm(a, `\\cosh(${k}x)`)}`,
          ans: `${coeffTerm(a * k, `\\sinh(${k}x)`)}`,
          mistake1: `${coeffTerm(-a * k, `\\sinh(${k}x)`)}`,
          mistake2: `${coeffTerm(a, `\\sinh(${k}x)`)}`,
          concept: '쌍곡선함수 미분 (cosh)',
          formula: '\\frac{d}{dx}\\cosh(kx) = k\\sinh(kx)',
          strategy: '삼각함수 cos와 달리 쌍곡선함수 cosh의 미분은 부호가 바뀌지 않고 +sinh입니다.',
          steps: [
            { text: '쌍곡선함수 cosh의 미분 공식을 적용합니다.', latex: '\\frac{d}{dx}\\cosh(kx) = k\\sinh(kx)' },
            { text: '계수를 정리합니다.', latex: `y' = ${coeffTerm(a * k, `\\sinh(${k}x)`)}` },
          ],
        },
      ];

      const t = pick(rng, templates);
      return {
        category: 'diff',
        subtypeId: 'diff_basic_transcendental',
        subtypeName: '기본 초월함수 미분',
        difficulty: 1,
        prompt: '다음 함수를 미분하시오.',
        questionLatex: `\\frac{d}{dx}\\left(${t.fn}\\right)`,
        answerLatex: t.ans,
        mistakeCandidates: [t.mistake1, t.mistake2],
        hint: {
          conceptTitle: t.concept,
          formulaLatex: t.formula,
          strategy: t.strategy,
        },
        solutionSteps: t.steps,
      };
    },
  },

  // 2. 연쇄법칙 (이차 다항식 합성)
  {
    id: 'diff_chain_rule',
    subtypeName: '연쇄법칙 (합성함수 미분)',
    difficulty: 2,
    generate(rng) {
      const a = randInt(rng, 2, 5);
      const b = nonZeroInt(rng, -5, 5);
      const inner = `${a}x^2${signedTerm(b, '', false)}`;
      const innerPrime = `${2 * a}x`;

      const kind = pick(rng, ['exp', 'sin', 'ln']);
      if (kind === 'exp') {
        return {
          category: 'diff',
          subtypeId: 'diff_chain_rule',
          subtypeName: '연쇄법칙 (합성함수 미분)',
          difficulty: 2,
          prompt: '다음 합성함수를 미분하시오.',
          questionLatex: `\\frac{d}{dx}\\left(e^{${inner}}\\right)`,
          answerLatex: `${innerPrime}e^{${inner}}`,
          mistakeCandidates: [
            `${a}x e^{${inner}}`,
            `${2 * a}e^{${inner}}`,
          ],
          hint: {
            conceptTitle: '연쇄법칙 (Chain Rule)',
            formulaLatex: '\\frac{d}{dx}e^{g(x)} = g\'(x) e^{g(x)}',
            strategy: `속함수 u = ${inner}의 도함수 u' = ${innerPrime}를 겉함수 미분 결과에 곱합니다.`,
          },
          solutionSteps: [
            { text: '겉함수와 속함수를 분리합니다.', latex: `f(u) = e^u, \\quad u = ${inner}` },
            { text: '각각의 도함수를 구합니다.', latex: `f'(u) = e^u, \\quad u' = ${innerPrime}` },
            { text: '연쇄법칙 f\'(g(x))g\'(x)를 적용합니다.', latex: `y' = ${innerPrime}e^{${inner}}` },
          ],
        };
      }

      if (kind === 'sin') {
        return {
          category: 'diff',
          subtypeId: 'diff_chain_rule',
          subtypeName: '연쇄법칙 (합성함수 미분)',
          difficulty: 2,
          prompt: '다음 합성함수를 미분하시오.',
          questionLatex: `\\frac{d}{dx}\\sin(${inner})`,
          answerLatex: `${innerPrime}\\cos(${inner})`,
          mistakeCandidates: [
            `-${innerPrime}\\cos(${inner})`,
            `${a}x\\cos(${inner})`,
          ],
          hint: {
            conceptTitle: '연쇄법칙 (Chain Rule)',
            formulaLatex: '\\frac{d}{dx}\\sin(g(x)) = g\'(x)\\cos(g(x))',
            strategy: `겉함수 sin(u)를 cos(u)로 미분한 뒤 속함수 u = ${inner}의 미분을 곱합니다.`,
          },
          solutionSteps: [
            { text: '겉함수와 속함수를 분리합니다.', latex: `f(u) = \\sin u, \\quad u = ${inner}` },
            { text: '도함수를 각각 계산합니다.', latex: `f'(u) = \\cos u, \\quad u' = ${innerPrime}` },
            { text: '연쇄법칙을 적용해 정리합니다.', latex: `y' = ${innerPrime}\\cos(${inner})` },
          ],
        };
      }

      // ln(ax^2 + c), c > 0 보장
      const c = randInt(rng, 1, 7);
      const posInner = `${a}x^2 + ${c}`;
      return {
        category: 'diff',
        subtypeId: 'diff_chain_rule',
        subtypeName: '연쇄법칙 (합성함수 미분)',
        difficulty: 2,
        prompt: '다음 합성함수를 미분하시오.',
        questionLatex: `\\frac{d}{dx}\\ln(${posInner})`,
        answerLatex: `\\frac{${innerPrime}}{${posInner}}`,
        mistakeCandidates: [
          `\\frac{1}{${posInner}}`,
          `\\frac{${a}x}{${posInner}}`,
        ],
        hint: {
          conceptTitle: '로그함수 연쇄법칙',
          formulaLatex: '\\frac{d}{dx}\\ln(g(x)) = \\frac{g\'(x)}{g(x)}',
          strategy: '진수 g(x)를 분모에 두고, 진수의 도함수 g\'(x)를 분자에 올립니다.',
        },
        solutionSteps: [
          { text: '속함수 g(x)와 그 도함수 g\'(x)를 구합니다.', latex: `g(x) = ${posInner}, \\quad g'(x) = ${innerPrime}` },
          { text: '로그 미분 공식을 적용합니다.', latex: `y' = \\frac{g'(x)}{g(x)} = \\frac{${innerPrime}}{${posInner}}` },
        ],
      };
    },
  },

  // 3. 곱의 미분법 (x^n * e^{ax})
  {
    id: 'diff_product_rule',
    subtypeName: '곱의 미분법',
    difficulty: 2,
    generate(rng) {
      const n = randInt(rng, 1, 3);
      const a = randInt(rng, 2, 5);
      const xPow = n === 1 ? 'x' : `x^${n}`;
      const xPowMinus = n === 1 ? '' : n === 2 ? 'x' : `x^${n - 1}`;
      const uPrime = n === 1 ? '1' : `${n}${xPowMinus}`;

      const ans =
        n === 1
          ? `(${a}x + 1)e^{${a}x}`
          : `(${a}${xPow} + ${n}${xPowMinus})e^{${a}x}`;

      return {
        category: 'diff',
        subtypeId: 'diff_product_rule',
        subtypeName: '곱의 미분법',
        difficulty: 2,
        prompt: '곱의 미분법을 이용하여 다음 함수를 미분하시오.',
        questionLatex: `\\frac{d}{dx}\\left(${xPow}e^{${a}x}\\right)`,
        answerLatex: ans,
        mistakeCandidates: [
          n === 1 ? `(${a}x - 1)e^{${a}x}` : `(${a}${xPow} - ${n}${xPowMinus})e^{${a}x}`,
          `${n * a}${xPowMinus || ''}e^{${a}x}`,
        ],
        hint: {
          conceptTitle: '곱의 미분법 (Product Rule)',
          formulaLatex: '(uv)\' = u\'v + uv\'',
          strategy: `u = ${xPow}, v = e^{${a}x}로 나누어 앞 미분 × 뒤 + 앞 × 뒤 미분을 계산한 뒤 e^{${a}x}로 묶습니다.`,
        },
        solutionSteps: [
          { text: '두 인수 u, v와 각각의 도함수를 구합니다.', latex: `u = ${xPow},\\; u' = ${uPrime}, \\quad v = e^{${a}x},\\; v' = ${a}e^{${a}x}` },
          { text: '곱의 미분법 (uv)\' = u\'v + uv\'에 대입합니다.', latex: `y' = (${uPrime})e^{${a}x} + ${xPow}(${a}e^{${a}x})` },
          { text: `공통인수 e^{${a}x}로 묶어 정리합니다.`, latex: `y' = ${ans}` },
        ],
      };
    },
  },

  // 4. 몫의 미분법 (e^{ax}/x, ln(x)/x^n)
  {
    id: 'diff_quotient_rule',
    subtypeName: '몫의 미분법',
    difficulty: 2,
    generate(rng) {
      const kind = pick(rng, ['exp_over_x', 'ln_over_xn']);

      if (kind === 'exp_over_x') {
        const a = randInt(rng, 2, 5);
        const ans = `\\frac{(${a}x - 1)e^{${a}x}}{x^2}`;
        return {
          category: 'diff',
          subtypeId: 'diff_quotient_rule',
          subtypeName: '몫의 미분법',
          difficulty: 2,
          prompt: '몫의 미분법을 이용하여 다음 함수를 미분하시오.',
          questionLatex: `\\frac{d}{dx}\\left(\\frac{e^{${a}x}}{x}\\right)`,
          answerLatex: ans,
          mistakeCandidates: [
            `\\frac{(${a}x + 1)e^{${a}x}}{x^2}`,
            `\\frac{${a}e^{${a}x}}{x^2}`,
          ],
          hint: {
            conceptTitle: '몫의 미분법 (Quotient Rule)',
            formulaLatex: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
            strategy: `u = e^{${a}x}, v = x로 두고 분자를 u'v - uv'로 전개한 뒤 e^{${a}x}로 묶습니다.`,
          },
          solutionSteps: [
            { text: '분자 u와 분모 v의 도함수를 구합니다.', latex: `u = e^{${a}x},\\; u' = ${a}e^{${a}x}, \\quad v = x,\\; v' = 1` },
            { text: '몫의 미분법 공식에 대입합니다.', latex: `y' = \\frac{${a}e^{${a}x}\\cdot x - e^{${a}x}\\cdot 1}{x^2}` },
            { text: '분자를 공통인수로 묶어 정리합니다.', latex: `y' = ${ans}` },
          ],
        };
      }

      // ln(x) / x^n -> (1 - n ln x) / x^{n+1}
      const n = randInt(rng, 1, 4);
      const den = n === 1 ? 'x' : `x^${n}`;
      const ans = n === 1
        ? `\\frac{1 - \\ln x}{x^2}`
        : `\\frac{1 - ${n}\\ln x}{x^${n + 1}}`;
      return {
        category: 'diff',
        subtypeId: 'diff_quotient_rule',
        subtypeName: '몫의 미분법',
        difficulty: 2,
        prompt: '몫의 미분법을 이용하여 다음 함수를 미분하시오.',
        questionLatex: `\\frac{d}{dx}\\left(\\frac{\\ln x}{${den}}\\right)`,
        answerLatex: ans,
        mistakeCandidates: [
          n === 1 ? `\\frac{1 + \\ln x}{x^2}` : `\\frac{1 + ${n}\\ln x}{x^${n + 1}}`,
          n === 1 ? `\\frac{\\ln x - 1}{x^2}` : `\\frac{${n}\\ln x - 1}{x^${n + 1}}`,
        ],
        hint: {
          conceptTitle: '몫의 미분법 (Quotient Rule)',
          formulaLatex: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
          strategy: `u = ln x, v = ${den}로 공식에 대입한 뒤 분자·분모를 x^{${n - 1}}로 약분합니다.`,
        },
        solutionSteps: [
          { text: '분자와 분모의 도함수를 구합니다.', latex: `u' = \\frac{1}{x}, \\quad v' = ${n === 1 ? '1' : `${n}x^${n - 1}`}` },
          { text: '몫의 미분법에 대입합니다.', latex: `y' = \\frac{\\frac{1}{x}\\cdot ${den} - (\\ln x)\\cdot ${n === 1 ? '1' : `${n}x^${n - 1}`}}{x^${2 * n}}` },
          { text: '공통인수를 약분하여 정리합니다.', latex: `y' = ${ans}` },
        ],
      };
    },
  },

  // 5. 로그 미분법 (x^{ax})
  {
    id: 'diff_logarithmic',
    subtypeName: '로그 미분법',
    difficulty: 3,
    generate(rng) {
      const a = randInt(rng, 1, 4);
      const expStr = a === 1 ? 'x' : `${a}x`;
      const ans = a === 1
        ? `x^x(\\ln x + 1)`
        : `${a}x^{${a}x}(\\ln x + 1)`;

      return {
        category: 'diff',
        subtypeId: 'diff_logarithmic',
        subtypeName: '로그 미분법',
        difficulty: 3,
        prompt: '로그 미분법을 이용하여 다음 함수를 미분하시오 (x > 0).',
        questionLatex: `\\frac{d}{dx}\\left(x^{${expStr}}\\right)`,
        answerLatex: ans,
        mistakeCandidates: [
          a === 1 ? `x^x \\ln x` : `${a}x^{${a}x} \\ln x`,
          a === 1 ? `x \\cdot x^{x-1}` : `${a}x \\cdot x^{${a}x-1}`,
        ],
        hint: {
          conceptTitle: '로그 미분법 (Logarithmic Differentiation)',
          formulaLatex: '\\ln y = g(x)\\ln f(x) \\implies \\frac{y\'}{y} = (g(x)\\ln f(x))\'',
          strategy: `밑과 지수에 모두 x가 있으므로 양변에 ln을 취해 ln y = ${expStr} ln x로 만든 뒤 미분합니다.`,
        },
        solutionSteps: [
          { text: '양변에 자연로그 ln을 취합니다.', latex: `\\ln y = ${expStr}\\ln x` },
          { text: '양변을 x에 대해 미분합니다 (우변은 곱의 미분법).', latex: `\\frac{y'}{y} = ${a}\\ln x + ${expStr}\\cdot\\frac{1}{x} = ${a}(\\ln x + 1)` },
          { text: `양변에 y = x^{${expStr}}를 곱합니다.`, latex: `y' = ${ans}` },
        ],
      };
    },
  },
];
