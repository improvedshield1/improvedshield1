# 미분방정식 유형 및 풀이법 가이드

> 앱 내 **힌트(관련 개념)** 및 **참고 시트**에 표시되는 미분방정식 유형 정리입니다.  
> ([main.tex](../../main.tex) 강의노트의 전체 커리큘럼과 1:1로 대응합니다.)

---

## Part A. 1계 미분방정식 (First-Order ODEs)

### 1. 변수분리형 (Separable Equations)
- **형태**: $\dfrac{dy}{dx} = g(x)h(y)$
- **간단한 풀이법**:
  1. $y$ 항은 좌변($dy$ 쪽), $x$ 항은 우변($dx$ 쪽)으로 분리한다: $\dfrac{1}{h(y)}\,dy = g(x)\,dx$
  2. 양변을 각각 적분하고 우변에 적분상수 $+C$를 붙인다.
  3. 초기값 $y(x_0)=y_0$가 주어지면 대입해 $C$를 결정한다.

---

### 2. 선형 1계 미분방정식 — 적분인자 (Linear First-Order)
- **형태 (표준형)**: $\dfrac{dy}{dx} + P(x)y = Q(x)$
- **간단한 풀이법**:
  1. $y'$의 계수를 $1$로 맞춰 표준형 $P(x), Q(x)$를 확인한다.
  2. **적분인자** $\mu(x) = e^{\int P(x)\,dx}$를 계산한다.
  3. 양변에 $\mu(x)$를 곱하면 좌변이 $(\mu(x)y)'$로 합쳐진다.
  4. 양변을 적분해 $y = \dfrac{1}{\mu(x)}\left[\int \mu(x)Q(x)\,dx + C\right]$를 구한다.

---

### 3. 완전 미분방정식 (Exact Equations) & 적분인자 판별법
- **형태**: $M(x,y)\,dx + N(x,y)\,dy = 0$
- **간단한 풀이법**:
  1. **완전성 검사**: $\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}$인지 확인한다.
     - 불완전하다면 $\dfrac{M_y - N_x}{N} = f(x)$일 때 $\mu(x)=e^{\int f(x)dx}$, 또는 $\dfrac{N_x - M_y}{M} = g(y)$일 때 $\mu(y)=e^{\int g(y)dy}$를 곱해 완전형으로 만든다.
  2. $F(x,y) = \int M\,dx + h(y)$로 적분한다.
  3. $F_y = N$과 비교하여 $h'(y)$와 $h(y)$를 구한다.
  4. 일반해는 $F(x,y) = C$이다.

---

### 4. 베르누이 방정식 (Bernoulli Equation)
- **형태**: $\dfrac{dy}{dx} + P(x)y = Q(x)y^n \quad (n \neq 0, 1)$
- **간단한 풀이법**:
  1. 양변을 $y^n$으로 나눈다.
  2. $v = y^{1-n}$으로 치환하면 $v' = (1-n)y^{-n}y'$가 되어 $v$에 대한 **선형 1계 방정식**으로 바뀐다.
  3. 적분인자로 $v(x)$를 구한 뒤, $y^{1-n} = v(x)$로 되돌린다.

---

## Part B. 고계 미분방정식 (Higher-Order ODEs)

### 5. 상수 계수 2계 제차 선형 방정식 (Constant-Coefficient Homogeneous)
- **형태**: $ay'' + by' + cy = 0$
- **간단한 풀이법**:
  1. 특성방정식 $ar^2 + br + c = 0$의 근을 구한다.
  2. 근의 형태에 따라 일반해를 바로 작성한다:
     - **서로 다른 실근** $r_1, r_2$: $y = c_1 e^{r_1 x} + c_2 e^{r_2 x}$
     - **중근** $r$: $y = c_1 e^{rx} + c_2 x e^{rx}$
     - **켤레복소근** $\alpha \pm \beta i$: $y = e^{\alpha x}(c_1 \cos\beta x + c_2 \sin\beta x)$

---

