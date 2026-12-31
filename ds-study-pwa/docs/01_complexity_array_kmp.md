# 1. 복잡도 · 배열 · 문자열 (1~2장)

---

## [complexity] 알고리즘 성능 분석과 점근 표기법

### 핵심 개념
- **공간 복잡도**: $S(P) = c + S_p(I)$
  - 고정 공간 $c$: 코드, 단순 변수, 고정 크기 구조체
  - 가변 공간 $S_p(I)$: 동적 할당 메모리, 재귀 호출 시스템 스택(예: `rsum`은 $O(n)$)
- **점근 표기법**:
  - $O(g(n))$ (Big-O, 상한): 최악의 경우(worst-case), $f(n) \le c \cdot g(n)$
  - $\Omega(g(n))$ (Omega, 하한): 최선의 경우(best-case), $f(n) \ge c \cdot g(n)$
  - $\Theta(g(n))$ (Theta, 상·하한 일치): 평균/정확한 성장률, $c_1 g(n) \le f(n) \le c_2 g(n)$

### 자주 나오는 알고리즘 복잡도
- **선택 정렬**: 최선/평균/최악 모두 $\Theta(n^2)$, 공간 $\Theta(1)$
- **이진 탐색**: 최선 $\Theta(1)$, 평균/최악 $\Theta(\log n)$, 공간 반복 $\Theta(1)$ / 재귀 $\Theta(\log n)$
- **순열 생성**: $\Theta(n \cdot n!)$, 공간 $\Theta(n)$

### 빠른 풀이 전략
1. 다항식 $a_k n^k + \dots + a_0$의 점근 표기법은 **최고차항만 남기고 계수를 제거**한다.
2. 중첩 반복문은 각 루프 반복 횟수의 곱, 매 단계 절반 감소($n \to n/2$)는 $O(\log n)$이다.
3. 성장률 순서: $O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n) < O(n!)$

---

## [array_addr] 배열과 2차원 배열 메모리 주소 계산

### 핵심 공식
- **1차원 배열** `A[i]`:
  $$\text{Addr}(A[i]) = \text{Base} + i \times \text{sizeof(type)}$$
- **2차원 배열** `A[R][C]` (0-indexed, 행 개수 $R$, 열 개수 $C$):
  - **행 우선(Row-Major, C언어 기본)**:
    $$\text{Addr}(A[i][j]) = \text{Base} + (i \cdot C + j) \times s$$
  - **열 우선(Column-Major)**:
    $$\text{Addr}(A[i][j]) = \text{Base} + (j \cdot R + i) \times s$$

### 빠른 풀이 전략
1. 먼저 기준 배열이 **행 우선**인지 **열 우선**인지 확인한다.
2. 목표 원소 `(i, j)` 앞에 몇 개의 원소가 놓이는지(offset) 계산한 뒤 원소 크기 $s$(예: `int` 4바이트)를 곱해 시작 주소에 더한다.
3. 동적 할당: `malloc`(초기화 없음), `calloc`(0으로 초기화), `realloc`(크기 재조정).

---

## [sparse_matrix] 다항식과 희소 행렬 (Sparse Matrix)

### 다항식 표현
- **밀집 표현**: 차수만큼 배열 할당 (희소 다항식에서 메모리 낭비 큼)
- **희소 표현**: `<coef, expon>` 쌍만 저장. 두 다항식 덧셈 `padd`는 지수 내림차순 병합 방식이며 시간 복잡도는 $O(m+n)$.

### 희소 행렬 삼중항 및 전치(Transpose)
- 0이 아닌 원소만 `<row, col, value>`로 저장, `a[0]`에는 `<전체 행, 전체 열, 원소 개수>` 저장.
- **단순 `transpose`**: 열마다 전체 스캔 $\Rightarrow O(\text{columns} \cdot \text{elements})$
- **고속 `fast_transpose`**: 보조 배열 2개 사용 $\Rightarrow O(\text{columns} + \text{elements})$
  1. `row_terms[c]`: 원본의 열 `c`에 있는 0이 아닌 원소 개수 (= 전치 행렬의 행 `c` 원소 개수)
  2. `starting_pos[0] = 1`, `starting_pos[i] = starting_pos[i-1] + row_terms[i-1]`
  3. 원본을 1번 스캔하며 `b[starting_pos[col]++]`에 배치

### 빠른 풀이 전략
1. `fast_transpose` 문제에서는 먼저 각 **열 번호별 등장 횟수**(`row_terms`)를 센다.
2. `starting_pos[0] = 1`부터 누적합을 구해 각 행의 시작 인덱스를 찾는다.

---

## [kmp] 문자열과 KMP 패턴 매칭

### 핵심 공식 (실패 함수 / LPS 배열)
- `failure[i]`: 패턴 `pat[0..i]`에서 **자기 자신을 제외한 접두사(prefix)와 접미사(suffix)가 일치하는 최대 길이**
- 항상 `failure[0] = 0`
- 시간 복잡도:
  - 단순 패턴 매칭: 최악 $O(m \cdot n)$
  - KMP 알고리즘: 실패 함수 생성 $O(n)$ + 검색 $O(m) \Rightarrow O(m + n)$

### 빠른 풀이 전략
1. 각 인덱스 `i`마다 부분 문자열 `pat[0..i]`를 적는다.
2. 앞쪽(접두사)과 뒤쪽(접미사)이 완전히 겹치는 **가장 긴 진부분 문자열**의 길이를 적는다.
3. 검색 중 `j`에서 불일치가 나면 텍스트 포인터 `i`는 뒤로 가지 않고, `j = failure[j-1]`로 점프한다 (`j == 0`이면 `i++`).
