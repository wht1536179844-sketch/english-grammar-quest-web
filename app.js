import { ALL_LESSONS, WORLDS, WORLD_BADGES, MASTERY_LABELS } from './data.js';

const STORAGE_KEY = 'zero_base_grammar_v2';

const LEGACY_MAP = {
  'mvp-1': 'l-01',
  'mvp-2': 'l-07',
  'mvp-3': 'l-10',
  'mvp-4': 'l-06',
  'mvp-5': 'l-11',
};

/* ======================== 工具函数 ======================== */
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeAnswer(str) {
  return String(str || '')
    .trim()
    .replace(/[.!?。！？]+$/g, '')
    .replace(/\s+/g, ' ')
    .replace(/’/g, "'")
    .toLowerCase();
}

function speakEnglish(text) {
  try {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  } catch {
    // 浏览器不支持时静默降级
  }
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function speakIconSvg() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
}

/* ======================== 状态管理与旧进度迁移 ======================== */
function defaultProgress() {
  return {
    xp: 0,
    studyDays: [],
    lastLessonId: 'l-01',
    lessons: {},
    mistakes: [],
    badges: [],
    completedSentences: [],
  };
}

function migrateLegacyProgress(p) {
  if (!p.lessons) p.lessons = {};
  for (const [oldId, newId] of Object.entries(LEGACY_MAP)) {
    if (p.lessons[oldId] && !p.lessons[newId]) {
      p.lessons[newId] = p.lessons[oldId];
      delete p.lessons[oldId];
    }
  }
  if (LEGACY_MAP[p.lastLessonId]) {
    p.lastLessonId = LEGACY_MAP[p.lastLessonId];
  }
  if (!findLesson(p.lastLessonId, true)) {
    p.lastLessonId = 'l-01';
  }
  if (Array.isArray(p.mistakes)) {
    p.mistakes = p.mistakes.map((m) => ({
      ...m,
      lessonId: LEGACY_MAP[m.lessonId] || m.lessonId,
    }));
  }
  return p;
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return migrateLegacyProgress({ ...defaultProgress(), ...JSON.parse(raw) });
  } catch {
    return defaultProgress();
  }
}

const state = {
  tab: 'home',
  progress: loadProgress(),
  activeLessonId: null,
  isMistakeMode: false,
  mistakeQueue: [],
  step: 'scene',
  exIdx: 0,
  exState: null,
  roundCorrect: 0,
  roundFirstTryCorrect: 0,
  roundXp: 0,
};

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {
    // 忽略隐私模式
  }
}

function recordStudyDay() {
  const t = todayStr();
  if (!state.progress.studyDays.includes(t)) {
    state.progress.studyDays.push(t);
  }
}

function addXp(amount) {
  state.progress.xp += amount;
  state.roundXp += amount;
  recordStudyDay();
  saveProgress();
  updateTopbar();
}

function findLesson(id, strict = false) {
  const found = ALL_LESSONS.find((l) => l.id === id);
  return found || (strict ? null : ALL_LESSONS[0]);
}

function getWorldByLessonId(lessonId) {
  return WORLDS.find((w) => w.levels.some((lv) => lv.lessonId === lessonId)) || WORLDS[0];
}

function getExercisePool() {
  if (state.isMistakeMode) return state.mistakeQueue;
  return findLesson(state.activeLessonId).exercises;
}

function newExState() {
  return {
    attempts: 0,
    status: 'idle',
    selected: null,
    inputVal: '',
    pickedIndices: [],
    diagChecks: [],
    showChips: false,
  };
}

function checkWorldBadges() {
  let unlockedAll = true;
  for (const w of WORLDS) {
    const done = w.levels.every((lv) => (state.progress.lessons[lv.lessonId]?.mastery ?? 0) >= 3);
    if (done) {
      const b = WORLD_BADGES.find((x) => x.worldId === w.id);
      if (b && !state.progress.badges.includes(b.id)) {
        state.progress.badges.push(b.id);
      }
    } else {
      unlockedAll = false;
    }
  }
  if (unlockedAll && !state.progress.badges.includes('bw-all')) {
    state.progress.badges.push('bw-all');
  }
}

function addMistake(lessonId, ex) {
  const exists = state.progress.mistakes.some((m) => m.exerciseId === ex.id);
  if (!exists) {
    const answerText = Array.isArray(ex.answer)
      ? ex.answer.join(' ')
      : (ex.answer || (ex.accepted ? ex.accepted[0] : ''));
    state.progress.mistakes.push({
      lessonId,
      exerciseId: ex.id,
      errorType: ex.errorType || '结构理解错误',
      prompt: ex.prompt,
      zhHint: ex.zhHint || '',
      answerText,
      addedAt: todayStr(),
    });
    saveProgress();
    updateTopbar();
  }
}

function removeMistake(exId) {
  const before = state.progress.mistakes.length;
  state.progress.mistakes = state.progress.mistakes.filter((m) => m.exerciseId !== exId);
  if (state.progress.mistakes.length !== before) {
    saveProgress();
    updateTopbar();
  }
}

