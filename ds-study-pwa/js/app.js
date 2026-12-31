// 자료구조 오프라인 모바일 학습 PWA 메인 앱 컨트롤러

import { CATEGORIES, CATEGORY_MAP, SUBTYPE_MAP, SUBTYPE_HINTS } from './config.js';
import {
  loadState,
  recordAttempt,
  toggleSavedProblem,
  isProblemSaved,
  getWrongList,
  getSavedList,
  updateSettings,
  resetLearningData
} from './storage.js';
import { getNextProblem, getNextCodeBlankProblem, attachChoices } from './engine.js';
import { formatRichText, renderMathIn, markdownToHtml } from './render.js';

// 앱 전역 상태
const state = loadState();
let currentScreen = 'screen-start';
let previousScreenBeforeSettings = 'screen-start';
let previousScreenBeforeDocs = 'screen-mode';
let statsTab = 'wrong'; // 'wrong' | 'history'

// 퀴즈 세션 상태
let quizSession = {
  mode: 'category',       // 'category' | 'wrong' | 'saved'
  categoryId: null,
  queue: [],              // wrong / saved 모드용 문제 큐
  queueIndex: 0,
  solvedInSession: 0,
  correctInSession: 0,
  recentIds: [],
  currentProblem: null,
  answered: false,
  selectedChoice: null
};

// docs/*.md 캐시
const docCache = {};

// DOM 참조 헬퍼
const $ = (id) => document.getElementById(id);

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add('hidden'), 2200);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.settings.theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', state.settings.theme === 'dark' ? '#0f172a' : '#f1f5f9');
  }
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  const target = $(screenId);
  if (target) target.classList.add('active');
  currentScreen = screenId;
  window.scrollTo(0, 0);
}

function pct(correct, total) {
  if (!total) return 0;
  return Math.round((correct / total) * 100);
}

// ==========================================
// 1. 시작 화면 & 모드 선택 화면 렌더링
// ==========================================
function renderStartScreen() {
  $('start-total-solved').textContent = String(state.stats.total);
  $('start-accuracy').textContent = `${pct(state.stats.correct, state.stats.total)}%`;
  $('start-wrong-cnt').textContent = String(getWrongList(state).length);
}

function renderModeScreen() {
  const listEl = $('category-list');
  listEl.innerHTML = '';

  for (const cat of CATEGORIES) {
    const stat = state.stats.byCategory[cat.id] || { total: 0, correct: 0 };
    const accText = stat.total > 0
      ? `정답률 ${pct(stat.correct, stat.total)}% (${stat.correct}/${stat.total})`
      : '아직 풀이 기록 없음';

    const btn = document.createElement('button');
    btn.className = 'cat-card';
    btn.type = 'button';
    btn.innerHTML = `
      <div class="cat-icon">${cat.icon}</div>
      <div class="cat-info">
        <div class="cat-title-row">
          <span class="cat-name">${cat.name}</span>
          <span class="cat-chap">${cat.shortName}</span>
        </div>
        <div class="cat-sub">${cat.subtitle}</div>
        <div class="cat-acc">${accText}</div>
      </div>
      <span aria-hidden="true">›</span>
    `;
    btn.addEventListener('click', () => startCategoryQuiz(cat.id));
    listEl.appendChild(btn);
  }

  $('badge-saved').textContent = String(getSavedList(state).length);
  $('badge-wrong').textContent = String(getWrongList(state).length);
  $('mode-acc-sub').textContent = `${pct(state.stats.correct, state.stats.total)}%`;
}

// ==========================================
// 2. 문제 풀이 화면 (3D 카드 플립)
// ==========================================
function startCategoryQuiz(categoryId) {
  quizSession = {
    mode: 'category',
    categoryId,
    queue: [],
    queueIndex: 0,
    solvedInSession: 0,
    correctInSession: 0,
    recentIds: [],
    currentProblem: null,
    answered: false,
    selectedChoice: null
  };
  $('quiz-header-title').textContent = CATEGORY_MAP[categoryId]?.name || '문제 풀이';
  showScreen('screen-quiz');
  loadNextQuizProblem();
}

