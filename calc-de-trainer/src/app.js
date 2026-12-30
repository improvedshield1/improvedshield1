import { generateProblem } from './engine/index.js';
import { CONCEPT_GUIDES } from './data/conceptGuides.js';
import {
  loadSettings,
  saveSettings,
  loadHistory,
  loadWrongProblems,
  recordAttempt,
  removeWrongProblem,
  clearWrongProblems,
  clearAllData,
  computeStats,
} from './store/storage.js';

const CATEGORY_LABELS = {
  diff: '미분',
  int: '적분',
  ode: '미분방정식',
};

const state = {
  screen: 'home', // 'home' | 'menu' | 'quiz' | 'stats' | 'guides' | 'exited'
  category: 'diff',
  wrongMode: false,
  wrongQueue: [],
  wrongIndex: 0,
  sessionCount: 0,
  problem: null,
  flipped: false,
  wrongChoiceIndices: [],
  selectedCorrect: false,
  hasRecordedCurrent: false,
  statsTab: 'wrongs', // 'wrongs' | 'history'
  guideTab: 'diff', // 'diff' | 'int' | 'ode'
  modal: null, // null | 'hint' | 'settings'
  settings: loadSettings(),
};

const appEl = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');

function renderMathHtml(latex, displayMode = false) {
  if (window.katex) {
    try {
      return window.katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
      });
    } catch {
      // fallback
    }
  }
  return `<code>${escapeHtml(latex)}</code>`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function startCategoryQuiz(category) {
  state.screen = 'quiz';
  state.category = category;
  state.wrongMode = false;
  state.sessionCount = 0;
  loadNextProblem();
}

function startWrongReviewQuiz() {
  const wrongs = loadWrongProblems();
  if (wrongs.length === 0) return;
  state.screen = 'quiz';
  state.wrongMode = true;
  state.wrongQueue = wrongs;
  state.wrongIndex = 0;
  state.sessionCount = 0;
  loadNextProblem();
}

function loadNextProblem() {
  state.flipped = false;
  state.wrongChoiceIndices = [];
  state.selectedCorrect = false;
  state.hasRecordedCurrent = false;
  state.modal = null;

  if (state.wrongMode) {
    if (state.wrongIndex >= state.wrongQueue.length) {
      state.screen = 'menu';
      render();
      return;
    }
    const item = state.wrongQueue[state.wrongIndex];
    state.category = item.category;
    state.problem = generateProblem(item.category, {
      seed: item.seed,
      generatorId: item.generatorId,
      fixedId: item.fixedId,
    });
  } else {
    state.problem = generateProblem(state.category, {
      difficulty: state.settings.difficulty,
      sourceMode: state.settings.sourceMode,
    });
  }

  state.sessionCount += 1;
  render();
}

function handleChoiceClick(index) {
  if (!state.problem || state.flipped) return;
  const choice = state.problem.choices[index];
  if (!choice) return;

  if (choice.isCorrect) {
    state.selectedCorrect = true;
    if (!state.hasRecordedCurrent) {
      recordAttempt(state.problem, {
        selectedLatex: choice.latex,
        isCorrect: true,
      });
      state.hasRecordedCurrent = true;
    }
    // 오답 모아풀기에서 처음에 바로 맞혔으면 오답 목록에서 졸업
    if (state.wrongMode && state.wrongChoiceIndices.length === 0) {
      removeWrongProblem(state.problem.id);
    }
    state.flipped = true;
    render();
    return;
  }

  // 오답 선택
  if (!state.wrongChoiceIndices.includes(index)) {
    state.wrongChoiceIndices.push(index);
  }
  if (!state.hasRecordedCurrent) {
    recordAttempt(state.problem, {
      selectedLatex: choice.latex,
      isCorrect: false,
    });
    state.hasRecordedCurrent = true;
  }
  if (state.settings.flipOnWrong) {
    state.flipped = true;
  }
  render();
}

