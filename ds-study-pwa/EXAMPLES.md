# 자료구조 학습 앱 예제 및 문제 구성 안내 (`EXAMPLES.md`)

이 문서는 `ds-study-pwa` 앱 내부에 수록된 **고정 예제 데이터셋**, **강의 PPT 예제 코드 빈칸 문제**, **시드 기반 자동 문제 생성기(계산·추적 + 변형 코드 빈칸)**, 그리고 **4지선다 오답 생성기**의 전체 구성을 정리한 안내서입니다.

---

## 1. 전체 출제 구조 (하이브리드 엔진)

문제 출제는 `js/engine.js`에서 관리하며, 설정 화면에서 출제 비율을 바꿀 수 있습니다.

- **하이브리드 (기본값)**: 고정 예제 **55%** + 시드 기반 자동 생성 **45%**
- **고정 예제 위주**: 고정 개념 예제 + PPT 원본 코드 빈칸만 출제
- **자동 생성 위주**: 시드 기반 계산·추적 문제 + 변형 코드 빈칸만 출제
- **전용 집중 모드**: 모드 선택 화면의 `💻 코드 빈칸 채우기`를 누르면 1~6장 전 범위의 PPT 코드 빈칸 + 변형 코드 빈칸만 모아서 풀 수 있습니다.

| 구분 | 파일 위치 | 문항 / 템플릿 수 | 특징 |
| :--- | :--- | :---: | :--- |
| 고정 개념·예제 | `js/data/fixed_cat1~3.js` | **36문항** (카테고리당 12문항) | `요약본.md` 핵심 정의, 복잡도, ADT, 자료구조 비교 |
| 고정 PPT 코드 빈칸 | `js/data/fixed_code_blanks.js` | **16문항** (1~2장 5, 3~4장 5, 5~6장 6) | 강의 PPT C 예제 코드(Program 1.3 ~ 6.12)의 핵심 줄 빈칸 |
| 시드 기반 계산·추적 생성기 | `js/generators/gen_cat1~3.js` | **12종 생성기** (무한 변형) | Mulberry32 PRNG 시드로 숫자·배열·수식·트리·그래프를 매번 새로 생성 + Step-by-Step 풀이 자동 생성 |
| 시드 기반 변형 코드 빈칸 생성기 | `js/generators/gen_code_blanks.js` | **3종 생성기 (9개 변형 패턴)** | PPT 코드를 내림차순/최소힙/`top=0`/반복탐색 등으로 변형하여 조건식·포인터 빈칸 출제 |

---

## 2. 대분류별 세부 유형 및 예제 목록

### 📊 카테고리 1: 복잡도 · 배열 · 문자열 (1~2장)
연동 공식집: `docs/01_complexity_array_kmp.md`

| 세부 유형 ID | 유형명 | 고정 예제 (개념 / PPT 코드) | 시드 기반 자동 생성기 (계산 / 변형 코드) |
| :--- | :--- | :--- | :--- |
| `complexity` | 시간복잡도·점근표기 | `rsum` 가변 공간 복잡도, $\Omega$/Big-O/$\Theta$ 정의, 이진 탐색·선택 정렬·순열 생성 복잡도 (5문항) | 다항식 $\Theta$ 판별, 중첩 루프 Big-O (`log n`, `n log n`, `n^2`, `n^3`), 스텝 수 $T(n)$ 계산 |
| `array_addr` | 배열·주소 계산 | `calloc` 0 초기화, 공용체(`union`) vs 구조체 (2문항) | 2차원 배열 `A[R][C]` **행 우선(Row-Major) / 열 우선(Column-Major)** 메모리 주소 계산 |
| `sparse_matrix` | 다항식·희소행렬 | 희소 다항식 `padd` $O(m+n)$, `transpose` vs `fast_transpose`, 삼중항 `a[0]` 메타데이터 (3문항) | `fast_transpose`에서 `row_terms` 기반 `starting_pos[i]` 누적합 계산 |
| `kmp` | KMP 실패함수 | 단순 매칭 vs KMP 최악 복잡도, `pmatch` 불일치 시 포인터 갱신 (2문항) | 랜덤 패턴 문자열의 **LPS(`failure[]`) 배열** 단계별 계산 |
| `code_cat1` | **코드 빈칸 (1~2장)** | **PPT 원본**: 선택 정렬 `sort`(Program 1.3), 순열 `perm`(Program 1.8), `padd`(Program 2.6), `fast_transpose`(Program 2.9), KMP `pmatch` (5문항) | **변형 코드**: 오름/내림차순 선택 정렬 조건 변형, 오름/내림차순 이진 탐색 범위 갱신 변형, KMP 실패 함수 생성 `while` 빈칸 |

