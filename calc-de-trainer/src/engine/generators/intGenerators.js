import { randInt, nonZeroInt, pick, fracLatex, fracCoeffTerm, signedTerm } from '../random.js';

/**
 * 초월함수 적분 문항 + 단계별 풀이 생성기 모음 (역설계 방식)
 */
export const intGenerators = [
  // 1. 기본 초월함수 적분
  {
    id: 'int_basic_transcendental',
    subtypeName: '기본 초월함수 적분',
    difficulty: 1,
    generate(rng) {
      const a = randInt(rng, 2, 6);
      const c = randInt(rng, 1, 5);
      const templates = [
        {
          integrand: `${c === 1 ? '' : c}e^{${a}x}`,
          ans: `${fracCoeffTerm(c, a, `e^{${a}x}`)} + C`,
          mistake1: `${c * a}e^{${a}x} + C`,
          mistake2: `${fracCoeffTerm(-c, a, `e^{${a}x}`)} + C`,
          concept: '지수함수 적분',
          formula: '\\int e^{ax}\\,dx = \\frac{1}{a}e^{ax} + C',
          strategy: '지수함수는 적분해도 형태가 유지되며, 지수 계수 a의 역수 1/a을 앞에 곱합니다.',
          steps: [
            { text: '지수함수 적분 공식을 적용합니다.', latex: `\\int ${c === 1 ? '' : c}e^{${a}x}\\,dx = ${c} \\cdot \\frac{1}{${a}}e^{${a}x} + C` },
            { text: '분수를 기약분수로 정리합니다.', latex: `= ${fracCoeffTerm(c, a, `e^{${a}x}`)} + C` },
          ],
        },
        {
          integrand: `${c === 1 ? '' : c}\\sin(${a}x)`,
          ans: `${fracCoeffTerm(-c, a, `\\cos(${a}x)`)} + C`,
          mistake1: `${fracCoeffTerm(c, a, `\\cos(${a}x)`)} + C`,
          mistake2: `-${c * a}\\cos(${a}x) + C`,
          concept: '삼각함수 적분 (sin)',
          formula: '\\int \\sin(ax)\\,dx = -\\frac{1}{a}\\cos(ax) + C',
          strategy: 'sin을 적분하면 -cos가 되고, 계수 a로 나누어 줍니다.',
          steps: [
            { text: 'sin 적분 공식과 일차식 계수 보정을 적용합니다.', latex: `\\int ${c === 1 ? '' : c}\\sin(${a}x)\\,dx = -\\frac{${c}}{${a}}\\cos(${a}x) + C` },
            { text: '약분하여 정리합니다.', latex: `= ${fracCoeffTerm(-c, a, `\\cos(${a}x)`)} + C` },
          ],
        },
        {
          integrand: `\\frac{${c}}{${a}x + 1}`,
          ans: `${fracCoeffTerm(c, a, `\\ln|${a}x + 1|`)} + C`,
          mistake1: `${c}\\ln|${a}x + 1| + C`,
          mistake2: `${fracCoeffTerm(-c, a, `\\ln|${a}x + 1|`)} + C`,
          concept: '일차 유리함수 적분',
          formula: '\\int \\frac{c}{ax+b}\\,dx = \\frac{c}{a}\\ln|ax+b| + C',
          strategy: '분모가 일차식이면 자연로그로 적분하되, x의 계수 a로 나누는 것을 잊지 마세요.',
          steps: [
            { text: 'u = ax + 1 치환 또는 공식 적용', latex: `u = ${a}x + 1 \\implies dx = \\frac{1}{${a}}du` },
            { text: '로그 적분을 수행합니다.', latex: `\\frac{${c}}{${a}}\\int \\frac{1}{u}\\,du = ${fracCoeffTerm(c, a, `\\ln|${a}x + 1|`)} + C` },
          ],
        },
        {
          integrand: `\\frac{1}{${a * a} + x^2}`,
          ans: `\\frac{1}{${a}}\\arctan\\left(\\frac{x}{${a}}\\right) + C`,
          mistake1: `\\arctan\\left(\\frac{x}{${a}}\\right) + C`,
          mistake2: `\\frac{1}{${a * a}}\\arctan\\left(\\frac{x}{${a}}\\right) + C`,
          concept: '역삼각함수 적분 (arctan)',
          formula: '\\int \\frac{1}{a^2 + x^2}\\,dx = \\frac{1}{a}\\arctan\\left(\\frac{x}{a}\\right) + C',
          strategy: `분모 ${a * a} + x^2을 ${a}^2 + x^2 꼴로 보고 arctan 공식을 적용합니다.`,
          steps: [
            { text: `a = ${a}로 식을 인식합니다.`, latex: `\\int \\frac{1}{${a}^2 + x^2}\\,dx` },
            { text: 'arctan 적분 공식을 적용합니다.', latex: `= \\frac{1}{${a}}\\arctan\\left(\\frac{x}{${a}}\\right) + C` },
          ],
        },
      ];

      const t = pick(rng, templates);
      return {
        category: 'int',
        subtypeId: 'int_basic_transcendental',
        subtypeName: '기본 초월함수 적분',
        difficulty: 1,
        prompt: '다음 부정적분을 구하시오.',
        questionLatex: `\\int ${t.integrand}\\,dx`,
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

  // 2. 치환적분법 (역설계: F(ax^2 + b) -> f(ax^2 + b) * 2ax)
  {
    id: 'int_substitution',
    subtypeName: '치환적분법',
    difficulty: 2,
    generate(rng) {
      const a = randInt(rng, 1, 4);
      const b = randInt(rng, 1, 6);
      const k = randInt(rng, 1, 3); // 전체 상수배
      const inner = a === 1 ? `x^2 + ${b}` : `${a}x^2 + ${b}`;
      const coefX = 2 * a * k;

      const kind = pick(rng, ['exp', 'cos', 'log']);
      if (kind === 'exp') {
        const ans = k === 1 ? `e^{${inner}} + C` : `${k}e^{${inner}} + C`;
        return {
          category: 'int',
          subtypeId: 'int_substitution',
          subtypeName: '치환적분법',
          difficulty: 2,
          prompt: '치환적분법을 이용하여 다음 부정적분을 구하시오.',
          questionLatex: `\\int ${coefX}x e^{${inner}}\\,dx`,
          answerLatex: ans,
          mistakeCandidates: [
            `${coefX}e^{${inner}} + C`,
            `${k + 1}e^{${inner}} + C`,
          ],
          hint: {
            conceptTitle: '치환적분법 (u-Substitution)',
            formulaLatex: '\\int f(g(x))g\'(x)\\,dx = \\int f(u)\\,du',
            strategy: `지수 부분 u = ${inner}를 치환하면 du = ${2 * a}x\\,dx가 되어 앞의 x항이 깔끔하게 사라집니다.`,
          },
          solutionSteps: [
            { text: '지수 부분을 u로 치환하고 미분합니다.', latex: `u = ${inner} \\implies du = ${2 * a}x\\,dx` },
            { text: '주어진 적분을 u에 대해 다시 씁니다.', latex: `\\int ${k === 1 ? '' : k}e^u\\,du = ${k === 1 ? '' : k}e^u + C` },
            { text: 'u를 원래 식으로 되돌립니다.', latex: `= ${ans}` },
          ],
        };
      }

      if (kind === 'cos') {
        const ans = k === 1 ? `\\sin(${inner}) + C` : `${k}\\sin(${inner}) + C`;
        return {
          category: 'int',
          subtypeId: 'int_substitution',
          subtypeName: '치환적분법',
          difficulty: 2,
          prompt: '치환적분법을 이용하여 다음 부정적분을 구하시오.',
          questionLatex: `\\int ${coefX}x \\cos(${inner})\\,dx`,
          answerLatex: ans,
          mistakeCandidates: [
            `-${k === 1 ? '' : k}\\sin(${inner}) + C`,
            `${coefX}\\sin(${inner}) + C`,
          ],
          hint: {
            conceptTitle: '치환적분법 (u-Substitution)',
            formulaLatex: '\\int \\cos(u)\\,du = \\sin(u) + C',
            strategy: `각도 부분 u = ${inner}를 치환하면 du = ${2 * a}x\\,dx가 만들어집니다.`,
          },
          solutionSteps: [
            { text: '속함수를 u로 치환합니다.', latex: `u = ${inner} \\implies du = ${2 * a}x\\,dx` },
            { text: 'u에 대해 적분합니다.', latex: `\\int ${k === 1 ? '' : k}\\cos(u)\\,du = ${k === 1 ? '' : k}\\sin(u) + C` },
            { text: '원래 변수 x로 복원합니다.', latex: `= ${ans}` },
          ],
        };
      }

      // log: ∫ (2ak x) / (ax^2 + b) dx = k ln(ax^2 + b) + C
      const ans = k === 1 ? `\\ln(${inner}) + C` : `${k}\\ln(${inner}) + C`;
      return {
        category: 'int',
        subtypeId: 'int_substitution',
        subtypeName: '치환적분법',
        difficulty: 2,
        prompt: '치환적분법을 이용하여 다음 부정적분을 구하시오.',
        questionLatex: `\\int \\frac{${coefX}x}{${inner}}\\,dx`,
        answerLatex: ans,
        mistakeCandidates: [
          `${coefX}\\ln(${inner}) + C`,
          `\\frac{1}{${a}}\\ln(${inner}) + C`,
        ],
        hint: {
          conceptTitle: '로그형 치환적분',
          formulaLatex: '\\int \\frac{g\'(x)}{g(x)}\\,dx = \\ln|g(x)| + C',
          strategy: `분모 u = ${inner}를 미분하면 분자의 x항과 상수배 관계가 됩니다.`,
        },
        solutionSteps: [
          { text: '분모를 u로 치환합니다.', latex: `u = ${inner} \\implies du = ${2 * a}x\\,dx` },
          { text: '식을 u에 대해 정리하여 적분합니다.', latex: `\\int \\frac{${k}}{u}\\,du = ${k === 1 ? '' : k}\\ln|u| + C` },
          { text: `${inner} > 0 이므로 절댓값을 생략해 정리합니다.`, latex: `= ${ans}` },
        ],
      };
    },
  },

  // 3. 부분적분법 (로다삼지: x e^{ax}, x sin(ax), x^n ln x)
  {
    id: 'int_by_parts',
    subtypeName: '부분적분법 (로다삼지)',
    difficulty: 2,
    generate(rng) {
      const kind = pick(rng, ['x_exp', 'x_sin', 'xn_ln']);

      if (kind === 'x_exp') {
        const a = randInt(rng, 2, 5);
        const ans = `\\frac{1}{${a}}x e^{${a}x} - \\frac{1}{${a * a}}e^{${a}x} + C`;
        return {
          category: 'int',
          subtypeId: 'int_by_parts',
          subtypeName: '부분적분법 (로다삼지)',
          difficulty: 2,
          prompt: '부분적분법을 이용하여 다음 부정적분을 구하시오.',
          questionLatex: `\\int x e^{${a}x}\\,dx`,
          answerLatex: ans,
          mistakeCandidates: [
            `\\frac{1}{${a}}x e^{${a}x} + \\frac{1}{${a * a}}e^{${a}x} + C`,
            `${a}x e^{${a}x} - ${a * a}e^{${a}x} + C`,
          ],
          hint: {
            conceptTitle: '부분적분법 (로·다·삼·지)',
            formulaLatex: '\\int u v\'\\,dx = uv - \\int u\'v\\,dx',
            strategy: `로·다·삼·지 순서에 따라 다항함수 u = x를 미분하고, 지수함수 v' = e^{${a}x}를 적분합니다.`,
          },
          solutionSteps: [
            { text: '로·다·삼·지 우선순위에 따라 u와 v\'를 설정합니다.', latex: `u = x,\\; u' = 1, \\quad v' = e^{${a}x},\\; v = \\frac{1}{${a}}e^{${a}x}` },
            { text: '부분적분 공식 uv - ∫u\'v dx에 대입합니다.', latex: `\\frac{1}{${a}}x e^{${a}x} - \\int \\frac{1}{${a}}e^{${a}x}\\,dx` },
            { text: '남은 지수함수 적분을 마무리합니다.', latex: `= ${ans}` },
          ],
        };
      }

      if (kind === 'x_sin') {
        const a = randInt(rng, 2, 5);
        const ans = `-\\frac{1}{${a}}x\\cos(${a}x) + \\frac{1}{${a * a}}\\sin(${a}x) + C`;
        return {
          category: 'int',
          subtypeId: 'int_by_parts',
          subtypeName: '부분적분법 (로다삼지)',
          difficulty: 2,
          prompt: '부분적분법을 이용하여 다음 부정적분을 구하시오.',
          questionLatex: `\\int x\\sin(${a}x)\\,dx`,
          answerLatex: ans,
          mistakeCandidates: [
            `-\\frac{1}{${a}}x\\cos(${a}x) - \\frac{1}{${a * a}}\\sin(${a}x) + C`,
            `\\frac{1}{${a}}x\\cos(${a}x) + \\frac{1}{${a * a}}\\sin(${a}x) + C`,
          ],
          hint: {
            conceptTitle: '부분적분법 (다항 × 삼각)',
            formulaLatex: '\\int u v\'\\,dx = uv - \\int u\'v\\,dx',
            strategy: `다항함수 u = x를 미분하고, 삼각함수 v' = sin(${a}x)를 적분합니다. 부호에 주의하세요!`,
          },
          solutionSteps: [
            { text: 'u와 v\'를 설정합니다.', latex: `u = x,\\; u' = 1, \\quad v' = \\sin(${a}x),\\; v = -\\frac{1}{${a}}\\cos(${a}x)` },
            { text: '부분적분 공식에 대입합니다.', latex: `-\\frac{1}{${a}}x\\cos(${a}x) + \\int \\frac{1}{${a}}\\cos(${a}x)\\,dx` },
            { text: 'cos 적분을 마무리합니다.', latex: `= ${ans}` },
          ],
        };
      }

      // x^n ln x
      const n = randInt(rng, 1, 3);
      const p = n + 1;
      const xPow = n === 1 ? 'x' : `x^${n}`;
      const ans = `\\frac{1}{${p}}x^${p}\\ln x - \\frac{1}{${p * p}}x^${p} + C`;
      return {
        category: 'int',
        subtypeId: 'int_by_parts',
        subtypeName: '부분적분법 (로다삼지)',
        difficulty: 2,
        prompt: '부분적분법을 이용하여 다음 부정적분을 구하시오.',
        questionLatex: `\\int ${xPow}\\ln x\\,dx`,
        answerLatex: ans,
        mistakeCandidates: [
          `\\frac{1}{${p}}x^${p}\\ln x + \\frac{1}{${p * p}}x^${p} + C`,
          `\\frac{1}{${p}}x^${p}\\ln x - \\frac{1}{${p}}x^${p} + C`,
        ],
        hint: {
          conceptTitle: '부분적분법 (로그 × 다항)',
          formulaLatex: '\\int u v\'\\,dx = uv - \\int u\'v\\,dx',
          strategy: `로·다·삼·지 1순위인 로그함수 u = ln x를 미분하고, v' = ${xPow}를 적분합니다.`,
        },
        solutionSteps: [
          { text: '로그함수를 u, 다항함수를 v\'로 둡니다.', latex: `u = \\ln x,\\; u' = \\frac{1}{x}, \\quad v' = ${xPow},\\; v = \\frac{1}{${p}}x^${p}` },
          { text: '부분적분 공식에 대입합니다.', latex: `\\frac{1}{${p}}x^${p}\\ln x - \\int \\frac{1}{${p}}x^${n}\\,dx` },
          { text: '남은 다항식 적분을 계산합니다.', latex: `= ${ans}` },
        ],
      };
    },
  },

  // 4. 삼각함수 반각공식 & 역삼각 치환 적분
  {
    id: 'int_trig_power_sub',
    subtypeName: '삼각 적분 · 반각공식',
    difficulty: 2,
    generate(rng) {
      const a = randInt(rng, 2, 5);
      const kind = pick(rng, ['sin2', 'cos2', 'arcsin_a']);

      if (kind === 'sin2') {
        const ans = `\\frac{x}{2} - \\frac{\\sin(${2 * a}x)}{${4 * a}} + C`;
        return {
          category: 'int',
          subtypeId: 'int_trig_power_sub',
          subtypeName: '삼각 적분 · 반각공식',
          difficulty: 2,
          prompt: '반각공식을 이용하여 다음 부정적분을 구하시오.',
          questionLatex: `\\int \\sin^2(${a}x)\\,dx`,
          answerLatex: ans,
          mistakeCandidates: [
            `\\frac{x}{2} + \\frac{\\sin(${2 * a}x)}{${4 * a}} + C`,
            `\\frac{x}{2} - \\frac{\\sin(${2 * a}x)}{${2 * a}} + C`,
          ],
          hint: {
            conceptTitle: '삼각함수 반각공식 (sin²)',
            formulaLatex: '\\sin^2(\\theta) = \\frac{1 - \\cos(2\\theta)}{2}',
            strategy: `sin²(${a}x)를 (1 - cos(${2 * a}x))/2 로 바꾼 뒤 항별로 적분합니다.`,
          },
          solutionSteps: [
            { text: '반각공식을 적용해 차수를 낮춥니다.', latex: `\\int \\frac{1 - \\cos(${2 * a}x)}{2}\\,dx` },
            { text: '항별로 적분합니다.', latex: `= ${ans}` },
          ],
        };
      }

      if (kind === 'cos2') {
        const ans = `\\frac{x}{2} + \\frac{\\sin(${2 * a}x)}{${4 * a}} + C`;
        return {
          category: 'int',
          subtypeId: 'int_trig_power_sub',
          subtypeName: '삼각 적분 · 반각공식',
          difficulty: 2,
          prompt: '반각공식을 이용하여 다음 부정적분을 구하시오.',
          questionLatex: `\\int \\cos^2(${a}x)\\,dx`,
          answerLatex: ans,
          mistakeCandidates: [
            `\\frac{x}{2} - \\frac{\\sin(${2 * a}x)}{${4 * a}} + C`,
            `\\frac{x}{2} + \\frac{\\sin(${2 * a}x)}{${2 * a}} + C`,
          ],
          hint: {
            conceptTitle: '삼각함수 반각공식 (cos²)',
            formulaLatex: '\\cos^2(\\theta) = \\frac{1 + \\cos(2\\theta)}{2}',
            strategy: `cos²(${a}x)를 (1 + cos(${2 * a}x))/2 로 바꾼 뒤 항별로 적분합니다.`,
          },
          solutionSteps: [
            { text: '반각공식을 적용해 차수를 낮춥니다.', latex: `\\int \\frac{1 + \\cos(${2 * a}x)}{2}\\,dx` },
            { text: '항별로 적분합니다.', latex: `= ${ans}` },
          ],
        };
      }

      // 1 / sqrt(a^2 - x^2) -> arcsin(x/a) + C
      const ans = `\\arcsin\\left(\\frac{x}{${a}}\\right) + C`;
      return {
        category: 'int',
        subtypeId: 'int_trig_power_sub',
        subtypeName: '삼각 적분 · 반각공식',
        difficulty: 2,
        prompt: '삼각치환(또는 역삼각 공식)을 이용하여 다음 부정적분을 구하시오.',
        questionLatex: `\\int \\frac{1}{\\sqrt{${a * a} - x^2}}\\,dx`,
        answerLatex: ans,
        mistakeCandidates: [
          `\\frac{1}{${a}}\\arcsin\\left(\\frac{x}{${a}}\\right) + C`,
          `\\frac{1}{${a}}\\arctan\\left(\\frac{x}{${a}}\\right) + C`,
        ],
        hint: {
          conceptTitle: '삼각치환 (arcsin 공식)',
          formulaLatex: '\\int \\frac{1}{\\sqrt{a^2 - x^2}}\\,dx = \\arcsin\\left(\\frac{x}{a}\\right) + C',
          strategy: `x = ${a} sin θ로 치환하거나 기본 arcsin 공식을 적용합니다 (앞에 1/a이 붙지 않음에 주의!).`,
        },
        solutionSteps: [
          { text: `x = ${a} sin θ (dx = ${a} cos θ dθ)로 치환합니다.`, latex: `\\int \\frac{${a}\\cos\\theta}{${a}\\cos\\theta}\\,d\\theta = \\theta + C` },
          { text: `θ = arcsin(x/${a})로 복원합니다.`, latex: `= ${ans}` },
        ],
      };
    },
  },

  // 4. 부분분수 분해 적분 (역설계 + 헤비사이드 가림법)
  {
    id: 'int_partial_fractions',
    subtypeName: '부분분수 분해 (헤비사이드)',
    difficulty: 3,
    generate(rng) {
      const r1 = randInt(rng, 1, 4);
      let r2 = randInt(rng, 1, 6);
      while (r2 === r1) r2 = randInt(rng, 1, 6);
      const A = nonZeroInt(rng, -4, 4);
      const B = nonZeroInt(rng, -4, 4);

      // A/(x-r1) + B/(x-r2) = ((A+B)x - (A*r2 + B*r1)) / ((x-r1)(x-r2))
      const P = A + B;
      const Q = -(A * r2 + B * r1);
      const numLatex =
        P === 0
          ? `${Q}`
          : `${signedTerm(P, 'x', true)}${signedTerm(Q, '', false)}`;

      const term1 = `${A === 1 ? '' : A === -1 ? '-' : A}\\ln|x - ${r1}|`;
      const term2 =
        B > 0
          ? ` + ${B === 1 ? '' : B}\\ln|x - ${r2}|`
          : ` - ${Math.abs(B) === 1 ? '' : Math.abs(B)}\\ln|x - ${r2}|`;
      const ans = `${term1}${term2} + C`;

      return {
        category: 'int',
        subtypeId: 'int_partial_fractions',
        subtypeName: '부분분수 분해 (헤비사이드)',
        difficulty: 3,
        prompt: '부분분수 분해를 이용하여 다음 부정적분을 구하시오.',
        questionLatex: `\\int \\frac{${numLatex}}{(x - ${r1})(x - ${r2})}\\,dx`,
        answerLatex: ans,
        mistakeCandidates: [
          `${B === 1 ? '' : B === -1 ? '-' : B}\\ln|x - ${r1}|${A > 0 ? ` + ${A === 1 ? '' : A}` : ` - ${Math.abs(A) === 1 ? '' : Math.abs(A)}`}\\ln|x - ${r2}| + C`,
          `${term1}${B > 0 ? ` - ${B === 1 ? '' : B}` : ` + ${Math.abs(B) === 1 ? '' : Math.abs(B)}`}\\ln|x - ${r2}| + C`,
        ],
        hint: {
          conceptTitle: '부분분수 & 헤비사이드 가림법',
          formulaLatex: '\\frac{Px+Q}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}',
          strategy: `(x-${r1})을 가리고 x=${r1}을 대입해 A를, (x-${r2})를 가리고 x=${r2}를 대입해 B를 구한 뒤 각각 로그 적분합니다.`,
        },
        solutionSteps: [
          { text: '부분분수 형태를 설정합니다.', latex: `\\frac{${numLatex}}{(x-${r1})(x-${r2})} = \\frac{A}{x-${r1}} + \\frac{B}{x-${r2}}` },
          { text: '헤비사이드 가림법으로 A, B를 구합니다.', latex: `A = \\frac{${P * r1 + Q}}{${r1} - ${r2}} = ${A}, \\quad B = \\frac{${P * r2 + Q}}{${r2} - ${r1}} = ${B}` },
          { text: '각 항을 자연로그로 적분합니다.', latex: `\\int \\left(\\frac{${A}}{x-${r1}} + \\frac{${B}}{x-${r2}}\\right)dx = ${ans}` },
        ],
      };
    },
  },
];