function handleRevealSolution() {
  if (!state.problem) return;
  if (!state.hasRecordedCurrent) {
    recordAttempt(state.problem, {
      selectedLatex: null,
      isCorrect: false,
      revealedOnly: true,
    });
    state.hasRecordedCurrent = true;
  }
  state.flipped = true;
  render();
}

function handleNextClick() {
  if (state.wrongMode) {
    state.wrongIndex += 1;
  }
  loadNextProblem();
}

function exitApp() {
  state.modal = null;
  state.screen = 'exited';
  render();
  try {
    window.close();
  } catch {
    // mobile browser blocks window.close() if not script-opened
  }
}

/* ==================== RENDERERS ==================== */

function renderHome() {
  return `
    <div class="home-screen">
      <div class="logo-badge">∫y'</div>
      <div>
        <h1 class="home-title">미적분 &amp; 미분방정식</h1>
        <p class="home-subtitle">
          초월함수 미분·적분과 미분방정식을<br />
          4지선다와 카드 플립 풀이로 연습하세요
        </p>
      </div>
      <div class="btn-stack">
        <button class="btn btn-primary" data-action="go-menu">시작</button>
        <button class="btn btn-secondary" data-action="open-settings">설정</button>
        <button class="btn btn-danger" data-action="exit-app">나가기</button>
      </div>
    </div>
  `;
}

function renderMenu() {
  const wrongsCount = loadWrongProblems().length;
  const stats = computeStats();

  return `
    <div class="top-bar">
      <button class="icon-btn" data-action="go-home">← 처음</button>
      <div class="top-bar-title">학습 모드 선택</div>
      <button class="icon-btn" data-action="open-settings">설정</button>
    </div>

    <div class="btn-stack">
      <button class="menu-card" data-action="start-quiz" data-category="diff">
        <div>
          <div class="menu-card-title">미분</div>
          <div class="menu-card-desc">초월함수 · 연쇄법칙 · 곱의 미분법</div>
        </div>
        <span class="badge">정답률 ${stats.byCategory.diff.rate}%</span>
      </button>

      <button class="menu-card" data-action="start-quiz" data-category="int">
        <div>
          <div class="menu-card-title">적분</div>
          <div class="menu-card-desc">기본 적분 · 치환 · 부분적분 · 부분분수</div>
        </div>
        <span class="badge">정답률 ${stats.byCategory.int.rate}%</span>
      </button>

      <button class="menu-card" data-action="start-quiz" data-category="ode">
        <div>
          <div class="menu-card-title">미분방정식</div>
          <div class="menu-card-desc">변수분리 · 선형1계 · 완전 · 2계 · 코시-오일러</div>
        </div>
        <span class="badge">정답률 ${stats.byCategory.ode.rate}%</span>
      </button>

      <div class="divider"></div>

      <button class="menu-card" data-action="start-wrong-quiz" ${wrongsCount === 0 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
        <div>
          <div class="menu-card-title">오답만 모아풀기</div>
          <div class="menu-card-desc">${wrongsCount > 0 ? '틀린 문제만 다시 풀어 오답을 정복하세요' : '아직 틀린 문제가 없습니다'}</div>
        </div>
        <span class="badge badge-danger">${wrongsCount}문제</span>
      </button>

      <button class="menu-card" data-action="go-stats">
        <div>
          <div class="menu-card-title">학습 현황 · 정답률</div>
          <div class="menu-card-desc">푼 문제 기록, 오답 확인, 유형별 정답률</div>
        </div>
        <span class="badge badge-success">총 ${stats.totalAttempts}문제</span>
      </button>

      <button class="menu-card" data-action="go-guides">
        <div>
          <div class="menu-card-title">유형별 풀이법 (공식집)</div>
          <div class="menu-card-desc">미분 · 적분 · 미분방정식 핵심 개념 요약</div>
        </div>
        <span class="badge">개념</span>
      </button>
    </div>
  `;
}

