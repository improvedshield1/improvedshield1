// 강의 PPT 예제 코드 기반 객관식 빈칸 채우기 고정 문제셋 (1~6장)

export const FIXED_CODE_CAT1 = [
  {
    id: 'fc1_01',
    category: 'cat1',
    subtype: 'code_cat1',
    source: 'fixed',
    question: '다음은 강의 PPT의 **선택 정렬(Program 1.3)** 코드입니다. 빈칸 `[  빈칸  ]`에 들어갈 올바른 코드는?\n```c\nvoid sort(int list[], int n) {\n  int i, j, min, temp;\n  for (i = 0; i < n - 1; i++) {\n    min = i;\n    for (j = i + 1; j < n; j++)\n      if (list[j] < list[min])\n        min = j;\n    [  빈칸  ];\n  }\n}\n```',
    answer: '`SWAP(list[i], list[min], temp)`',
    hint: '내부 루프가 끝나면 `min`에 가장 작은 원소의 인덱스가 저장되어 있으므로 현재 위치 `i`와 교환합니다.',
    steps: [
      '외부 루프는 정렬되지 않은 구간의 시작 위치 `i`를 고정합니다.',
      '내부 루프에서 `list[i..n-1]` 중 최솟값의 인덱스 `min`을 찾습니다.',
      '찾은 최솟값 `list[min]`을 현재 위치 `list[i]`와 교환(`SWAP(list[i], list[min], temp)`)합니다.'
    ],
    distractorHints: [
      '`SWAP(list[i], list[j], temp)`',
      '`SWAP(list[min], list[n-1], temp)`',
      '`list[i] = list[min]`'
    ]
  },
  {
    id: 'fc1_02',
    category: 'cat1',
    subtype: 'code_cat1',
    source: 'fixed',
    question: '다음은 강의 PPT의 **재귀 순열 생성(Program 1.8)** 코드입니다. 백트래킹을 위해 빈칸 `[  빈칸  ]`에 들어갈 코드는?\n```c\nvoid perm(char *list, int i, int n) {\n  int j, temp;\n  if (i == n) {\n    for (j = 0; j <= n; j++) printf("%c", list[j]);\n  } else {\n    for (j = i; j <= n; j++) {\n      SWAP(list[i], list[j], temp);\n      perm(list, i + 1, n);\n      [  빈칸  ];\n    }\n  }\n}\n```',
    answer: '`SWAP(list[i], list[j], temp)`',
    hint: '재귀 호출이 끝난 뒤, 다음 `j` 반복을 위해 바꿨던 두 원소를 원래 자리로 되돌려야(백트래킹) 합니다.',
    steps: [
      '첫 번째 `SWAP(list[i], list[j], temp)`로 `list[j]`를 현재 자리 `i`에 고정합니다.',
      '`perm(list, i + 1, n)`으로 나머지 구간의 모든 순열을 생성합니다.',
      '호출이 끝나면 다시 `SWAP(list[i], list[j], temp)`로 원상 복구해야 다음 반복이 정상 동작합니다.'
    ],
    distractorHints: [
      '`SWAP(list[i], list[n], temp)`',
      '`perm(list, i, n - 1)`',
      '`return;`'
    ]
  },
  {
    id: 'fc1_03',
    category: 'cat1',
    subtype: 'code_cat1',
    source: 'fixed',
    question: '다음은 강의 PPT의 **희소 다항식 덧셈 `padd`(Program 2.6)** 일부입니다. 두 항의 지수가 같을 때(`case 0`) 빈칸에 알맞은 코드는?\n```c\ncase 0:\n  coefficient = terms[starta].coef + terms[startb].coef;\n  if (coefficient)\n    attach(coefficient, terms[starta].expon);\n  [  빈칸  ]\n  break;\n```',
    answer: '`starta++; startb++;`',
    hint: '두 다항식의 현재 항을 모두 더해 처리했으므로 두 인덱스 모두 다음 항으로 이동해야 합니다.',
    steps: [
      '지수가 같은 경우(`COMPARE == 0`), `A`와 `B`의 계수를 합산해 0이 아닐 때만 결과에 추가(`attach`)합니다.',
      '두 다항식의 현재 항이 모두 소모되었으므로 `starta++`와 `startb++`를 함께 수행합니다.'
    ],
    distractorHints: [
      '`starta++;`',
      '`startb++;`',
      '`starta--; startb--;`'
    ]
  },
  {
    id: 'fc1_04',
    category: 'cat1',
    subtype: 'code_cat1',
    source: 'fixed',
    question: '다음은 강의 PPT의 **희소 행렬 고속 전치 `fast_transpose`(Program 2.9)**의 2단계(시작 위치 계산)입니다. 빈칸에 들어갈 식은?\n```c\nstarting_pos[0] = 1;\nfor (i = 1; i < num_cols; i++)\n  starting_pos[i] = [  빈칸  ];\n```',
    answer: '`starting_pos[i - 1] + row_terms[i - 1]`',
    hint: '`i`번 행의 시작 위치는 바로 이전 행(`i-1`)의 시작 위치에 이전 행의 원소 개수를 더한 값입니다.',
    steps: [
      '`starting_pos[0] = 1`은 전치 행렬 `b[1]`부터 0번 행 원소가 배치됨을 의미합니다.',
      '`i`번 행은 `i-1`번 행 원소 `row_terms[i-1]`개가 모두 배치된 직후에 시작하므로 `starting_pos[i - 1] + row_terms[i - 1]`입니다.'
    ],
    distractorHints: [
      '`starting_pos[i - 1] + row_terms[i]`',
      '`starting_pos[i - 1] + 1`',
      '`row_terms[i - 1] + row_terms[i]`'
    ]
  },
  {
    id: 'fc1_05',
    category: 'cat1',
    subtype: 'code_cat1',
    source: 'fixed',
    question: '다음은 강의 PPT의 **표준 KMP 패턴 매칭 `pmatch`** 루프입니다. 문자가 불일치하고 `j > 0`일 때 빈칸에 들어갈 코드는?\n```c\nwhile (i < lens && j < lenp) {\n  if (string[i] == pat[j]) {\n    i++; j++;\n  } else if (j == 0) {\n    i++;\n  } else {\n    [  빈칸  ];\n  }\n}\n```',
    answer: '`j = failure[j - 1]`',
    hint: '텍스트 인덱스 `i`는 유지한 채, 직전까지 일치한 부분의 실패 함수(LPS) 값으로 `j`만 이동합니다.',
    steps: [
      '`j > 0`에서 불일치가 발생했다는 것은 `pat[0..j-1]`까지는 일치했다는 뜻입니다.',
      '따라서 `i`를 되돌리지 않고 `j = failure[j - 1]`로 이동시켜 접두사=접미사 구간을 건너뜁니다.'
    ],
    distractorHints: [
      '`j = 0; i++;`',
      '`j = failure[j];`',
      '`i = i - j + 1; j = 0;`'
    ]
  }
];