### 6. 미정계수법 (Undetermined Coefficients)
- **적용 대상**: 상수계수 비제차 방정식 $ay'' + by' + cy = g(x)$에서 $g(x)$가 다항식·지수·삼각함수의 합/곱일 때.
- **간단한 풀이법**:
  1. 제차 방정식($g(x)=0$)을 풀어 보조해 $y_c$를 구한다.
  2. $g(x)$의 모양에 따라 특수해 $y_p$를 가정한다 ($e^{ax}\to Ae^{ax}$, $\sin ax \to A\cos ax + B\sin ax$ 등).
  3. **수정 규칙**: 가정한 $y_p$가 $y_c$와 겹치면 겹치지 않을 때까지 $x$를 곱한다 ($x^k y_p$).
  4. $y_p$를 원 방정식에 대입해 계수를 비교하고, $y = y_c + y_p$로 합친다.

---

### 7. 매개변수 변화법 (Variation of Parameters)
- **적용 대상**: $g(x)$가 $\sec x, \tan x, \ln x, 1/x$ 등 미정계수법을 쓸 수 없는 비제차 선형 방정식.
- **간단한 풀이법**:
  1. 표준형 $y'' + P(x)y' + Q(x)y = g(x)$로 만든다 ($y''$ 계수를 1로!).
  2. 제차 해 $\{y_1, y_2\}$와 론스키 행렬식 $W = y_1 y_2' - y_2 y_1'$를 구한다.
  3. $u_1' = -\dfrac{y_2 g(x)}{W}$, $u_2' = \dfrac{y_1 g(x)}{W}$를 각각 적분해 $u_1, u_2$를 구한다.
  4. 특수해 $y_p = u_1 y_1 + u_2 y_2$, 일반해 $y = y_c + y_p$.

---

### 8. 코시-오일러 방정식 (Cauchy-Euler Equation)
- **형태**: $ax^2 y'' + bxy' + cy = 0 \quad (x > 0)$
- **간단한 풀이법**:
  1. $y = x^m$을 대입해 보조방정식 $am^2 + (b-a)m + c = 0$을 푼다.
  2. 근의 형태에 따라 일반해를 작성한다:
     - **서로 다른 실근** $m_1, m_2$: $y = c_1 x^{m_1} + c_2 x^{m_2}$
     - **중근** $m$: $y = c_1 x^m + c_2 x^m \ln x$
     - **허근** $\alpha \pm \beta i$: $y = x^\alpha[c_1\cos(\beta\ln x) + c_2\sin(\beta\ln x)]$

---

### 9. 차수 감소법 & 특수 비선형 치환 (Reduction of Order)
- **선형 차수 감소**: 하나의 해 $y_1$을 알 때 $y_2 = v(x)y_1(x)$ 대입 후 $w = v'$ 치환으로 1계화.
- **비선형 2계**:
  - $y$가 없는 경우 $F(x, y', y'')=0$: $u = y'$ 치환.
  - $x$가 없는 경우 $F(y, y', y'')=0$: $u = y'$, $y'' = u\dfrac{du}{dy}$ 치환.

---

## Part C. 라플라스 변환 & 급수 해법

### 10. 라플라스 변환을 이용한 IVP 풀이 (Laplace Transform)
- **형태**: 상수계수 선형 ODE + 초기값 $y(0), y'(0)$ (조각함수·디랙 델타 포함 가능)
- **간단한 풀이법**:
  1. 양변에 라플라스 변환 적용: $\mathcal{L}\{y'\} = sY - y(0)$, $\mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)$.
  2. 대수방정식을 정리해 $Y(s)$에 대해 푼다.
  3. 부분분수 분해 및 이동정리($e^{at}f(t) \leftrightarrow F(s-a)$)를 이용해 역변환 $\mathcal{L}^{-1}\{Y(s)\}$로 $y(t)$를 구한다.

---

### 11. 급수 해법 (Series Solutions)
- **일반점 ($x=0$ 해석적)**: $y = \sum_{n=0}^{\infty} c_n x^n$을 대입해 차수를 맞춘 뒤 계수 점화식을 구한다.
- **정칙 특이점 (Frobenius)**: $y = \sum_{n=0}^{\infty} c_n x^{n+r}$을 대입해 결정방정식(Indicial equation)에서 $r$을 구하고 점화식으로 전개한다.
