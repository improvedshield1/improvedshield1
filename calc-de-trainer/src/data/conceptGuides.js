/**
 * 앱 내부 "유형별 풀이법 가이드" 화면에 표시할 요약 데이터
 * (docs/differentiation.md, docs/integration.md, docs/differential-equations.md 와 동기화)
 */
export const CONCEPT_GUIDES = {
  diff: {
    title: '미분 유형 및 풀이법',
    items: [
      {
        name: '1. 기본 초월함수 미분',
        formula: '(e^x)\'=e^x,\\; (\\ln x)\'=\\frac{1}{x},\\; (\\sin x)\'=\\cos x,\\; (\\cos x)\'=-\\sin x',
        steps: [
          '상수배와 합·차는 항별로 분리하여 미분합니다.',
          'c로 시작하는 삼각함수(cos, cot, csc)는 미분 시 마이너스(-)가 붙습니다.',
          '쌍곡선함수 cosh의 미분은 +sinh로 부호가 바뀌지 않습니다.',
        ],
      },
      {
        name: '2. 연쇄법칙 (합성함수 미분)',
        formula: '\\frac{d}{dx}f(g(x)) = f\'(g(x))\\cdot g\'(x)',
        steps: [
          '겉함수 f(u)와 속함수 u = g(x)를 구분합니다.',
          '겉함수를 미분한 뒤 u 자리에 g(x)를 유지합니다.',
          '속함수의 도함수 g\'(x)를 뒤에 곱합니다.',
        ],
      },
      {
        name: '3. 곱의 미분법',
        formula: '(uv)\' = u\'v + uv\'',
        steps: [
          '앞 미분 × 뒤 그대로 + 앞 그대로 × 뒤 미분으로 전개합니다.',
          'e^{ax} 같은 공통인수가 있으면 묶어서 정리합니다.',
        ],
      },
      {
        name: '4. 몫의 미분법',
        formula: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
        steps: [
          '분자 미분 × 분모 - 분자 × 분모 미분을 분모 제곱으로 나눕니다.',
        ],
      },
    ],
  },
  int: {
    title: '적분 유형 및 풀이법',
    items: [
      {
        name: '1. 기본 초월함수 적분',
        formula: '\\int e^{ax}dx=\\frac{1}{a}e^{ax}+C,\\; \\int \\frac{1}{a^2+x^2}dx=\\frac{1}{a}\\arctan\\frac{x}{a}+C',
        steps: [
          '피적분함수가 어떤 기본 함수의 도함수인지 떠올립니다.',
          '일차식 ax+b가 합성되어 있으면 결과에 1/a을 곱합니다.',
          '부정적분에는 항상 적분상수 +C를 붙입니다.',
        ],
      },
      {
        name: '2. 치환적분법 (u-Substitution)',
        formula: '\\int f(g(x))g\'(x)\\,dx = \\int f(u)\\,du',
        steps: [
          '미분했을 때 식의 다른 항을 소거할 수 있는 덩어리를 u = g(x)로 둡니다.',
          'du = g\'(x)dx로 변환해 u에 대해 적분한 뒤 원래 변수 x로 복원합니다.',
        ],
      },
      {
        name: '3. 부분적분법 (로·다·삼·지)',
        formula: '\\int u v\'\\,dx = uv - \\int u\'v\\,dx',
        steps: [
          '미분할 함수 u 우선순위: 로그 → 다항 → 삼각 → 지수.',
          'u\'와 v를 구해 공식에 대입하고 남은 적분을 마무리합니다.',
        ],
      },
      {
        name: '4. 부분분수 분해 (헤비사이드 가림법)',
        formula: '\\frac{Px+Q}{(x-a)(x-b)} = \\frac{A}{x-a} + \\frac{B}{x-b}',
        steps: [
          '분모를 인수분해한 뒤, (x-a)를 가리고 x=a를 대입해 A를 구합니다.',
          '각 항을 A ln|x-a| 형태로 로그 적분합니다.',
        ],
      },
    ],
  },
  ode: {
    title: '미분방정식 유형 및 풀이법',
    items: [
      {
        name: '1. 변수분리형 (Separable)',
        formula: '\\frac{1}{h(y)}\\,dy = g(x)\\,dx',
        steps: [
          'y는 좌변(dy), x는 우변(dx)으로 분리합니다.',
          '양변을 각각 적분하고 적분상수 C를 붙입니다.',
        ],
      },
      {
        name: '2. 선형 1계 (적분인자)',
        formula: 'y\' + P(x)y = Q(x), \\quad \\mu(x) = e^{\\int P(x)\\,dx}',
        steps: [
          '적분인자 μ(x)를 구해 양변에 곱하면 좌변이 (μy)\'가 됩니다.',
          '양변 적분 후 μ(x)로 나누어 y를 구합니다.',
        ],
      },
      {
        name: '3. 완전 미분방정식 (Exact)',
        formula: 'M_y = N_x \\implies F(x,y) = C',
        steps: [
          'M_y = N_x 완전성을 검사합니다.',
          'F = ∫M dx + h(y)를 구한 뒤 F_y = N과 비교해 h(y)를 결정합니다.',
        ],
      },
      {
        name: '4. 2계 상수계수 제차',
        formula: 'ar^2 + br + c = 0',
        steps: [
          '서로 다른 실근: c_1 e^{r_1 x} + c_2 e^{r_2 x}',
          '중근: (c_1 + c_2 x)e^{rx}',
          '허근 α±βi: e^{αx}(c_1 cos βx + c_2 sin βx)',
        ],
      },
      {
        name: '5. 코시-오일러 방정식',
        formula: 'ax^2y\'\' + bxy\' + cy = 0 \\implies am^2 + (b-a)m + c = 0',
        steps: [
          'y = x^m 대입 후 보조방정식을 풉니다 (일차항 계수 b-a 주의!).',
          '실근: c_1 x^{m_1} + c_2 x^{m_2}, 중근: x^m(c_1 + c_2 ln x).',
        ],
      },
      {
        name: '6. 미정계수법 · 매개변수 변화법 · 라플라스',
        formula: 'y = y_c + y_p, \\quad \\mathcal{L}\\{y\'\\} = sY - y(0)',
        steps: [
          '미정계수법: y_p가 y_c와 겹치면 겹치지 않을 때까지 x를 곱합니다.',
          '매개변수 변화법: W를 구하고 u_1\'=-y_2 g/W, u_2\'=y_1 g/W 적분.',
          '라플라스: 변환 → Y(s) 정리 → 부분분수 → 역변환.',
        ],
      },
    ],
  },
};
