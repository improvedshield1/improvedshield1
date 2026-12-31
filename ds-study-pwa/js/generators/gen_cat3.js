// 카테고리 3 (트리·힙·그래프) 시드 기반 문제 & 단계별 풀이 자동 생성기

import { createRng, randInt, pick, shuffle } from '../prng.js';

// 1) 이진 트리 성질 & 완전 이진 트리 배열 인덱스
function genBinaryTreeProps(seed) {
  const rng = createRng(seed);
  const mode = randInt(rng, 0, 2);

  if (mode === 0) {
    const k = randInt(rng, 3, 7);
    const maxNodes = (1 << k) - 1;
    return {
      id: `g3_bt_max_${seed}`,
      category: 'cat3',
      subtype: 'binary_tree',
      source: 'generated',
      seed,
      question: `루트의 레벨이 1일 때, 깊이(높이)가 $k = ${k}$인 이진 트리가 가질 수 있는 **최대 노드 수**는?`,
      answer: String(maxNodes),
      hint: '깊이 $k$인 포화 이진 트리의 노드 수는 $2^k - 1$입니다.',
      steps: [
        `레벨 $i$의 최대 노드 수는 $2^{i-1}$입니다.`,
        `레벨 $1$부터 $k=${k}$까지의 합은 $1 + 2 + 4 + \\dots + 2^{${k - 1}} = 2^{${k}} - 1$입니다.`,
        `$2^{${k}} - 1 = ${1 << k} - 1 = ${maxNodes}$`
      ],
      distractorHints: [String(1 << k), String((1 << (k - 1)) - 1), String(1 << (k - 1))]
    };
  }

  if (mode === 1) {
    const n = randInt(rng, 10, 25);
    const i = randInt(rng, 2, Math.floor(n / 2));
    const ask = pick(rng, ['parent', 'left', 'right']);
    const parent = Math.floor(i / 2);
    const left = 2 * i;
    const right = 2 * i + 1;
    const ans = ask === 'parent' ? parent : ask === 'left' ? left : right;
    const label = ask === 'parent' ? '부모 노드' : ask === 'left' ? '왼쪽 자식 노드' : '오른쪽 자식 노드';
    const formula = ask === 'parent' ? '$\\lfloor i / 2 \\rfloor$' : ask === 'left' ? '$2i$' : '$2i + 1$';

    return {
      id: `g3_bt_idx_${seed}`,
      category: 'cat3',
      subtype: 'binary_tree',
      source: 'generated',
      seed,
      question: `1-indexed 배열로 표현된 완전 이진 트리(노드 수 $n = ${n}$)에서 인덱스 $i = ${i}$인 노드의 **${label} 인덱스**는?`,
      answer: String(ans),
      hint: `1-indexed 배열 이진 트리에서 노드 $i$의 ${label}는 ${formula}입니다.`,
      steps: [
        `1-indexed 완전 이진 트리 배열 공식: 부모 $\\lfloor i/2 \\rfloor$, 왼쪽 자식 $2i$, 오른쪽 자식 $2i+1$.`,
        `$i = ${i}$에 ${formula}를 적용하면 **${ans}**입니다.`
      ],
      distractorHints: [String(parent), String(left), String(right), String(ans + 1)]
    };
  }

  // 이진 트리 순회 (Pre / In / Post) — 7개 노드 완전 이진 트리
  const letters = shuffle(rng, ['A', 'B', 'C', 'D', 'E', 'F', 'G']);
  // 1-indexed: 1:root, 2:L, 3:R, 4:LL, 5:LR, 6:RL, 7:RR
  const tree = [null, ...letters];
  const preorder = (i) => (i > 7 ? [] : [tree[i], ...preorder(2 * i), ...preorder(2 * i + 1)]);
  const inorder = (i) => (i > 7 ? [] : [...inorder(2 * i), tree[i], ...inorder(2 * i + 1)]);
  const postorder = (i) => (i > 7 ? [] : [...postorder(2 * i), ...postorder(2 * i + 1), tree[i]]);

  const orderType = pick(rng, ['preorder', 'inorder', 'postorder']);
  const names = { preorder: '전위 순회 (Preorder, VLR)', inorder: '중위 순회 (Inorder, LVR)', postorder: '후위 순회 (Postorder, LRV)' };
  const res = orderType === 'preorder' ? preorder(1) : orderType === 'inorder' ? inorder(1) : postorder(1);

  return {
    id: `g3_bt_trav_${seed}`,
    category: 'cat3',
    subtype: 'binary_tree',
    source: 'generated',
    seed,
    question: `1-indexed 배열 \`[_, ${letters.join(', ')}]\`로 표현된 포화 이진 트리(루트 \`${tree[1]}\`, 자식 \`${tree[2]}, ${tree[3]}\` ...)의 **${names[orderType]}** 결과는?`,
    answer: res.join(' '),
    hint: `트리 구조: 루트 ${tree[1]}(좌:${tree[2]}[${tree[4]}, ${tree[5]}], 우:${tree[3]}[${tree[6]}, ${tree[7]}]). ${names[orderType]} 순서대로 방문하세요.`,
    steps: [
      `트리 구조 파악: 루트 \`${tree[1]}\`, 왼쪽 서브트리 \`${tree[2]}(좌:${tree[4]}, 우:${tree[5]})\`, 오른쪽 서브트리 \`${tree[3]}(좌:${tree[6]}, 우:${tree[7]})\`.`,
      `${names[orderType]} 규칙 적용:`,
      `최종 방문 순서: **\`${res.join(' ')}\`**`
    ],
    distractorHints: [preorder(1).join(' '), inorder(1).join(' '), postorder(1).join(' ')]
  };
}

