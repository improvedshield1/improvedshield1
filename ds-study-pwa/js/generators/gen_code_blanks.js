// 시드 기반 변형 코드(Variant Code) 객관식 빈칸 채우기 자동 생성기

import { createRng, pick, randInt } from '../prng.js';

// ==========================================
// 카테고리 1 변형 코드 빈칸 생성기
// ==========================================
export function genCodeBlankCat1(seed) {
  const rng = createRng(seed);
  const variant = randInt(rng, 0, 2);

  // 변형 1: 선택 정렬 (오름차순 vs 내림차순 변형)
  if (variant === 0) {
    const isDesc = rng() < 0.6;
    const varName = isDesc ? 'max' : 'min';
    const orderText = isDesc ? '내림차순(큰 값부터)' : '오름차순(작은 값부터)';
    const ans = isDesc ? '`list[j] > list[max]`' : '`list[j] < list[min]`';
    const opp = isDesc ? '`list[j] < list[max]`' : '`list[j] > list[min]`';

    return {
      id: `gc1_sort_${seed}`,
      category: 'cat1',
      subtype: 'code_cat1',
      source: 'generated',
      seed,
      question: `강의 PPT의 선택 정렬(Program 1.3)을 **${orderText}**으로 변형한 코드입니다. 빈칸에 알맞은 조건식은?\n\`\`\`c\nvoid sort(int list[], int n) {\n  int i, j, ${varName}, temp;\n  for (i = 0; i < n - 1; i++) {\n    ${varName} = i;\n    for (j = i + 1; j < n; j++)\n      if ([  빈칸  ])\n        ${varName} = j;\n    SWAP(list[i], list[${varName}], temp);\n  }\n}\n\`\`\``,
      answer: ans,
      hint: `${orderText} 정렬에서는 현재 기준 원소 \`list[${varName}]\`보다 더 ${isDesc ? '큰' : '작은'} 값을 찾았을 때 인덱스를 갱신합니다.`,
      steps: [
        `${orderText} 정렬이므로 매 패스마다 남은 구간에서 가장 ${isDesc ? '큰' : '작은'} 원소의 인덱스 \`${varName}\`를 찾아야 합니다.`,
        `\`list[j]\`가 현재 \`list[${varName}]\`보다 ${isDesc ? '크면(>)' : '작으면(<)'} \`${varName} = j\`로 갱신합니다.`,
        `따라서 정답은 ${ans}입니다.`
      ],
      distractorHints: [
        opp,
        `\`list[i] ${isDesc ? '>' : '<'} list[${varName}]\``,
        `\`list[j] == list[${varName}]\``
      ]
    };
  }

  // 변형 2: 이진 탐색 (오름차순 vs 내림차순 배열 변형)
  if (variant === 1) {
    const isDesc = rng() < 0.65;
    const orderText = isDesc ? '내림차순으로 정렬된' : '오름차순으로 정렬된';
    const askCase = pick(rng, ['less', 'greater']);
    const condExpr = askCase === 'less' ? 'list[middle] < searchnum' : 'list[middle] > searchnum';
    // 오름차순: list[mid] < target -> 오른쪽(left=mid+1), list[mid] > target -> 왼쪽(right=mid-1)
    // 내림차순: list[mid] < target -> 왼쪽(right=mid-1), list[mid] > target -> 오른쪽(left=mid+1)
    const moveRight = (!isDesc && askCase === 'less') || (isDesc && askCase === 'greater');
    const ans = moveRight ? '`left = middle + 1`' : '`right = middle - 1`';
    const wrong = moveRight ? '`right = middle - 1`' : '`left = middle + 1`';

    return {
      id: `gc1_bsearch_${seed}`,
      category: 'cat1',
      subtype: 'code_cat1',
      source: 'generated',
      seed,
      question: `**${orderText} 배열**에서 이진 탐색(Program 1.6 변형)을 수행할 때, 빈칸에 들어갈 범위 갱신 코드는?\n\`\`\`c\nwhile (left <= right) {\n  middle = (left + right) / 2;\n  if (list[middle] == searchnum) return middle;\n  else if (${condExpr})\n    [  빈칸  ];\n  else\n    ${wrong.slice(1, -1)};\n}\n\`\`\``,
      answer: ans,
      hint: `${orderText} 배열에서 \`${condExpr}\`일 때 찾는 값 \`searchnum\`이 왼쪽 절반에 있는지, 오른쪽 절반에 있는지 따져보세요.`,
      steps: [
        `배열이 ${orderText} 상태입니다.`,
        `\`${condExpr}\`이면 찾는 값 \`searchnum\`은 중앙값 \`list[middle]\`의 **${moveRight ? '오른쪽' : '왼쪽'}** 구간에 존재합니다.`,
        `따라서 탐색 범위를 ${moveRight ? '오른쪽 절반으로 좁히는 `left = middle + 1`' : '왼쪽 절반으로 좁히는 `right = middle - 1`'}이 정답입니다.`
      ],
      distractorHints: [
        wrong,
        '`left = middle`',
        '`right = middle`'
      ]
    };
  }

  // 변형 3: KMP 실패 함수 생성 코드 변형
  return {
    id: `gc1_fail_${seed}`,
    category: 'cat1',
    subtype: 'code_cat1',
    source: 'generated',
    seed,
    question: `표준 KMP 실패 함수(LPS 배열) 생성 코드입니다. 현재 문자가 일치하지 않을 때 직전 접두사 길이로 후퇴하는 빈칸 코드는?\n\`\`\`c\nint len = 0;\nfailure[0] = 0;\nfor (int i = 1; i < n; i++) {\n  while (len > 0 && pat[i] != pat[len])\n    [  빈칸  ];\n  if (pat[i] == pat[len]) len++;\n  failure[i] = len;\n}\n\`\`\``,
    answer: '`len = failure[len - 1]`',
    hint: '현재 길이 `len`에서 불일치가 나면, 이미 일치했던 `pat[0..len-1]`의 LPS 값으로 `len`을 줄입니다.',
    steps: [
      '`pat[i] != pat[len]`이면 길이 `len`짜리 접두사를 더 이상 확장할 수 없습니다.',
      '그보다 짧은 후보 접두사 중 가장 긴 길이는 `failure[len - 1]`이므로 `len = failure[len - 1]`로 갱신합니다.'
    ],
    distractorHints: [
      '`len = 0`',
      '`len = failure[i - 1]`',
      '`len--`'
    ]
  };
}

