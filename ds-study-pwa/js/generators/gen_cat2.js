// 카테고리 2 (스택·큐·연결리스트) 시드 기반 문제 & 단계별 풀이 자동 생성기

import { createRng, randInt, pick } from '../prng.js';

// 1) 원형 큐 상태 추적 (front, rear, 원소 수)
function genCircularQueue(seed) {
  const rng = createRng(seed);
  const M = pick(rng, [5, 6, 7, 8]);
  let front = 0;
  let rear = 0;
  const ops = [];
  const trace = ['초기 상태: `front = 0, rear = 0` (공백)'];

  const totalOps = randInt(rng, 4, 6);
  let count = 0;
  for (let step = 1; step <= totalOps; step++) {
    const canAdd = count < M - 1;
    const canDel = count > 0;
    let isAdd;
    if (!canDel) isAdd = true;
    else if (!canAdd) isAdd = false;
    else isAdd = rng() < 0.65;

    if (isAdd) {
      const val = String.fromCharCode(65 + step - 1);
      rear = (rear + 1) % M;
      count++;
      ops.push(`AddQ(${val})`);
      trace.push(`${step}. \`AddQ(${val})\`: \`rear = (${(rear - 1 + M) % M} + 1) % ${M} = ${rear}\` (front=${front}, 원소 ${count}개)`);
    } else {
      front = (front + 1) % M;
      count--;
      ops.push('DeleteQ()');
      trace.push(`${step}. \`DeleteQ()\`: \`front = (${(front - 1 + M) % M} + 1) % ${M} = ${front}\` (rear=${rear}, 원소 ${count}개)`);
    }
  }

  const askCount = rng() < 0.4;
  if (askCount) {
    return {
      id: `g2_cq_cnt_${seed}`,
      category: 'cat2',
      subtype: 'stack_queue',
      source: 'generated',
      seed,
      question: `배열 크기 $M = ${M}$인 원형 큐(\`front = 0, rear = 0\` 시작)에서 다음 연산을 순서대로 수행한 뒤, 큐에 **남아 있는 원소의 개수**는?\n\`${ops.join(' → ')}\``,
      answer: String(count),
      hint: '삽입 시 `rear = (rear + 1) % M`, 삭제 시 `front = (front + 1) % M`, 현재 원소 수는 `(rear - front + M) % M`입니다.',
      steps: [
        ...trace,
        `원소 개수 공식: \`(rear - front + M) % M\` = \`(${rear} - ${front} + ${M}) % ${M}\` = **${count}**`
      ],
      distractorHints: [String(count + 1), String(Math.max(0, count - 1)), String(rear)]
    };
  }

  const ansStr = `front = ${front}, rear = ${rear}`;
  return {
    id: `g2_cq_pos_${seed}`,
    category: 'cat2',
    subtype: 'stack_queue',
    source: 'generated',
    seed,
    question: `배열 크기 $M = ${M}$인 원형 큐(\`front = 0, rear = 0\` 시작)에서 다음 연산을 순서대로 수행한 뒤의 **\`front\`와 \`rear\` 값**은?\n\`${ops.join(' → ')}\``,
    answer: ansStr,
    hint: '삽입할 때마다 `rear = (rear + 1) % M`, 삭제할 때마다 `front = (front + 1) % M`으로 갱신합니다.',
    steps: [
      ...trace,
      `최종 상태: **\`front = ${front}, rear = ${rear}\`**`
    ],
    distractorHints: [
      `front = ${(front + 1) % M}, rear = ${rear}`,
      `front = ${front}, rear = ${(rear + 1) % M}`,
      `front = ${rear}, rear = ${front}`
    ]
  };
}