function startWrongReviewQuiz() {
  const wrongItems = getWrongList(state);
  if (wrongItems.length === 0) {
    showToast('오답 노트가 비어 있습니다! 먼저 문제를 풀어보세요.');
    return;
  }
  quizSession = {
    mode: 'wrong',
    categoryId: null,
    queue: wrongItems.map((item) => attachChoices(item.problem)),
    queueIndex: 0,
    solvedInSession: 0,
    correctInSession: 0,
    recentIds: [],
    currentProblem: null,
    answered: false,
    selectedChoice: null
  };
  $('quiz-header-title').textContent = '🎯 오답만 모아풀기';
  showScreen('screen-quiz');
  loadNextQuizProblem();
}

function startSavedReviewQuiz() {
  const savedItems = getSavedList(state);
  if (savedItems.length === 0) {
    showToast('저장한 문제가 없습니다. 풀이 화면에서 ☆ 저장을 눌러보세요.');
    return;
  }
  quizSession = {
    mode: 'saved',
    categoryId: null,
    queue: savedItems.map((item) => attachChoices(item.problem)),
    queueIndex: 0,
    solvedInSession: 0,
    correctInSession: 0,
    recentIds: [],
    currentProblem: null,
    answered: false,
    selectedChoice: null
  };
  $('quiz-header-title').textContent = '★ 저장한 문제 풀기';
  showScreen('screen-quiz');
  loadNextQuizProblem();
}

function startCodeBlankQuiz() {
  quizSession = {
    mode: 'code_blank',
    categoryId: null,
    queue: [],
    queueIndex: 0,
    solvedInSession: 0,
    correctInSession: 0,
    recentIds: [],
    currentProblem: null,
    answered: false,
    selectedChoice: null
  };
  $('quiz-header-title').textContent = '💻 코드 빈칸 채우기';
  showScreen('screen-quiz');
  loadNextQuizProblem();
}

function loadNextQuizProblem() {
  let problem = null;

  if (quizSession.mode === 'category' || quizSession.mode === 'code_blank') {
    problem = quizSession.mode === 'code_blank'
      ? getNextCodeBlankProblem(state.settings.mixMode, quizSession.recentIds)
      : getNextProblem(quizSession.categoryId, state.settings.mixMode, quizSession.recentIds);
    quizSession.recentIds.push(problem.id);
    if (quizSession.recentIds.length > 10) quizSession.recentIds.shift();
    $('quiz-progress-text').textContent = `문제 #${quizSession.solvedInSession + 1}`;
  } else {
    if (quizSession.queueIndex >= quizSession.queue.length) {
      const doneMsg = quizSession.mode === 'wrong'
        ? '오답 복습 세션을 모두 완료했습니다!'
        : '저장한 문제 풀이를 모두 완료했습니다!';
      showToast(doneMsg);
      renderModeScreen();
      showScreen('screen-mode');
      return;
    }
    problem = quizSession.queue[quizSession.queueIndex];
    $('quiz-progress-text').textContent = `${quizSession.queueIndex + 1} / ${quizSession.queue.length}`;
  }

  quizSession.currentProblem = problem;
  quizSession.answered = false;
  quizSession.selectedChoice = null;

  // 카드 앞면으로 복귀
  $('flip-card').classList.remove('is-flipped');
  $('quiz-hint-drawer').classList.add('hidden');

  renderQuizCard(problem);
}

function updateStarButtons(problemId) {
  const saved = isProblemSaved(state, problemId);
  const label = saved ? '★ 저장됨' : '☆ 저장';
  ['btn-star-toggle', 'btn-star-toggle-back'].forEach((id) => {
    const btn = $(id);
    btn.textContent = label;
    btn.classList.toggle('is-saved', saved);
  });
}

