// 4지선다 오답 생성기
// 전략 A: 현재 정답의 숫자/부호/순서/핵심 키워드를 변형한 오답
// 전략 B: 같은 카테고리(및 세부 유형)의 다른 문제 정답을 가져오거나 변형한 오답
// 두 전략을 랜덤 조합하여 정답과 중복 없이 정확히 3개 생성

import { shuffle, randInt, pick } from './prng.js';

const KEYWORD_SWAPS = [
  ['LIFO', 'FIFO'],
  ['FIFO', 'LIFO'],
  ['스택', '큐'],
  ['큐', '스택'],
  ['전위', '중위'],
  ['전위', '후위'],
  ['중위', '전위'],
  ['중위', '후위'],
  ['후위', '중위'],
  ['후위', '전위'],
  ['행 우선', '열 우선'],
  ['열 우선', '행 우선'],
  ['최대 힙', '최소 힙'],
  ['최소 힙', '최대 힙'],
  ['깊이 우선', '너비 우선'],
  ['너비 우선', '깊이 우선'],
  ['DFS', 'BFS'],
  ['BFS', 'DFS'],
  ['Kruskal', 'Prim'],
  ['Prim', 'Kruskal'],
  ['Dijkstra', 'Bellman-Ford'],
  ['Bellman-Ford', 'Dijkstra'],
  ['Floyd-Warshall', 'Dijkstra'],
  ['인접 행렬', '인접 리스트'],
  ['인접 리스트', '인접 행렬'],
  ['Big-O', 'Omega'],
  ['상한', '하한'],
  ['하한', '상한'],
  ['짝수', '홀수'],
  ['홀수', '짝수'],
  ['오름차순', '내림차순'],
  ['내림차순', '오름차순'],
  ['O(1)', 'O(n)'],
  ['O(n)', 'O(n^2)'],
  ['O(n^2)', 'O(n \\log n)'],
  ['O(\\log n)', 'O(n)'],
  ['O(n \\log n)', 'O(n^2)'],
  ['\\Theta(n)', '\\Theta(n^2)'],
  ['\\Theta(n^2)', '\\Theta(n \\log n)'],
  ['\\Theta(\\log n)', '\\Theta(n)'],
  ['\\Theta(1)', '\\Theta(n)'],
  ['O(n+e)', 'O(n^2)'],
  ['O(e \\log e)', 'O(n^2)'],
  ['O(n^3)', 'O(n^2)'],
  ['O(m+n)', 'O(m \\cdot n)'],
  ['O(m \\cdot n)', 'O(m+n)'],
  ['malloc', 'calloc'],
  ['calloc', 'malloc'],
  ['front == rear', '(rear + 1) % M == front'],
  ['(rear + 1) % M == front', 'front == rear'],
  ['n-1', 'n'],
  ['n+1', 'n-1'],
  ['2^k - 1', '2^k'],
  ['2^{i-1}', '2^i']
];

function normalize(str) {
  return String(str).replace(/\s+/g, ' ').trim();
}

// 현재 정답의 숫자/부호/배열/순서/키워드를 변형해 후보 생성
export function mutateAnswer(answer, rng) {
  const raw = String(answer).trim();
  const candidates = new Set();

  // 1) 순수 정수 또는 음수인 경우
  if (/^-?\d+$/.test(raw)) {
    const val = parseInt(raw, 10);
    const deltas = shuffle(rng, [-4, -3, -2, -1, 1, 2, 3, 4, 8, -8]);
    for (const d of deltas) {
      if (val >= 0 && val + d < 0 && val > 5) continue;
      candidates.add(String(val + d));
    }
    if (val !== 0) candidates.add(String(-val));
    if (Math.abs(val) >= 2) candidates.add(String(val * 2));
    if (Math.abs(val) >= 4 && val % 2 === 0) candidates.add(String(val / 2));
  }

  // 2) 배열/시퀀스 형태: [0, 0, 1, 2, 0] 또는 A B C D 또는 1 -> 2 -> 3
  if (/^\[[\d,\s-]+\]$/.test(raw)) {
    const nums = raw.slice(1, -1).split(',').map(s => parseInt(s.trim(), 10));
    for (let attempt = 0; attempt < 8; attempt++) {
      const copy = [...nums];
      const idx = randInt(rng, 0, copy.length - 1);
      const mode = attempt % 3;
      if (mode === 0) {
        copy[idx] = Math.max(0, copy[idx] + pick(rng, [-1, 1, 2]));
      } else if (mode === 1 && copy.length >= 2) {
        const j = (idx + 1) % copy.length;
        [copy[idx], copy[j]] = [copy[j], copy[idx]];
      } else {
        copy[idx] = copy[idx] === 0 ? 1 : copy[idx] - 1;
      }
      candidates.add('[' + copy.join(', ') + ']');
    }
  }

  // 3) 공백 또는 화살표로 구분된 순회/수식 토큰 (예: "A B D E C", "ab+c*")
  if (/^[A-Za-z0-9+\-*/% ]{3,}$/.test(raw) && !raw.includes('$')) {
    const tokens = raw.includes(' ') ? raw.split(/\s+/) : raw.split('');
    const sep = raw.includes(' ') ? ' ' : '';
    if (tokens.length >= 3) {
      for (let attempt = 0; attempt < 8; attempt++) {
        const copy = [...tokens];
        const i = randInt(rng, 0, copy.length - 2);
        [copy[i], copy[i + 1]] = [copy[i + 1], copy[i]];
        candidates.add(copy.join(sep));
      }
      // 연산자 부호 바꾸기
      const opSwaps = { '+': '-', '-': '+', '*': '/', '/': '*' };
      for (let i = 0; i < tokens.length; i++) {
        if (opSwaps[tokens[i]]) {
          const copy = [...tokens];
          copy[i] = opSwaps[tokens[i]];
          candidates.add(copy.join(sep));
        }
      }
    }
  }

  // 4) 문장/수식 안의 숫자 변형
  const numMatches = [...raw.matchAll(/-?\d+/g)];
  if (numMatches.length > 0 && !/^-?\d+$/.test(raw)) {
    for (let attempt = 0; attempt < 6; attempt++) {
      const m = pick(rng, numMatches);
      const n = parseInt(m[0], 10);
      const delta = pick(rng, [-2, -1, 1, 2, 4]);
      const nextVal = n >= 0 && n + delta < 0 ? n + Math.abs(delta) : n + delta;
      const mutated = raw.slice(0, m.index) + String(nextVal) + raw.slice(m.index + m[0].length);
      candidates.add(mutated);
    }
  }

  // 5) 핵심 키워드/복잡도/부호 치환
  for (const [from, to] of shuffle(rng, KEYWORD_SWAPS)) {
    if (raw.includes(from)) {
      candidates.add(raw.replace(from, to));
    }
  }

  candidates.delete(raw);
  return [...candidates].filter(c => normalize(c) !== normalize(raw) && c.length > 0);
}