function renderQuiz() {
  const p = state.problem;
  if (!p) return '';

  const modeTitle = state.wrongMode
    ? `오답 복습 (${state.wrongIndex + 1}/${state.wrongQueue.length})`
    : `${CATEGORY_LABELS[state.category]} #${state.sessionCount}`;

  const choicesHtml = p.choices
    .map((c, idx) => {
      const isWrongClicked = state.wrongChoiceIndices.includes(idx);
      const isCorrectShown = state.selectedCorrect && c.isCorrect;
      const cls = isCorrectShown
        ? 'choice-btn is-correct'
        : isWrongClicked
          ? 'choice-btn is-wrong'
          : 'choice-btn';
      return `
        <button class="${cls}" data-action="pick-choice" data-index="${idx}">
          <span class="choice-num">${idx + 1}</span>
          <span class="choice-math">${renderMathHtml(c.latex, false)}</span>
        </button>
      `;
    })
    .join('');

  const stepsHtml = p.solutionSteps
    .map(
      (s, i) => `
        <div class="step-card">
          <div class="step-label">STEP ${i + 1}</div>
          <div class="step-text">${escapeHtml(s.text)}</div>
          <div class="step-math">${renderMathHtml(s.latex, true)}</div>
        </div>
      `
    )
    .join('');

  const wrongBanner =
    state.wrongChoiceIndices.length > 0 && !state.flipped
      ? `<div class="feedback-banner feedback-wrong">오답입니다! 다시 선택하거나 아래 [해설보기]를 눌러보세요.</div>`
      : '';

  const backStatusBadge = state.selectedCorrect
    ? `<span class="badge badge-success">정답입니다!</span>`
    : `<span class="badge badge-danger">해설 보기</span>`;

  const nextLabel =
    state.wrongMode && state.wrongIndex + 1 >= state.wrongQueue.length
      ? '오답 복습 완료 ✓'
      : '다음 문제 →';

  return `
    <div class="top-bar">
      <button class="icon-btn" data-action="go-menu">← 메뉴</button>
      <div class="top-bar-title">${escapeHtml(modeTitle)}</div>
      <button class="icon-btn" data-action="open-settings">설정</button>
    </div>

    <div class="flip-scene">
      <div class="flip-card ${state.flipped ? 'is-flipped' : ''}">
        <!-- 앞면: 문제 & 4지선다 -->
        <div class="card-face card-front">
          <div class="problem-meta">
            <span class="badge">${escapeHtml(p.subtypeName)}</span>
            <span class="muted">${p.isFixed ? '고정 예제' : '자동 생성'}</span>
          </div>

          <p class="problem-prompt">${escapeHtml(p.prompt)}</p>

          <div class="math-box">
            ${renderMathHtml(p.questionLatex, true)}
          </div>

          ${wrongBanner}

          <div class="choices-grid">
            ${choicesHtml}
          </div>

          <div class="action-row">
            <button class="btn btn-warning btn-sm" data-action="open-hint">💡 힌트</button>
            <button class="btn btn-secondary btn-sm" data-action="reveal-solution">📖 해설보기</button>
          </div>
        </div>

        <!-- 뒷면: 단계별 풀이 -->
        <div class="card-face card-back">
          <div class="problem-meta">
            ${backStatusBadge}
            <span class="badge">${escapeHtml(p.subtypeName)}</span>
          </div>

          <div class="math-box" style="padding:14px;">
            <div class="muted" style="margin-bottom:6px;">정답</div>
            ${renderMathHtml(p.answerLatex, true)}
          </div>

          <div class="solution-steps">
            ${stepsHtml}
          </div>

          <div class="action-row">
            <button class="btn btn-secondary btn-sm" data-action="flip-front">↩ 문제 보기</button>
            <button class="btn btn-primary btn-sm" data-action="next-problem">${nextLabel}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderStats() {
  const stats = computeStats();
  const wrongs = loadWrongProblems();
  const history = loadHistory();

  const catCards = ['diff', 'int', 'ode']
    .map((key) => {
      const c = stats.byCategory[key];
      return `
        <div>
          <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;margin-bottom:4px;">
            <span>${c.label}</span>
            <span>${c.rate}% (${c.correct}/${c.total})</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${c.rate}%"></div>
          </div>
        </div>
      `;
    })
    .join('');

  const subtypeRows =
    stats.bySubtype.length === 0
      ? `<div class="muted">아직 풀이 기록이 없습니다.</div>`
      : stats.bySubtype
          .map(
            (s) => `
          <div>
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;">
              <span>[${CATEGORY_LABELS[s.category]}] ${escapeHtml(s.subtypeName)}</span>
              <strong>${s.rate}% (${s.correct}/${s.total})</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${s.rate}%"></div>
            </div>
          </div>
        `
          )
          .join('');

  const listHtml =
    state.statsTab === 'wrongs'
      ? wrongs.length === 0
        ? `<div class="muted" style="text-align:center;padding:20px 0;">누적된 오답이 없습니다!</div>`
        : `
          <button class="btn btn-danger btn-sm" data-action="start-wrong-quiz" style="margin-bottom:10px;">
            오답 ${wrongs.length}문제만 모아서 풀기 →
          </button>
          ${wrongs
            .map(
              (w) => `
            <div class="history-item">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="badge badge-danger">${CATEGORY_LABELS[w.category]} · ${escapeHtml(w.subtypeName)}</span>
              </div>
              <div style="overflow-x:auto;padding:4px 0;">${renderMathHtml(w.questionLatex, false)}</div>
              <div class="muted">
                내 선택: ${w.selectedLatex ? renderMathHtml(w.selectedLatex, false) : '해설 바로 보기'}
              </div>
              <div style="color:#6ee7b7;font-size:13px;">
                정답: ${renderMathHtml(w.answerLatex, false)}
              </div>
            </div>
          `
            )
            .join('')}
        `
      : history.length === 0
        ? `<div class="muted" style="text-align:center;padding:20px 0;">아직 푼 문제가 없습니다.</div>`
        : history
            .slice(0, 40)
            .map(
              (h) => `
          <div class="history-item">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge ${h.isCorrect ? 'badge-success' : 'badge-danger'}">
                ${h.isCorrect ? '정답' : '오답'} · ${CATEGORY_LABELS[h.category]} · ${escapeHtml(h.subtypeName)}
              </span>
            </div>
            <div style="overflow-x:auto;padding:4px 0;">${renderMathHtml(h.questionLatex, false)}</div>
            <div class="muted">정답: ${renderMathHtml(h.answerLatex, false)}</div>
          </div>
        `
            )
            .join('');

  return `
    <div class="top-bar">
      <button class="icon-btn" data-action="go-menu">← 메뉴</button>
      <div class="top-bar-title">학습 현황 · 정답률</div>
      <button class="icon-btn" data-action="open-settings">설정</button>
    </div>

    <div class="section-card">
      <div style="display:flex;justify-content:space-between;align-items:baseline;">
        <strong>전체 정답률</strong>
        <span style="font-size:22px;font-weight:800;color:#6ee7b7;">${stats.overallRate}%</span>
      </div>
      <div class="muted">총 ${stats.totalAttempts}문제 중 ${stats.totalCorrect}문제 정답</div>
      <div class="divider"></div>
      ${catCards}
    </div>

    <div class="section-card">
      <strong>세부 유형별 정답률 (취약 유형 순)</strong>
      ${subtypeRows}
    </div>

    <div class="tabs tabs-2">
      <button class="tab-btn ${state.statsTab === 'wrongs' ? 'active' : ''}" data-action="stats-tab" data-tab="wrongs">
        오답 목록 (${wrongs.length})
      </button>
      <button class="tab-btn ${state.statsTab === 'history' ? 'active' : ''}" data-action="stats-tab" data-tab="history">
        전체 풀이 기록 (${history.length})
      </button>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;">
      ${listHtml}
    </div>
  `;
}

function renderGuides() {
  const guide = CONCEPT_GUIDES[state.guideTab];
  const itemsHtml = guide.items
    .map(
      (item) => `
      <div class="section-card">
        <strong>${escapeHtml(item.name)}</strong>
        <div class="math-box" style="padding:12px;font-size:15px;">
          ${renderMathHtml(item.formula, true)}
        </div>
        <ol style="margin:0;padding-left:18px;font-size:13px;color:var(--text-muted);line-height:1.6;">
          ${item.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join('')}
        </ol>
      </div>
    `
    )
    .join('');

  return `
    <div class="top-bar">
      <button class="icon-btn" data-action="go-menu">← 메뉴</button>
      <div class="top-bar-title">유형별 풀이법</div>
      <button class="icon-btn" data-action="open-settings">설정</button>
    </div>

    <div class="tabs">
      <button class="tab-btn ${state.guideTab === 'diff' ? 'active' : ''}" data-action="guide-tab" data-tab="diff">미분</button>
      <button class="tab-btn ${state.guideTab === 'int' ? 'active' : ''}" data-action="guide-tab" data-tab="int">적분</button>
      <button class="tab-btn ${state.guideTab === 'ode' ? 'active' : ''}" data-action="guide-tab" data-tab="ode">미분방정식</button>
    </div>

    ${itemsHtml}
  `;
}

function renderExited() {
  return `
    <div class="home-screen">
      <div class="logo-badge" style="opacity:0.6;">✓</div>
      <div>
        <h1 class="home-title">앱이 종료되었습니다</h1>
        <p class="home-subtitle">
          학습 기록과 오답 노트는 기기에 안전하게 저장되었습니다.<br />
          브라우저 탭을 닫거나 아래 버튼으로 다시 열 수 있습니다.
        </p>
      </div>
      <div class="btn-stack">
        <button class="btn btn-primary" data-action="go-home">다시 시작하기</button>
      </div>
    </div>
  `;
}

function renderModal() {
  if (!state.modal) {
    modalRoot.innerHTML = '';
    return;
  }

  if (state.modal === 'hint' && state.problem) {
    const h = state.problem.hint;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 class="modal-title">💡 힌트 (관련 개념)</h2>
            <button class="icon-btn" data-action="close-modal">닫기</button>
          </div>
          <span class="badge">${escapeHtml(h.conceptTitle)}</span>
          <div class="math-box" style="padding:14px;">
            ${renderMathHtml(h.formulaLatex, true)}
          </div>
          <p style="margin:0;font-size:14px;line-height:1.6;color:var(--text);">
            ${escapeHtml(h.strategy)}
          </p>
          <button class="btn btn-primary btn-sm" data-action="close-modal">확인</button>
        </div>
      </div>
    `;
    return;
  }

  if (state.modal === 'settings') {
    const s = state.settings;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 class="modal-title">⚙ 설정</h2>
            <button class="icon-btn" data-action="close-modal">닫기</button>
          </div>

          <div class="setting-row">
            <div class="setting-label">난이도</div>
            <div class="segmented">
              <button class="seg-btn ${s.difficulty === 1 ? 'active' : ''}" data-action="set-difficulty" data-val="1">입문</button>
              <button class="seg-btn ${s.difficulty === 2 ? 'active' : ''}" data-action="set-difficulty" data-val="2">표준</button>
              <button class="seg-btn ${s.difficulty === 3 ? 'active' : ''}" data-action="set-difficulty" data-val="3">전체</button>
            </div>
          </div>

          <div class="setting-row">
            <div class="setting-label">문제 출처</div>
            <div class="segmented">
              <button class="seg-btn ${s.sourceMode === 'mixed' ? 'active' : ''}" data-action="set-source" data-val="mixed">혼합</button>
              <button class="seg-btn ${s.sourceMode === 'generated' ? 'active' : ''}" data-action="set-source" data-val="generated">자동생성</button>
              <button class="seg-btn ${s.sourceMode === 'fixed' ? 'active' : ''}" data-action="set-source" data-val="fixed">고정예제</button>
            </div>
          </div>

          <div class="setting-row">
            <div class="setting-label">오답 선택 시 동작</div>
            <div class="segmented" style="grid-template-columns:1fr 1fr;">
              <button class="seg-btn ${!s.flipOnWrong ? 'active' : ''}" data-action="set-flip-wrong" data-val="false">다시 고르기</button>
              <button class="seg-btn ${s.flipOnWrong ? 'active' : ''}" data-action="set-flip-wrong" data-val="true">바로 풀이 보기</button>
            </div>
          </div>

          <div class="divider"></div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button class="btn btn-secondary btn-sm" data-action="clear-wrongs">오답 비우기</button>
            <button class="btn btn-secondary btn-sm" data-action="clear-all">전체 초기화</button>
          </div>

          <button class="btn btn-danger" data-action="exit-app">⏻ 끄기 (앱 종료)</button>
        </div>
      </div>
    `;
  }
}

function render() {
  if (state.screen === 'home') appEl.innerHTML = renderHome();
  else if (state.screen === 'menu') appEl.innerHTML = renderMenu();
  else if (state.screen === 'quiz') appEl.innerHTML = renderQuiz();
  else if (state.screen === 'stats') appEl.innerHTML = renderStats();
  else if (state.screen === 'guides') appEl.innerHTML = renderGuides();
  else if (state.screen === 'exited') appEl.innerHTML = renderExited();

  renderModal();
}

/* ==================== EVENT DELEGATION ==================== */

document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const action = target.dataset.action;

  if (action === 'close-modal-backdrop' && e.target !== target) return;

  switch (action) {
    case 'go-home':
      state.screen = 'home';
      state.modal = null;
      render();
      break;
    case 'go-menu':
      state.screen = 'menu';
      state.modal = null;
      render();
      break;
    case 'go-stats':
      state.screen = 'stats';
      state.modal = null;
      render();
      break;
    case 'go-guides':
      state.screen = 'guides';
      state.modal = null;
      render();
      break;
    case 'start-quiz':
      startCategoryQuiz(target.dataset.category);
      break;
    case 'start-wrong-quiz':
      startWrongReviewQuiz();
      break;
    case 'pick-choice':
      handleChoiceClick(Number(target.dataset.index));
      break;
    case 'open-hint':
      state.modal = 'hint';
      renderModal();
      break;
    case 'reveal-solution':
      handleRevealSolution();
      break;
    case 'flip-front':
      state.flipped = false;
      render();
      break;
    case 'next-problem':
      handleNextClick();
      break;
    case 'open-settings':
      state.modal = 'settings';
      renderModal();
      break;
    case 'close-modal':
    case 'close-modal-backdrop':
      state.modal = null;
      renderModal();
      break;
    case 'set-difficulty':
      state.settings = saveSettings({ difficulty: Number(target.dataset.val) });
      renderModal();
      break;
    case 'set-source':
      state.settings = saveSettings({ sourceMode: target.dataset.val });
      renderModal();
      break;
    case 'set-flip-wrong':
      state.settings = saveSettings({ flipOnWrong: target.dataset.val === 'true' });
      renderModal();
      break;
    case 'clear-wrongs':
      clearWrongProblems();
      render();
      break;
    case 'clear-all':
      clearAllData();
      render();
      break;
    case 'stats-tab':
      state.statsTab = target.dataset.tab;
      render();
      break;
    case 'guide-tab':
      state.guideTab = target.dataset.tab;
      render();
      break;
    case 'exit-app':
      exitApp();
      break;
  }
});

// PWA Service Worker 등록
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// KaTeX 로드 완료 후 재렌더링 (defer 스크립트 대응)
window.addEventListener('load', () => {
  render();
});

render();
