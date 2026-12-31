// 카테고리 1 (복잡도·배열·문자열) 시드 기반 문제 & 단계별 풀이 자동 생성기

import { createRng, randInt, pick } from '../prng.js';

// 1) 2차원 배열 메모리 주소 계산 (Row-Major / Column-Major)
function genArrayAddress(seed) {
  const rng = createRng(seed);
  const rows = randInt(rng, 3, 7);
  const cols = randInt(rng, 4, 8);
  const i = randInt(rng, 1, rows - 1);
  const j = randInt(rng, 1, cols - 1);
  const size = pick(rng, [2, 4, 8]);
  const typeName = size === 2 ? 'short' : size === 4 ? 'int' : 'double';
  const base = randInt(rng, 10, 50) * 100;
  const isRowMajor = rng() < 0.65;
  const orderLabel = isRowMajor ? '행 우선(Row-Major)' : '열 우선(Column-Major)';

  const offset = isRowMajor ? (i * cols + j) : (j * rows + i);
  const wrongOrderOffset = isRowMajor ? (j * rows + i) : (i * cols + j);
  const answer = base + offset * size;

  const steps = isRowMajor
    ? [
        `배열 \`A[${rows}][${cols}]\`에서 행 우선(Row-Major) 주소 공식은 $\\text{Base} + (i \\cdot C + j) \\times s$ 입니다.`,
        `목표 인덱스 $(i, j) = (${i}, ${j})$, 열 개수 $C = ${cols}$, 원소 크기 $s = ${size}$바이트를 대입합니다.`,
        `앞에 놓인 원소 개수(offset): $${i} \\times ${cols} + ${j} = ${offset}$개`,
        `최종 주소: $${base} + ${offset} \\times ${size} = ${base} + ${offset * size} = ${answer}$`
      ]
    : [
        `배열 \`A[${rows}][${cols}]\`에서 열 우선(Column-Major) 주소 공식은 $\\text{Base} + (j \\cdot R + i) \\times s$ 입니다.`,
        `목표 인덱스 $(i, j) = (${i}, ${j})$, 행 개수 $R = ${rows}$, 원소 크기 $s = ${size}$바이트를 대입합니다.`,
        `앞에 놓인 원소 개수(offset): $${j} \\times ${rows} + ${i} = ${offset}$개`,
        `최종 주소: $${base} + ${offset} \\times ${size} = ${base} + ${offset * size} = ${answer}$`
      ];

  return {
    id: `g1_addr_${seed}`,
    category: 'cat1',
    subtype: 'array_addr',
    source: 'generated',
    seed,
    question: `0-indexed 2차원 배열 \`${typeName} A[${rows}][${cols}]\`의 시작 주소가 $${base}$이고 원소 크기가 $${size}$바이트일 때, **${orderLabel}** 방식으로 저장된 \`A[${i}][${j}]\`의 메모리 주소는?`,
    answer: String(answer),
    hint: isRowMajor
      ? '행 우선(Row-Major) 공식: $\\text{Base} + (i \\cdot C + j) \\times \\text{size}$ (여기서 $C$는 열의 개수)'
      : '열 우선(Column-Major) 공식: $\\text{Base} + (j \\cdot R + i) \\times \\text{size}$ (여기서 $R$은 행의 개수)',
    steps,
    distractorHints: [
      String(base + wrongOrderOffset * size),
      String(base + (offset + 1) * size),
      String(base + offset)
    ]
  };
}