// ==========================================
// 카테고리 2 변형 코드 빈칸 생성기
// ==========================================
export function genCodeBlankCat2(seed) {
  const rng = createRng(seed);
  const variant = randInt(rng, 0, 2);

  // 변형 1: 스택 top 초기값 변형 (top = -1 vs top = 0)
  if (variant === 0) {
    const startZero = rng() < 0.55;
    const isPush = rng() < 0.5;
    const initDesc = startZero
      ? '`top = 0`으로 초기화(다음에 삽입할 빈 칸을 가리킴)'
      : '`top = -1`로 초기화(현재 최상단 원소를 가리킴, PPT 기본)';

    let ans, code, hint, steps, wrongs;
    if (isPush) {
      ans = startZero ? '`stack[top++] = item`' : '`stack[++top] = item`';
      code = `void push(element item) {\n  if (top >= ${startZero ? 'MAX_STACK_SIZE' : 'MAX_STACK_SIZE - 1'}) stackFull();\n  [  빈칸  ];\n}`;
      hint = startZero
        ? '`top`이 이미 빈 칸을 가리키므로 먼저 저장한 뒤 `top`을 증가(후위 증가)시켜야 합니다.'
        : '`top`이 현재 맨 위 원소를 가리키므로 먼저 `top`을 1 증가(전위 증가)시킨 뒤 저장합니다.';
      steps = [
        `이 변형 스택은 ${initDesc}하는 방식입니다.`,
        startZero
          ? '`stack[top]`에 먼저 `item`을 저장하고 `top`을 1 증가시키는 `stack[top++] = item`이 맞습니다.'
          : '`top`을 먼저 1 증가시킨 위치에 저장하는 `stack[++top] = item`이 맞습니다.'
      ];
      wrongs = [
        startZero ? '`stack[++top] = item`' : '`stack[top++] = item`',
        '`stack[top--] = item`',
        '`stack[--top] = item`'
      ];
    } else {
      ans = startZero ? '`return stack[--top]`' : '`return stack[top--]`';
      code = `element pop() {\n  if (top == ${startZero ? '0' : '-1'}) return stackEmpty();\n  [  빈칸  ];\n}`;
      hint = startZero
        ? '`top`이 빈 칸을 가리키므로 먼저 `top`을 1 감소(전위 감소)시킨 위치의 원소를 반환합니다.'
        : '`top`이 최상단 원소를 가리키므로 먼저 반환하고 `top`을 1 감소(후위 감소)시킵니다.';
      steps = [
        `이 변형 스택은 ${initDesc}하는 방식입니다.`,
        startZero
          ? '마지막 원소는 `top - 1` 위치에 있으므로 `return stack[--top]`이 맞습니다.'
          : '현재 `top` 위치 원소를 꺼낸 뒤 감소시키는 `return stack[top--]`이 맞습니다.'
      ];
      wrongs = [
        startZero ? '`return stack[top--]`' : '`return stack[--top]`',
        '`return stack[++top]`',
        '`return stack[top++]`'
      ];
    }

    return {
      id: `gc2_stack_${seed}`,
      category: 'cat2',
      subtype: 'code_cat2',
      source: 'generated',
      seed,
      question: `배열 스택에서 **${initDesc}**하도록 구현한 코드입니다. 빈칸에 알맞은 코드는?\n\`\`\`c\n${code}\n\`\`\``,
      answer: ans,
      hint,
      steps,
      distractorHints: wrongs
    };
  }

  // 변형 2: 원형 큐 addq / deleteq 포인터 갱신
  if (variant === 1) {
    const M = pick(rng, [8, 10, 16, 100]);
    const isAdd = rng() < 0.55;
    if (isAdd) {
      return {
        id: `gc2_addq_${seed}`,
        category: 'cat2',
        subtype: 'code_cat2',
        source: 'generated',
        seed,
        question: `크기가 \`${M}\`인 원형 큐의 삽입 함수 \`addq\`입니다. 포화 검사 및 \`rear\` 이동을 위한 빈칸 코드는?\n\`\`\`c\nvoid addq(element item) {\n  [  빈칸  ];\n  if (front == rear) queueFull();\n  queue[rear] = item;\n}\n\`\`\``,
        answer: `\`rear = (rear + 1) % ${M}\``,
        hint: '원형 큐에서는 인덱스가 배열 끝에 도달하면 0으로 되돌아가도록 모듈로(`%`) 연산을 사용합니다.',
        steps: [
          `배열 크기가 ${M}이므로 다음 \`rear\` 위치는 \`(rear + 1) % ${M}\`입니다.`,
          `이동 후 \`front == rear\`이면 큐가 가득 찬 상태입니다.`
        ],
        distractorHints: [
          `\`front = (front + 1) % ${M}\``,
          `\`rear = (rear + 1) / ${M}\``,
          `\`rear = (rear - 1) % ${M}\``
        ]
      };
    }
    return {
      id: `gc2_delq_${seed}`,
      category: 'cat2',
      subtype: 'code_cat2',
      source: 'generated',
      seed,
      question: `크기가 \`${M}\`인 원형 큐의 삭제 함수 \`deleteq\`입니다. 빈칸에 들어갈 코드는?\n\`\`\`c\nelement deleteq() {\n  if (front == rear) return queueEmpty();\n  [  빈칸  ];\n  return queue[front];\n}\n\`\`\``,
      answer: `\`front = (front + 1) % ${M}\``,
      hint: '`front`는 첫 원소 바로 앞을 가리키므로, 1칸 순환 이동시킨 뒤 `queue[front]`를 반환합니다.',
      steps: [
        `\`front == rear\`가 아니면 원소가 존재합니다.`,
        `\`front = (front + 1) % ${M}\`로 이동시킨 뒤 해당 위치 원소를 반환합니다.`
      ],
      distractorHints: [
        `\`rear = (rear + 1) % ${M}\``,
        `\`front = (front - 1) % ${M}\``,
        `\`front = front + 1\``
      ]
    };
  }

  // 변형 3: 동적 연결 스택 push (add)
  return {
    id: `gc2_lstack_${seed}`,
    category: 'cat2',
    subtype: 'code_cat2',
    source: 'generated',
    seed,
    question: `강의 PPT의 **동적 연결 스택 삽입 \`add\`** 코드입니다. 새 노드 \`temp\`를 스택 맨 위에 연결하는 빈칸 코드는?\n\`\`\`c\nvoid add(stack_pointer *top, element item) {\n  stack_pointer temp = (stack_pointer)malloc(sizeof(stack));\n  temp->item = item;\n  [  빈칸  ]\n}\n\`\`\``,
    answer: '`temp->link = *top; *top = temp;`',
    hint: '새 노드가 기존 top 노드를 가리키게 한 뒤, `*top` 포인터를 새 노드로 갱신해야 합니다.',
    steps: [
      '1단계: `temp->link = *top;`으로 기존 스택의 맨 위 노드를 새 노드 뒤에 연결합니다.',
      '2단계: `*top = temp;`로 스택의 새로운 top을 `temp`로 갱신합니다.'
    ],
    distractorHints: [
      '`*top = temp; temp->link = *top;`',
      '`(*top)->link = temp; *top = temp;`',
      '`temp->link = NULL; *top = temp;`'
    ]
  };
}