function renderQuizCard(problem) {
  const subMeta = SUBTYPE_MAP[problem.subtype];
  $('quiz-subtype-badge').textContent = subMeta ? subMeta.name : problem.subtype;
  $('quiz-source-badge').textContent = problem.source === 'generated' ? '⚡ 자동생성' : '📌 핵심예제';
  updateStarButtons(problem.id);

  // 문제 본문
  const qEl = $('quiz-question');
  qEl.innerHTML = formatRichText(problem.question);

  // 4지선다 보기
  const choicesEl = $('quiz-choices');
  choicesEl.innerHTML = '';
  const labels = ['①', '②', '③', '④'];

  problem.choices.forEach((choice, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-btn';
    btn.innerHTML = `
      <span class="choice-num">${labels[idx] || idx + 1}</span>
      <span class="choice-text">${formatRichText(choice)}</span>
    `;
    btn.addEventListener('click', () => handleSelectChoice(choice, btn));
    choicesEl.appendChild(btn);
  });

  // 힌트 & docs 공식 요약 준비
  $('quiz-hint-text').innerHTML = formatRichText(problem.hint || '핵심 공식을 적용해 단계별로 계산해 보세요.');
  const formulaNote = SUBTYPE_HINTS[problem.subtype] || '';
  $('quiz-hint-formula').innerHTML = formulaNote
    ? `<strong>공식집 요약:</strong> ${formatRichText(formulaNote)}`
    : '';

  renderMathIn($('card-front'));
}

function handleSelectChoice(choice, clickedBtn) {
  if (quizSession.answered) return;
  const problem = quizSession.currentProblem;
  const isCorrect = String(choice).trim() === String(problem.answer).trim();

  quizSession.answered = true;
  quizSession.selectedChoice = choice;
  quizSession.solvedInSession += 1;
  if (isCorrect) quizSession.correctInSession += 1;

  // 앞면 보기 색상 피드백
  const buttons = $('quiz-choices').querySelectorAll('.choice-btn');
  buttons.forEach((btn, idx) => {
    const val = problem.choices[idx];
    if (String(val).trim() === String(problem.answer).trim()) {
      btn.classList.add('is-correct');
    } else if (btn === clickedBtn && !isCorrect) {
      btn.classList.add('is-wrong');
    }
  });

  // 학습 기록 저장 (오답 모드에서 맞히면 오답 목록에서 자동 해제)
  const wasWrong = Boolean(state.wrongMap[problem.id]);
  recordAttempt(state, problem, choice, isCorrect, quizSession.mode === 'wrong');
  if (isCorrect && wasWrong) {
    showToast('정답! 오답 노트에서 해제되었습니다 🎉');
  }

  // 뒷면 해설 렌더링 후 3D 플립
  renderCardBack(problem, choice, isCorrect, false);
  setTimeout(() => {
    $('flip-card').classList.add('is-flipped');
  }, 220);
}

function handleRevealSolution() {
  const problem = quizSession.currentProblem;
  if (!problem) return;
  renderCardBack(problem, quizSession.selectedChoice, null, !quizSession.answered);
  $('flip-card').classList.add('is-flipped');
}

function renderCardBack(problem, selectedChoice, isCorrect, isRevealOnly) {
  const badge = $('quiz-result-badge');
  badge.className = 'result-badge';
  if (isRevealOnly) {
    badge.classList.add('reveal');
    badge.textContent = '📖 해설 보기';
  } else if (isCorrect) {
    badge.classList.add('correct');
    badge.textContent = '✅ 정답입니다!';
  } else {
    badge.classList.add('wrong');
    badge.textContent = '❌ 오답입니다';
  }

  const compareEl = $('quiz-answer-compare');
  if (selectedChoice !== null) {
    compareEl.innerHTML = `
      <div class="ans-row">
        <span class="ans-label">내 선택</span>
        <span class="${isCorrect ? 'ans-val-correct' : 'ans-val-wrong'}">${formatRichText(selectedChoice)}</span>
      </div>
      <div class="ans-row">
        <span class="ans-label">정답</span>
        <span class="ans-val-correct">${formatRichText(problem.answer)}</span>
      </div>
    `;
  } else {
    compareEl.innerHTML = `
      <div class="ans-row">
        <span class="ans-label">정답</span>
        <span class="ans-val-correct">${formatRichText(problem.answer)}</span>
      </div>
    `;
  }

  const stepsEl = $('quiz-steps-list');
  stepsEl.innerHTML = (problem.steps || [])
    .map((step) => `<li>${formatRichText(step)}</li>`)
    .join('');

  updateStarButtons(problem.id);
  renderMathIn($('card-back'));
}

