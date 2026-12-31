import { randInt, nonZeroInt, pick, signedTerm, fracCoeffTerm } from '../random.js';

/**
 * 미분방정식 문항 + 단계별 풀이 생성기 모음 (역설계 방식, main.tex 커리큘럼 기반)
 */
export const odeGenerators = [
  // 1. 1계 변수분리형 (Separable)
  {
    id: 'ode_separable',
    subtypeName: '1계 변수분리형',
    difficulty: 1,
    generate(rng) {
      const a = randInt(rng, 2, 6);
      const q = `${a}xy`;
      const halfLatex = fracCoeffTerm(a, 2, 'x^2');
      const ans = `y = Ce^{${halfLatex}}`;

      return {
        category: 'ode',
        subtypeId: 'ode_separable',
        subtypeName: '1계 변수분리형',
        difficulty: 1,
        prompt: '다음 미분방정식의 일반해를 구하시오.',
        questionLatex: `\\frac{dy}{dx} = ${q}`,
        answerLatex: ans,
        mistakeCandidates: [
          `y = Ce^{${a}x^2}`,
          `y = Ce^{-${halfLatex}}`,
        ],
        hint: {
          conceptTitle: '변수분리형 미분방정식',
          formulaLatex: '\\frac{1}{h(y)}\\,dy = g(x)\\,dx',
          strategy: 'y를 좌변으로, x와 dx를 우변으로 분리한 뒤 양변을 각각 적분합니다.',
        },
        solutionSteps: [
          { text: '변수를 분리합니다 (y ≠ 0).', latex: `\\frac{1}{y}\\,dy = ${a}x\\,dx` },
          { text: '양변을 각각 적분합니다.', latex: `\\ln|y| = ${halfLatex} + C_1` },
          { text: '양변에 지수를 취하고 상수를 C로 정리합니다.', latex: ans },
        ],
      };
    },
  },

  // 2. 1계 선형 미분방정식 (적분인자)
  {
    id: 'ode_linear_first',
    subtypeName: '선형 1계 (적분인자)',
    difficulty: 2,
    generate(rng) {
      const a = randInt(rng, 1, 4);
      const k = randInt(rng, 1, 4);
      const coef = a + k; // 깔끔한 정수가 나오도록 b = (a+k)*m 으로 역설계
      const m = randInt(rng, 1, 3);
      const b = coef * m;

      const pTerm = a === 1 ? 'y' : `${a}y`;
      const rhs = `${b === 1 ? '' : b}e^{${k === 1 ? '' : k}x}`;
      const mu = `e^{${a === 1 ? '' : a}x}`;
      const ans = `y = ${m === 1 ? '' : m}e^{${k === 1 ? '' : k}x} + Ce^{-${a === 1 ? '' : a}x}`;

      return {
        category: 'ode',
        subtypeId: 'ode_linear_first',
        subtypeName: '선형 1계 (적분인자)',
        difficulty: 2,
        prompt: '적분인자를 이용하여 다음 선형 1계 미분방정식의 일반해를 구하시오.',
        questionLatex: `\\frac{dy}{dx} + ${pTerm} = ${rhs}`,
        answerLatex: ans,
        mistakeCandidates: [
          `y = ${b}e^{${k === 1 ? '' : k}x} + Ce^{-${a === 1 ? '' : a}x}`,
          `y = ${m === 1 ? '' : m}e^{${k === 1 ? '' : k}x} + Ce^{${a === 1 ? '' : a}x}`,
        ],
        hint: {
          conceptTitle: '선형 1계 미분방정식 (적분인자)',
          formulaLatex: '\\mu(x) = e^{\\int P(x)\\,dx}, \\quad (\\mu y)\' = \\mu Q(x)',
          strategy: `P(x) = ${a}이므로 적분인자 μ(x) = ${mu}를 양변에 곱해 좌변을 곱의 미분 꼴로 합칩니다.`,
        },
        solutionSteps: [
          { text: `표준형에서 P(x) = ${a}, Q(x) = ${rhs}를 확인합니다.`, latex: `\\mu(x) = e^{\\int ${a}\\,dx} = ${mu}` },
          { text: '양변에 적분인자를 곱하면 좌변이 완전도함수가 됩니다.', latex: `(${mu} y)' = ${b}e^{${coef}x}` },
          { text: '양변을 적분합니다.', latex: `${mu} y = \\frac{${b}}{${coef}}e^{${coef}x} + C = ${m === 1 ? '' : m}e^{${coef}x} + C` },
          { text: `양변을 ${mu}로 나누어 y를 구합니다.`, latex: ans },
        ],
      };
    },
  },

  // 3. 완전 미분방정식 (포텐셜 F(x,y) 역설계)
  {
    id: 'ode_exact',
    subtypeName: '완전 미분방정식',
    difficulty: 2,
    generate(rng) {
      // F(x,y) = a x^2 y + b x y^2 + c y
      const a = randInt(rng, 1, 3);
      const b = randInt(rng, 1, 3);
      const c = nonZeroInt(rng, -4, 4);

      // M = F_x = 2axy + b y^2, N = F_y = a x^2 + 2bxy + c
      const M = `${2 * a}xy + ${b === 1 ? '' : b}y^2`;
      const N = `${a === 1 ? '' : a}x^2 + ${2 * b}xy${signedTerm(c, '', false)}`;
      const F = `${a === 1 ? '' : a}x^2y + ${b === 1 ? '' : b}xy^2${signedTerm(c, 'y', false)} = C`;

      return {
        category: 'ode',
        subtypeId: 'ode_exact',
        subtypeName: '완전 미분방정식',
        difficulty: 2,
        prompt: '다음 완전 미분방정식의 일반해를 구하시오.',
        questionLatex: `(${M})\\,dx + (${N})\\,dy = 0`,
        answerLatex: F,
        mistakeCandidates: [
          `${2 * a}x^2y + ${b === 1 ? '' : b}xy^2${signedTerm(c, 'y', false)} = C`,
          `${a === 1 ? '' : a}x^2y + ${b === 1 ? '' : b}xy^2${signedTerm(-c, 'y', false)} = C`,
        ],
        hint: {
          conceptTitle: '완전 미분방정식 (Exact ODE)',
          formulaLatex: '\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x} \\implies F(x,y) = C',
          strategy: 'M_y = N_x를 확인한 뒤, M을 x로 적분하고 h(y)를 더한 다음 y로 편미분해 N과 비교합니다.',
        },
        solutionSteps: [
          { text: '완전성(M_y = N_x)을 검사합니다.', latex: `M_y = ${2 * a}x + ${2 * b}y, \\quad N_x = ${2 * a}x + ${2 * b}y \\;\\text{(완전함)}` },
          { text: 'M을 x에 대해 편적분하여 F(x,y)를 구합니다.', latex: `F(x,y) = \\int (${M})\\,dx = ${a === 1 ? '' : a}x^2y + ${b === 1 ? '' : b}xy^2 + h(y)` },
          { text: 'F_y = N과 비교하여 h(y)를 결정합니다.', latex: `F_y = ${a === 1 ? '' : a}x^2 + ${2 * b}xy + h'(y) = ${N} \\implies h'(y) = ${c} \\implies h(y) = ${c === 1 ? 'y' : c === -1 ? '-y' : `${c}y`}` },
          { text: '일반해 F(x,y) = C를 작성합니다.', latex: F },
        ],
      };
    },
  },

  // 4. 2계 상수계수 제차 선형 방정식 (실근 / 중근 / 허근)
  {
    id: 'ode_second_const_hom',
    subtypeName: '2계 상수계수 제차',
    difficulty: 2,
    generate(rng) {
      const rootType = pick(rng, ['real', 'double', 'complex']);

      if (rootType === 'real') {
        const r1 = nonZeroInt(rng, -4, 4);
        let r2 = nonZeroInt(rng, -4, 4);
        while (r2 === r1) r2 = nonZeroInt(rng, -4, 4);
        const b = -(r1 + r2);
        const c = r1 * r2;
        const eq = `y''${signedTerm(b, "y'", false)}${signedTerm(c, 'y', false)} = 0`;
        const ans = `y = c_1 e^{${r1 === 1 ? '' : r1 === -1 ? '-' : r1}x} + c_2 e^{${r2 === 1 ? '' : r2 === -1 ? '-' : r2}x}`;

        return {
          category: 'ode',
          subtypeId: 'ode_second_const_hom',
          subtypeName: '2계 상수계수 제차 (실근)',
          difficulty: 2,
          prompt: '다음 2계 선형 미분방정식의 일반해를 구하시오.',
          questionLatex: eq,
          answerLatex: ans,
          mistakeCandidates: [
            `y = c_1 e^{${-r1}x} + c_2 e^{${-r2}x}`,
            `y = c_1 e^{${r1}x} + c_2 x e^{${r2}x}`,
          ],
          hint: {
            conceptTitle: '특성방정식 (서로 다른 실근)',
            formulaLatex: 'ar^2 + br + c = 0 \\implies y = c_1 e^{r_1 x} + c_2 e^{r_2 x}',
            strategy: 'y 대신 r의 거듭제곱을 대입해 특성방정식을 인수분해합니다.',
          },
          solutionSteps: [
            { text: '특성방정식을 세웁니다.', latex: `r^2${signedTerm(b, 'r', false)}${signedTerm(c, '', false)} = 0` },
            { text: '인수분해하여 서로 다른 두 실근을 구합니다.', latex: `(r ${r1 > 0 ? `- ${r1}` : `+ ${-r1}`})(r ${r2 > 0 ? `- ${r2}` : `+ ${-r2}`}) = 0 \\implies r = ${r1},\\; ${r2}` },
            { text: '서로 다른 실근 공식에 대입합니다.', latex: ans },
          ],
        };
      }

      if (rootType === 'double') {
        const r = nonZeroInt(rng, -4, 4);
        const b = -2 * r;
        const c = r * r;
        const eq = `y''${signedTerm(b, "y'", false)} + ${c}y = 0`;
        const rExp = r === 1 ? '' : r === -1 ? '-' : `${r}`;
        const ans = `y = c_1 e^{${rExp}x} + c_2 x e^{${rExp}x}`;

        return {
          category: 'ode',
          subtypeId: 'ode_second_const_hom',
          subtypeName: '2계 상수계수 제차 (중근)',
          difficulty: 2,
          prompt: '다음 2계 선형 미분방정식의 일반해를 구하시오.',
          questionLatex: eq,
          answerLatex: ans,
          mistakeCandidates: [
            `y = c_1 e^{${rExp}x} + c_2 e^{${-r}x}`,
            `y = c_1 e^{${-r}x} + c_2 x e^{${-r}x}`,
          ],
          hint: {
            conceptTitle: '특성방정식 (중근)',
            formulaLatex: '(r - r_0)^2 = 0 \\implies y = c_1 e^{r_0 x} + c_2 x e^{r_0 x}',
            strategy: '특성방정식이 완전제곱식(중근)이면 두 번째 해에 x를 곱해 일차 독립을 확보합니다.',
          },
          solutionSteps: [
            { text: '특성방정식을 세웁니다.', latex: `r^2${signedTerm(b, 'r', false)} + ${c} = 0` },
            { text: '완전제곱식으로 인수분해합니다.', latex: `(r ${r > 0 ? `- ${r}` : `+ ${-r}`})^2 = 0 \\implies r = ${r}\\;(\\text{중근})` },
            { text: '중근 공식에 대입합니다.', latex: ans },
          ],
        };
      }

      // complex: alpha ± beta i
      const alpha = nonZeroInt(rng, -3, 3);
      const beta = randInt(rng, 1, 4);
      const b = -2 * alpha;
      const c = alpha * alpha + beta * beta;
      const eq = `y''${signedTerm(b, "y'", false)} + ${c}y = 0`;
      const aExp = alpha === 1 ? '' : alpha === -1 ? '-' : `${alpha}`;
      const bx = beta === 1 ? 'x' : `${beta}x`;
      const ans = `y = e^{${aExp}x}(c_1\\cos ${bx} + c_2\\sin ${bx})`;

      return {
        category: 'ode',
        subtypeId: 'ode_second_const_hom',
        subtypeName: '2계 상수계수 제차 (허근)',
        difficulty: 2,
        prompt: '다음 2계 선형 미분방정식의 일반해를 구하시오.',
        questionLatex: eq,
        answerLatex: ans,
        mistakeCandidates: [
          `y = e^{${-alpha}x}(c_1\\cos ${bx} + c_2\\sin ${bx})`,
          `y = e^{${beta}x}(c_1\\cos ${Math.abs(alpha)}x + c_2\\sin ${Math.abs(alpha)}x)`,
        ],
        hint: {
          conceptTitle: '특성방정식 (켤레복소근)',
          formulaLatex: 'r = \\alpha \\pm \\beta i \\implies y = e^{\\alpha x}(c_1\\cos\\beta x + c_2\\sin\\beta x)',
          strategy: '근의 공식으로 실수부 α와 허수부 β를 구한 뒤 오일러 공식 기반 일반해에 대입합니다.',
        },
        solutionSteps: [
          { text: '특성방정식을 세웁니다.', latex: `r^2${signedTerm(b, 'r', false)} + ${c} = 0` },
          { text: '근의 공식으로 켤레복소근을 구합니다.', latex: `r = ${alpha} \\pm ${beta}i` },
          { text: '허근 일반해 공식에 대입합니다.', latex: ans },
        ],
      };
    },
  },

  // 5. 코시-오일러 방정식 (서로 다른 실근 / 중근 역설계)
  {
    id: 'ode_cauchy_euler',
    subtypeName: '코시-오일러 방정식',
    difficulty: 3,
    generate(rng) {
      const m1 = nonZeroInt(rng, -3, 4);
      let m2 = nonZeroInt(rng, -3, 4);
      while (m2 === m1) m2 = nonZeroInt(rng, -3, 4);
      // m^2 + (b-1)m + c = (m-m1)(m-m2) => b - 1 = -(m1+m2) => b = 1 - m1 - m2, c = m1*m2
      const b = 1 - m1 - m2;
      const c = m1 * m2;
      const eq = `x^2 y''${signedTerm(b, "xy'", false)}${signedTerm(c, 'y', false)} = 0`;
      const ans = `y = c_1 x^{${m1}} + c_2 x^{${m2}}`;

      return {
        category: 'ode',
        subtypeId: 'ode_cauchy_euler',
        subtypeName: '코시-오일러 방정식',
        difficulty: 3,
        prompt: '다음 코시-오일러 방정식의 일반해를 구하시오 (x > 0).',
        questionLatex: eq,
        answerLatex: ans,
        mistakeCandidates: [
          `y = c_1 e^{${m1}x} + c_2 e^{${m2}x}`,
          `y = c_1 x^{${-m1}} + c_2 x^{${-m2}}`,
        ],
        hint: {
          conceptTitle: '코시-오일러 방정식',
          formulaLatex: 'ax^2y\'\' + bxy\' + cy = 0 \\implies am^2 + (b-a)m + c = 0',
          strategy: 'y = x^m을 대입해 보조방정식을 세울 때, 일차항 계수가 b가 아니라 (b - a)임에 주의하세요!',
        },
        solutionSteps: [
          { text: 'y = x^m 대입하여 보조방정식을 세웁니다.', latex: `m(m-1)${signedTerm(b, 'm', false)}${signedTerm(c, '', false)} = 0` },
          { text: '보조방정식을 정리하고 인수분해합니다.', latex: `m^2${signedTerm(b - 1, 'm', false)}${signedTerm(c, '', false)} = 0 \\implies m = ${m1},\\; ${m2}` },
          { text: '서로 다른 실근에 대한 일반해를 작성합니다.', latex: ans },
        ],
      };
    },
  },

  // 6. 베르누이 방정식 (y' + a y = a*k * y^2 -> v = y^{-1} 역설계)
  {
    id: 'ode_bernoulli',
    subtypeName: '베르누이 방정식',
    difficulty: 3,
    generate(rng) {
      const a = randInt(rng, 1, 4);
      const k = randInt(rng, 1, 4);
      const rhsCoef = a * k;
      const pTerm = a === 1 ? 'y' : `${a}y`;
      const aExp = a === 1 ? '' : `${a}`;
      const ans = `y = \\frac{1}{${k} + Ce^{${aExp}x}}`;

      return {
        category: 'ode',
        subtypeId: 'ode_bernoulli',
        subtypeName: '베르누이 방정식',
        difficulty: 3,
        prompt: '베르누이 치환을 이용하여 다음 미분방정식의 일반해를 구하시오.',
        questionLatex: `\\frac{dy}{dx} + ${pTerm} = ${rhsCoef === 1 ? '' : rhsCoef}y^2`,
        answerLatex: ans,
        mistakeCandidates: [
          `y = \\frac{1}{${k} + Ce^{-${aExp}x}}`,
          `y = ${k} + Ce^{${aExp}x}`,
        ],
        hint: {
          conceptTitle: '베르누이 방정식 (n = 2)',
          formulaLatex: 'v = y^{1-n} = y^{-1} \\implies v\' = -y^{-2}y\'',
          strategy: '양변을 y²으로 나눈 뒤 v = y^{-1}로 치환하면 선형 1계 방정식 v\' - av = -ak가 됩니다.',
        },
        solutionSteps: [
          { text: '양변을 y²으로 나누고 v = y^{-1}로 치환합니다.', latex: `y^{-2}y' + ${a}y^{-1} = ${rhsCoef} \\implies -v' + ${a}v = ${rhsCoef}` },
          { text: '표준형 선형 1계 방정식으로 정리합니다.', latex: `v' - ${a === 1 ? '' : a}v = -${rhsCoef}` },
          { text: `적분인자 μ(x) = e^{-${aExp}x}를 곱해 적분합니다.`, latex: `(e^{-${aExp}x}v)' = -${rhsCoef}e^{-${aExp}x} \\implies v = ${k} + Ce^{${aExp}x}` },
          { text: 'y = 1/v 로 되돌립니다.', latex: ans },
        ],
      };
    },
  },

  // 7. 2계 비제차 미정계수법 (특수해 y_p 역설계)
  {
    id: 'ode_undetermined',
    subtypeName: '2계 미정계수법',
    difficulty: 3,
    generate(rng) {
      // y'' - 3y' + 2y = g(x) 형태 (근 r=1, 2 고정 -> k=3,4,-1,-2 등 비중복 깔끔)
      const r1 = 1;
      const r2 = 2;
      const k = pick(rng, [-2, -1, 3, 4]);
      const A = nonZeroInt(rng, -3, 3);
      // L[A e^{kx}] = A (k^2 - 3k + 2) e^{kx}
      const factor = k * k - 3 * k + 2;
      const rhs = A * factor;
      const kExp = k === 1 ? '' : k === -1 ? '-' : `${k}`;
      const ans = `y_p = ${A === 1 ? '' : A === -1 ? '-' : A}e^{${kExp}x}`;

      return {
        category: 'ode',
        subtypeId: 'ode_undetermined',
        subtypeName: '2계 미정계수법',
        difficulty: 3,
        prompt: '미정계수법을 이용하여 다음 방정식의 특수해 y_p를 구하시오.',
        questionLatex: `y'' - 3y' + 2y = ${rhs === 1 ? '' : rhs === -1 ? '-' : rhs}e^{${kExp}x}`,
        answerLatex: ans,
        mistakeCandidates: [
          `y_p = ${rhs}e^{${kExp}x}`,
          `y_p = ${-A === 1 ? '' : -A === -1 ? '-' : -A}e^{${kExp}x}`,
        ],
        hint: {
          conceptTitle: '미정계수법 (Undetermined Coefficients)',
          formulaLatex: 'y_p = A e^{kx} \\implies A(k^2 - 3k + 2)e^{kx} = g(x)',
          strategy: `특성근은 r = ${r1}, ${r2}이고 지수 k = ${k}는 중복되지 않으므로 y_p = Ae^{${kExp}x}를 대입해 A를 구합니다.`,
        },
        solutionSteps: [
          { text: '특성방정식의 근을 확인합니다 (중복 여부 체크).', latex: `r^2 - 3r + 2 = (r-1)(r-2) = 0 \\implies r = 1, 2 \\;(\\neq ${k})` },
          { text: `특수해를 y_p = Ae^{${kExp}x}로 가정해 대입합니다.`, latex: `A(${k}^2 - 3(${k}) + 2)e^{${kExp}x} = ${rhs}e^{${kExp}x}` },
          { text: '계수를 비교해 A를 구합니다.', latex: `${factor}A = ${rhs} \\implies A = ${A} \\implies ${ans}` },
        ],
      };
    },
  },

  // 8. 라플라스 변환 IVP (y' + a y = b e^{kt}, y(0) = y0 역설계)
  {
    id: 'ode_laplace_ivp',
    subtypeName: '라플라스 변환 IVP',
    difficulty: 3,
    generate(rng) {
      const a = randInt(rng, 1, 4);
      const k = randInt(rng, 1, 4);
      const m = randInt(rng, 1, 3);
      const c1 = randInt(rng, 1, 4);
      // 해: y(t) = c1 e^{-at} + m e^{kt} => y(0) = c1 + m, y' + ay = m(k+a)e^{kt}
      const y0 = c1 + m;
      const b = m * (k + a);
      const aExp = a === 1 ? '' : `${a}`;
      const kExp = k === 1 ? '' : `${k}`;
      const ans = `y(t) = ${c1 === 1 ? '' : c1}e^{-${aExp}t} + ${m === 1 ? '' : m}e^{${kExp}t}`;

      return {
        category: 'ode',
        subtypeId: 'ode_laplace_ivp',
        subtypeName: '라플라스 변환 IVP',
        difficulty: 3,
        prompt: '라플라스 변환을 이용하여 다음 초기값 문제의 해를 구하시오.',
        questionLatex: `y' + ${a === 1 ? '' : a}y = ${b === 1 ? '' : b}e^{${kExp}t}, \\quad y(0) = ${y0}`,
        answerLatex: ans,
        mistakeCandidates: [
          `y(t) = ${y0}e^{-${aExp}t} + ${m === 1 ? '' : m}e^{${kExp}t}`,
          `y(t) = ${c1 === 1 ? '' : c1}e^{${aExp}t} + ${m === 1 ? '' : m}e^{-${kExp}t}`,
        ],
        hint: {
          conceptTitle: '라플라스 변환 IVP 풀이',
          formulaLatex: '\\mathcal{L}\\{y\'\\} = sY(s) - y(0), \\quad \\mathcal{L}\\{e^{kt}\\} = \\frac{1}{s-k}',
          strategy: '양변을 변환해 Y(s)를 정리한 뒤 부분분수로 분해하여 역라플라스 변환합니다.',
        },
        solutionSteps: [
          { text: '양변에 라플라스 변환을 적용합니다.', latex: `sY - ${y0} + ${a}Y = \\frac{${b}}{s - ${k}}` },
          { text: 'Y(s)에 대해 정리합니다.', latex: `Y(s) = \\frac{${y0}}{s + ${a}} + \\frac{${b}}{(s + ${a})(s - ${k})}` },
          { text: '부분분수로 분해합니다.', latex: `Y(s) = \\frac{${c1}}{s + ${a}} + \\frac{${m}}{s - ${k}}` },
          { text: '역라플라스 변환을 적용합니다.', latex: ans },
        ],
      };
    },
  },
];