// 2) 시간 복잡도 / 점근 표기법 분석
function genComplexity(seed) {
  const rng = createRng(seed);
  const pattern = randInt(rng, 0, 2);

  if (pattern === 0) {
    // 다항식 Big-O
    const a = randInt(rng, 2, 12);
    const b = randInt(rng, 5, 50);
    const c = randInt(rng, 10, 99);
    const deg = pick(rng, [2, 3, 4]);
    const expr = deg === 2
      ? `${a}n^2 + ${b}n + ${c}`
      : deg === 3
        ? `${a}n^3 + ${b}n^2 + ${c}n`
        : `${a}n^4 + ${b}n^2 + ${c}`;
    const ans = `$\\Theta(n^${deg})$`;
    return {
      id: `g1_comp_${seed}`,
      category: 'cat1',
      subtype: 'complexity',
      source: 'generated',
      seed,
      question: `어떤 알고리즘의 프로그램 스텝 수가 $f(n) = ${expr}$일 때, 가장 정확한 점근 표기($\\Theta$)는?`,
      answer: ans,
      hint: '다항식에서 가장 차수가 높은 최고차항만 남기고 앞의 상수 계수는 제거합니다.',
      steps: [
        `주어진 함수 $f(n) = ${expr}$에서 $n \\to \\infty$일 때 성장률을 지배하는 항은 최고차항 $${a}n^${deg}$입니다.`,
        `점근 표기법에서는 상수 계수 $${a}$와 낮은 차수의 항들을 모두 생략합니다.`,
        `따라서 $f(n) = \\Theta(n^${deg})$입니다.`
      ],
      distractorHints: [`$\\Theta(n^${deg - 1})$`, `$\\Theta(n^${deg + 1})$`, `$\\Theta(${a}n^${deg})$`]
    };
  }

  if (pattern === 1) {
    // 중첩 루프 스텝 분석
    const variant = pick(rng, ['log', 'nlogn', 'n2', 'n3']);
    const map = {
      log: {
        code: 'for (i = 1; i < n; i *= 2) sum++;',
        ans: '$O(\\log n)$',
        steps: [
          '반복 변수 `i`가 매 단계 2배씩 증가합니다: $1, 2, 4, 8, \\dots, 2^k < n$.',
          '$2^k \\approx n \\Rightarrow k \\approx \\log_2 n$번 반복하므로 시간 복잡도는 $O(\\log n)$입니다.'
        ],
        wrong: ['$O(n)$', '$O(n \\log n)$', '$O(1)$']
      },
      nlogn: {
        code: 'for (i = 0; i < n; i++) for (j = n; j > 1; j /= 2) cnt++;',
        ans: '$O(n \\log n)$',
        steps: [
          '외부 루프는 $n$번 반복합니다.',
          '내부 루프는 `j`가 매 단계 절반으로 줄어드므로 $\\log_2 n$번 반복합니다.',
          '두 루프의 곱으로 전체 시간 복잡도는 $O(n \\log n)$입니다.'
        ],
        wrong: ['$O(n^2)$', '$O(n)$', '$O(\\log n)$']
      },
      n2: {
        code: 'for (i = 0; i < n; i++) for (j = i; j < n; j++) cnt++;',
        ans: '$O(n^2)$',
        steps: [
          '`i = 0`일 때 $n$번, `i = 1`일 때 $n-1$번, ..., `i = n-1`일 때 $1$번 실행됩니다.',
          '총 실행 횟수는 $\\frac{n(n+1)}{2} = \\frac{1}{2}n^2 + \\frac{1}{2}n$이므로 $O(n^2)$입니다.'
        ],
        wrong: ['$O(n)$', '$O(n \\log n)$', '$O(n^3)$']
      },
      n3: {
        code: 'for (i = 0; i < n; i++) for (j = 0; j < n; j++) for (k = 0; k < n; k++) cnt++;',
        ans: '$O(n^3)$',
        steps: [
          '세 개의 중첩 반복문이 각각 $n$번씩 독립적으로 실행됩니다.',
          '총 실행 횟수는 $n \\times n \\times n = n^3$이므로 $O(n^3)$입니다.'
        ],
        wrong: ['$O(n^2)$', '$O(3n)$', '$O(2^n)$']
      }
    };
    const item = map[variant];
    return {
      id: `g1_loop_${seed}`,
      category: 'cat1',
      subtype: 'complexity',
      source: 'generated',
      seed,
      question: `다음 C 코드의 시간 복잡도(Big-O)는?\n\`${item.code}\``,
      answer: item.ans,
      hint: '외부 루프와 내부 루프 각각의 반복 횟수를 세어 곱하세요. 2배 증가/절반 감소는 $\\log n$입니다.',
      steps: item.steps,
      distractorHints: item.wrong
    };
  }

  // 반복 합계 함수 스텝 수 (강의노트 2n+3 공식 응용)
  const k = randInt(rng, 2, 5);
  const nVal = randInt(rng, 5, 15);
  const totalSteps = k * nVal + 3;
  return {
    id: `g1_step_${seed}`,
    category: 'cat1',
    subtype: 'complexity',
    source: 'generated',
    seed,
    question: `어떤 반복 함수의 총 프로그램 스텝 수가 $T(n) = ${k}n + 3$일 때, 입력 크기 $n = ${nVal}$에서의 총 스텝 수는?`,
    answer: String(totalSteps),
    hint: '주어진 스텝 수 함수 $T(n)$에 $n$ 값을 그대로 대입해 계산합니다.',
    steps: [
      `주어진 스텝 수 공식: $T(n) = ${k}n + 3$`,
      `$n = ${nVal}$ 대입: $${k} \\times ${nVal} + 3 = ${k * nVal} + 3 = ${totalSteps}$`
    ],
    distractorHints: [String(k * nVal), String(totalSteps + 2), String(totalSteps - 1)]
  };
}

