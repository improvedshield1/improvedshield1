// localStorage 기반 학습 기록, 오답 노트, 저장한 문제, 설정 관리

const STORAGE_KEY = 'ds_study_pwa_state_v1';

const DEFAULT_STATE = {
  settings: {
    theme: 'dark',           // 'dark' | 'light'
    mixMode: 'hybrid',       // 'hybrid' | 'fixed' | 'generated'
    autoFlipOnAnswer: true
  },
  history: [],               // 최근 푼 문제 기록 (최대 300개)
  wrongMap: {},              // { [problemId]: { problem, lastSelected, wrongCount, updatedAt } }
  savedMap: {},              // { [problemId]: { problem, savedAt } }
  stats: {
    total: 0,
    correct: 0,
    byCategory: {},          // { [catId]: { total, correct } }
    bySubtype: {}            // { [subtypeId]: { total, correct } }
  }
};

function cloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefault();
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
      history: Array.isArray(parsed.history) ? parsed.history : [],
      wrongMap: parsed.wrongMap && typeof parsed.wrongMap === 'object' ? parsed.wrongMap : {},
      savedMap: parsed.savedMap && typeof parsed.savedMap === 'object' ? parsed.savedMap : {},
      stats: {
        total: parsed.stats?.total || 0,
        correct: parsed.stats?.correct || 0,
        byCategory: parsed.stats?.byCategory || {},
        bySubtype: parsed.stats?.bySubtype || {}
      }
    };
  } catch {
    return cloneDefault();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('localStorage 저장 실패:', err);
  }
}

export function recordAttempt(state, problem, selectedChoice, isCorrect, isWrongReviewMode = false) {
  const now = Date.now();

  // 통계 누적
  state.stats.total += 1;
  if (isCorrect) state.stats.correct += 1;

  const catStat = state.stats.byCategory[problem.category] || { total: 0, correct: 0 };
  catStat.total += 1;
  if (isCorrect) catStat.correct += 1;
  state.stats.byCategory[problem.category] = catStat;

  const subStat = state.stats.bySubtype[problem.subtype] || { total: 0, correct: 0 };
  subStat.total += 1;
  if (isCorrect) subStat.correct += 1;
  state.stats.bySubtype[problem.subtype] = subStat;

  // 최근 기록 추가
  state.history.unshift({
    id: problem.id,
    category: problem.category,
    subtype: problem.subtype,
    question: problem.question,
    selected: selectedChoice,
    answer: problem.answer,
    isCorrect,
    timestamp: now
  });
  if (state.history.length > 300) {
    state.history.length = 300;
  }

  // 오답 관리: 틀리면 등록/갱신, 오답 복습 모드(또는 일반 모드)에서 맞히면 오답 목록에서 해제
  if (!isCorrect) {
    const prev = state.wrongMap[problem.id];
    state.wrongMap[problem.id] = {
      problem: serializeProblem(problem),
      lastSelected: selectedChoice,
      wrongCount: (prev?.wrongCount || 0) + 1,
      updatedAt: now
    };
  } else if (state.wrongMap[problem.id] && (isWrongReviewMode || true)) {
    delete state.wrongMap[problem.id];
  }

  saveState(state);
}

export function toggleSavedProblem(state, problem) {
  if (state.savedMap[problem.id]) {
    delete state.savedMap[problem.id];
    saveState(state);
    return false;
  }
  state.savedMap[problem.id] = {
    problem: serializeProblem(problem),
    savedAt: Date.now()
  };
  saveState(state);
  return true;
}

export function isProblemSaved(state, problemId) {
  return Boolean(state.savedMap[problemId]);
}

export function getWrongList(state) {
  return Object.values(state.wrongMap).sort((a, b) => b.updatedAt - a.updatedAt);
}

export function getSavedList(state) {
  return Object.values(state.savedMap).sort((a, b) => b.savedAt - a.savedAt);
}

export function updateSettings(state, partial) {
  state.settings = { ...state.settings, ...partial };
  saveState(state);
}

export function resetLearningData(state) {
  const keepSettings = { ...state.settings };
  const fresh = cloneDefault();
  fresh.settings = keepSettings;
  Object.assign(state, fresh);
  saveState(state);
}

function serializeProblem(p) {
  return {
    id: p.id,
    category: p.category,
    subtype: p.subtype,
    source: p.source || 'fixed',
    seed: p.seed ?? null,
    question: p.question,
    answer: p.answer,
    hint: p.hint,
    steps: p.steps || [],
    distractorHints: p.distractorHints || []
  };
}