// ==========================================
// 3. 저장한 문제 화면
// ==========================================
function renderSavedScreen() {
  const list = getSavedList(state);
  const container = $('saved-list');
  container.innerHTML = '';

  $('btn-play-saved').disabled = list.length === 0;

  if (list.length === 0) {
    container.innerHTML = '<div class="empty-state">아직 저장한 문제가 없습니다.<br>문제를 풀면서 오른쪽 위 <strong>☆ 저장</strong>을 눌러 북마크해 보세요.</div>';
    return;
  }

  for (const item of list) {
    const p = item.problem;
    const subMeta = SUBTYPE_MAP[p.subtype];
    const card = document.createElement('div');
    card.className = 'saved-item';
    card.innerHTML = `
      <div class="saved-item-head">
        <span class="pill pill-subtype">${subMeta ? subMeta.name : p.subtype}</span>
        <button type="button" class="star-btn is-saved">★ 해제</button>
      </div>
      <div class="saved-item-q">${formatRichText(p.question)}</div>
      <div class="saved-item-actions">
        <button type="button" class="btn btn-secondary btn-toggle-sol" style="flex:1;padding:9px 12px;font-size:0.86rem;">
          📖 정답 · 풀이 펼치기
        </button>
      </div>
      <div class="saved-solution hidden">
        <div><strong>정답:</strong> <span class="ans-val-correct">${formatRichText(p.answer)}</span></div>
        <ol class="steps-list">
          ${(p.steps || []).map((s) => `<li>${formatRichText(s)}</li>`).join('')}
        </ol>
      </div>
    `;

    card.querySelector('.star-btn').addEventListener('click', () => {
      toggleSavedProblem(state, p);
      showToast('저장에서 해제했습니다.');
      renderSavedScreen();
    });

    const toggleBtn = card.querySelector('.btn-toggle-sol');
    const solEl = card.querySelector('.saved-solution');
    toggleBtn.addEventListener('click', () => {
      const opening = solEl.classList.toggle('hidden') === false;
      toggleBtn.textContent = opening ? '▲ 정답 · 풀이 접기' : '📖 정답 · 풀이 펼치기';
      if (opening) renderMathIn(solEl);
    });

    container.appendChild(card);
  }
  renderMathIn(container);
}

// ==========================================
// 4. 학습 현황 · 정답률 화면
// ==========================================
function renderStatsScreen() {
  const { total, correct, byCategory, bySubtype } = state.stats;
  const wrongList = getWrongList(state);
  const savedList = getSavedList(state);

  $('stats-summary').innerHTML = `
    <div class="stat-box">
      <span class="stat-box-val">${pct(correct, total)}%</span>
      <span class="stat-box-label">전체 정답률 (${correct}/${total})</span>
    </div>
    <div class="stat-box">
      <span class="stat-box-val">${total}</span>
      <span class="stat-box-label">누적 풀이 문제</span>
    </div>
    <div class="stat-box">
      <span class="stat-box-val" style="color:var(--danger);">${wrongList.length}</span>
      <span class="stat-box-label">현재 오답 노트</span>
    </div>
    <div class="stat-box">
      <span class="stat-box-val" style="color:var(--warning);">${savedList.length}</span>
      <span class="stat-box-label">★ 저장한 문제</span>
    </div>
  `;

  // 대분류별 정답률
  $('stats-by-category').innerHTML = CATEGORIES.map((cat) => {
    const s = byCategory[cat.id] || { total: 0, correct: 0 };
    const rate = pct(s.correct, s.total);
    return `
      <div class="bar-row">
        <div class="bar-row-head">
          <span>${cat.icon} ${cat.name}</span>
          <strong>${rate}% (${s.correct}/${s.total})</strong>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${rate}%"></div></div>
      </div>
    `;
  }).join('');

  // 세부 유형별 정답률
  $('stats-by-subtype').innerHTML = Object.values(SUBTYPE_MAP).map((sub) => {
    const s = bySubtype[sub.id] || { total: 0, correct: 0 };
    const rate = pct(s.correct, s.total);
    return `
      <div class="bar-row">
        <div class="bar-row-head">
          <span>${sub.name}</span>
          <strong>${s.total ? `${rate}% (${s.correct}/${s.total})` : '-'}</strong>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${rate}%"></div></div>
      </div>
    `;
  }).join('');

  renderStatsRecords();
}