// 2) 후위 표기식 계산 (스택 시뮬레이션)
function genPostfixEval(seed) {
  const rng = createRng(seed);
  // 역설계로 정수 나눗셈까지 깔끔하게 떨어지는 후위표기식 생성
  const templates = [
    () => {
      const b = randInt(rng, 2, 4);
      const q = randInt(rng, 2, 4);
      const a = b * q; // a / b = q (정수, 한 자리 보장 필요)
      if (a > 9) return null;
      const c = randInt(rng, 1, 5);
      const d = randInt(rng, 2, 5);
      const e = randInt(rng, 2, 4);
      const op1 = pick(rng, ['+', '-']);
      const op2 = pick(rng, ['+', '-']);
      return `${a} ${b} / ${c} ${op1} ${d} ${e} * ${op2}`;
    },
    () => {
      const a = randInt(rng, 3, 9);
      const b = randInt(rng, 1, 6);
      const c = randInt(rng, 2, 5);
      const d = randInt(rng, 1, 7);
      const op1 = pick(rng, ['+', '-']);
      const op2 = pick(rng, ['+', '-']);
      return `${a} ${b} ${op1} ${c} * ${d} ${op2}`;
    },
    () => {
      const a = randInt(rng, 2, 8);
      const b = randInt(rng, 2, 5);
      const c = randInt(rng, 1, 6);
      const d = randInt(rng, 1, 5);
      const op1 = pick(rng, ['+', '-']);
      return `${a} ${b} ${c} * + ${d} ${op1}`;
    }
  ];

  let expr = null;
  for (let i = 0; i < 10 && !expr; i++) {
    expr = pick(rng, templates)();
  }
  if (!expr) expr = '6 2 / 3 - 4 2 * +';

  const tokens = expr.split(' ');
  const stack = [];
  const steps = [];

  for (const tok of tokens) {
    if (/^\d+$/.test(tok)) {
      stack.push(parseInt(tok, 10));
      steps.push(`토큰 \`${tok}\` (피연산자): push → 스택 \`[${stack.join(', ')}]\``);
    } else {
      const op2 = stack.pop();
      const op1 = stack.pop();
      let res = 0;
      if (tok === '+') res = op1 + op2;
      else if (tok === '-') res = op1 - op2;
      else if (tok === '*') res = op1 * op2;
      else if (tok === '/') res = Math.trunc(op1 / op2);
      stack.push(res);
      steps.push(`토큰 \`${tok}\`: \`op2=${op2}, op1=${op1}\` pop → \`${op1} ${tok} ${op2} = ${res}\` push → 스택 \`[${stack.join(', ')}]\``);
    }
  }
  const finalAns = stack[0];
  steps.push(`수식 종료: 최종 결과는 **${finalAns}**입니다.`);

  return {
    id: `g2_pfeval_${seed}`,
    category: 'cat2',
    subtype: 'postfix_eval',
    source: 'generated',
    seed,
    question: `후위 표기식 \`${expr}\`을 스택을 이용해 계산한 최종 결과는?`,
    answer: String(finalAns),
    hint: '피연산자는 push하고, 연산자를 만나면 먼저 꺼낸 값이 `op2`, 나중에 꺼낸 값이 `op1`이 되어 `op1 (연산자) op2`를 계산합니다.',
    steps,
    distractorHints: [String(finalAns + 2), String(finalAns - 2), String(-finalAns)]
  };
}

// 3) 중위 → 후위 표기식 변환 (ISP/ICP 시뮬레이션)
const ISP = { '(': 0, '+': 12, '-': 12, '*': 13, '/': 13, eos: 0 };
const ICP = { '(': 20, '+': 12, '-': 12, '*': 13, '/': 13, eos: 0 };

function infixToPostfixTrace(infix) {
  const stack = ['eos'];
  const out = [];
  const steps = [];
  const tokens = infix.replace(/\s+/g, '').split('');

  for (const ch of tokens) {
    if (/[a-zA-Z0-9]/.test(ch)) {
      out.push(ch);
      steps.push(`\`${ch}\` (피연산자): 즉시 출력 → 출력: \`${out.join('')}\``);
    } else if (ch === ')') {
      const popped = [];
      while (stack[stack.length - 1] !== '(') {
        const topOp = stack.pop();
        out.push(topOp);
        popped.push(topOp);
      }
      stack.pop(); // discard '('
      steps.push(`\`)\`: \`(\`까지 pop(${popped.join(', ') || '없음'}) 후 \`(\` 제거 → 출력: \`${out.join('')}\`, 스택: \`[${stack.slice(1).join(' ')}]\``);
    } else {
      const popped = [];
      while (ISP[stack[stack.length - 1]] >= ICP[ch]) {
        const topOp = stack.pop();
        out.push(topOp);
        popped.push(topOp);
      }
      stack.push(ch);
      const popMsg = popped.length ? `isp>=icp로 \`${popped.join('')}\` pop 후 ` : '';
      steps.push(`\`${ch}\` (icp=${ICP[ch]}): ${popMsg}push → 출력: \`${out.join('')}\`, 스택: \`[${stack.slice(1).join(' ')}]\``);
    }
  }
  const rest = [];
  while (stack[stack.length - 1] !== 'eos') {
    const topOp = stack.pop();
    out.push(topOp);
    rest.push(topOp);
  }
  if (rest.length) {
    steps.push(`수식 끝(eos): 남은 스택 \`${rest.join('')}\` 모두 pop → 최종: **\`${out.join('')}\`**`);
  }
  return { postfix: out.join(''), steps };
}