export const FIXED_CODE_CAT2 = [
  {
    id: 'fc2_01',
    category: 'cat2',
    subtype: 'code_cat2',
    source: 'fixed',
    question: '다음은 강의 PPT의 **후위 표기식 계산 `eval`(Program 3.13)** 코드입니다. 빈칸에 들어갈 올바른 `pop` 순서는?\n```c\nif (token == operand)\n  push(symbol - \'0\');\nelse {\n  [  빈칸  ]\n  switch (token) {\n    case minus: push(op1 - op2); break;\n    case divide: push(op1 / op2); break;\n  }\n}\n```',
    answer: '`op2 = pop(); op1 = pop();`',
    hint: '스택은 LIFO이므로 나중에 들어간 오른쪽 피연산자(`op2`)가 먼저 pop됩니다.',
    steps: [
      '수식 `6 2 -`를 처리할 때 6이 먼저, 2가 나중에 push됩니다.',
      '따라서 첫 번째 `pop()`은 2(`op2`), 두 번째 `pop()`은 6(`op1`)으로 받아야 `op1 - op2 = 4`가 됩니다.'
    ],
    distractorHints: [
      '`op1 = pop(); op2 = pop();`',
      '`op1 = pop(); op2 = op1;`',
      '`push(op1); push(op2);`'
    ]
  },
  {
    id: 'fc2_02',
    category: 'cat2',
    subtype: 'code_cat2',
    source: 'fixed',
    question: '다음은 강의 PPT의 **중위→후위 변환 `postfix`(Program 3.15)** 코드입니다. 일반 연산자 처리 시 빈칸의 `while` 조건은?\n```c\nelse {\n  while ([  빈칸  ])\n    printToken(pop());\n  push(token);\n}\n```',
    answer: '`isp[stack[top]] >= icp[token]`',
    hint: '스택 안에 있는 연산자의 우선순위(`isp`)가 새로 들어오는 연산자의 우선순위(`icp`)보다 높거나 같으면 pop합니다.',
    steps: [
      '`isp`는 스택 내부 우선순위, `icp`는 스택 진입 우선순위입니다.',
      '좌측 결합 연산자(`+`, `-`, `*`, `/`)는 같은 우선순위일 때 먼저 들어온 연산자를 출력해야 하므로 `isp[stack[top]] >= icp[token]` 조건을 사용합니다.'
    ],
    distractorHints: [
      '`isp[stack[top]] < icp[token]`',
      '`icp[stack[top]] >= isp[token]`',
      '`isp[stack[top]] > icp[token]`'
    ]
  },
  {
    id: 'fc2_03',
    category: 'cat2',
    subtype: 'code_cat2',
    source: 'fixed',
    question: '다음은 강의 PPT의 **단일 연결 리스트 역순 뒤집기 `invert`** 함수입니다. 빈칸에 들어갈 올바른 링크 반전 코드는?\n```c\nlist_pointer invert(list_pointer lead) {\n  list_pointer middle = NULL, trail;\n  while (lead) {\n    trail = middle;\n    middle = lead;\n    lead = lead->link;\n    [  빈칸  ];\n  }\n  return middle;\n}\n```',
    answer: '`middle->link = trail`',
    hint: '`lead`가 이미 다음 노드로 전진했으므로, 현재 노드 `middle`의 링크를 이전 노드 `trail`로 돌립니다.',
    steps: [
      '세 포인터 `trail`(이전), `middle`(현재), `lead`(다음)를 한 칸씩 전진시킵니다.',
      '`lead = lead->link;`로 다음 주소를 확보한 뒤, `middle->link = trail;`로 방향을 역전시킵니다.',
      '루프가 끝나면 `middle`이 뒤집힌 리스트의 새 헤드가 됩니다.'
    ],
    distractorHints: [
      '`trail->link = middle`',
      '`lead->link = middle`',
      '`middle->link = lead`'
    ]
  },
  {
    id: 'fc2_04',
    category: 'cat2',
    subtype: 'code_cat2',
    source: 'fixed',
    question: '다음은 강의 PPT의 **단일 연결 리스트 삭제 `delete`** 함수입니다. 첫 번째 노드(`trail == NULL`)를 삭제할 때 빈칸에 들어갈 코드는?\n```c\nvoid delete(list_pointer *ptr, list_pointer trail, list_pointer node) {\n  if (trail)\n    trail->link = node->link;\n  else\n    [  빈칸  ];\n  free(node);\n}\n```',
    answer: '`*ptr = (*ptr)->link`',
    hint: '삭제 대상이 첫 노드이므로 리스트 시작 포인터 `*ptr` 자체를 두 번째 노드로 옮겨야 합니다.',
    steps: [
      '`trail != NULL`이면 앞 노드의 링크를 `node->link`로 우회 연결합니다.',
      '`trail == NULL`이면 `node`가 헤드 노드이므로 `*ptr = (*ptr)->link;`로 헤드 포인터를 다음 노드로 이동시킨 뒤 `free(node)` 합니다.'
    ],
    distractorHints: [
      '`*ptr = NULL`',
      '`node = node->link`',
      '`ptr = ptr->link`'
    ]
  },
  {
    id: 'fc2_05',
    category: 'cat2',
    subtype: 'code_cat2',
    source: 'fixed',
    question: '다음은 강의 PPT의 **원형 연결 리스트 맨 앞 삽입 `insert_front`** 코드입니다. 리스트가 비어있지 않을 때(`else`) 빈칸에 들어갈 코드는? (`*ptr`은 마지막 노드)\n```c\nvoid insert_front(list_pointer *ptr, list_pointer node) {\n  if (IS_EMPTY(*ptr)) {\n    *ptr = node;\n    node->link = node;\n  } else {\n    [  빈칸  ]\n  }\n}\n```',
    answer: '`node->link = (*ptr)->link; (*ptr)->link = node;`',
    hint: '`*ptr`이 마지막 노드이므로 `(*ptr)->link`가 현재 첫 번째 노드입니다.',
    steps: [
      '새 노드 `node`가 기존 첫 번째 노드 `(*ptr)->link`를 가리키게 합니다.',
      '마지막 노드 `*ptr`의 링크가 새 첫 노드 `node`를 가리키게 합니다 (`*ptr` 자체는 유지).'
    ],
    distractorHints: [
      '`(*ptr)->link = node; *ptr = node;`',
      '`node->link = *ptr; *ptr = node;`',
      '`(*ptr)->link = node; node->link = (*ptr)->link;`'
    ]
  }
];