function renderStatsRecords() {
  $('tab-wrong-list').classList.toggle('active', statsTab === 'wrong');
  $('tab-history-list').classList.toggle('active', statsTab === 'history');

  const container = $('stats-records-list');
  if (statsTab === 'wrong') {
    const wrongList = getWrongList(state);
    if (wrongList.length === 0) {
      container.innerHTML = '<div class="empty-state">현재 오답이 없습니다! 완벽해요 👏</div>';
      return;
    }
    container.innerHTML = wrongList.map((item) => {
      const p = item.problem;
      const sub = SUBTYPE_MAP[p.subtype]?.name || p.subtype;
      return `
        <div class="record-item">
          <div class="record-head">
            <span class="pill pill-subtype">${sub}</span>
            <span style="color:var(--danger);font-size:0.78rem;font-weight:700;">오답 ${item.wrongCount}회</span>
          </div>
          <div>${formatRichText(p.question)}</div>
          <div><span class="ans-label">내 선택:</span> <span class="ans-val-wrong">${formatRichText(item.lastSelected)}</span></div>
          <div><span class="ans-label">정답:</span> <span class="ans-val-correct">${formatRichText(p.answer)}</span></div>
        </div>
      `;
    }).join('');
  } else {
    if (state.history.length === 0) {
      container.innerHTML = '<div class="empty-state">아직 푼 문제 기록이 없습니다.</div>';
      return;
    }
    container.innerHTML = state.history.slice(0, 40).map((h) => {
      const sub = SUBTYPE_MAP[h.subtype]?.name || h.subtype;
      return `
        <div class="record-item">
          <div class="record-head">
            <span class="pill pill-subtype">${sub}</span>
            <span style="color:${h.isCorrect ? 'var(--success)' : 'var(--danger)'};font-weight:700;font-size:0.8rem;">
              ${h.isCorrect ? '✅ 정답' : '❌ 오답'}
            </span>
          </div>
          <div>${formatRichText(h.question)}</div>
          <div><span class="ans-label">내 선택:</span> <span class="${h.isCorrect ? 'ans-val-correct' : 'ans-val-wrong'}">${formatRichText(h.selected)}</span></div>
          ${h.isCorrect ? '' : `<div><span class="ans-label">정답:</span> <span class="ans-val-correct">${formatRichText(h.answer)}</span></div>`}
        </div>
      `;
    }).join('');
  }
  renderMathIn(container);
}

// ==========================================
// 5. 유형별 풀이법 (docs/*.md 연동)
// ==========================================
async function openDocsScreen(catId = 'cat1', highlightSubtype = null) {
  previousScreenBeforeDocs = currentScreen;
  showScreen('screen-docs');

  const tabsEl = $('doc-tabs');
  tabsEl.innerHTML = '';
  for (const cat of CATEGORIES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `doc-tab ${cat.id === catId ? 'active' : ''}`;
    btn.textContent = `${cat.icon} ${cat.shortName}`;
    btn.addEventListener('click', () => loadDocCategory(cat.id, null));
    tabsEl.appendChild(btn);
  }
  await loadDocCategory(catId, highlightSubtype);
}

