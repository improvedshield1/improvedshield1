# 적분 유형 및 풀이법 가이드

> 앱 내 **힌트(관련 개념)** 및 **참고 시트**에 표시되는 초월함수 적분 유형 정리입니다.  
> ([main.tex](../../main.tex)의 주요 적분공식 및 성질을 기반으로 검증·보완했습니다.)

---

## 1. 기본 초월함수 적분 (Basic Transcendental Integrals)

### 핵심 공식
| 분류 | 피적분함수 | 부정적분 ($+C$ 생략 표기 주의) |
| --- | --- | --- |
| 유리·로그 | $\dfrac{c}{ax+b}$ | $\dfrac{c}{a}\ln|ax+b| + C$ |
| 지수 | $e^{ax}$, $a^x$ | $\dfrac{1}{a}e^{ax} + C$, $\dfrac{a^x}{\ln a} + C$ |
| 로그 | $\ln x$, $\log_a x$ | $x\ln x - x + C$, $x\log_a x - \dfrac{x}{\ln a} + C$ |
| 삼각(기본) | $\sin x$, $\cos x$ | $-\cos x + C$, $\sin x + C$ |
| 삼각(확장) | $\tan x$, $\cot x$ | $-\ln|\cos x| + C = \ln|\sec x| + C$, $\ln|\sin x| + C$ |
| 삼각(역수) | $\sec x$, $\csc x$ | $\ln|\sec x + \tan x| + C$, $\ln|\csc x - \cot x| + C$ |
| 삼각(도함수형) | $\sec^2 x$, $\csc^2 x$ | $\tan x + C$, $-\cot x + C$ |
| 삼각(곱) | $\sec x \tan x$, $\csc x \cot x$ | $\sec x + C$, $-\csc x + C$ |
| 역삼각 유도 | $\dfrac{1}{a^2+x^2}$, $\dfrac{1}{\sqrt{a^2-x^2}}$ | $\dfrac{1}{a}\arctan\dfrac{x}{a} + C$, $\arcsin\dfrac{x}{a} + C$ |
| 쌍곡선 | $\sinh x$, $\cosh x$, $\tanh x$ | $\cosh x + C$, $\sinh x + C$, $\ln(\cosh x) + C$ |

### 간단한 풀이법
1. 피적분함수가 위 기본 공식 중 어떤 함수의 **도함수**인지 즉시 떠올린다.
2. 일차식 $ax+b$가 합성되어 있으면 적분 결과에 $\dfrac{1}{a}$을 곱한다.
3. 부정적분에서는 반드시 적분상수 $+C$를 붙인다.

---

## 2. 치환적분법 ($u$-Substitution)

### 판별 기준
- 합성함수 $f(g(x))$ 옆에 **속함수의 미분 형태 $g'(x)$**가 곱해져 있을 때.

### 핵심 공식
$$\int f(g(x))g'(x)\,dx = \int f(u)\,du \quad (u = g(x))$$

### 간단한 풀이법
1. 미분했을 때 식의 다른 부분을 없앨 수 있는 덩어리를 $u = g(x)$로 둔다.
2. 양변을 미분해 $du = g'(x)\,dx$를 구하고 $dx$를 치환한다.
3. $u$에 대한 기본 적분을 수행한 뒤, 마지막에 $u$를 원래 $x$ 식으로 되돌린다.

### 대표 예시
- $\int 2x e^{x^2}\,dx$: $u = x^2 \implies du = 2x\,dx \implies \int e^u\,du = e^{x^2} + C$
- $\int \dfrac{\cos x}{\sin x}\,dx$: $u = \sin x \implies \ln|\sin x| + C$

---

## 3. 부분적분법 (Integration by Parts)

### 판별 기준
- 서로 다른 종류의 함수가 곱해져 있고, 치환적분이 되지 않을 때 (예: $x e^{ax}$, $x\sin ax$, $x^n \ln x$, $e^{ax}\sin bx$).

### 핵심 공식
$$\int u\,v'\,dx = uv - \int u'\,v\,dx$$

### 간단한 풀이법 (**로·다·삼·지** 우선순위)
1. **미분할 함수 $u$** 우선순위: **로**그 $\to$ **다**항 $\to$ **삼**각 $\to$ **지**수 (적분할 함수 $v'$는 반대 순서).
2. $u'$와 $v = \int v'\,dx$를 구해 공식 $uv - \int u'v\,dx$에 대입한다.
3. 남은 적분 $\int u'v\,dx$을 계산한다.
   - **$e^{ax}\sin(bx)$ 순환형**: 부분적분을 2번 적용하면 원래 적분 $I$가 다시 나오므로 좌변으로 이항해 $I$를 구한다.

---

## 4. 부분분수 분해 적분 (Partial Fractions)

### 판별 기준
- 유리함수 $\dfrac{P(x)}{Q(x)}$에서 분모 $Q(x)$가 인수분해될 때.

### 간단한 풀이법
1. 분자 차수 $\ge$ 분모 차수이면 다항식 나눗셈으로 몫을 먼저 빼낸다.
2. 분모를 인수분해해 부분분수로 쪼갠다:
   - $\dfrac{Px+Q}{(x-a)(x-b)} = \dfrac{A}{x-a} + \dfrac{B}{x-b}$
3. **헤비사이드 가림법**: $A$를 구할 때는 $(x-a)$를 가리고 남은 식에 $x=a$를 대입한다.
4. 각 항을 $\int \dfrac{A}{x-a}\,dx = A\ln|x-a|$로 적분한다.

---

## 5. 삼각함수 거듭제곱 & 삼각치환

### 간단한 풀이법
- **$\sin^2 x, \cos^2 x$**: 반각공식 $\sin^2 x = \dfrac{1-\cos 2x}{2}$, $\cos^2 x = \dfrac{1+\cos 2x}{2}$ 적용.
- **$\sin^m x \cos^n x$ (홀수 차수 포함)**: 홀수 차수에서 1개를 떼어 $du$로 두고 나머지를 $\sin^2 x + \cos^2 x = 1$로 변환 후 치환적분.
- **$\sqrt{a^2 - x^2}$ / $a^2 + x^2$ / $\sqrt{x^2 - a^2}$**: 각각 $x = a\sin\theta$, $x = a\tan\theta$, $x = a\sec\theta$ 치환.

---

## 6. 정적분 대칭성 (우함수 · 기함수)

### 간단한 풀이법 (적분 구간이 $[-a, a]$ 대칭일 때)
- **우함수** ($f(-x) = f(x)$, 예: $\cos x, x^2$): $\int_{-a}^{a} f(x)\,dx = 2\int_{0}^{a} f(x)\,dx$
- **기함수** ($f(-x) = -f(x)$, 예: $\sin x, x^3, \tan x$): $\int_{-a}^{a} f(x)\,dx = 0$