// 2) 최대 힙 (Max Heap) 삽입 시뮬레이션
function genMaxHeapInsert(seed) {
  const rng = createRng(seed);
  // 유효한 Max Heap 구성 (1-indexed 길이 5)
  const root = randInt(rng, 40, 60);
  const c2 = randInt(rng, 25, root - 3);
  const c3 = randInt(rng, 20, root - 5);
  const c4 = randInt(rng, 5, c2 - 3);
  const c5 = randInt(rng, 5, c2 - 2);
  const heap = [null, root, c2, c3, c4, c5];
  const initialArr = heap.slice(1).join(', ');

  // 새로 삽입할 키 (부모 c3보다 크거나, 심지어 root보다 크게)
  const newKey = rng() < 0.5 ? randInt(rng, c3 + 2, root - 1) : root + randInt(rng, 3, 15);

  // Up-heap 시뮬레이션
  const h = [...heap, newKey];
  let idx = h.length - 1;
  const steps = [
    `초기 최대 힙(1-indexed): \`[${initialArr}]\``,
    `새 원소 **${newKey}**를 마지막 위치 인덱스 ${idx}에 배치: \`[${h.slice(1).join(', ')}]\``
  ];
  while (idx > 1 && h[idx] > h[Math.floor(idx / 2)]) {
    const p = Math.floor(idx / 2);
    steps.push(`인덱스 ${idx}(${h[idx]}) > 부모 인덱스 ${p}(${h[p]}) → 두 원소 교환`);
    [h[idx], h[p]] = [h[p], h[idx]];
    idx = p;
  }
  steps.push(`더 이상 부모보다 크지 않으므로 종료 → 최종 힙 배열: **\`[${h.slice(1).join(', ')}]\`**`);

  return {
    id: `g3_heap_${seed}`,
    category: 'cat3',
    subtype: 'heap_bst',
    source: 'generated',
    seed,
    question: `1-indexed 최대 힙(Max Heap) \`[${initialArr}]\`에 원소 **${newKey}**를 삽입(\`insert_max_heap\`)한 뒤의 배열 상태는?`,
    answer: `[${h.slice(1).join(', ')}]`,
    hint: '새 원소를 맨 끝(인덱스 6)에 넣고, 부모(`i/2`)보다 크면 자리를 바꾸며 위로 올라갑니다(Up-heap).',
    steps,
    distractorHints: [`[${initialArr}, ${newKey}]`]
  };
}

