const STORAGE_KEY_HISTORY = 'calc_de_trainer_history_v1';
const STORAGE_KEY_WRONGS = 'calc_de_trainer_wrongs_v1';
const STORAGE_KEY_BOOKMARKS = 'calc_de_trainer_bookmarks_v1';
const STORAGE_KEY_SETTINGS = 'calc_de_trainer_settings_v1';

const DEFAULT_SETTINGS = {
  difficulty: 3, // 1: 입문, 2: 표준, 3: 전체
  sourceMode: 'mixed', // 'mixed' | 'generated' | 'fixed'
  flipOnWrong: false, // false: 오답 시 다시 고르기/해설보기, true: 오답 시 즉시 뒤집기
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage quota ignored
  }
}

export function loadSettings() {
  return { ...DEFAULT_SETTINGS, ...safeRead(STORAGE_KEY_SETTINGS, {}) };
}

export function saveSettings(partial) {
  const next = { ...loadSettings(), ...partial };
  safeWrite(STORAGE_KEY_SETTINGS, next);
  return next;
}

export function loadHistory() {
  return safeRead(STORAGE_KEY_HISTORY, []);
}

export function loadWrongProblems() {
  return safeRead(STORAGE_KEY_WRONGS, []);
}

export function loadBookmarks() {
  return safeRead(STORAGE_KEY_BOOKMARKS, []);
}

export function isBookmarked(problemId) {
  return loadBookmarks().some((b) => b.problemId === problemId);
}

export function toggleBookmark(problem) {
  const list = loadBookmarks();
  const exists = list.some((b) => b.problemId === problem.id);
  if (exists) {
    const next = list.filter((b) => b.problemId !== problem.id);
    safeWrite(STORAGE_KEY_BOOKMARKS, next);
    return { saved: false, bookmarks: next };
  }
  const entry = {
    problemId: problem.id,
    category: problem.category,
    subtypeName: problem.subtypeName,
    questionLatex: problem.questionLatex,
    answerLatex: problem.answerLatex,
    seed: problem.seed,
    generatorId: problem.generatorId || null,
    fixedId: problem.fixedId || null,
    hint: problem.hint,
    solutionSteps: problem.solutionSteps,
    savedAt: Date.now(),
  };
  const next = [entry, ...list].slice(0, 200);
  safeWrite(STORAGE_KEY_BOOKMARKS, next);
  return { saved: true, bookmarks: next };
}

export function removeBookmark(problemId) {
  const next = loadBookmarks().filter((b) => b.problemId !== problemId);
  safeWrite(STORAGE_KEY_BOOKMARKS, next);
  return next;
}

export function clearBookmarks() {
  safeWrite(STORAGE_KEY_BOOKMARKS, []);
}

/**
 * 문제 풀이 결과 기록 (이력 + 오답 목록 자동 갱신)
 */
export function recordAttempt(problem, { selectedLatex, isCorrect, revealedOnly = false }) {
  const history = loadHistory();
  const entry = {
    recordId: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    problemId: problem.id,
    category: problem.category,
    subtypeName: problem.subtypeName,
    questionLatex: problem.questionLatex,
    answerLatex: problem.answerLatex,
    selectedLatex: selectedLatex || null,
    isCorrect: Boolean(isCorrect),
    revealedOnly: Boolean(revealedOnly),
    seed: problem.seed,
    generatorId: problem.generatorId || null,
    fixedId: problem.fixedId || null,
    timestamp: Date.now(),
  };

  const nextHistory = [entry, ...history].slice(0, 300);
  safeWrite(STORAGE_KEY_HISTORY, nextHistory);

  // 오답이거나 해설 먼저 보기일 경우 오답 목록에 추가/갱신
  if (!isCorrect) {
    const wrongs = loadWrongProblems().filter((w) => w.problemId !== problem.id);
    wrongs.unshift({
      ...entry,
      hint: problem.hint,
      solutionSteps: problem.solutionSteps,
    });
    safeWrite(STORAGE_KEY_WRONGS, wrongs.slice(0, 150));
  }

  return entry;
}

/**
 * 오답 모아풀기에서 맞힌 경우 오답 목록에서 졸업(제거)
 */
export function removeWrongProblem(problemId) {
  const wrongs = loadWrongProblems().filter((w) => w.problemId !== problemId);
  safeWrite(STORAGE_KEY_WRONGS, wrongs);
  return wrongs;
}

export function clearWrongProblems() {
  safeWrite(STORAGE_KEY_WRONGS, []);
}

export function clearAllData() {
  safeWrite(STORAGE_KEY_HISTORY, []);
  safeWrite(STORAGE_KEY_WRONGS, []);
  safeWrite(STORAGE_KEY_BOOKMARKS, []);
}

/**
 * 대분류 및 세부 유형별 정답률 계산
 */
export function computeStats() {
  const history = loadHistory();
  const byCategory = {
    diff: { label: '미분', total: 0, correct: 0, rate: 0 },
    int: { label: '적분', total: 0, correct: 0, rate: 0 },
    ode: { label: '미분방정식', total: 0, correct: 0, rate: 0 },
  };
  const bySubtypeMap = new Map();

  for (const item of history) {
    const cat = byCategory[item.category];
    if (cat) {
      cat.total += 1;
      if (item.isCorrect) cat.correct += 1;
    }

    const key = `${item.category}::${item.subtypeName}`;
    if (!bySubtypeMap.has(key)) {
      bySubtypeMap.set(key, {
        category: item.category,
        subtypeName: item.subtypeName,
        total: 0,
        correct: 0,
        rate: 0,
      });
    }
    const sub = bySubtypeMap.get(key);
    sub.total += 1;
    if (item.isCorrect) sub.correct += 1;
  }

  Object.values(byCategory).forEach((c) => {
    c.rate = c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0;
  });

  const bySubtype = Array.from(bySubtypeMap.values())
    .map((s) => ({
      ...s,
      rate: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
    }))
    .sort((a, b) => a.rate - b.rate || b.total - a.total);

  const totalAttempts = history.length;
  const totalCorrect = history.filter((h) => h.isCorrect).length;
  const overallRate = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  return {
    totalAttempts,
    totalCorrect,
    overallRate,
    byCategory,
    bySubtype,
  };
}
