// 카테고리 1 (복잡도·배열·문자열) 고정 예제 및 개념 문제

export const FIXED_CAT1 = [
  {
    id: 'f1_01',
    category: 'cat1',
    subtype: 'complexity',
    source: 'fixed',
    question: '재귀 함수 `rsum(list, n)`으로 크기 $n$인 배열의 합을 구할 때, 함수 호출 스택에 의해 발생하는 **가변 공간 복잡도**는?',
    answer: '$O(n)$',
    hint: '재귀 호출이 한 단계 깊어질 때마다 복귀 주소와 매개변수를 담은 스택 프레임이 하나씩 쌓입니다.',
    steps: [
      '공간 복잡도는 고정 공간 $c$와 가변 공간 $S_p(I)$의 합 $S(P)=c+S_p(I)$로 나뉩니다.',
      '`rsum`은 $n$에서 $0$까지 총 $n+1$번 재귀 호출되며, 각 호출마다 일정 크기의 스택 프레임이 시스템 스택에 적재됩니다.',
      '따라서 $n$에 비례하는 $O(n)$의 가변 공간이 필요합니다.'
    ],
    distractorHints: ['$O(1)$', '$O(\\log n)$', '$O(n^2)$']
  },
  {
    id: 'f1_02',
    category: 'cat1',
    subtype: 'complexity',
    source: 'fixed',
    question: '점근 표기법 중 "충분히 큰 모든 $n \\ge n_0$에 대해 $f(n) \\ge c \\cdot g(n)$"을 만족하며 알고리즘의 **하한(최선의 경우)**을 나타내는 표기법은?',
    answer: '$\\Omega(g(n))$ (Omega)',
    hint: '상한(최악)은 Big-O, 하한(최선)은 Omega, 상·하한 일치는 Theta입니다.',
    steps: [
      '$O(g(n))$은 $f(n) \\le c \\cdot g(n)$으로 성장률의 상한(upper bound)을 나타냅니다.',
      '$\\Omega(g(n))$은 $f(n) \\ge c \\cdot g(n)$으로 성장률의 하한(lower bound)을 나타냅니다.',
      '$\\Theta(g(n))$은 상한과 하한이 동시에 일치할 때 사용합니다.'
    ],
    distractorHints: ['$O(g(n))$ (Big-O)', '$\\Theta(g(n))$ (Theta)', '$o(g(n))$ (little-o)']
  },
  {
    id: 'f1_03',
    category: 'cat1',
    subtype: 'complexity',
    source: 'fixed',
    question: '정렬된 배열에서 **이진 탐색(Binary Search)**을 수행할 때, 최선 / 최악 시간 복잡도가 올바르게 짝지어진 것은?',
    answer: '최선 $\\Theta(1)$, 최악 $\\Theta(\\log n)$',
    hint: '첫 비교에서 중앙값이 찾는 값이면 바로 종료되고, 매 비교마다 탐색 범위가 절반으로 줄어듭니다.',
    steps: [
      '최선의 경우: 찾는 원소가 첫 번째 중앙 위치에 있어 1번 비교로 종료 $\\Rightarrow \\Theta(1)$.',
      '최악의 경우: 매 단계 탐색 구간이 $n \\to n/2 \\to n/4 \\dots \\to 1$로 줄어들므로 최대 $\\log_2 n$번 비교 $\\Rightarrow \\Theta(\\log n)$.'
    ],
    distractorHints: [
      '최선 $\\Theta(\\log n)$, 최악 $\\Theta(n)$',
      '최선 $\\Theta(1)$, 최악 $\\Theta(n)$',
      '최선 $\\Theta(n)$, 최악 $\\Theta(n^2)$'
    ]
  },
  {
    id: 'f1_04',
    category: 'cat1',
    subtype: 'complexity',
    source: 'fixed',
    question: '**선택 정렬(Selection Sort)**의 최선·평균·최악 시간 복잡도와 공간 복잡도로 옳은 것은?',
    answer: '시간 모두 $\\Theta(n^2)$, 공간 $\\Theta(1)$',
    hint: '선택 정렬은 입력이 이미 정렬되어 있어도 매 단계 남은 구간의 최솟값을 끝까지 스캔합니다.',
    steps: [
      '비교 횟수는 $(n-1) + (n-2) + \\dots + 1 = \\frac{n(n-1)}{2}$로 입력 상태와 무관하게 일정합니다.',
      '따라서 최선·평균·최악 모두 $\\Theta(n^2)$이며, 추가 배열 없이 제자리 교환하므로 공간 복잡도는 $\\Theta(1)$입니다.'
    ],
    distractorHints: [
      '최선 $\\Theta(n)$, 최악 $\\Theta(n^2)$, 공간 $\\Theta(1)$',
      '시간 모두 $\\Theta(n \\log n)$, 공간 $\\Theta(n)$',
      '시간 모두 $\\Theta(n^2)$, 공간 $\\Theta(n)$'
    ]
  },
  {
    id: 'f1_05',
    category: 'cat1',
    subtype: 'complexity',
    source: 'fixed',
    question: '$n$개의 서로 다른 원소로 만들 수 있는 모든 순열을 생성하고 출력하는 알고리즘의 시간 복잡도는?',
    answer: '$\\Theta(n \\cdot n!)$',
    hint: '순열의 총 개수는 $n!$개이고, 각 순열을 출력하는 데 $O(n)$의 시간이 걸립니다.',
    steps: [
      '$n$개 원소의 순열 개수는 총 $n!$개입니다.',
      '각 순열을 생성하여 길이 $n$만큼 출력하는 비용이 $O(n)$이므로 전체 시간 복잡도는 $\\Theta(n \\cdot n!)$입니다.'
    ],
    distractorHints: ['$\\Theta(n!)$', '$\\Theta(2^n)$', '$\\Theta(n^2 \\cdot 2^n)$']
  },
  {
    id: 'f1_06',
    category: 'cat1',
    subtype: 'array_addr',
    source: 'fixed',
    question: 'C언어 동적 메모리 할당 함수 중, 할당한 메모리의 모든 비트를 **자동으로 0으로 초기화**해 주는 함수는?',
    answer: '`calloc(count, size)`',
    hint: '`malloc`은 쓰레기 값이 남아있고, `realloc`은 기존 블록 크기를 바꿉니다.',
    steps: [
      '`malloc(size)`: 지정한 바이트만큼 할당하지만 초기화하지 않습니다.',
      '`calloc(count, size)`: `count * size` 바이트를 할당하고 모든 바이트를 0으로 초기화합니다.',
      '`realloc(ptr, size)`: 기존 할당 메모리의 크기를 재조정합니다.'
    ],
    distractorHints: ['`malloc(size)`', '`realloc(ptr, size)`', '`free(ptr)`']
  },
  {
    id: 'f1_07',
    category: 'cat1',
    subtype: 'array_addr',
    source: 'fixed',
    question: 'C언어의 **공용체(`union`)**가 구조체(`struct`)와 구별되는 가장 핵심적인 특징은?',
    answer: '모든 멤버가 하나의 동일한 메모리 공간을 공유한다',
    hint: '구조체는 멤버마다 별도의 공간을 차지하지만, 공용체는 가장 큰 멤버 크기만큼만 할당해 공유합니다.',
    steps: [
      '구조체(`struct`)는 모든 멤버가 각자의 독립된 메모리 공간을 가집니다.',
      '공용체(`union`)는 모든 멤버가 같은 시작 주소의 메모리 공간을 공유하므로 특정 시점에 하나의 멤버만 유효합니다.'
    ],
    distractorHints: [
      '자기 자신을 가리키는 포인터를 멤버로 가질 수 없다',
      '멤버 간 대입 연산(`=`)이 불가능하다',
      '동적 할당(`malloc`)을 사용할 수 없다'
    ]
  },
  {
    id: 'f1_08',
    category: 'cat1',
    subtype: 'sparse_matrix',
    source: 'fixed',
    question: '지수가 내림차순 정렬된 두 희소 다항식 $A(x)$(항 $m$개)와 $B(x)$(항 $n$개)를 더하는 `padd` 함수의 시간 복잡도는?',
    answer: '$O(m + n)$',
    hint: '정렬된 두 리스트를 병합(merge)하듯 각 포인터가 앞으로만 전진합니다.',
    steps: [
      '`starta`와 `startb` 인덱스로 두 다항식의 현재 항 지수를 비교(`COMPARE`)합니다.',
      '매 비교마다 최소 한쪽 인덱스가 1씩 증가하므로 각 항은 최대 한 번만 방문됩니다.',
      '따라서 전체 시간 복잡도는 $O(m + n)$입니다.'
    ],
    distractorHints: ['$O(m \\cdot n)$', '$O(m \\log n)$', '$O(m^2 + n^2)$']
  },
  {
    id: 'f1_09',
    category: 'cat1',
    subtype: 'sparse_matrix',
    source: 'fixed',
    question: '희소 행렬의 단순 전치(`transpose`)와 고속 전치(`fast_transpose`)의 시간 복잡도 비교로 옳은 것은? (열 수 $c$, 0이 아닌 원소 수 $t$)',
    answer: '단순 $O(c \\cdot t)$, 고속 $O(c + t)$',
    hint: '`fast_transpose`는 `row_terms`와 `starting_pos` 보조 배열을 사용해 시간-공간 트레이드오프를 얻습니다.',
    steps: [
      '단순 `transpose`: 열 $0 \\sim c-1$마다 전체 $t$개 원소를 스캔하므로 $O(c \\cdot t)$.',
      '고속 `fast_transpose`: 1단계 원소 세기 $O(t)$ + 2단계 누적합 $O(c)$ + 3단계 배치 $O(t)$ $\\Rightarrow O(c + t)$.'
    ],
    distractorHints: [
      '단순 $O(c + t)$, 고속 $O(c \\cdot t)$',
      '단순 $O(t^2)$, 고속 $O(t \\log c)$',
      '단순 $O(c^2)$, 고속 $O(c \\cdot t)$'
    ]
  },
  {
    id: 'f1_10',
    category: 'cat1',
    subtype: 'sparse_matrix',
    source: 'fixed',
    question: '희소 행렬을 삼중항 배열 `a[]`로 표현할 때, 관례적으로 **0번 인덱스 `a[0]`**에 저장하는 정보는?',
    answer: '전체 행의 수, 전체 열의 수, 0이 아닌 원소의 총 개수',
    hint: '`a[1]`부터 실제 0이 아닌 원소의 `<row, col, value>`가 저장됩니다.',
    steps: [
      '삼중항 배열에서 `a[0]`은 행렬 전체의 메타데이터 헤더 역할을 합니다.',
      '`a[0].row = 총 행 수`, `a[0].col = 총 열 수`, `a[0].value = 0이 아닌 원소 수`를 저장합니다.'
    ],
    distractorHints: [
      '첫 번째 0이 아닌 원소의 행, 열, 값',
      '행렬의 대각 원소 합과 행렬식 값',
      '각 열의 시작 위치 인덱스 배열'
    ]
  },
  {
    id: 'f1_11',
    category: 'cat1',
    subtype: 'kmp',
    source: 'fixed',
    question: '길이 $m$인 텍스트에서 길이 $n$인 패턴을 찾을 때, **단순 패턴 매칭**과 **KMP 알고리즘**의 최악 시간 복잡도 비교로 옳은 것은?',
    answer: '단순 $O(m \\cdot n)$, KMP $O(m + n)$',
    hint: 'KMP는 실패 함수 덕분에 텍스트 포인터 `i`가 뒤로 되돌아가지(backtracking) 않습니다.',
    steps: [
      '단순 매칭: 불일치마다 텍스트 시작 위치를 1칸씩 옮겨 처음부터 다시 비교하므로 최악 $O(m \\cdot n)$.',
      'KMP: 실패 함수 생성 $O(n)$ + 텍스트를 되돌아가지 않고 스캔 $O(m)$ $\\Rightarrow O(m + n)$.'
    ],
    distractorHints: [
      '단순 $O(m + n)$, KMP $O(m \\log n)$',
      '단순 $O(m^2)$, KMP $O(n^2)$',
      '단순 $O(m \\cdot n)$, KMP $O(n \\log m)$'
    ]
  },
  {
    id: 'f1_12',
    category: 'cat1',
    subtype: 'kmp',
    source: 'fixed',
    question: '표준 KMP 검색(`pmatch`)에서 `string[i] != pat[j]`이고 `j > 0`일 때, 포인터 `i`와 `j`의 올바른 갱신은?',
    answer: '`i`는 유지하고 `j = failure[j - 1]`로 이동',
    hint: '이미 일치한 `pat[0..j-1]`의 접두사=접미사 최대 길이만큼 건너뜁니다.',
    steps: [
      'KMP의 핵심은 텍스트 인덱스 `i`를 절대 뒤로 물리지 않는 것입니다.',
      '직전까지 일치한 부분 `pat[0..j-1]`의 LPS 값인 `failure[j - 1]`로 패턴 인덱스 `j`를 옮겨 비교를 재개합니다.',
      '만약 `j == 0`이라면 더 이상 물러날 패턴이 없으므로 `i++`를 수행합니다.'
    ],
    distractorHints: [
      '`i++`하고 `j = 0`으로 초기화',
      '`i = i - j + 1`로 되돌리고 `j = 0`으로 이동',
      '`i`는 유지하고 `j = failure[j] + 1`로 이동'
    ]
  }
];