// 3) 그래프 간선 수 / 차수 합 계산
function genGraphBasic(seed) {
  const rng = createRng(seed);
  const mode = randInt(rng, 0, 1);

  if (mode === 0) {
    const n = randInt(rng, 5, 12);
    const isDirected = rng() < 0.4;
    const ans = isDirected ? n * (n - 1) : (n * (n - 1)) / 2;
    return {
      id: `g3_gr_comp_${seed}`,
      category: 'cat3',
      subtype: 'graph_traversal',
      source: 'generated',
      seed,
      question: `정점이 $n = ${n}$개인 **${isDirected ? '방향 완전 그래프' : '무방향 완전 그래프'}**가 가지는 총 간선의 개수는?`,
      answer: String(ans),
      hint: isDirected ? '방향 완전 그래프의 간선 수는 $n(n-1)$입니다.' : '무방향 완전 그래프의 간선 수는 $\\frac{n(n-1)}{2}$입니다.',
      steps: [
        isDirected
          ? `방향 완전 그래프에서 각 정점은 자기 자신을 제외한 $n-1$개 정점으로 간선을 가집니다: $n(n-1)$`
          : `무방향 완전 그래프의 간선 수 공식: $\\frac{n(n-1)}{2}$`,
        `$n = ${n}$ 대입 $\\Rightarrow$ **${ans}**개`
      ],
      distractorHints: [
        String(isDirected ? (n * (n - 1)) / 2 : n * (n - 1)),
        String(n * n),
        String(n - 1)
      ]
    };
  }

  // 무방향 그래프 인접 리스트 노드 수
  const n = randInt(rng, 5, 10);
  const e = randInt(rng, n, Math.min(20, (n * (n - 1)) / 2));
  const totalListNodes = 2 * e;
  return {
    id: `g3_gr_adj_${seed}`,
    category: 'cat3',
    subtype: 'graph_traversal',
    source: 'generated',
    seed,
    question: `정점이 $n = ${n}$개, 간선이 $e = ${e}$개인 **무방향 그래프**를 **인접 리스트**로 표현할 때, 헤드 포인터 배열을 제외한 총 **연결 리스트 노드 수**(및 모든 정점의 차수 합)는?`,
    answer: String(totalListNodes),
    hint: '무방향 간선 $(u, v)$ 하나는 `u`의 리스트와 `v`의 리스트 양쪽에 모두 저장되므로 총 $2e$개입니다.',
    steps: [
      `무방향 그래프에서는 간선 하나당 양 끝 정점의 인접 리스트에 각각 1개씩 총 2개의 노드가 생성됩니다.`,
      `따라서 전체 리스트 노드 수(= 모든 정점 차수의 합 $\\sum d_i$)는 $2e = 2 \\times ${e} = ${totalListNodes}$입니다.`
    ],
    distractorHints: [String(e), String(n + e), String(n * n)]
  };
}

// 4) Dijkstra 단일 출발점 최단 경로 계산 (4정점 방향 가중치 그래프)
function genDijkstra(seed) {
  const rng = createRng(seed);
  // 0 -> 1, 0 -> 2, 1 -> 2, 1 -> 3, 2 -> 3
  const w01 = randInt(rng, 2, 6);
  const w02 = randInt(rng, w01 + 3, w01 + 9); // 0->1->2가 더 짧을 수도 있게
  const w12 = randInt(rng, 1, 5);
  const w13 = randInt(rng, 6, 12);
  const w23 = randInt(rng, 1, 4);

  const d1 = w01;
  const d2Direct = w02;
  const d2Via1 = w01 + w12;
  const d2 = Math.min(d2Direct, d2Via1);

  const d3Via1 = d1 + w13;
  const d3Via2 = d2 + w23;
  const d3 = Math.min(d3Via1, d3Via2);

  const edgesDesc = `<0,1>:${w01}, <0,2>:${w02}, <1,2>:${w12}, <1,3>:${w13}, <2,3>:${w23}`;
  const steps = [
    `초기 거리(출발점 0): \`dist = [0, ${w01}, ${w02}, ∞]\``,
    `미확정 최소 정점 **1**(거리 ${d1}) 확정 후 완화: \`dist[2] = min(${w02}, ${d1}+${w12}) = ${d2}\`, \`dist[3] = min(∞, ${d1}+${w13}) = ${d3Via1}\``,
    `미확정 최소 정점 **2**(거리 ${d2}) 확정 후 완화: \`dist[3] = min(${d3Via1}, ${d2}+${w23}) = ${d3}\``,
    `따라서 정점 0에서 정점 3까지의 최단 거리는 **${d3}**입니다.`
  ];

  return {
    id: `g3_dijk_${seed}`,
    category: 'cat3',
    subtype: 'mst_shortest',
    source: 'generated',
    seed,
    question: `정점 $\\{0, 1, 2, 3\\}$인 방향 가중치 그래프의 간선 가중치가 다음과 같을 때, Dijkstra 알고리즘으로 구한 **정점 0에서 정점 3까지의 최단 거리**는?\n\`${edgesDesc}\``,
    answer: String(d3),
    hint: '출발점 0에서 시작해 매 단계 미확정 정점 중 최단 거리 정점 `u`를 확정하고, `dist[u] + cost[u][w] < dist[w]`이면 거리를 갱신합니다.',
    steps,
    distractorHints: [
      String(d3Via1 === d3 ? d3Via2 : d3Via1),
      String(w02 + w23),
      String(d3 + 2)
    ]
  };
}

export const CAT3_GENERATORS = [
  genBinaryTreeProps,
  genMaxHeapInsert,
  genGraphBasic,
  genDijkstra
];