---

### 📚 카테고리 2: 스택 · 큐 · 연결리스트 (3~4장)
연동 공식집: `docs/02_stack_queue_list.md`

| 세부 유형 ID | 유형명 | 고정 예제 (개념 / PPT 코드) | 시드 기반 자동 생성기 (계산 / 변형 코드) |
| :--- | :--- | :--- | :--- |
| `stack_queue` | 스택·원형큐 | 원형 큐 포화 조건 & 최대 저장 수($M-1$), 동적 배열 2배 확장 분할상환 $O(1)$, 미로 탐색 `mark`·복잡도 (3문항) | 크기 $M$ 원형 큐 `AddQ`/`DeleteQ` 시퀀스 추적(`front`/`rear`/원소 수), 스택 `push`/`pop` 반환 순서 추적 |
| `postfix_eval` | 후위표기식 계산 | `-`/`/` 연산 시 `op2 = pop(); op1 = pop();` 순서 (1문항) | 정수 나눗셈까지 깔끔히 떨어지는 랜덤 후위 표기식 스택 계산 시뮬레이션 |
| `infix_postfix` | 중위→후위·ISP/ICP | `(`의 `icp=20, isp=0` 설정 이유, 강의노트 대표 식 변환 (2문항) | 랜덤 중위 표기식(괄호+사칙연산)의 ISP/ICP 스택 기반 후위 변환 추적 |
| `linked_list` | 연결리스트·포인터 | Dangling Reference, 단일 연결 리스트 삽입/삭제(`trail==NULL`), 배열 vs 연결 리스트, 원형/이중 연결 리스트 (6문항) | (개념·코드 빈칸 비중 강화) |
| `code_cat2` | **코드 빈칸 (3~4장)** | **PPT 원본**: `eval`(Program 3.13), `postfix`(Program 3.15), 연결 리스트 역순 `invert`, 단일 삭제 `delete`, 원형 리스트 `insert_front` (5문항) | **변형 코드**: 스택 `top = -1` vs `top = 0` 초기값 변형(`++top`/`top++`/`--top`/`top--`), 크기 $M$ 원형 큐 `addq`/`deleteq`, 동적 연결 스택 `add` |

---

### 🌳 카테고리 3: 트리 · 힙 · 그래프 (5~6장)
연동 공식집: `docs/03_tree_heap_graph.md`