/* ======================== DOM 引用 ======================== */
const mainEl = document.getElementById('main-content');
const xpValEl = document.getElementById('xp-value');
const mistakeBadgeEl = document.getElementById('mistake-badge');

function updateTopbar() {
  xpValEl.textContent = String(state.progress.xp);
  const mc = state.progress.mistakes.length;
  mistakeBadgeEl.textContent = String(mc);
  mistakeBadgeEl.hidden = mc === 0;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === state.tab);
  });
  mainEl.classList.toggle('lesson-mode', state.tab === 'lesson');
}

/* ======================== 启动关卡 ======================== */
function startLesson(lessonId) {
  const lesson = findLesson(lessonId);
  state.tab = 'lesson';
  state.activeLessonId = lesson.id;
  state.isMistakeMode = false;
  state.step = 'scene';
  state.exIdx = 0;
  state.roundCorrect = 0;
  state.roundFirstTryCorrect = 0;
  state.roundXp = 0;
  state.exState = newExState();
  state.progress.lastLessonId = lesson.id;
  recordStudyDay();
  saveProgress();
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function startMistakePractice() {
  const queue = [];
  for (const m of state.progress.mistakes) {
    const lesson = ALL_LESSONS.find((l) => l.id === m.lessonId);
    const ex = lesson?.exercises.find((e) => e.id === m.exerciseId);
    if (ex) queue.push({ ...ex, _lessonId: m.lessonId });
  }
  if (!queue.length) return;
  state.tab = 'lesson';
  state.isMistakeMode = true;
  state.mistakeQueue = queue;
  state.activeLessonId = queue[0]._lessonId;
  state.step = 'practice';
  state.exIdx = 0;
  state.roundCorrect = 0;
  state.roundFirstTryCorrect = 0;
  state.roundXp = 0;
  state.exState = newExState();
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ======================== 视图 1：今日学习 ======================== */
function renderHome() {
  const nextLesson = ALL_LESSONS.find((l) => {
    const rec = state.progress.lessons[l.id];
    return !rec || rec.mastery < 3;
  }) || findLesson(state.progress.lastLessonId);

  const curWorld = getWorldByLessonId(nextLesson.id);
  const masteredCount = ALL_LESSONS.filter((l) => (state.progress.lessons[l.id]?.mastery ?? 0) >= 3).length;
  const totalPct = Math.round((masteredCount / ALL_LESSONS.length) * 100);
  const isReturning = state.progress.xp > 0;
  const greeting = isReturning
    ? `欢迎回来！上次推进到「第 ${nextLesson.num} 关 · ${nextLesson.title}」，今天花 ${nextLesson.estMinutes} 分钟继续吧。`
    : '10 大世界 · 50 关全部开放！零基础可从 01 关起步，备考四级可直接点击下方「四级阅读专场」。';

  const curWorldLessons = curWorld.levels.map((lv) => findLesson(lv.lessonId));
  const worldRowsHtml = curWorldLessons.map((l) => {
    const rec = state.progress.lessons[l.id];
    const mIdx = rec ? rec.mastery : 0;
    const mInfo = MASTERY_LABELS[mIdx];
    return `
      <div class="mvp-row">
        <div class="mvp-row-left">
          <div class="mvp-num">${l.num}</div>
          <div>
            <div class="mvp-row-title">${esc(l.title)}</div>
            <div class="mvp-row-desc">${esc(l.subtitle)}</div>
          </div>
        </div>
        <div class="mvp-row-right">
          <span class="mastery-pill ${mInfo.cls}">${mInfo.label}</span>
          <button type="button" class="btn btn-secondary" data-start-lesson="${l.id}">
            ${mIdx > 0 ? '再练一次' : '开始学习'}
          </button>
        </div>
      </div>
    `;
  }).join('');

  mainEl.innerHTML = `
    <div class="welcome-banner">
      <h1 class="welcome-title">${isReturning ? '今天继续加油 👋' : '零基础英语语法闯关中心'}</h1>
      <p class="welcome-sub">${esc(greeting)}</p>
    </div>

    <section class="hero-card">
      <div>
        <div class="hero-kicker">${esc(curWorld.code)} · 第 ${nextLesson.num} 关</div>
        <h2 class="hero-title">${esc(nextLesson.title)}</h2>
        <p class="hero-desc">${esc(nextLesson.scene.goal)}</p>
        <div class="hero-progress-wrap">
          <div class="progress-track"><div class="progress-fill" style="width:${totalPct}%"></div></div>
          <div class="hero-progress-text">总进度：已掌握 ${masteredCount} / ${ALL_LESSONS.length} 关（${totalPct}%）</div>
        </div>
      </div>
      <div class="hero-cta-box">
        <button type="button" class="btn btn-primary" id="hero-start-btn" style="padding:12px 26px;font-size:15.5px;">
          ${isReturning ? '继续今天的学习 →' : '开始第 01 关 →'}
        </button>
        <span class="hero-time">预计 ${nextLesson.estMinutes} 分钟 · 6 道递进小题</span>
      </div>
    </section>

    <section class="quick-grid">
      <button type="button" class="quick-card" data-start-lesson="l-41" style="border-color:var(--accent-border);background:var(--accent-soft);">
        <span class="quick-icon">🎯</span>
        <div class="quick-title" style="color:var(--accent);">四级阅读专场</div>
        <div class="quick-meta">41–50 关 · 一键直达</div>
      </button>
      <button type="button" class="quick-card" data-goto-tab="map">
        <span class="quick-icon">🗺️</span>
        <div class="quick-title">10 大世界地图</div>
        <div class="quick-meta">50 关已全部开放</div>
      </button>
      <button type="button" class="quick-card" data-goto-tab="mistakes">
        <span class="quick-icon">🔁</span>
        <div class="quick-title">错题复习本</div>
        <div class="quick-meta">${state.progress.mistakes.length} 道待巩固题目</div>
      </button>
      <button type="button" class="quick-card" data-goto-tab="profile">
        <span class="quick-icon">🏅</span>
        <div class="quick-title">成长档案</div>
        <div class="quick-meta">已获 ${state.progress.badges.length} / ${WORLD_BADGES.length} 枚徽章</div>
      </button>
    </section>

    <div class="section-head">
      <h2 class="section-title">当前世界：${esc(curWorld.code)} · ${esc(curWorld.title)}</h2>
      <button type="button" class="text-btn" data-goto-tab="map" style="color:var(--accent);font-weight:600;">查看全部 ${ALL_LESSONS.length} 关 →</button>
    </div>
    <div class="mvp-list">${worldRowsHtml}</div>
  `;

  document.getElementById('hero-start-btn')?.addEventListener('click', () => startLesson(nextLesson.id));
  document.getElementById('quick-review-btn')?.addEventListener('click', () => {
    state.tab = 'profile';
    render();
  });
  mainEl.querySelectorAll('[data-start-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => startLesson(btn.dataset.startLesson));
  });
  mainEl.querySelectorAll('[data-goto-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.gotoTab;
      render();
    });
  });
}