function genInfixToPostfix(seed) {
  const rng = createRng(seed);
  const opsHigh = ['*', '/'];
  const opsLow = ['+', '-'];
  const op1 = pick(rng, opsLow);
  const op2 = pick(rng, opsHigh);
  const op3 = pick(rng, opsLow);
  const op4 = pick(rng, opsHigh);

  const templates = [
    `A ${op1} B ${op2} C ${op3} D`,
    `(A ${op1} B) ${op2} (C ${op3} D)`,
    `A ${op2} (B ${op1} C) ${op3} D`,
    `A ${op1} (B ${op2} C ${op3} D)`,
    `(A ${op1} B ${op2} C) ${op4} D`
  ];
  const infix = pick(rng, templates);
  const { postfix, steps } = infixToPostfixTrace(infix);

  return {
    id: `g2_in2post_${seed}`,
    category: 'cat2',
    subtype: 'infix_postfix',
    source: 'generated',
    seed,
    question: `중위 표기식 \`${infix}\`을 후위 표기식(Postfix)으로 올바르게 변환한 것은?`,
    answer: postfix,
    hint: '피연산자는 바로 출력하고, 연산자는 스택 top의 `isp >= icp`인 동안 pop한 뒤 push합니다. `)`가 나오면 `(`까지 pop합니다.',
    steps,
    distractorHints: []
  };
}

// 4) 스택 push/pop 출력 순서 시뮬레이션
function genStackSequence(seed) {
  const rng = createRng(seed);
  const stack = [];
  const popped = [];
  const ops = [];
  const steps = [];
  let nextVal = 1;

  for (let i = 0; i < 6; i++) {
    const mustPush = stack.length === 0;
    const doPush = mustPush || (nextVal <= 5 && rng() < 0.62);
    if (doPush) {
      stack.push(nextVal);
      ops.push(`push(${nextVal})`);
      steps.push(`\`push(${nextVal})\` → 스택 \`[${stack.join(', ')}]\``);
      nextVal++;
    } else {
      const v = stack.pop();
      popped.push(v);
      ops.push('pop()');
      steps.push(`\`pop()\` → **${v}** 반환, 스택 \`[${stack.join(', ')}]\``);
    }
  }
  // 최소 1번 더 pop해서 출력 시퀀스 확보
  if (popped.length < 2 && stack.length > 0) {
    const v = stack.pop();
    popped.push(v);
    ops.push('pop()');
    steps.push(`\`pop()\` → **${v}** 반환, 스택 \`[${stack.join(', ')}]\``);
  }
  const ansStr = popped.join(' ');
  steps.push(`pop으로 반환된 순서: **${ansStr}**`);

  return {
    id: `g2_stack_${seed}`,
    category: 'cat2',
    subtype: 'stack_queue',
    source: 'generated',
    seed,
    question: `빈 스택에서 다음 연산을 순서대로 수행할 때, \`pop()\`으로 반환되는 원소들의 순서는?\n\`${ops.join(' → ')}\``,
    answer: ansStr,
    hint: '스택은 후입선출(LIFO) 구조이므로 가장 최근에 push된 원소가 먼저 pop됩니다.',
    steps,
    distractorHints: []
  };
}

export const CAT2_GENERATORS = [
  genCircularQueue,
  genPostfixEval,
  genInfixToPostfix,
  genStackSequence
];