| 세부 유형 ID | 유형명 | 고정 예제 (개념 / PPT 코드) | 시드 기반 자동 생성기 (계산 / 변형 코드) |
| :--- | :--- | :--- | :--- |
| `binary_tree` | 이진트리 성질·순회 | NULL 링크 수($n+1$), 스레드 이진 트리 장점, 레벨 순회 자료구조(Queue) (3문항) | 깊이 $k$ 최대 노드 수($2^k-1$), 1-indexed 배열 부모/좌/우 인덱스, 7노드 포화 이진 트리 전위·중위·후위 순회 |
| `heap_bst` | 힙·BST·집합 | BST 중위 순회=오름차순, 자식이 둘인 노드 삭제 대체 규칙, Max Heap $O(\log n)$, Union-Find Weighting/Collapsing 규칙 (4문항) | 1-indexed **Max Heap**에 새 키 삽입(`insert_max_heap`) Up-heap 시뮬레이션 |
| `graph_traversal` | 그래프·DFS/BFS·단절점 | 오일러 회로 필요충분조건, DFS/BFS 인접 리스트 vs 행렬 복잡도, 비루트 단절점 조건 $low(w) \ge dfn(u)$ (3문항) | 방향/무방향 완전 그래프 간선 수, 무방향 인접 리스트 총 노드 수($2e$) 계산 |
| `mst_shortest` | MST·최단경로 | Kruskal vs Prim 시간 복잡도, Bellman-Ford(음수 허용) & Floyd-Warshall(모든 쌍 $O(n^3)$) (2문항) | 4정점 방향 가중치 그래프 **Dijkstra 최단 거리** 단계별 완화 계산 |
| `code_cat3` | **코드 빈칸 (5~6장)** | **PPT 원본**: `postOrderEval`, `delete_max_heap`, `bfs`(Program 6.2), `dfnlow`(Program 6.4), `shortestpath`(Program 6.10), `allcosts`(Program 6.12) (6문항) | **변형 코드**: **Max Heap ↔ Min Heap** 삽입 부등호 변형, BST 반복 탐색 `iterSearch`, BST **내림차순(RVL) 변형 순회**, `dfs`(Program 6.1) |

---

## 3. 4지선다 오답 생성기 동작 원리 (`js/distractors.js`)

모든 문제는 **타 문항의 정답을 끌어오지 않고**, 현재 문제의 정답 형식에 맞춰 **중복 없는 4지선다(정답 1 + 오답 3)**를 생성합니다.

1. **문제별 핵심 함정 오답 (`distractorHints`)**: 각 문제에서 학생들이 실제로 자주 헷갈리는 오답(예: 행 우선↔열 우선 혼동, `op1`/`op2` 순서 반대, 부등호 반대 등)을 우선 반영합니다.
2. **정답 형식 맞춤형 자동 변형 (`mutateAnswer`)**:
   - **숫자 정답** (`5160`, `12` 등): 크기 단위(예: 4/8바이트 배수 오차)와 소폭 증감($\pm 1, \pm 2$) 등 숫자만 자연스럽게 변형
   - **배열 정답** (`[0, 0, 1, 2, 0]`, 최대 힙 배열 등): 인접 원소 교환 또는 일부 원소 값 변경
   - **C 코드 정답** (`` `...` ``): 비교 연산자(`<`↔`>`, `>=`↔`>`), 전위/후위 증감(`++top`↔`top++`), 포인터/변수(`left`↔`right`, `front`↔`rear`, `isp`↔`icp`), 2문장 순서 뒤집기 등 문법적으로 그럴듯한 코드로 변형
   - **복잡도·수식·순회 정답**: 같은 표기법 내 인접 복잡도 클래스(`O(n)`↔`O(n log n)`), 인접 토큰 교환, 연산자 부호 치환
3. **중복 제거 및 셔플**: 공백 정규화 기준으로 중복을 완전히 제거한 뒤 시드 기반으로 무작위 배치합니다.

---

## 4. 새 문제 추가 방법

- **개념/예제 문제 추가**: `js/data/fixed_cat1.js` ~ `fixed_cat3.js` 배열에 `{ id, category, subtype, source: 'fixed', question, answer, hint, steps, distractorHints }` 객체를 추가합니다.
- **PPT 코드 빈칸 문제 추가**: `js/data/fixed_code_blanks.js`에 추가하며, `question` 안의 코드 블록은 ```` ```c ... ``` ````으로 감싸고 빈칸 자리에 `[  빈칸  ]`을 적으면 앱 화면에서 강조된 빈칸 박스로 자동 렌더링됩니다.
- **변형 코드 생성기 추가**: `js/generators/gen_code_blanks.js`의 각 카테고리 함수에 새 `variant` 분기를 추가하면 됩니다.