/**
 * 4지선다 생성: 정답 1개 + 오답 3개 (중복 제거, 셔플)
 * @param {object} problem - { answer, category, subtype, distractorHints? }
 * @param {Array<object>} sameCategoryPool - 같은 카테고리의 다른 문제 목록
 * @param {function} rng - PRNG 함수
 * @returns {string[]} 길이 4의 보기 배열
 */
export function buildFourChoices(problem, sameCategoryPool, rng) {
  const answer = String(problem.answer).trim();
  const ansNorm = normalize(answer);
  const chosen = [];
  const usedNorms = new Set([ansNorm]);

  const tryAdd = (val) => {
    if (!val) return false;
    const str = String(val).trim();
    const norm = normalize(str);
    if (!norm || usedNorms.has(norm)) return false;
    usedNorms.add(norm);
    chosen.push(str);
    return true;
  };

  // 후보군 A: 문제 자체에 제공된 그럴듯한 오답 힌트 + 정답 변형(숫자/부호/키워드)
  const hintPool = shuffle(rng, (problem.distractorHints || []).map(String));
  const mutatedPool = shuffle(rng, mutateAnswer(answer, rng));
  const variantPool = shuffle(rng, [...hintPool.slice(0, 2), ...mutatedPool]);

  // 후보군 B: 같은 카테고리(같은 세부 유형 우선)의 다른 문제 정답 또는 그 변형
  const sameSubtypeAnswers = shuffle(
    rng,
    sameCategoryPool
      .filter(p => p.id !== problem.id && p.subtype === problem.subtype)
      .map(p => String(p.answer))
  );
  const otherCategoryAnswers = shuffle(
    rng,
    sameCategoryPool
      .filter(p => p.id !== problem.id && p.subtype !== problem.subtype)
      .map(p => String(p.answer))
  );

  const crossPool = [];
  for (const a of [...sameSubtypeAnswers, ...otherCategoryAnswers]) {
    if (rng() < 0.45) {
      const m = mutateAnswer(a, rng);
      if (m.length > 0) crossPool.push(m[0]);
    }
    crossPool.push(a);
  }

  // 전략 A(정답 변형)와 전략 B(동카테고리 오답)를 랜덤 조합:
  // 보통 A에서 2개 + B에서 1개 (또는 A에서 1~2개 + 힌트 + B)
  const targetFromA = rng() < 0.65 ? 2 : 1;
  for (const cand of variantPool) {
    if (chosen.length >= targetFromA) break;
    tryAdd(cand);
  }

  // 나머지 힌트 및 전략 B(동카테고리 오답) 보충
  for (const cand of [...crossPool, ...hintPool, ...mutatedPool]) {
    if (chosen.length >= 3) break;
    // 형식이 지나치게 동떨어지지 않도록(예: 순수 숫자 정답인데 긴 한글 문장이 들어오는 것) 가볍게 필터
    const ansIsPureNum = /^-?\d+$/.test(answer);
    const candIsLongText = cand.length > 24 && /[가-힣]/.test(cand);
    if (ansIsPureNum && candIsLongText && chosen.length < 3) continue;
    tryAdd(cand);
  }

  // 혹시라도 3개가 안 채워졌을 때 안전망
  let fallbackStep = 1;
  while (chosen.length < 3) {
    if (/^-?\d+$/.test(answer)) {
      tryAdd(String(parseInt(answer, 10) + fallbackStep * 5));
    } else {
      const fallbacks = [
        ...crossPool,
        '$O(n^2)$',
        '$O(n \\log n)$',
        '$O(n)$',
        '$O(1)$',
        '해당 없음'
      ];
      tryAdd(fallbacks[(fallbackStep - 1) % fallbacks.length] || `보기 ${fallbackStep}`);
    }
    fallbackStep++;
  }

  return shuffle(rng, [answer, ...chosen.slice(0, 3)]);
}