async function loadDocCategory(catId, highlightSubtype) {
  const cat = CATEGORY_MAP[catId] || CATEGORIES[0];
  document.querySelectorAll('.doc-tab').forEach((btn, idx) => {
    btn.classList.toggle('active', CATEGORIES[idx].id === cat.id);
  });

  const article = $('doc-content');
  article.innerHTML = '<p class="doc-p">풀이법 문서를 불러오는 중...</p>';

  let md = docCache[cat.id];
  if (!md) {
    try {
      const res = await fetch(cat.docPath);
      if (!res.ok) throw new Error('fetch failed');
      md = await res.text();
      docCache[cat.id] = md;
    } catch {
      // file:// 직접 열기 등 fetch 불가 환경용 폴백
      md = `# ${cat.name} (${cat.shortName})\n\n` +
        cat.subtypes.map((s) => `## [${s.id}] ${s.name}\n\n${SUBTYPE_HINTS[s.id] || ''}`).join('\n\n---\n\n');
    }
  }

  article.innerHTML = markdownToHtml(md);
  renderMathIn(article);

  if (highlightSubtype) {
    const targetHeading = article.querySelector(`[data-subtype="${highlightSubtype}"]`);
    if (targetHeading) {
      setTimeout(() => targetHeading.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  }
}

// ==========================================
// 6. 설정 화면 & 종료 화면
// ==========================================
function openSettingsScreen() {
  if (currentScreen !== 'screen-settings') {
    previousScreenBeforeSettings = currentScreen;
  }
  syncSettingsUI();
  showScreen('screen-settings');
}

function syncSettingsUI() {
  document.querySelectorAll('#seg-theme .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.themeVal === state.settings.theme);
  });
  document.querySelectorAll('#seg-mix .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mixVal === state.settings.mixMode);
  });
}

function showExitScreen() {
  $('exit-summary').innerHTML = `
    <div class="qs-item">
      <span class="qs-val">${state.stats.total}</span>
      <span class="qs-label">총 푼 문제</span>
    </div>
    <div class="qs-item">
      <span class="qs-val">${pct(state.stats.correct, state.stats.total)}%</span>
      <span class="qs-label">전체 정답률</span>
    </div>
    <div class="qs-item">
      <span class="qs-val">${getWrongList(state).length}</span>
      <span class="qs-label">남은 오답</span>
    </div>
  `;
  showScreen('screen-exit');
}

