// 4지선다 오답 생성기 (타 문항 끌어오기 제거, 현재 문제 전용 오답 생성)
// - 문제별 핵심 함정 오답(distractorHints) + 정답 형식 맞춤형 변형(숫자/배열/수식/코드/복잡도)만 조합
// - 정답과 중복 없이 정확히 3개의 오답을 생성하고 셔플

import { shuffle, randInt, pick } from './prng.js';

const CODE_SWAPS = [
  ['++top', 'top++'],
  ['top++', '++top'],
  ['--top', 'top--'],
  ['top--', '--top'],
  [' >= ', ' > '],
  [' > ', ' >= '],
  [' <= ', ' < '],
  [' < ', ' <= '],
  [' < ', ' > '],
  [' > ', ' < '],
  [' == ', ' != '],
  [' != ', ' == '],
  [' + 1', ' - 1'],
  [' - 1', ' + 1'],
  ['+ 1', '- 1'],
  ['- 1', '+ 1'],
  ['leftChild', 'rightChild'],
  ['rightChild', 'leftChild'],
  ['left', 'right'],
  ['right', 'left'],
  ['front', 'rear'],
  ['rear', 'front'],
  ['isp', 'icp'],
  ['icp', 'isp'],
  ['min', 'max'],
  ['max', 'min'],
  ['op1', 'op2'],
  ['op2', 'op1'],
  ['dfn', 'low'],
  ['low', 'dfn'],
  ['starta', 'startb'],
  ['startb', 'starta'],
  ['i / 2', 'i * 2'],
  ['i * 2', 'i / 2'],
  ['% ', '/ '],
  ['TRUE', 'FALSE'],
  ['FALSE', 'TRUE'],
  ['NULL', '0']
];

const COMPLEXITY_CLASSES = [
  '1',
  '\\log n',
  'n',
  'n \\log n',
  'n^2',
  'n^3',
  '2^n',
  'n!'
];

function normalize(str) {
  return String(str).replace(/\s+/g, ' ').trim();
}

function isCodeLike(raw) {
  return (raw.startsWith('`') && raw.endsWith('`')) ||
    /[;=<>]|->|\+\+|--|\b(SWAP|pop|push|addq|deleteq|dfs|bfs|MIN2|failure|heap|list|stack|queue|distance)\b/.test(raw);
}

/**
 * 현재 정답의 형식(숫자 / 배열 / C 코드 / 복잡도 / 순회·수식 토큰 / 일반 문자열)에 맞춰
 * 말 되는 변형 오답 후보를 생성
 */
