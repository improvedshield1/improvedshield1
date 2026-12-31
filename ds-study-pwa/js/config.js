// 카테고리 및 세부 유형 메타데이터 + docs/ 연동 정보

export const CATEGORIES = [
  {
    id: 'cat1',
    name: '복잡도·배열·문자열',
    shortName: '1~2장',
    subtitle: 'Big-O, 2차원 배열 주소, 희소행렬, KMP',
    icon: '📊',
    docPath: './docs/01_complexity_array_kmp.md',
    subtypes: [
      { id: 'complexity', name: '시간복잡도·점근표기' },
      { id: 'array_addr', name: '배열·주소 계산' },
      { id: 'sparse_matrix', name: '다항식·희소행렬' },
      { id: 'kmp', name: 'KMP 실패함수' },
      { id: 'code_cat1', name: '코드 빈칸 (1~2장)' }
    ]
  },
  {
    id: 'cat2',
    name: '스택·큐·연결리스트',
    shortName: '3~4장',
    subtitle: 'LIFO/FIFO, 원형큐, 수식변환·계산, 포인터',
    icon: '📚',
    docPath: './docs/02_stack_queue_list.md',
    subtypes: [
      { id: 'stack_queue', name: '스택·원형큐' },
      { id: 'postfix_eval', name: '후위표기식 계산' },
      { id: 'infix_postfix', name: '중위→후위·ISP/ICP' },
      { id: 'linked_list', name: '연결리스트·포인터' },
      { id: 'code_cat2', name: '코드 빈칸 (3~4장)' }
    ]
  },
  {
    id: 'cat3',
    name: '트리·힙·그래프',
    shortName: '5~6장',
    subtitle: '이진트리 순회, 힙, BST, DFS/BFS, MST·최단경로',
    icon: '🌳',
    docPath: './docs/03_tree_heap_graph.md',
    subtypes: [
      { id: 'binary_tree', name: '이진트리 성질·순회' },
      { id: 'heap_bst', name: '힙·BST·집합' },
      { id: 'graph_traversal', name: '그래프·DFS/BFS·단절점' },
      { id: 'mst_shortest', name: 'MST·최단경로' },
      { id: 'code_cat3', name: '코드 빈칸 (5~6장)' }
    ]
  }
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

export const SUBTYPE_MAP = Object.fromEntries(
  CATEGORIES.flatMap(c =>
    c.subtypes.map(s => [s.id, { ...s, categoryId: c.id, categoryName: c.name, docPath: c.docPath }])
  )
);

// docs/*.md와 연동되는 세부 유형별 핵심 공식/풀이 전략 (오프라인/즉시 힌트 백업)
export const SUBTYPE_HINTS = {
  complexity: '다항식은 최고차항만 남기고 계수를 제거하세요. Big-O(상한/최악), Ω(하한/최선), Θ(상하한 일치). 절반씩 감소하면 $O(\\log n)$입니다.',
  array_addr: '행 우선(Row-Major): $\\text{Base} + (i \\cdot C + j) \\times s$, 열 우선(Column-Major): $\\text{Base} + (j \\cdot R + i) \\times s$. (0-indexed 기준)',
  sparse_matrix: '희소행렬 Fast Transpose는 각 열의 원소 개수(row_terms)를 센 뒤, starting_pos[0]=1부터 누적합으로 시작 위치를 구합니다. 시간복잡도는 $O(\\text{columns} + \\text{elements})$.',
  kmp: 'failure[i](LPS)는 pat[0..i]에서 자기 자신을 제외한 접두사=접미사 최대 길이입니다. failure[0]=0이며, 불일치 시 j = failure[j-1]로 이동합니다.',
  stack_queue: '스택은 LIFO(top=-1 시작), 원형큐(크기 M)는 공백 front==rear, 포화 (rear+1)%M==front(최대 M-1개), 원소 수 (rear-front+M)%M입니다.',
  postfix_eval: '후위표기식은 피연산자를 push하고, 연산자를 만나면 op2=pop(), op1=pop() 순서로 꺼내 op1 (연산자) op2를 계산합니다.',
  infix_postfix: 'ISP(스택 안) vs ICP(들어올 때): ( 는 isp=0, icp=20. isp[top] >= icp[token]인 동안 pop 후 출력, )를 만나면 (까지 pop합니다.',
  linked_list: '단일 연결리스트 삽입: temp->link = node->link; node->link = temp; (순서 중요!). 임의 접근은 $O(n)$, 위치를 알 때 삽입/삭제는 $O(1)$입니다.',
  binary_tree: '레벨 i 최대 노드 $2^{i-1}$, 깊이 k 최대 노드 $2^k-1$, NULL 링크 수 $n+1$. 배열 1-indexed: 부모 $\\lfloor i/2 \\rfloor$, 좌 $2i$, 우 $2i+1$. 순회: 전위(VLR), 중위(LVR), 후위(LRV).',
  heap_bst: 'Max Heap 삽입은 끝에서 부모와 비교하며 Up-heap, 삭제는 루트 제거 후 마지막 원소로 Down-heap($O(\\log n)$). BST 중위 순회는 항상 오름차순입니다.',
  graph_traversal: '완전 그래프 간선 수: 무방향 $n(n-1)/2$, 방향 $n(n-1)$. 차수의 합 $= 2e$. DFS는 스택/재귀, BFS는 큐. 단절점: 루트는 자식 2개 이상, 비루트는 $low(w) \\ge dfn(u)$.',
  mst_shortest: 'Kruskal $O(e\\log e)$(간선 정렬+Union-Find), Prim $O(n^2)$(정점 확장). Dijkstra는 음수 가중치 불가($O(n^2)$), Bellman-Ford는 음수 가중치 가능, Floyd-Warshall은 모든 쌍 $O(n^3)$.',
  code_cat1: '1~2장 핵심 코드: 선택정렬(최솟값/최댓값 인덱스 갱신 후 SWAP), 이진탐색(오름/내림차순에 따른 left/right 갱신), 순열 백트래킹 SWAP, fast_transpose 누적합, KMP failure[j-1].',
  code_cat2: '3~4장 핵심 코드: 스택 top(-1 vs 0 시작) 전위/후위 증감, 원형큐 (idx+1)%M, 후위계산 op2→op1 순서, postfix isp>=icp, 연결리스트 insert/delete/invert 포인터 갱신 순서.',
  code_cat3: '5~6장 핵심 코드: 트리 순회(VLR/LVR/LRV/RVL), Max/Min Heap Up-heap·Down-heap 부등호, DFS 재귀 / BFS 큐 방문표시, 단절점 low=min(low,dfn), Dijkstra/Floyd 거리 갱신.'
};
