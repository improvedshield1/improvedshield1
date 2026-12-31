// 카테고리 2 (스택·큐·연결리스트) 고정 예제 및 개념 문제

export const FIXED_CAT2 = [
  {
    id: 'f2_01',
    category: 'cat2',
    subtype: 'stack_queue',
    source: 'fixed',
    question: '배열 크기 `M`인 원형 큐에서 `front == rear`를 공백 상태로 정의할 때, **포화(Full) 상태 조건**과 **최대 저장 가능한 원소 수**는?',
    answer: '`(rear + 1) % M == front`, 최대 $M - 1$개',
    hint: '공백 상태와 포화 상태를 구분하기 위해 배열의 한 칸을 의도적으로 비워둡니다.',
    steps: [
      '원형 큐에서 모든 $M$칸을 채우면 `front == rear`가 되어 공백 상태와 구별할 수 없게 됩니다.',
      '따라서 한 칸을 비워두어 `(rear + 1) % M == front`일 때를 포화 상태로 정의하며, 최대 $M - 1$개의 원소만 저장합니다.'
    ],
    distractorHints: [
      '`rear == M - 1`, 최대 $M$개',
      '`(front + 1) % M == rear`, 최대 $M$개',
      '`front == rear`, 최대 $M - 1$개'
    ]
  },
  {
    id: 'f2_02',
    category: 'cat2',
    subtype: 'stack_queue',
    source: 'fixed',
    question: '동적 배열 스택에서 배열이 가득 찼을 때 크기를 **2배로 확장(Array Doubling)**하면, `push` 연산의 분할 상환(Amortized) 시간 복잡도는?',
    answer: '$O(1)$',
    hint: '크기가 1, 2, 4, ..., $n$으로 두 배씩 커질 때 총 복사 비용의 합은 $2n$ 미만입니다.',
    steps: [
      '크기를 1칸씩 늘리면 $n$번 삽입 시 복사 총합이 $O(n^2)$이 되어 평균 $O(n)$이 걸립니다.',
      '2배씩 늘리면 총 복사 횟수가 $1 + 2 + 4 + \\dots + n/2 < n$이므로 $n$번의 `push` 전체가 $O(n)$, 즉 1회당 분할 상환 시간 복잡도는 $O(1)$입니다.'
    ],
    distractorHints: ['$O(\\log n)$', '$O(n)$', '$O(n \\log n)$']
  },
  {
    id: 'f2_03',
    category: 'cat2',
    subtype: 'stack_queue',
    source: 'fixed',
    question: '스택을 이용한 $m \\times p$ 미로 탐색(`path`)에서 `mark` 배열의 역할과 알고리즘의 시간 복잡도는?',
    answer: '방문 여부 기록(무한 루프 방지), $O(m \\cdot p)$',
    hint: '각 칸을 최대 한 번만 방문하고 칸마다 최대 8방향을 검사합니다.',
    steps: [
      '`mark[row][col]`은 이미 방문한 칸을 1로 표시하여 같은 경로를 재방문하는 무한 루프를 방지합니다.',
      '총 $m \\cdot p$개의 칸을 최대 1번씩 방문하며 각 칸에서 상수(8)개의 방향만 확인하므로 시간 복잡도는 $O(m \\cdot p)$입니다.'
    ],
    distractorHints: [
      '최단 거리 저장, $O(m + p)$',
      '벽의 위치 저장, $O(m^2 \\cdot p^2)$',
      '스택 크기 제한, $O((m \\cdot p) \\log(m \\cdot p))$'
    ]
  },
  {
    id: 'f2_04',
    category: 'cat2',
    subtype: 'infix_postfix',
    source: 'fixed',
    question: '중위→후위 변환(`postfix`)에서 여는 괄호 `(`의 우선순위를 **`icp = 20`(가장 높음), `isp = 0`(가장 낮음)**으로 설정하는 이유는?',
    answer: '들어올 때는 무조건 push되고, 스택 안에서는 `)`가 나올 때까지 pop되지 않게 하기 위해',
    hint: '스택에서 pop하는 조건은 `isp[stack[top]] >= icp[token]`입니다.',
    steps: [
      '`(`가 입력될 때 `icp = 20`으로 가장 높으므로 스택 안의 어떤 연산자도 pop시키지 않고 바로 push됩니다.',
      '일단 스택에 들어가면 `isp = 0`으로 가장 낮아지므로, 괄호 안의 어떤 연산자가 들어와도 `(`가 pop되지 않고 `)`를 만날 때까지 유지됩니다.'
    ],
    distractorHints: [
      '괄호 안의 연산자를 즉시 출력하고 `(`를 버리기 위해',
      '곱셈(`*`)보다 덧셈(`+`)의 우선순위를 높이기 위해',
      '우측 결합 연산자를 처리하기 위해'
    ]
  },
  {
    id: 'f2_05',
    category: 'cat2',
    subtype: 'infix_postfix',
    source: 'fixed',
    question: '중위 표기식 `a / b - c + d * e - a * c`를 후위 표기식으로 변환한 결과는? (강의노트 예제)',
    answer: '`ab/c-de*+ac*-`',
    hint: '좌측 결합에 따라 `((((a/b) - c) + (d*e)) - (a*c))` 순서로 괄호를 묶어 보세요.',
    steps: [
      '완전 괄호화: `((((a / b) - c) + (d * e)) - (a * c))`',
      '안쪽부터 연산자를 닫는 괄호 뒤로 이동: `a/b` → `ab/`, `(...)-c` → `ab/c-`, `d*e` → `de*`',
      '덧셈 결합: `ab/c-de*+`, 마지막 뺄셈과 `ac*` 결합 $\\Rightarrow$ `ab/c-de*+ac*-`.'
    ],
    distractorHints: ['`ab/cde*+-ac*-`', '`abc-/de*+ac*-`', '`ab/c-d+e*ac*-`']
  },
  {
    id: 'f2_06',
    category: 'cat2',
    subtype: 'postfix_eval',
    source: 'fixed',
    question: '후위 표기식 계산(`eval`)에서 뺄셈(`-`)이나 나눗셈(`/`) 연산자를 만났을 때, 스택에서 `pop()`한 두 값의 올바른 계산 순서는?',
    answer: '`op2 = pop(); op1 = pop();` 후 `op1 - op2` (또는 `op1 / op2`)',
    hint: '스택은 LIFO이므로 나중에 push된 오른쪽 피연산자가 먼저 나옵니다.',
    steps: [
      '예: `6 2 /`에서 6이 먼저 push, 2가 나중에 push됩니다.',
      '따라서 첫 번째 `pop()`은 2(`op2`), 두 번째 `pop()`은 6(`op1`)이 되며 `op1 / op2 = 6 / 2 = 3`으로 계산해야 합니다.'
    ],
    distractorHints: [
      '`op1 = pop(); op2 = pop();` 후 `op1 - op2`',
      '순서에 상관없이 교환법칙이 성립한다',
      '스택 바닥에서부터 두 개를 꺼내 계산한다'
    ]
  },
  {
    id: 'f2_07',
    category: 'cat2',
    subtype: 'linked_list',
    source: 'fixed',
    question: 'C언어에서 `free(pf)`로 메모리를 해제한 뒤, 그 포인터 `pf`를 통해 다시 `*pf = 1.23;`처럼 접근하려는 위험한 오류를 무엇이라 하는가?',
    answer: 'Dangling Reference (허상 참조)',
    hint: '메모리는 이미 OS에 반납되었는데 포인터 변수가 여전히 옛 주소를 가리키고 있는 상태입니다.',
    steps: [
      '`free(pf)`는 할당된 메모리 공간만 해제할 뿐, 포인터 변수 `pf` 자체의 주소값을 NULL로 바꾸지 않습니다.',
      '해제된 주소를 다시 참조하는 것을 **Dangling Reference**라 하며, 해제 직후 `pf = NULL;`로 초기화하는 것이 안전합니다.'
    ],
    distractorHints: ['Memory Leak (메모리 누수)', 'Stack Overflow (스택 오버플로)', 'Buffer Underflow (버퍼 언더플로)']
  },
  {
    id: 'f2_08',
    category: 'cat2',
    subtype: 'linked_list',
    source: 'fixed',
    question: '단일 연결 리스트에서 기존 노드 `node` **바로 뒤에** 새 노드 `temp`를 삽입할 때, 올바른 포인터 갱신 순서는?',
    answer: '`temp->link = node->link; node->link = temp;`',
    hint: '`node->link`를 먼저 덮어쓰면 원래 뒤에 연결되어 있던 리스트의 주소를 잃어버립니다.',
    steps: [
      '1단계: 먼저 새 노드 `temp`가 원래 `node` 뒤에 있던 노드를 가리키게 합니다 (`temp->link = node->link;`).',
      '2단계: 그 다음 `node`가 `temp`를 가리키게 합니다 (`node->link = temp;`).',
      '순서가 뒤바뀌면 `temp->link`가 자기 자신을 가리키게 되어 뒤쪽 노드들이 모두 유실됩니다.'
    ],
    distractorHints: [
      '`node->link = temp; temp->link = node->link;`',
      '`temp->link = node; node->link = NULL;`',
      '`node = temp->link; temp->link = node;`'
    ]
  },
  {
    id: 'f2_09',
    category: 'cat2',
    subtype: 'linked_list',
    source: 'fixed',
    question: '단일 연결 리스트의 노드 `node`를 삭제하는 함수 `delete(&ptr, trail, node)`에서, **`trail == NULL`**인 경우는 무엇을 의미하는가?',
    answer: '삭제하려는 `node`가 리스트의 첫 번째 노드(헤드)이다',
    hint: '`trail`은 삭제할 노드의 바로 앞(선행) 노드를 가리키는 포인터입니다.',
    steps: [
      '`trail`이 NULL이라는 것은 `node` 앞에 선행 노드가 없다는 뜻, 즉 `node`가 첫 번째 노드임을 의미합니다.',
      '이 경우 `*ptr = (*ptr)->link;`로 리스트의 시작 포인터 자체를 다음 노드로 옮긴 뒤 `free(node)`를 호출합니다.'
    ],
    distractorHints: [
      '삭제하려는 `node`가 리스트의 마지막 노드이다',
      '리스트가 이미 비어 있는 상태이다',
      '메모리가 가득 차서 삭제할 수 없다'
    ]
  },
  {
    id: 'f2_10',
    category: 'cat2',
    subtype: 'linked_list',
    source: 'fixed',
    question: '길이 $n$인 **배열**과 **단일 연결 리스트**에서 (1) $k$번째 원소 임의 접근, (2) 위치를 알 때 원소 삽입/삭제의 시간 복잡도 비교로 옳은 것은?',
    answer: '배열: 접근 $O(1)$, 삽입 $O(n)$ / 연결리스트: 접근 $O(n)$, 삽입 $O(1)$',
    hint: '배열은 주소 계산으로 즉시 접근하지만 뒤 원소들을 밀어야 하고, 연결 리스트는 링크만 바꾸면 됩니다.',
    steps: [
      '배열: `base + k * size`로 임의 접근 $O(1)$, 중간 삽입/삭제 시 원소 이동 때문에 $O(n)$.',
      '연결 리스트: 처음부터 링크를 따라가야 하므로 임의 접근 $O(n)$, 삽입/삭제 위치를 이미 알고 있다면 링크 변경만으로 $O(1)$.'
    ],
    distractorHints: [
      '배열: 접근 $O(n)$, 삽입 $O(1)$ / 연결리스트: 접근 $O(1)$, 삽입 $O(n)$',
      '배열: 접근 $O(1)$, 삽입 $O(1)$ / 연결리스트: 접근 $O(n)$, 삽입 $O(n)$',
      '배열: 접근 $O(\\log n)$, 삽입 $O(n)$ / 연결리스트: 접근 $O(1)$, 삽입 $O(1)$'
    ]
  },
  {
    id: 'f2_11',
    category: 'cat2',
    subtype: 'linked_list',
    source: 'fixed',
    question: '마지막 노드를 가리키는 포인터 `last`를 유지하는 **원형 연결 리스트(Circular Linked List)**에서, 리스트의 **맨 앞**과 **맨 뒤**에 노드를 삽입하는 시간 복잡도는?',
    answer: '맨 앞 $O(1)$, 맨 뒤 $O(1)$',
    hint: '`last->link`가 곧 첫 번째 노드이므로, 시작과 끝 모두 포인터 한 번에 접근할 수 있습니다.',
    steps: [
      '맨 앞 삽입: `node->link = last->link; last->link = node;` $\\Rightarrow O(1)$.',
      '맨 뒤 삽입: 맨 앞 삽입과 동일하게 연결한 뒤 `last = node;`만 추가 $\\Rightarrow O(1)$.'
    ],
    distractorHints: [
      '맨 앞 $O(1)$, 맨 뒤 $O(n)$',
      '맨 앞 $O(n)$, 맨 뒤 $O(1)$',
      '맨 앞 $O(n)$, 맨 뒤 $O(n)$'
    ]
  },
  {
    id: 'f2_12',
    category: 'cat2',
    subtype: 'linked_list',
    source: 'fixed',
    question: '헤더 노드가 있는 **이중 연결 리스트(Doubly Linked List)**에서 특정 노드 `deleted`를 삭제할 때 필요한 포인터 변경은?',
    answer: '`deleted->llink->rlink = deleted->rlink; deleted->rlink->llink = deleted->llink;`',
    hint: '앞 노드의 오른쪽 링크와 뒤 노드의 왼쪽 링크가 서로를 가리키도록 연결합니다.',
    steps: [
      '이중 연결 리스트는 양방향 링크(`llink`, `rlink`)를 가지므로 선행 노드(`trail`)를 따로 찾을 필요가 없습니다.',
      '앞 노드(`deleted->llink`)의 `rlink`를 `deleted->rlink`로, 뒤 노드(`deleted->rlink`)의 `llink`를 `deleted->llink`로 연결한 뒤 `free(deleted)`합니다.'
    ],
    distractorHints: [
      '`deleted->llink = deleted->rlink; deleted->rlink = deleted->llink;`',
      '`deleted->rlink->rlink = deleted->llink;`',
      '선행 노드를 찾기 위해 리스트 처음부터 $O(n)$ 탐색이 필요하다'
    ]
  }
];