export function mutateAnswer(answer, rng) {
  const raw = String(answer).trim();
  const candidates = new Set();

  // 1) 순수 정수 (예: 5160, 12, -3)
  if (/^-?\d+$/.test(raw)) {
    const val = parseInt(raw, 10);
    const absVal = Math.abs(val);
    let deltas;
    if (absVal >= 100) {
      // 메모리 주소 등 큰 숫자: 2, 4, 8, 16, 32 배수 오차 + ±1, ±2
      const step = absVal % 8 === 0 ? 8 : absVal % 4 === 0 ? 4 : 2;
      deltas = [-step * 2, -step, step, step * 2, step * 3, -step * 3, -2, -1, 1, 2];
    } else {
      deltas = [-4, -3, -2, -1, 1, 2, 3, 4, 5, -5];
    }
    for (const d of shuffle(rng, deltas)) {
      if (val >= 0 && val + d < 0 && val > 3) continue;
      candidates.add(String(val + d));
    }
    if (val !== 0 && absVal <= 30) candidates.add(String(-val));
    if (absVal >= 2 && absVal <= 50) candidates.add(String(val * 2));
    if (absVal >= 4 && absVal % 2 === 0 && absVal <= 100) candidates.add(String(val / 2));
    candidates.delete(raw);
    return [...candidates];
  }

  // 2) 배열 형태: [0, 0, 1, 2, 0] 또는 [55, 42, 30, 12, 18, 25]
  if (/^\[[\d,\s-]+\]$/.test(raw)) {
    const nums = raw.slice(1, -1).split(',').map(s => parseInt(s.trim(), 10));
    for (let attempt = 0; attempt < 16; attempt++) {
      const copy = [...nums];
      const idx = randInt(rng, 0, copy.length - 1);
      const mode = attempt % 3;
      if (mode === 0 && copy.length >= 2) {
        // 인접 원소 또는 임의 두 원소 교환 (힙/LPS에서 매우 흔한 실수)
        const j = (idx + 1) % copy.length;
        [copy[idx], copy[j]] = [copy[j], copy[idx]];
      } else if (mode === 1) {
        const delta = pick(rng, [-1, 1, 2]);
        copy[idx] = Math.max(0, copy[idx] + delta);
      } else {
        copy[idx] = copy[idx] === 0 ? 1 : copy[idx] - 1;
      }
      candidates.add('[' + copy.join(', ') + ']');
    }
    candidates.delete(raw);
    return [...candidates];
  }

  // 3) C 코드 스니펫 (`...` 형태 포함)
  if (isCodeLike(raw)) {
    const hasTicks = raw.startsWith('`') && raw.endsWith('`');
    const inner = hasTicks ? raw.slice(1, -1) : raw;
    const wrap = (s) => (hasTicks ? `\`${s}\`` : s);

    // 3-a) 세미콜론으로 구분된 2문장 순서 뒤집기 (예: temp->link = *top; *top = temp;)
    const stmts = inner.split(';').map(s => s.trim()).filter(Boolean);
    if (stmts.length === 2) {
      candidates.add(wrap(`${stmts[1]}; ${stmts[0]};`));
    }

    // 3-b) 연산자 / 포인터 / 인덱스 키워드 치환
    for (const [from, to] of shuffle(rng, CODE_SWAPS)) {
      if (inner.includes(from)) {
        candidates.add(wrap(inner.replace(from, to)));
      }
    }

    // 3-c) 코드 안의 숫자 변형
    const numMatches = [...inner.matchAll(/\b\d+\b/g)];
    for (const m of shuffle(rng, numMatches).slice(0, 3)) {
      const n = parseInt(m[0], 10);
      const delta = pick(rng, [-1, 1, 2]);
      const next = Math.max(0, n + delta);
      if (next !== n) {
        candidates.add(wrap(inner.slice(0, m.index) + String(next) + inner.slice(m.index + m[0].length)));
      }
    }

    candidates.delete(raw);
    return [...candidates];
  }

  // 4) 점근 표기법 단일 수식 ($O(...)$, $\Theta(...)$, $\Omega(...)$)
  const compMatch = raw.match(/^\$(O|\\Theta|\\Omega)\(([^)]+)\)\$$/);
  if (compMatch) {
    const sym = compMatch[1];
    const body = compMatch[2].trim();
    for (const cls of shuffle(rng, COMPLEXITY_CLASSES)) {
      if (cls !== body) candidates.add(`$${sym}(${cls})$`);
    }
    candidates.delete(raw);
    return [...candidates];
  }

  // 5) 공백/토큰 순회·후위표기식 (예: "A B D E C", "1 3 2", "ab+c*")
  if (/^[A-Za-z0-9+\-*/% ]{3,}$/.test(raw) && !raw.includes('$') && !raw.includes('=')) {
    const tokens = raw.includes(' ') ? raw.split(/\s+/) : raw.split('');
    const sep = raw.includes(' ') ? ' ' : '';
    if (tokens.length >= 2) {
      for (let attempt = 0; attempt < 14; attempt++) {
        const copy = [...tokens];
        const i = randInt(rng, 0, copy.length - 2);
        [copy[i], copy[i + 1]] = [copy[i + 1], copy[i]];
        candidates.add(copy.join(sep));
      }
      // 연산자 부호 치환
      const opSwaps = { '+': '-', '-': '+', '*': '/', '/': '*' };
      for (let i = 0; i < tokens.length; i++) {
        if (opSwaps[tokens[i]]) {
          const copy = [...tokens];
          copy[i] = opSwaps[tokens[i]];
          candidates.add(copy.join(sep));
        }
      }
      // 역순 배치
      candidates.add([...tokens].reverse().join(sep));
    }
    candidates.delete(raw);
    return [...candidates];
  }

  // 6) 숫자가 포함된 짧은 상태/수식 문자열 (예: "front = 2, rear = 4", "$n + 1$")
  const numMatches = [...raw.matchAll(/-?\d+/g)];
  if (numMatches.length > 0) {
    for (let attempt = 0; attempt < 10; attempt++) {
      const m = pick(rng, numMatches);
      const n = parseInt(m[0], 10);
      const delta = pick(rng, [-2, -1, 1, 2]);
      const nextVal = n >= 0 && n + delta < 0 ? n + Math.abs(delta) : n + delta;
      if (nextVal !== n) {
        candidates.add(raw.slice(0, m.index) + String(nextVal) + raw.slice(m.index + m[0].length));
      }
    }
  }

  candidates.delete(raw);
  return [...candidates].filter(c => normalize(c) !== normalize(raw) && c.length > 0);
}

/**
 * 4지선다 생성: 정답 1개 + 현재 문제 기반 오답 3개 (타 문항에서 끌어오지 않음)
 * @param {object} problem - { answer, distractorHints? }
 * @param {Array<object>} _unusedPool - (하위 호환용, 사용하지 않음)
 * @param {function} rng - PRNG 함수
 * @returns {string[]} 길이 4의 보기 배열
 */
export function buildFourChoices(problem, _unusedPool, rng) {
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

  // 1순위: 문제 자체에 설계된 현실적인 함정 오답(distractorHints)
  const hintPool = shuffle(rng, (problem.distractorHints || []).map(String));
  // 2순위: 현재 정답의 형식(숫자/배열/코드/수식)에 맞춰 직접 변형한 오답
  const mutatedPool = shuffle(rng, mutateAnswer(answer, rng));

  // 숫자/배열/순회/자동생성 문제는 hintPool과 mutatedPool을 자연스럽게 섞어 매번 다양한 오답 제공
  // 개념/서술형 문제는 hintPool(3개)을 최우선으로 사용
  const isPureNumericOrSeq = /^-?\d+$/.test(answer) || /^\[[\d,\s-]+\]$/.test(answer);
  const orderedPool = isPureNumericOrSeq
    ? [...hintPool.slice(0, 2), ...mutatedPool, ...hintPool.slice(2)]
    : [...hintPool, ...mutatedPool];

  for (const cand of orderedPool) {
    if (chosen.length >= 3) break;
    tryAdd(cand);
  }

  // 안전망: 혹시 3개가 안 채워졌을 경우에도 현재 정답 형식에 맞게만 보충
  let step = 1;
  while (chosen.length < 3) {
    if (/^-?\d+$/.test(answer)) {
      const base = parseInt(answer, 10);
      const unit = Math.abs(base) >= 100 ? 4 : 1;
      tryAdd(String(base + step * unit));
    } else if (/^\[[\d,\s-]+\]$/.test(answer)) {
      const nums = answer.slice(1, -1).split(',').map(s => parseInt(s.trim(), 10));
      nums[step % nums.length] = nums[step % nums.length] + step;
      tryAdd('[' + nums.join(', ') + ']');
    } else {
      tryAdd(`${answer} (변형 ${step})`);
    }
    step++;
  }

  return shuffle(rng, [answer, ...chosen.slice(0, 3)]);
}