export const FIXED_CODE_CAT3 = [
  {
    id: 'fc3_01',
    category: 'cat3',
    subtype: 'code_cat3',
    source: 'fixed',
    question: '다음은 강의 PPT의 **명제 논리식 트리 계산 `postOrderEval`** 코드입니다. 후위 순회로 계산하기 위해 빈칸에 들어갈 두 호출은?\n```c\nvoid postOrderEval(treePointer node) {\n  if (node) {\n    [  빈칸  ]\n    switch (node->data) {\n      case and: node->value = node->rightChild->value && node->leftChild->value; break;\n      case or:  node->value = node->rightChild->value || node->leftChild->value; break;\n      ...\n    }\n  }\n}\n```',
    answer: '`postOrderEval(node->leftChild); postOrderEval(node->rightChild);`',
    hint: '부모 연산자를 계산하기 전에 왼쪽 자식과 오른쪽 자식의 진리값이 먼저 계산되어 있어야 합니다.',
    steps: [
      '후위 순회(LRV)는 왼쪽 서브트리 → 오른쪽 서브트리 → 루트 순서로 처리합니다.',
      '따라서 `switch` 문 이전에 `leftChild`와 `rightChild`를 먼저 재귀 호출합니다.'
    ],
    distractorHints: [
      '`postOrderEval(node->rightChild); return;`',
      '`inorder(node->leftChild); inorder(node->rightChild);`',
      '`node->value = TRUE;`'
    ]
  },
  {
    id: 'fc3_02',
    category: 'cat3',
    subtype: 'code_cat3',
    source: 'fixed',
    question: '다음은 강의 PPT의 **최대 힙 삭제 `delete_max_heap`** 코드입니다. 더 큰 자식 노드를 고르기 위해 빈칸에 들어갈 조건은?\n```c\nparent = 1; child = 2;\nwhile (child <= *n) {\n  if ((child < *n) && ([  빈칸  ]))\n    child++;\n  if (temp.key >= heap[child].key) break;\n  heap[parent] = heap[child];\n  parent = child; child *= 2;\n}\n```',
    answer: '`heap[child].key < heap[child + 1].key`',
    hint: '최대 힙에서는 왼쪽 자식(`child`)과 오른쪽 자식(`child + 1`) 중 **더 큰 키**를 가진 자식과 비교해야 합니다.',
    steps: [
      '`child`는 현재 왼쪽 자식, `child + 1`은 오른쪽 자식 인덱스입니다.',
      '오른쪽 자식이 존재하고(`child < *n`) 오른쪽 자식이 더 크면(`heap[child].key < heap[child + 1].key`) `child++`로 오른쪽 자식을 선택합니다.'
    ],
    distractorHints: [
      '`heap[child].key > heap[child + 1].key`',
      '`heap[parent].key < heap[child].key`',
      '`temp.key < heap[child].key`'
    ]
  },
  {
    id: 'fc3_03',
    category: 'cat3',
    subtype: 'code_cat3',
    source: 'fixed',
    question: '다음은 강의 PPT의 **그래프 너비 우선 탐색 `bfs`(Program 6.2)** 코드입니다. 빈칸에 들어갈 필수 처리는?\n```c\nwhile (front) {\n  v = deleteq(&front);\n  for (w = graph[v]; w; w = w->link)\n    if (!visited[w->vertex]) {\n      printf("%5d", w->vertex);\n      addq(&front, &rear, w->vertex);\n      [  빈칸  ];\n    }\n}\n```',
    answer: '`visited[w->vertex] = TRUE`',
    hint: '큐에 넣은 정점을 즉시 방문 표시하지 않으면 다른 정점에서 중복 삽입될 수 있습니다.',
    steps: [
      'BFS에서는 정점 `w->vertex`를 큐에 삽입(`addq`)하는 시점에 `visited[w->vertex] = TRUE`로 표시합니다.',
      '그래야 같은 정점이 큐에 여러 번 중복 삽입되는 것을 방지할 수 있습니다.'
    ],
    distractorHints: [
      '`visited[v] = FALSE`',
      '`bfs(w->vertex)`',
      '`deleteq(&front)`'
    ]
  },
  {
    id: 'fc3_04',
    category: 'cat3',
    subtype: 'code_cat3',
    source: 'fixed',
    question: '다음은 강의 PPT의 **단절점 `dfnlow`(Program 6.4)** 코드입니다. `(u, w)`가 조상으로 향하는 Back Edge일 때(`w != v`) 빈칸에 들어갈 코드는?\n```c\nif (dfn[w] < 0) {\n  dfnlow(w, u);\n  low[u] = MIN2(low[u], low[w]);\n} else if (w != v) {\n  [  빈칸  ];\n}\n```',
    answer: '`low[u] = MIN2(low[u], dfn[w])`',
    hint: 'Back Edge `(u, w)`를 통해 도달할 수 있는 가장 작은 번호는 `w`의 `dfn[w]`입니다.',
    steps: [
      '트리 간선(`dfn[w] < 0`)인 경우 자식 `w`의 `low[w]`로 `low[u]`를 갱신합니다.',
      '부모가 아닌 이미 방문한 정점 `w`(Back Edge)인 경우 `dfn[w]`와 비교해 `low[u] = MIN2(low[u], dfn[w])`로 갱신합니다.'
    ],
    distractorHints: [
      '`low[u] = MIN2(low[u], low[w])`',
      '`dfn[u] = MIN2(dfn[u], dfn[w])`',
      '`low[w] = MIN2(low[w], dfn[u])`'
    ]
  },
  {
    id: 'fc3_05',
    category: 'cat3',
    subtype: 'code_cat3',
    source: 'fixed',
    question: '다음은 강의 PPT의 **Dijkstra 최단 경로 `shortestpath`(Program 6.10)**의 거리 완화 루프입니다. 빈칸에 들어갈 조건은?\n```c\nfor (w = 0; w < n; w++)\n  if (!found[w])\n    if ([  빈칸  ])\n      distance[w] = distance[u] + cost[u][w];\n```',
    answer: '`distance[u] + cost[u][w] < distance[w]`',
    hint: '새로 확정된 정점 `u`를 거쳐 `w`로 가는 거리가 기존에 알려진 `distance[w]`보다 더 짧을 때 갱신합니다.',
    steps: [
      '집합 $S$에 새로 추가된 정점 `u`를 경유하는 경로 비용은 `distance[u] + cost[u][w]`입니다.',
      '이 값이 기존 `distance[w]`보다 작으면(`distance[u] + cost[u][w] < distance[w]`) 최단 거리를 갱신합니다.'
    ],
    distractorHints: [
      '`distance[u] + cost[u][w] > distance[w]`',
      '`cost[u][w] < distance[w]`',
      '`distance[w] + cost[u][w] < distance[u]`'
    ]
  },
  {
    id: 'fc3_06',
    category: 'cat3',
    subtype: 'code_cat3',
    source: 'fixed',
    question: '다음은 강의 PPT의 **Floyd-Warshall `allcosts`(Program 6.12)** 코드입니다. 3중 루프의 **가장 바깥쪽 변수**와 빈칸에 들어갈 갱신식은?\n```c\nfor (k = 0; k < n; k++)\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      if (distance[i][k] + distance[k][j] < distance[i][j])\n        [  빈칸  ];\n```',
    answer: '`distance[i][j] = distance[i][k] + distance[k][j]`',
    hint: '경유지 `k`를 거쳐 가는 경로 `i -> k -> j`가 더 짧으므로 `distance[i][j]`를 그 값으로 갱신합니다.',
    steps: [
      '점화식 $A^k[i][j] = \\min(A^{k-1}[i][j], A^{k-1}[i][k] + A^{k-1}[k][j])$를 구현한 코드입니다.',
      '경유지 `k`가 반드시 가장 바깥 루프여야 하며, 조건 만족 시 `distance[i][j] = distance[i][k] + distance[k][j]`로 갱신합니다.'
    ],
    distractorHints: [
      '`distance[i][k] = distance[i][j] + distance[j][k]`',
      '`distance[k][j] = distance[i][k] + distance[i][j]`',
      '`distance[i][j] = distance[i][j] + distance[k][k]`'
    ]
  }
];