/* ======================== 视图 2：闯关地图（40 关全部解锁） ======================== */
function renderMap() {
  const worldsHtml = WORLDS.map((w) => {
    const doneInWorld = w.levels.filter((lv) => (state.progress.lessons[lv.lessonId]?.mastery ?? 0) >= 3).length;
    const levelsHtml = w.levels.map((lv) => {
      const rec = state.progress.lessons[lv.lessonId];
      const mInfo = MASTERY_LABELS[rec ? rec.mastery : 0];
      return `
        <button type="button" class="level-chip unlocked" data-start-lesson="${lv.lessonId}">
          <span class="level-chip-left">
            <span class="level-idx">${lv.num}</span>
            <span class="level-name">${esc(lv.name)}</span>
          </span>
          <span class="mastery-pill ${mInfo.cls}" style="font-size:11px;padding:1px 7px;">${mInfo.label}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="world-card active-world">
        <div class="world-header">
          <div>
            <div class="world-code">${esc(w.code)}</div>
            <h3 class="world-title">${esc(w.title)}</h3>
            <p class="world-goal">${esc(w.goal)}</p>
          </div>
          <span class="world-tag live">${doneInWorld} / ${w.levels.length} 关</span>
        </div>
        <div class="level-list">${levelsHtml}</div>
      </div>
    `;
  }).join('');

  mainEl.innerHTML = `
    <div class="welcome-banner">
      <h1 class="welcome-title">英语语法冒险地图（${ALL_LESSONS.length} 关全开放）</h1>
      <p class="welcome-sub">10 大世界 · 50 个核心关卡 · 300 道递进练习（含 41–50 关四级阅读长难句专场）。</p>
    </div>
    <div class="world-grid">${worldsHtml}</div>
  `;

  mainEl.querySelectorAll('[data-start-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => startLesson(btn.dataset.startLesson));
  });
}

/* ======================== 视图 3：错题复习本 ======================== */
function renderMistakes() {
  const list = state.progress.mistakes;
  if (!list.length) {
    mainEl.innerHTML = `
      <div class="welcome-banner">
        <h1 class="welcome-title">错题复习本</h1>
        <p class="welcome-sub">做题过程中遇到答错两次的题目会自动收在这里，答对一次即可移出。</p>
      </div>
      <div class="empty-state">
        <div class="empty-emoji">✨</div>
        <h3 style="margin:0 0 6px;color:var(--text-main);">太棒了，目前没有待巩固的错题</h3>
        <p style="margin:0 0 18px;font-size:14px;">继续挑战新关卡，或者去成长档案听读已经学会的句子。</p>
        <button type="button" class="btn btn-primary" id="empty-go-home">返回今日学习</button>
      </div>
    `;
    document.getElementById('empty-go-home')?.addEventListener('click', () => {
      state.tab = 'home';
      render();
    });
    return;
  }

  const cardsHtml = list.map((m) => `
    <div class="mistake-card">
      <div class="mistake-head">
        <span class="err-type-tag">${esc(m.errorType)}</span>
        <span style="font-size:12px;color:var(--text-muted);">记录于 ${esc(m.addedAt)}</span>
      </div>
      <div style="font-weight:600;margin-bottom:4px;">${esc(m.prompt)}</div>
      <div style="font-size:13.5px;color:var(--text-secondary);margin-bottom:6px;">中文提示：${esc(m.zhHint)}</div>
      <div style="font-size:13.5px;color:var(--accent);font-family:var(--font-serif);">参考答案：${esc(m.answerText)}</div>
    </div>
  `).join('');

  mainEl.innerHTML = `
    <div class="welcome-banner" style="display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div>
        <h1 class="welcome-title">错题复习本</h1>
        <p class="welcome-sub">共 ${list.length} 道待巩固题，已自动按错因归类。答对一次自动毕业！</p>
      </div>
      <button type="button" class="btn btn-primary" id="start-mistake-drill">开始专项复习（${list.length} 题）→</button>
    </div>
    ${cardsHtml}
  `;

  document.getElementById('start-mistake-drill')?.addEventListener('click', startMistakePractice);
}

/* ======================== 视图 4：成长档案 ======================== */
function renderProfile() {
  checkWorldBadges();
  const mastered = ALL_LESSONS.filter((l) => (state.progress.lessons[l.id]?.mastery ?? 0) >= 3).length;
  const badgesHtml = WORLD_BADGES.map((b) => {
    const unlocked = state.progress.badges.includes(b.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${b.emoji}</div>
        <div class="badge-name">${esc(b.name)}</div>
        <div class="badge-desc">${esc(b.desc)}</div>
      </div>
    `;
  }).join('');

  const sentences = state.progress.completedSentences;
  const sentHtml = sentences.length
    ? sentences.map((s) => `
      <div class="takeaway-item">
        <div>
          <div style="font-family:var(--font-serif);font-size:17px;font-weight:600;">${esc(s.en)}</div>
          <div style="font-size:13px;color:var(--text-secondary);">${esc(s.zh)}</div>
        </div>
        <button type="button" class="speak-btn" data-speak="${esc(s.en)}" title="点击跟读">${speakIconSvg()}</button>
      </div>
    `).join('')
    : `<div class="empty-state" style="padding:24px;"><p style="margin:0;">完成任意一关后，你学会的英语句子就会收藏在这里，随时点击小喇叭复习。</p></div>`;

  mainEl.innerHTML = `
    <div class="welcome-banner">
      <h1 class="welcome-title">我的英语成长档案</h1>
      <p class="welcome-sub">不惩罚断签，只记录你真正学会的每一句英语。</p>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-num">${mastered} / ${ALL_LESSONS.length}</div>
        <div class="stat-label">已掌握关卡</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${sentences.length}</div>
        <div class="stat-label">已学会句子</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${state.progress.studyDays.length}</div>
        <div class="stat-label">已学习天数</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${state.progress.xp}</div>
        <div class="stat-label">累计经验 XP</div>
      </div>
    </div>

    <div class="section-head">
      <h2 class="section-title">世界通关徽章墙</h2>
      <span class="section-sub">已点亮 ${state.progress.badges.length} / ${WORLD_BADGES.length} 枚</span>
    </div>
    <div class="badge-grid">${badgesHtml}</div>

    <div class="section-head">
      <h2 class="section-title">我已经能说出的句子</h2>
      <span class="section-sub">点击小喇叭听发音跟读</span>
    </div>
    <div class="takeaway-list">${sentHtml}</div>
  `;

  bindSpeakButtons();
}

function bindSpeakButtons() {
  mainEl.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', () => speakEnglish(btn.dataset.speak));
  });
}

/* ======================== 单关教学引擎 ======================== */
function renderLessonHeader() {
  if (state.isMistakeMode) {
    return `
      <div class="lesson-topbar">
        <button type="button" class="btn-ghost" id="exit-lesson-btn">← 返回错题本</button>
        <div class="stage-dots">
          <span class="stage-dot-pill active">错题专项巩固</span>
        </div>
      </div>
    `;
  }
  const steps = [
    { key: 'scene', label: '1 场景' },
    { key: 'bridge', label: '2 中文桥接' },
    { key: 'practice', label: '3 练习' },
    { key: 'summary', label: '4 成果' },
  ];
  const order = ['scene', 'bridge', 'practice', 'summary'];
  const curIdx = order.indexOf(state.step);
  const pills = steps.map((s, idx) => {
    const cls = idx === curIdx ? 'active' : (idx < curIdx ? 'done' : '');
    return `<span class="stage-dot-pill ${cls}">${s.label}</span>`;
  }).join('');

  return `
    <div class="lesson-topbar">
      <button type="button" class="btn-ghost" id="exit-lesson-btn">← 返回地图</button>
      <div class="stage-dots">${pills}</div>
    </div>
  `;
}

function renderSceneStep(lesson) {
  const exHtml = lesson.scene.examples.map((e) => `
    <div class="scene-example-item">
      <div>
        <div class="ex-en">${esc(e.en)}</div>
        <div class="ex-zh">${esc(e.zh)}</div>
      </div>
      <button type="button" class="speak-btn" data-speak="${esc(e.en)}" title="朗读">${speakIconSvg()}</button>
    </div>
  `).join('');

  const vocabHtml = lesson.scene.vocab.map((v) => `
    <div class="vocab-card">
      <div>
        <div class="vocab-en">${esc(v.word)}</div>
        <div class="vocab-zh">${esc(v.zh)}</div>
      </div>
      <button type="button" class="speak-btn" style="width:26px;height:26px;" data-speak="${esc(v.word)}" title="朗读">${speakIconSvg()}</button>
    </div>
  `).join('');

  mainEl.innerHTML = `
    ${renderLessonHeader()}
    <div class="card">
      <div class="scene-kicker">第 ${lesson.num} / ${ALL_LESSONS.length} 关 · ${esc(lesson.grammarTag)}</div>
      <h1 class="scene-title">${esc(lesson.scene.heading)}</h1>
      <p class="scene-desc">${esc(lesson.scene.desc)}</p>
      <div class="scene-goal-box">🎯 ${esc(lesson.scene.goal)}</div>

      <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">先听一听，这关学完就能说出：</div>
      <div class="scene-examples">${exHtml}</div>

      <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;">本关只需要这几个简单单词：</div>
      <div class="vocab-bar">${vocabHtml}</div>

      <div class="action-row">
        <button type="button" class="btn btn-primary" id="to-bridge-btn">下一步：看中文怎么变英文 →</button>
      </div>
    </div>
  `;

  document.getElementById('exit-lesson-btn')?.addEventListener('click', () => { state.tab = 'map'; render(); });
  document.getElementById('to-bridge-btn')?.addEventListener('click', () => {
    state.step = 'bridge';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  bindSpeakButtons();
}

function renderBridgeStep(lesson) {
  const b = lesson.bridge;
  const slotsHtml = b.slots.map((s) => `
    <div class="slot-box ${s.kind}">
      <div class="slot-role">${esc(s.role)}</div>
      <div class="slot-en">${esc(s.en)}</div>
      <div class="slot-zh">${esc(s.zh)}</div>
    </div>
  `).join('');

  mainEl.innerHTML = `
    ${renderLessonHeader()}
    <div class="card">
      <div class="scene-kicker">四步中文桥接 · 第 ${lesson.num} 关</div>
      <h1 class="scene-title">${esc(lesson.title)}</h1>

      <div class="bridge-steps">
        <div class="bridge-step-card">
          <div class="bridge-step-label">第 1 步 · 先想中文意思</div>
          <div style="font-size:18px;font-weight:600;">${esc(b.zhSentence)}</div>
        </div>

        <div class="bridge-step-card">
          <div class="bridge-step-label">第 2 & 3 步 · 排好英文位置，放进单词</div>
          <div class="slot-row">${slotsHtml}</div>
        </div>

        <div class="bridge-step-card">
          <div class="bridge-step-label">第 4 步 · 组合成完整英文</div>
          <div class="final-sentence-box">
            <div>
              <div class="ex-en" style="font-size:21px;font-weight:700;">${esc(b.enSentence)}</div>
              <div class="ex-zh">${esc(b.zhSentence)}</div>
            </div>
            <button type="button" class="speak-btn" data-speak="${esc(b.enSentence)}" title="朗读">${speakIconSvg()}</button>
          </div>
        </div>
      </div>

      <div class="bridge-tip">💡 <strong>避坑提醒：</strong>${esc(b.tip)}</div>

      <div class="action-row">
        <button type="button" class="btn btn-primary" id="to-practice-btn">看懂了，开始 6 题闯关 →</button>
        <button type="button" class="btn btn-secondary" id="back-scene-btn">上一步</button>
      </div>
    </div>
  `;

  document.getElementById('exit-lesson-btn')?.addEventListener('click', () => { state.tab = 'map'; render(); });
  document.getElementById('back-scene-btn')?.addEventListener('click', () => { state.step = 'scene'; render(); });
  document.getElementById('to-practice-btn')?.addEventListener('click', () => {
    addXp(10);
    state.step = 'practice';
    state.exIdx = 0;
    state.exState = newExState();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  bindSpeakButtons();
}

/* ==================== 练习渲染与判定 ==================== */
function typeLabel(type) {
  return {
    choice: '选择题 · 基础识别',
    fill: '填空题 · 结构搭配',
    order: '排语序 · 词序直觉',
    compose: '中文造句 · 独立表达',
  }[type] || '练习';
}

function diagnoseCompose(userVal, ex) {
  const norm = normalizeAnswer(userVal);
  const words = norm.split(' ').filter(Boolean);
  const checks = ex.checks || {};
  const results = [];
  if (checks.subject) {
    const ok = checks.subject.some((w) => words.includes(w));
    results.push({ label: ok ? '✓ 主语正确' : '检查主语', ok });
  }
  if (checks.verb) {
    const ok = checks.verb.some((w) => words.includes(w));
    results.push({ label: ok ? '✓ 动词/连词正确' : '检查动词/连词', ok });
  }
  if (checks.article) {
    const ok = checks.article.some((w) => words.includes(w));
    results.push({ label: ok ? '✓ 小标签正确' : '别漏 a/an/the', ok });
  }
  if (checks.object) {
    const ok = checks.object.some((w) => words.includes(w));
    results.push({ label: ok ? '✓ 核心词正确' : '检查核心词拼写', ok });
  }
  return results;
}

function renderPracticeStep() {
  const pool = getExercisePool();
  const ex = pool[state.exIdx];
  const es = state.exState;
  const pct = Math.round(((state.exIdx + 1) / pool.length) * 100);
  const locked = es.status === 'ok' || es.status === 'teach';

  let interactHtml = '';
  if (ex.type === 'choice') {
    const sentHtml = ex.sentence
      ? `<div class="q-sentence-box"><span>${esc(ex.sentence).replace('___', '<span class="blank-slot">&nbsp;</span>')}</span></div>`
      : '';
    const optsHtml = ex.options.map((o) => `
      <button type="button" class="option-btn ${es.selected === o ? 'selected' : ''}" data-opt="${esc(o)}" ${locked ? 'disabled' : ''}>
        ${esc(o)}
      </button>
    `).join('');
    interactHtml = `${sentHtml}<div class="option-grid">${optsHtml}</div>`;
  } else if (ex.type === 'fill') {
    const displayBefore = esc(ex.before || '');
    const displayAfter = esc(ex.after || '');
    interactHtml = `
      <div class="q-sentence-box">
        <span>${displayBefore}<span class="blank-slot">${es.inputVal ? esc(es.inputVal) : '&nbsp;'}</span>${displayAfter}</span>
      </div>
      <input type="text" class="fill-input" id="fill-input" value="${esc(es.inputVal)}" placeholder="${esc(ex.placeholder || '请输入对应的英文词')}" autocomplete="off" ${locked ? 'disabled' : ''} />
    `;
  } else if (ex.type === 'order') {
    const placedHtml = es.pickedIndices.length
      ? es.pickedIndices.map((wIdx, pos) => `
        <button type="button" class="word-tile placed" data-remove-pos="${pos}" ${locked ? 'disabled' : ''}>${esc(ex.words[wIdx])}</button>
      `).join('')
      : `<span class="order-placeholder">按顺序点击下方单词，组成句子…</span>`;
    const bankHtml = ex.words.map((w, wIdx) => {
      const used = es.pickedIndices.includes(wIdx);
      return `<button type="button" class="word-tile ${used ? 'used' : ''}" data-pick-idx="${wIdx}" ${used || locked ? 'disabled' : ''}>${esc(w)}</button>`;
    }).join('');
    interactHtml = `
      <div class="order-answer-zone">${placedHtml}</div>
      <div class="word-bank">${bankHtml}</div>
    `;
  } else if (ex.type === 'compose') {
    const chipsHtml = (ex.chips || []).map((c) => `<span class="hint-chip">${esc(c)}</span>`).join('');
    interactHtml = `
      <input type="text" class="compose-input" id="compose-input" value="${esc(es.inputVal)}" placeholder="在这里用英语写出来…" autocomplete="off" ${locked ? 'disabled' : ''} />
      ${es.showChips
        ? `<div class="hint-chips">${chipsHtml}</div>`
        : `<div style="margin-bottom:14px;"><button type="button" class="text-btn muted-btn" id="toggle-chips-btn" style="padding-left:0;">需要词汇提示？点我看备选词（已打乱顺序）</button></div>`}
    `;
  }

  let feedbackHtml = '';
  if (es.status === 'ok') {
    feedbackHtml = `
      <div class="feedback-card ok">
        <div class="fb-title">✅ 太棒了，回答正确！</div>
        <div class="fb-body">${esc(ex.explain2)}</div>
      </div>
    `;
  } else if (es.status === 'hint') {
    const diagHtml = es.diagChecks?.length
      ? `<div class="diag-list">${es.diagChecks.map((d) => `<span class="diag-pill ${d.ok ? 'pass' : 'fix'}">${esc(d.label)}</span>`).join('')}</div>`
      : '';
    feedbackHtml = `
      <div class="feedback-card hint">
        <div class="fb-title">💡 差一点点！先给你一个小提示，再试一次：</div>
        <div class="fb-body">${esc(ex.hint1)}${diagHtml}</div>
      </div>
    `;
  } else if (es.status === 'teach') {
    feedbackHtml = `
      <div class="feedback-card teach">
        <div class="fb-title">📖 没关系，我们再一起看一遍规律（已加入错题本）：</div>
        <div class="fb-body">${esc(ex.explain2)}</div>
      </div>
    `;
  }

  const canCheck =
    (ex.type === 'choice' && Boolean(es.selected)) ||
    (ex.type === 'fill' && Boolean(es.inputVal.trim())) ||
    (ex.type === 'order' && es.pickedIndices.length === ex.words.length) ||
    (ex.type === 'compose' && Boolean(es.inputVal.trim()));

  const isLast = state.exIdx === pool.length - 1;
  const actionBtn = locked
    ? `<button type="button" class="btn btn-primary" id="next-ex-btn">${isLast ? (state.isMistakeMode ? '完成专项复习 →' : '查看本关成果 →') : '继续下一题 →'}</button>`
    : `<button type="button" class="btn btn-primary" id="check-ex-btn" ${canCheck ? '' : 'disabled'}>检查答案</button>`;

  mainEl.innerHTML = `
    ${renderLessonHeader()}
    <div class="card">
      <div class="progress-track" style="margin-bottom:14px;"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="q-header-row">
        <span class="q-type-pill">${typeLabel(ex.type)}</span>
        <span class="q-counter">第 ${state.exIdx + 1} / ${pool.length} 题</span>
      </div>
      <h2 class="q-prompt">${esc(ex.prompt)}</h2>
      <p class="q-zh">中文意思：<strong>${esc(ex.zhHint)}</strong></p>

      ${interactHtml}
      ${feedbackHtml}

      <div class="action-row">
        ${actionBtn}
        ${!locked && ex.type === 'order' && es.pickedIndices.length ? `<button type="button" class="btn btn-secondary" id="clear-order-btn">重排</button>` : ''}
      </div>
    </div>
  `;

  document.getElementById('exit-lesson-btn')?.addEventListener('click', () => {
    state.tab = state.isMistakeMode ? 'mistakes' : 'map';
    render();
  });

  mainEl.querySelectorAll('[data-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (locked) return;
      es.selected = btn.dataset.opt;
      if (es.status === 'hint') es.status = 'idle';
      render();
    });
  });

  const fillInput = document.getElementById('fill-input');
  if (fillInput) {
    fillInput.addEventListener('input', () => {
      es.inputVal = fillInput.value;
      const btn = document.getElementById('check-ex-btn');
      if (btn) btn.disabled = !es.inputVal.trim();
    });
    fillInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && es.inputVal.trim() && !locked) checkExercise(ex);
    });
  }
  const composeInput = document.getElementById('compose-input');
  if (composeInput) {
    composeInput.addEventListener('input', () => {
      es.inputVal = composeInput.value;
      const btn = document.getElementById('check-ex-btn');
      if (btn) btn.disabled = !es.inputVal.trim();
    });
    composeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && es.inputVal.trim() && !locked) checkExercise(ex);
    });
  }
  document.getElementById('toggle-chips-btn')?.addEventListener('click', () => {
    es.showChips = true;
    render();
  });

  mainEl.querySelectorAll('[data-pick-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (locked) return;
      es.pickedIndices.push(Number(btn.dataset.pickIdx));
      if (es.status === 'hint') es.status = 'idle';
      render();
    });
  });
  mainEl.querySelectorAll('[data-remove-pos]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (locked) return;
      es.pickedIndices.splice(Number(btn.dataset.removePos), 1);
      render();
    });
  });
  document.getElementById('clear-order-btn')?.addEventListener('click', () => {
    es.pickedIndices = [];
    render();
  });

  document.getElementById('check-ex-btn')?.addEventListener('click', () => checkExercise(ex));
  document.getElementById('next-ex-btn')?.addEventListener('click', () => {
    if (state.exIdx < pool.length - 1) {
      state.exIdx++;
      state.exState = newExState();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      completeRound();
    }
  });
}

function checkExercise(ex) {
  const es = state.exState;
  let correct = false;

  if (ex.type === 'choice') {
    correct = es.selected === ex.answer;
  } else if (ex.type === 'fill') {
    const val = normalizeAnswer(es.inputVal);
    correct = ex.accepted.some((a) => normalizeAnswer(a) === val);
  } else if (ex.type === 'order') {
    const got = es.pickedIndices.map((i) => ex.words[i]).join(' ');
    correct = normalizeAnswer(got) === normalizeAnswer(ex.answer.join(' '));
  } else if (ex.type === 'compose') {
    const val = normalizeAnswer(es.inputVal);
    correct = ex.accepted.some((a) => normalizeAnswer(a) === val);
    es.diagChecks = diagnoseCompose(es.inputVal, ex);
  }

  if (correct) {
    es.status = 'ok';
    state.roundCorrect++;
    if (es.attempts === 0) state.roundFirstTryCorrect++;
    removeMistake(ex.id);
    addXp(ex.type === 'compose' ? 20 : 10);
  } else {
    es.attempts++;
    if (es.attempts === 1) {
      es.status = 'hint';
    } else {
      es.status = 'teach';
      addMistake(state.isMistakeMode ? ex._lessonId : state.activeLessonId, ex);
    }
  }
  render();
}

function completeRound() {
  if (state.isMistakeMode) {
    state.tab = 'mistakes';
    state.isMistakeMode = false;
    render();
    return;
  }
  const lesson = findLesson(state.activeLessonId);
  const total = lesson.exercises.length;
  const score = Math.round((state.roundCorrect / total) * 100);
  const prev = state.progress.lessons[lesson.id] || { mastery: 0, bestScore: 0, completedCount: 0 };

  let newMastery = 1;
  if (score >= 95 && state.roundFirstTryCorrect >= total - 1) newMastery = 4;
  else if (score >= 80) newMastery = 3;
  else if (score >= 50) newMastery = 2;

  state.progress.lessons[lesson.id] = {
    mastery: Math.max(prev.mastery, newMastery),
    bestScore: Math.max(prev.bestScore, score),
    completedCount: prev.completedCount + 1,
  };

  for (const t of lesson.takeaways) {
    if (!state.progress.completedSentences.some((s) => s.en === t.en)) {
      state.progress.completedSentences.push(t);
    }
  }
  checkWorldBadges();
  recordStudyDay();
  saveProgress();
  updateTopbar();

  state.step = 'summary';
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderSummaryStep(lesson) {
  const rec = state.progress.lessons[lesson.id];
  const mInfo = MASTERY_LABELS[rec ? rec.mastery : 1];
  const idx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null;

  const takeawaysHtml = lesson.takeaways.map((t) => `
    <div class="takeaway-item">
      <div>
        <div style="font-family:var(--font-serif);font-size:17px;font-weight:600;">${esc(t.en)}</div>
        <div style="font-size:13px;color:var(--text-secondary);">${esc(t.zh)}</div>
      </div>
      <button type="button" class="speak-btn" data-speak="${esc(t.en)}" title="朗读">${speakIconSvg()}</button>
    </div>
  `).join('');

  mainEl.innerHTML = `
    ${renderLessonHeader()}
    <div class="card">
      <div class="summary-hero">
        <div class="summary-badge-icon">${nextLesson ? '🎉' : '👑'}</div>
        <h1 class="summary-title">恭喜完成第 ${lesson.num} 关「${esc(lesson.title)}」</h1>
        <div class="summary-stats">
          <span class="stat-chip">本关掌握度：<span class="mastery-pill ${mInfo.cls}">${mInfo.label}</span></span>
          <span class="stat-chip">本次获得：+${state.roundXp} XP</span>
          <span class="stat-chip">通过题目：${state.roundCorrect} / ${lesson.exercises.length}</span>
        </div>
      </div>

      <div style="font-size:14px;font-weight:700;margin-bottom:8px;">今天你已经学会说出这几句英语（点击小喇叭跟读）：</div>
      <div class="takeaway-list">${takeawaysHtml}</div>

      <div class="action-row" style="justify-content:center;">
        <button type="button" class="btn btn-secondary" id="summary-retry-btn">再刷一遍巩固</button>
        ${nextLesson
          ? `<button type="button" class="btn btn-primary" id="summary-next-btn">进入第 ${nextLesson.num} 关：${esc(nextLesson.title)} →</button>`
          : `<button type="button" class="btn btn-primary" id="summary-profile-btn">查看我的毕业档案 →</button>`}
      </div>
    </div>
  `;

  document.getElementById('exit-lesson-btn')?.addEventListener('click', () => { state.tab = 'map'; render(); });
  document.getElementById('summary-retry-btn')?.addEventListener('click', () => startLesson(lesson.id));
  document.getElementById('summary-next-btn')?.addEventListener('click', () => startLesson(nextLesson.id));
  document.getElementById('summary-profile-btn')?.addEventListener('click', () => {
    state.tab = 'profile';
    render();
  });
  bindSpeakButtons();
}

/* ======================== 总渲染入口 ======================== */
function render() {
  updateTopbar();
  if (state.tab === 'home') return renderHome();
  if (state.tab === 'map') return renderMap();
  if (state.tab === 'mistakes') return renderMistakes();
  if (state.tab === 'profile') return renderProfile();
  if (state.tab === 'lesson') {
    const lesson = findLesson(state.activeLessonId);
    if (state.step === 'scene') return renderSceneStep(lesson);
    if (state.step === 'bridge') return renderBridgeStep(lesson);
    if (state.step === 'practice') return renderPracticeStep();
    return renderSummaryStep(lesson);
  }
}

/* ======================== 全局事件绑定 ======================== */
document.querySelectorAll('.nav-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.tab = btn.dataset.tab;
    state.isMistakeMode = false;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
});

document.getElementById('brand-home')?.addEventListener('click', (e) => {
  e.preventDefault();
  state.tab = 'home';
  state.isMistakeMode = false;
  render();
});

document.getElementById('reset-btn')?.addEventListener('click', () => {
  if (window.confirm('确定要清空全部学习记录、徽章与错题本吗？')) {
    localStorage.removeItem(STORAGE_KEY);
    state.progress = defaultProgress();
    state.tab = 'home';
    state.isMistakeMode = false;
    render();
  }
});

render();