// ==========================================
// 카테고리 3 변형 코드 빈칸 생성기
// ==========================================
export function genCodeBlankCat3(seed) {
  const rng = createRng(seed);
  const variant = randInt(rng, 0, 2);

  // 변형 1: 최대 힙 vs 최소 힙 삽입 (부등호 변형)
  if (variant === 0) {
    const isMin = rng() < 0.65;
    const label = isMin ? '최소 힙(Min Heap)' : '최대 힙(Max Heap)';
    const ans = isMin ? '`item.key < heap[i / 2].key`' : '`item.key > heap[i / 2].key`';
    const opp = isMin ? '`item.key > heap[i / 2].key`' : '`item.key < heap[i / 2].key`';

    return {
      id: `gc3_heap_ins_${seed}`,
      category: 'cat3',
      subtype: 'code_cat3',
      source: 'generated',
      seed,
      question: `강의 PPT의 힙 삽입 코드를 **${label}**으로 구현(변형)한 코드입니다. Up-heap 반복 조건 빈칸에 들어갈 식은?\n\`\`\`c\nvoid insert_heap(element item, int *n) {\n  int i = ++(*n);\n  while ((i != 1) && ([  빈칸  ])) {\n    heap[i] = heap[i / 2];\n    i /= 2;\n  }\n  heap[i] = item;\n}\n\`\`\``,
      answer: ans,
      hint: `${label}에서는 부모가 자식보다 ${isMin ? '작거나 같아야' : '크거나 같아야'} 하므로, 새 원소가 부모보다 ${isMin ? '작으면' : '크면'} 위로 올라갑니다.`,
      steps: [
        `${label}의 성질: 모든 부모 노드의 키는 자식 노드보다 ${isMin ? '작거나 같음(Min)' : '크거나 같음(Max)'}.`,
        `새 원소 \`item.key\`가 부모 \`heap[i / 2].key\`보다 ${isMin ? '작은(<)' : '큰(>)'} 동안 부모를 아래로 내리고 \`i /= 2\`로 올라갑니다.`,
        `따라서 정답은 ${ans}입니다.`
      ],
      distractorHints: [
        opp,
        `\`heap[i].key ${isMin ? '<' : '>'} heap[i * 2].key\``,
        '`i <= *n`'
      ]
    };
  }

  // 변형 2: 이진 탐색 트리(BST) 탐색 / 변형 순회
  if (variant === 1) {
    const isIterative = rng() < 0.5;
    if (isIterative) {
      return {
        id: `gc3_bst_iter_${seed}`,
        category: 'cat3',
        subtype: 'code_cat3',
        source: 'generated',
        seed,
        question: `**이진 탐색 트리(BST) 반복 탐색** 코드입니다. 찾는 값 \`k\`가 현재 노드 키보다 작을 때 빈칸에 들어갈 코드는?\n\`\`\`c\ntreePointer iterSearch(treePointer tree, int k) {\n  while (tree) {\n    if (k == tree->data) return tree;\n    if (k < tree->data)\n      [  빈칸  ];\n    else\n      tree = tree->rightChild;\n  }\n  return NULL;\n}\n\`\`\``,
        answer: '`tree = tree->leftChild`',
        hint: 'BST에서는 현재 노드보다 작은 키가 항상 왼쪽 서브트리에 존재합니다.',
        steps: [
          'BST 정의상 `왼쪽 서브트리 키 < 루트 키 < 오른쪽 서브트리 키`입니다.',
          '`k < tree->data`이면 왼쪽 서브트리로 이동해야 하므로 `tree = tree->leftChild`입니다.'
        ],
        distractorHints: [
          '`tree = tree->rightChild`',
          '`return tree->leftChild`',
          '`tree = NULL`'
        ]
      };
    }

    // 내림차순 출력 변형 순회 (RVL)
    return {
      id: `gc3_bst_desc_${seed}`,
      category: 'cat3',
      subtype: 'code_cat3',
      source: 'generated',
      seed,
      question: `이진 탐색 트리(BST)의 원소를 **내림차순(큰 값 → 작은 값)**으로 출력하도록 중위 순회를 변형한 코드입니다. 빈칸의 올바른 순서는?\n\`\`\`c\nvoid descOrder(treePointer ptr) {\n  if (ptr) {\n    [  빈칸  ]\n  }\n}\n\`\`\``,
      answer: '`descOrder(ptr->rightChild); printf("%d ", ptr->data); descOrder(ptr->leftChild);`',
      hint: '오름차순 중위 순회(LVR)를 거꾸로 뒤집어 오른쪽(큰 값) → 루트 → 왼쪽(작은 값) 순으로 방문합니다.',
      steps: [
        '일반 중위 순회(LVR)는 오름차순으로 출력됩니다.',
        '내림차순으로 출력하려면 오른쪽 서브트리(`rightChild`)를 먼저 방문하고, 루트를 출력한 뒤 왼쪽 서브트리(`leftChild`)를 방문(RVL)해야 합니다.'
      ],
      distractorHints: [
        '`descOrder(ptr->leftChild); printf("%d ", ptr->data); descOrder(ptr->rightChild);`',
        '`printf("%d ", ptr->data); descOrder(ptr->leftChild); descOrder(ptr->rightChild);`',
        '`descOrder(ptr->leftChild); descOrder(ptr->rightChild); printf("%d ", ptr->data);`'
      ]
    };
  }

  // 변형 3: 그래프 DFS 재귀 (Program 6.1)
  return {
    id: `gc3_dfs_${seed}`,
    category: 'cat3',
    subtype: 'code_cat3',
    source: 'generated',
    seed,
    question: `강의 PPT의 **깊이 우선 탐색 \`dfs\`(Program 6.1)** 코드입니다. 방문하지 않은 인접 정점 \`w\`를 탐색하기 위한 빈칸 코드는?\n\`\`\`c\nvoid dfs(int v) {\n  node_pointer w;\n  visited[v] = TRUE;\n  printf("%5d", v);\n  for (w = graph[v]; w; w = w->link)\n    if (!visited[w->vertex])\n      [  빈칸  ];\n}\n\`\`\``,
    answer: '`dfs(w->vertex)`',
    hint: 'DFS는 인접한 미방문 정점을 발견하면 즉시 그 정점으로 깊이 들어가 재귀 호출합니다.',
    steps: [
      '`graph[v]`는 정점 `v`의 인접 리스트입니다.',
      '아직 방문하지 않은 인접 정점 `w->vertex`를 만나면 `dfs(w->vertex)`를 재귀 호출하여 깊이 우선으로 탐색합니다.'
    ],
    distractorHints: [
      '`addq(&front, &rear, w->vertex)`',
      '`dfs(v + 1)`',
      '`visited[v] = FALSE`'
    ]
  };
}
