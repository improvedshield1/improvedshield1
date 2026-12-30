# 미분 유형 및 풀이법 가이드

> 앱 내 **힌트(관련 개념)** 및 **참고 시트**에 표시되는 초월함수 미분 유형 정리입니다.

---

## 1. 기본 초월함수 미분 (Basic Transcendental Derivatives)

### 핵심 공식
| 분류 | 함수 $f(x)$ | 도함수 $f'(x)$ |
| --- | --- | --- |
| 지수 | $e^x$, $a^x$ | $e^x$, $a^x \ln a$ |
| 로그 | $\ln\|x\|$, $\log_a\|x\|$ | $\dfrac{1}{x}$, $\dfrac{1}{x \ln a}$ |
| 삼각 | $\sin x$, $\cos x$, $\tan x$ | $\cos x$, $-\sin x$, $\sec^2 x$ |
| 삼각(역수) | $\csc x$, $\sec x$, $\cot x$ | $-\csc x \cot x$, $\sec x \tan x$, $-\csc^2 x$ |
| 역삼각 | $\arcsin x$, $\arctan x$ | $\dfrac{1}{\sqrt{1-x^2}}$, $\dfrac{1}{1+x^2}$ |
| 쌍곡선 | $\sinh x$, $\cosh x$, $\tanh x$ | $\cosh x$, $\sinh x$, $\operatorname{sech}^2 x$ |

### 간단한 풀이법
1. 상수배와 합·차는 항별로 분리하여 미분한다.
2. 위 기본 공식을 직접 적용한다.
3. **부호 주의**: 삼각함수에서 `c`로 시작하는 함수($\cos, \cot, \csc$)의 미분은 모두 `-` 부호가 붙는다.

---

## 2. 연쇄법칙 / 합성함수 미분 (Chain Rule)

### 형태
$$y = f(g(x))$$

### 핵심 공식
$$\frac{d}{dx}f(g(x)) = f'(g(x)) \cdot g'(x)$$

### 간단한 풀이법
1. **겉함수 $f(u)$**와 **속함수 $u = g(x)$**를 구분한다.
2. 겉함수를 $u$에 대해 미분한 뒤, $u$ 자리에 원래 $g(x)$를 그대로 유지한다.
3. 속함수 $g'(x)$를 뒤에 곱한다. (3중 합성이면 안쪽까지 반복)

### 대표 예시
- $\dfrac{d}{dx}\sin(3x^2) = \cos(3x^2) \cdot 6x = 6x\cos(3x^2)$
- $\dfrac{d}{dx}e^{\cos x} = e^{\cos x} \cdot (-\sin x) = -\sin x\,e^{\cos x}$

---

## 3. 곱의 미분법 (Product Rule)

### 형태
$$y = u(x)\cdot v(x)$$

### 핵심 공식
$$(uv)' = u'v + uv'$$

### 간단한 풀이법
1. 두 인수 $u(x), v(x)$를 나눈다.
2. `앞 미분 × 뒤 그대로 + 앞 그대로 × 뒤 미분`으로 전개한다.
3. 공통인수($e^{ax}$, $x^k$ 등)가 있으면 묶어서 정리한다.

### 대표 예시
- $\dfrac{d}{dx}(x^2 e^{3x}) = 2x e^{3x} + x^2 (3e^{3x}) = (3x^2 + 2x)e^{3x}$

---

## 4. 몫의 미분법 (Quotient Rule)

### 형태
$$y = \frac{u(x)}{v(x)}$$

### 핵심 공식
$$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$$

### 간단한 풀이법
1. 분자 $u$, 분모 $v$를 구분한다.
2. 분자는 `분자 미분 × 분모 - 분자 × 분모 미분`, 분모는 $v^2$으로 적는다.
3. 분자를 전개해 동류항을 정리하고 약분 가능하면 약분한다.

### 대표 예시
- $\dfrac{d}{dx}\left(\dfrac{\ln x}{x}\right) = \dfrac{\frac{1}{x}\cdot x - (\ln x)\cdot 1}{x^2} = \dfrac{1 - \ln x}{x^2}$

---

## 5. 로그 미분법 (Logarithmic Differentiation)

### 형태
- 밑과 지수에 모두 $x$가 있는 경우: $y = f(x)^{g(x)}$ (예: $x^x, (\sin x)^x$)
- 여러 항의 곱·나눗셈·거듭제곱이 복잡하게 얽힌 경우

### 간단한 풀이법
1. 양변에 자연로그 $\ln$을 취한다: $\ln y = g(x)\ln f(x)$
2. 양변을 $x$에 대해 미분한다: $\dfrac{y'}{y} = \dfrac{d}{dx}[g(x)\ln f(x)]$
3. 양변에 원래 함수 $y$를 곱해 $y'$를 구한다.

---

## 6. 음함수 미분법 (Implicit Differentiation)

### 형태
$$F(x, y) = C \quad (\text{예: } x^2 + xy + \sin y = 1)$$

### 간단한 풀이법
1. $y$를 $x$의 함수 $y(x)$로 보고 양변을 $x$에 대해 미분한다.
2. $y$가 포함된 항을 미분할 때마다 연쇄법칙에 의해 $y'$를 곱한다.
3. $y'$가 있는 항만 좌변으로 모아 $y'$에 대해 정리한다.
