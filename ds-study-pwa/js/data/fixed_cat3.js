// 카테고리 3 (트리·힙·그래프) 고정 예제 및 개념 문제

export const FIXED_CAT3 = [
  {
    id: 'f3_01',
    category: 'cat3',
    subtype: 'binary_tree',
    source: 'fixed',
    question: '$n$개의 노드를 가진 이진 트리를 연결 표현(각 노드가 `leftChild`, `rightChild` 2개의 링크 보유)으로 저장할 때, **NULL 링크의 개수**는?',
    answer: '$n + 1$',
    hint: '전체 링크 수는 $2n$개이고, 루트를 제외한 모든 노드는 정확히 하나의 부모 링크로 연결됩니다.',
    steps: [
      '노드가 $n$개이므로 전체 링크 필드는 $2n$개입니다.',
      '트리에서 루트를 제외한 $n-1$개의 노드만 부모로부터 들어오는 링크(간선)를 가지므로, NULL이 아닌 링크는 $n-1$개입니다.',
      '따라서 NULL 링크의 개수는 $2n - (n - 1) = n + 1$개입니다.'
    ],
    distractorHints: ['$n - 1$', '$n$', '$2n - 1$']
  },
  {
    id: 'f3_02',
    category: 'cat3',
    subtype: 'binary_tree',
    source: 'fixed',
    question: '**스레드 이진 트리(Threaded Binary Tree)**에서 NULL 링크를 활용하여 얻는 가장 큰 이점은?',
    answer: '스택이나 재귀 호출 없이 중위 순회(Inorder Traversal)를 수행할 수 있다',
    hint: '비어있는 왼쪽/오른쪽 링크에 각각 중위 선행자/후속자 주소를 저장합니다.',
    steps: [
      '스레드 이진 트리는 `leftChild == NULL`이면 중위 선행자, `rightChild == NULL`이면 중위 후속자를 가리키게 합니다.',
      '이를 통해 별도의 스택 메모리나 재귀 호출 없이 `insucc` 함수로 빠르게 중위 순회를 할 수 있습니다.'
    ],
    distractorHints: [
      '트리의 높이를 항상 $O(\\log n)$으로 균형 유지한다',
      '노드 삽입 및 삭제 코드가 일반 이진 트리보다 훨씬 단순해진다',
      '레벨 순회를 큐 없이 $O(1)$에 수행한다'
    ]
  },
  {
    id: 'f3_03',
    category: 'cat3',
    subtype: 'binary_tree',
    source: 'fixed',
    question: '이진 트리의 **레벨 순서 순회(Level-Order Traversal)**를 구현할 때 사용하는 핵심 자료구조는?',
    answer: '큐 (Queue)',
    hint: '위 레벨부터 먼저 방문하고, 그 자식들을 순서대로 뒤에 줄 세워 방문해야 합니다.',
    steps: [
      '루트를 큐에 넣고, 큐에서 노드를 꺼내 방문할 때마다 왼쪽 자식과 오른쪽 자식을 차례로 큐에 삽입합니다.',
      'FIFO 특성 덕분에 레벨 1, 레벨 2, ... 순으로 왼쪽에서 오른쪽까지 정확히 방문합니다.'
    ],
    distractorHints: ['스택 (Stack)', '우선순위 큐 (Heap)', '해시 테이블 (Hash Table)']
  },
  {
    id: 'f3_04',
    category: 'cat3',
    subtype: 'heap_bst',
    source: 'fixed',
    question: '**이진 탐색 트리(BST)**의 모든 원소를 **오름차순으로 정렬된 순서**로 출력하려면 어떤 순회를 수행해야 하는가?',
    answer: '중위 순회 (Inorder, LVR)',
    hint: 'BST는 항상 `왼쪽 서브트리 < 루트 < 오른쪽 서브트리` 성질을 만족합니다.',
    steps: [
      '중위 순회는 왼쪽 서브트리(작은 값들) $\\to$ 루트(중간 값) $\\to$ 오른쪽 서브트리(큰 값들) 순서로 방문합니다.',
      '따라서 BST를 중위 순회하면 항상 키 값이 오름차순으로 출력됩니다.'
    ],
    distractorHints: ['전위 순회 (Preorder, VLR)', '후위 순회 (Postorder, LRV)', '레벨 순회 (Level-Order)']
  },
  {
    id: 'f3_05',
    category: 'cat3',
    subtype: 'heap_bst',
    source: 'fixed',
    question: '이진 탐색 트리(BST)에서 **자식이 둘인 노드**를 삭제할 때, 삭제된 자리를 대체할 수 있는 노드는?',
    answer: '왼쪽 서브트리의 최댓값 또는 오른쪽 서브트리의 최솟값',
    hint: '중위 순회 순서상 바로 앞(중위 선행자) 또는 바로 뒤(중위 후속자) 노드입니다.',
    steps: [
      'BST 성질(`왼쪽 < 루트 < 오른쪽`)을 깨지 않으려면, 왼쪽 서브트리의 모든 값보다 크고 오른쪽 서브트리의 모든 값보다 작은 값이 와야 합니다.',
      '이는 왼쪽 서브트리의 가장 큰 값(중위 선행자) 또는 오른쪽 서브트리의 가장 작은 값(중위 후속자)이며, 이 대체 노드는 자식이 최대 1개뿐이어서 쉽게 삭제할 수 있습니다.'
    ],
    distractorHints: [
      '왼쪽 서브트리의 최솟값 또는 오른쪽 서브트리의 최댓값',
      '무조건 왼쪽 자식 노드로 올린다',
      '트리의 가장 마지막 리프 노드로 대체한다'
    ]
  },
  {
    id: 'f3_06',
    category: 'cat3',
    subtype: 'heap_bst',
    source: 'fixed',
    question: '원소 $n$개가 저장된 **최대 힙(Max Heap)**에서 `insert_max_heap`과 `delete_max_heap`의 시간 복잡도는?',
    answer: '삽입 $O(\\log n)$, 삭제 $O(\\log n)$',
    hint: '힙은 완전 이진 트리이므로 트리의 높이가 $\\lfloor \\log_2 n \\rfloor + 1$입니다.',
    steps: [
      '삽입(Up-heap): 맨 끝에서 루트 방향으로 최대 트리 높이만큼 올라감 $\\Rightarrow O(\\log n)$.',
      '삭제(Down-heap): 루트에서 리프 방향으로 최대 트리 높이만큼 내려감 $\\Rightarrow O(\\log n)$.'
    ],
    distractorHints: [
      '삽입 $O(1)$, 삭제 $O(\\log n)$',
      '삽입 $O(\\log n)$, 삭제 $O(1)$',
      '삽입 $O(n)$, 삭제 $O(\\log n)$'
    ]
  },
  {
    id: 'f3_07',
    category: 'cat3',
    subtype: 'heap_bst',
    source: 'fixed',
    question: '상호 배타적 집합(Union-Find)의 성능을 개선하는 **Weighting Rule**과 **Collapsing Rule**에 대한 설명으로 옳은 것은?',
    answer: 'Weighting은 노드 수가 적은 트리를 큰 트리의 자식으로 병합, Collapsing은 Find 시 경로상 노드를 루트 직속으로 연결',
    hint: '트리의 높이를 최소화하여 이후 Find 연산 속도를 거의 상수 시간($\\alpha(m,n)$)에 가깝게 만듭니다.',
    steps: [
      'Weighting Rule(가중 규칙): `Union(i, j)` 시 원소 수가 더 적은 트리를 많은 트리의 자식으로 붙여 높이를 $O(\\log n)$으로 제한합니다.',
      'Collapsing Rule(붕괴/경로 압축 규칙): `Find(i)` 수행 중 거친 모든 노드의 부모를 루트로 직접 변경합니다.'
    ],
    distractorHints: [
      'Weighting은 노드 수가 많은 트리를 적은 트리의 자식으로 병합한다',
      'Collapsing은 트리의 모든 리프 노드를 삭제하여 메모리를 줄인다',
      '두 규칙을 적용하면 시간 복잡도가 $O(n^2)$이 된다'
    ]
  },
  {
    id: 'f3_08',
    category: 'cat3',
    subtype: 'graph_traversal',
    source: 'fixed',
    question: '오일러(Euler)의 정리에 따라, 연결된 무방향 그래프가 모든 간선을 정확히 한 번씩 지나는 **오일러 회로(Eulerian walk/circuit)**를 가지기 위한 필요충분조건은?',
    answer: '모든 정점의 차수(degree)가 짝수이다',
    hint: '어떤 정점에 들어가면 반드시 다른 간선으로 나와야 하므로 간선이 짝을 이루어야 합니다.',
    steps: [
      '쾨니히스베르크 다리 문제에서 오일러가 증명한 정리입니다.',
      '모든 정점에서 들어오는 간선과 나가는 간선이 짝을 이루어야 하므로 모든 정점의 차수가 짝수여야 합니다.'
    ],
    distractorHints: [
      '모든 정점의 차수가 홀수이다',
      '간선의 개수가 정점의 개수보다 1 작다',
      '그래프에 사이클이 존재하지 않는다'
    ]
  },
  {
    id: 'f3_09',
    category: 'cat3',
    subtype: 'graph_traversal',
    source: 'fixed',
    question: '정점 $n$개, 간선 $e$개인 그래프에서 **DFS / BFS**를 수행할 때, 인접 리스트와 인접 행렬 표현의 시간 복잡도는?',
    answer: '인접 리스트 $O(n + e)$, 인접 행렬 $O(n^2)$',
    hint: '인접 리스트는 존재하는 간선만 따라가고, 인접 행렬은 각 정점마다 $n$개의 열을 모두 확인합니다.',
    steps: [
      '인접 리스트: 모든 정점 방문 $O(n)$ + 각 리스트의 간선 탐색 $O(e)$ $\\Rightarrow O(n + e)$ (연결 그래프에서 $O(e)$).',
      '인접 행렬: 정점 $n$개에 대해 매번 길이 $n$인 행 전체를 검사 $\\Rightarrow O(n^2)$.'
    ],
    distractorHints: [
      '인접 리스트 $O(n^2)$, 인접 행렬 $O(n + e)$',
      '인접 리스트 $O(e \\log n)$, 인접 행렬 $O(n^2)$',
      '인접 리스트 $O(n \\cdot e)$, 인접 행렬 $O(n^3)$'
    ]
  },
  {
    id: 'f3_10',
    category: 'cat3',
    subtype: 'graph_traversal',
    source: 'fixed',
    question: 'DFS 신장 트리에서 루트가 아닌 정점 $u$가 **단절점(Articulation Point)**이 되기 위한 조건은?',
    answer: '$u$의 자식 $w$ 중 $low(w) \\ge dfn(u)$를 만족하는 자식이 존재한다',
    hint: '자식 $w$의 서브트리에서 $u$의 조상으로 바로 올라가는 back edge가 없다는 뜻입니다.',
    steps: [
      '$dfn(u)$는 DFS 방문 순서, $low(w)$는 $w$의 서브트리에서 최대 하나의 back edge를 통해 도달할 수 있는 가장 작은 $dfn$입니다.',
      '루트가 아닌 $u$에 대해 $low(w) \\ge dfn(u)$이면 $w$ 쪽이 $u$를 거치지 않고는 조상으로 갈 수 없으므로 $u$ 제거 시 그래프가 분리됩니다.',
      '(참고: 루트 정점은 자식이 2개 이상이면 단절점입니다.)'
    ],
    distractorHints: [
      '$u$의 모든 자식 $w$가 $low(w) < dfn(u)$를 만족한다',
      '$u$의 차수가 1이다',
      '$dfn(u) == low(u)$이고 자식이 없다'
    ]
  },
  {
    id: 'f3_11',
    category: 'cat3',
    subtype: 'mst_shortest',
    source: 'fixed',
    question: '최소 비용 신장 트리(MST)를 구하는 **Kruskal 알고리즘**과 **Prim 알고리즘**(기본 배열 구현)의 시간 복잡도 비교로 옳은 것은?',
    answer: 'Kruskal $O(e \\log e)$, Prim $O(n^2)$',
    hint: 'Kruskal은 간선 정렬이 지배적이고, Prim은 $n$개 정점에 대해 최소 간선을 찾습니다.',
    steps: [
      'Kruskal: 모든 간선 $e$개를 가중치 오름차순 정렬($O(e \\log e)$)한 뒤 Union-Find로 사이클을 피하며 $n-1$개 선택.',
      'Prim: 한 정점에서 시작해 매 단계 $n$개 정점을 검사하며 트리를 확장 $\\Rightarrow O(n^2)$ (밀집 그래프에 유리).'
    ],
    distractorHints: [
      'Kruskal $O(n^2)$, Prim $O(e \\log e)$',
      'Kruskal $O(n^3)$, Prim $O(n \\log n)$',
      'Kruskal $O(n + e)$, Prim $O(n \\cdot e)$'
    ]
  },
  {
    id: 'f3_12',
    category: 'cat3',
    subtype: 'mst_shortest',
    source: 'fixed',
    question: '최단 경로 알고리즘 중 **음수 가중치 간선**을 허용하는 단일 출발점 알고리즘과, **모든 쌍 최단 경로**를 구하는 알고리즘의 짝으로 옳은 것은?',
    answer: 'Bellman-Ford (단일 출발점·음수 허용), Floyd-Warshall (모든 쌍, $O(n^3)$)',
    hint: 'Dijkstra는 탐욕적 선택 때문에 음수 간선이 있으면 실패할 수 있습니다.',
    steps: [
      'Dijkstra: 음수가 아닌 가중치 전용, 단일 출발점, $O(n^2)$.',
      'Bellman-Ford: 음수 가중치 허용(음수 사이클 제외), 단일 출발점, 인접 행렬 $O(n^3)$ / 인접 리스트 $O(ne)$.',
      'Floyd-Warshall: 동적 계획법 $A^k[i][j] = \\min(A^{k-1}[i][j], A^{k-1}[i][k] + A^{k-1}[k][j])$, 모든 쌍, $O(n^3)$.'
    ],
    distractorHints: [
      'Dijkstra (음수 허용), Kruskal (모든 쌍)',
      'Prim (음수 허용), Bellman-Ford (모든 쌍)',
      'Dijkstra (음수 허용), Floyd-Warshall (단일 출발점)'
    ]
  }
];