// ==========================================
// 7. 이벤트 바인딩 & Service Worker 등록
// ==========================================
function bindEvents() {
  // 시작 화면
  $('btn-start').addEventListener('click', () => {
    renderModeScreen();
    showScreen('screen-mode');
  });
  $('btn-start-settings').addEventListener('click', openSettingsScreen);
  $('btn-start-exit').addEventListener('click', showExitScreen);

  // 모드 선택 화면
  $('btn-mode-back').addEventListener('click', () => {
    renderStartScreen();
    showScreen('screen-start');
  });
  $('btn-mode-settings').addEventListener('click', openSettingsScreen);
  $('btn-go-code-blank').addEventListener('click', startCodeBlankQuiz);
  $('btn-go-saved').addEventListener('click', () => {
    renderSavedScreen();
    showScreen('screen-saved');
  });
  $('btn-go-wrong').addEventListener('click', startWrongReviewQuiz);
  $('btn-go-stats').addEventListener('click', () => {
    renderStatsScreen();
    showScreen('screen-stats');
  });
  $('btn-go-docs').addEventListener('click', () => openDocsScreen('cat1', null));

  // 문제 풀이 화면
  $('btn-quiz-back').addEventListener('click', () => {
    renderModeScreen();
    showScreen('screen-mode');
  });
  $('btn-quiz-settings').addEventListener('click', openSettingsScreen);

  const onToggleStar = () => {
    if (!quizSession.currentProblem) return;
    const saved = toggleSavedProblem(state, quizSession.currentProblem);
    updateStarButtons(quizSession.currentProblem.id);
    showToast(saved ? '★ 저장한 문제에 추가되었습니다.' : '저장을 해제했습니다.');
  };
  $('btn-star-toggle').addEventListener('click', onToggleStar);
  $('btn-star-toggle-back').addEventListener('click', onToggleStar);

  $('btn-hint').addEventListener('click', () => {
    const drawer = $('quiz-hint-drawer');
    const opening = drawer.classList.toggle('hidden') === false;
    if (opening) renderMathIn(drawer);
  });

  $('btn-hint-open-doc').addEventListener('click', () => {
    const p = quizSession.currentProblem;
    if (!p) return;
    openDocsScreen(p.category, p.subtype);
  });

  $('btn-show-solution').addEventListener('click', handleRevealSolution);
  $('btn-flip-front').addEventListener('click', () => {
    $('flip-card').classList.remove('is-flipped');
  });
  $('btn-next-problem').addEventListener('click', () => {
    if (quizSession.mode !== 'category' && quizSession.mode !== 'code_blank') {
      quizSession.queueIndex += 1;
    }
    loadNextQuizProblem();
  });

  // 저장한 문제 화면
  $('btn-saved-back').addEventListener('click', () => {
    renderModeScreen();
    showScreen('screen-mode');
  });
  $('btn-saved-settings').addEventListener('click', openSettingsScreen);
  $('btn-play-saved').addEventListener('click', startSavedReviewQuiz);

  // 학습 현황 화면
  $('btn-stats-back').addEventListener('click', () => {
    renderModeScreen();
    showScreen('screen-mode');
  });
  $('btn-stats-settings').addEventListener('click', openSettingsScreen);
  $('tab-wrong-list').addEventListener('click', () => {
    statsTab = 'wrong';
    renderStatsRecords();
  });
  $('tab-history-list').addEventListener('click', () => {
    statsTab = 'history';
    renderStatsRecords();
  });

  // 유형별 풀이법 화면
  $('btn-docs-back').addEventListener('click', () => {
    if (previousScreenBeforeDocs === 'screen-quiz') {
      showScreen('screen-quiz');
    } else {
      renderModeScreen();
      showScreen('screen-mode');
    }
  });
  $('btn-docs-settings').addEventListener('click', openSettingsScreen);

  // 설정 화면
  $('btn-settings-close').addEventListener('click', () => {
    if (previousScreenBeforeSettings === 'screen-start') renderStartScreen();
    if (previousScreenBeforeSettings === 'screen-mode') renderModeScreen();
    showScreen(previousScreenBeforeSettings);
  });

  document.querySelectorAll('#seg-theme .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateSettings(state, { theme: btn.dataset.themeVal });
      applyTheme();
      syncSettingsUI();
    });
  });

  document.querySelectorAll('#seg-mix .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      updateSettings(state, { mixMode: btn.dataset.mixVal });
      syncSettingsUI();
      showToast('출제 방식이 변경되었습니다.');
    });
  });

  $('btn-reset-data').addEventListener('click', () => {
    if (!confirm('모든 학습 기록, 오답 노트, 저장한 문제를 초기화할까요?')) return;
    resetLearningData(state);
    showToast('학습 기록이 초기화되었습니다.');
    renderStartScreen();
    renderModeScreen();
  });

  // 풀이 도중에도 바로 종료 화면으로 꺼지게 하는 끄기 버튼
  $('btn-power-off').addEventListener('click', showExitScreen);

  // 종료 화면
  $('btn-restart-app').addEventListener('click', () => {
    renderStartScreen();
    showScreen('screen-start');
  });
}

async function registerServiceWorker() {
  const statusEl = $('offline-status');
  if (!('serviceWorker' in navigator)) {
    statusEl.textContent = '이 브라우저는 오프라인 캐시(SW)를 지원하지 않습니다.';
    return;
  }
  if (location.protocol === 'file:') {
    statusEl.textContent = '로컬 파일 모드 (GitHub Pages/HTTP에서 오프라인 PWA 자동 활성화)';
    return;
  }
  try {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    const reg = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    reg.update();
    statusEl.textContent = navigator.onLine
      ? '✓ 오프라인 학습 준비 완료 (온라인 자동 업데이트)'
      : '⚡ 오프라인 모드로 실행 중';
  } catch (err) {
    statusEl.textContent = '오프라인 캐시 등록 대기 중';
    console.warn('SW 등록 실패:', err);
  }
}

// 앱 초기화
function init() {
  applyTheme();
  bindEvents();
  renderStartScreen();
  registerServiceWorker();

  window.addEventListener('online', () => {
    $('offline-status').textContent = '✓ 온라인 연결됨 (최신 버전 자동 반영)';
  });
  window.addEventListener('offline', () => {
    $('offline-status').textContent = '⚡ 오프라인 모드로 실행 중';
  });
}

init();