// 3) 희소 행렬 Fast Transpose: starting_pos 계산
function genFastTranspose(seed) {
  const rng = createRng(seed);
  const numCols = 4;
  // 각 열의 0이 아닌 원소 개수 (row_terms)
  const rowTerms = Array.from({ length: numCols }, () => randInt(rng, 0, 3));
  if (rowTerms.every(v => v === 0)) rowTerms[1] = 2;
  const startingPos = [1];
  for (let i = 1; i < numCols; i++) {
    startingPos.push(startingPos[i - 1] + rowTerms[i - 1]);
  }
  const targetCol = randInt(rng, 1, numCols - 1);

  return {
    id: `g1_ft_${seed}`,
    category: 'cat1',
    subtype: 'sparse_matrix',
    source: 'generated',
    seed,
    question: `희소 행렬의 \`fast_transpose\`에서 4개 열($0 \\sim 3$)의 원소 개수 배열이 \`row_terms = [${rowTerms.join(', ')}]\`일 때, 전치 행렬에서 **${targetCol}번 행의 시작 인덱스 \`starting_pos[${targetCol}]\`**는? (단, \`starting_pos[0] = 1\`)`,
    answer: String(startingPos[targetCol]),
    hint: '`starting_pos[0] = 1`에서 시작하여 `starting_pos[i] = starting_pos[i-1] + row_terms[i-1]`로 누적합을 구합니다.',
    steps: [
      '공식: `starting_pos[0] = 1`, `starting_pos[i] = starting_pos[i-1] + row_terms[i-1]`',
      ...Array.from({ length: targetCol }, (_, idx) => {
        const i = idx + 1;
        return `\`starting_pos[${i}]\` = \`starting_pos[${i - 1}]\` + \`row_terms[${i - 1}]\` = ${startingPos[i - 1]} + ${rowTerms[i - 1]} = **${startingPos[i]}**`;
      }),
      `따라서 \`starting_pos[${targetCol}] = ${startingPos[targetCol]}\`입니다.`
    ],
    distractorHints: [
      String(startingPos[targetCol] - 1),
      String(startingPos[targetCol] + 1),
      String(startingPos[targetCol] + rowTerms[targetCol])
    ]
  };
}

// 4) KMP 실패 함수 (LPS 배열) 계산
function computeLPS(pat) {
  const n = pat.length;
  const lps = new Array(n).fill(0);
  let len = 0;
  for (let i = 1; i < n; i++) {
    while (len > 0 && pat[i] !== pat[len]) {
      len = lps[len - 1];
    }
    if (pat[i] === pat[len]) {
      len++;
      lps[i] = len;
    }
  }
  return lps;
}

function genKmpLps(seed) {
  const rng = createRng(seed);
  const patterns = [
    'ababc', 'abaab', 'aabaa', 'ababa', 'abcab',
    'abacab', 'aabaa', 'ababac', 'aabaab', 'abcabc',
    'abaaba', 'ababb'
  ];
  const pat = pick(rng, patterns);
  const lps = computeLPS(pat);
  const ansStr = '[' + lps.join(', ') + ']';

  const steps = pat.split('').map((_, i) => {
    const sub = pat.slice(0, i + 1);
    const matched = lps[i] > 0 ? `"${sub.slice(0, lps[i])}"` : '없음';
    return `i=${i} ("${sub}"): 접두사=접미사 최대 일치 ${matched} → \`failure[${i}] = ${lps[i]}\``;
  });

  return {
    id: `g1_kmp_${seed}`,
    category: 'cat1',
    subtype: 'kmp',
    source: 'generated',
    seed,
    question: `KMP 알고리즘에서 패턴 \`pat = "${pat}"\`의 **실패 함수(LPS) 배열 \`failure[]\`**는? (표준 0-based 길이 정의)`,
    answer: ansStr,
    hint: '`failure[i]`는 `pat[0..i]`에서 자기 자신을 제외한 접두사와 접미사가 일치하는 최대 길이이며, `failure[0] = 0`입니다.',
    steps,
    distractorHints: []
  };
}

export const CAT1_GENERATORS = [
  genArrayAddress,
  genComplexity,
  genFastTranspose,
  genKmpLps
];
