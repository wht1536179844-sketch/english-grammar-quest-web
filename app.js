import {
  STAGES,
  ROLE_OPTIONS,
  MOD_TYPE_OPTIONS,
  PATTERN_OPTIONS,
} from './data.js';

const STORAGE_KEY = 'english_grammar_quest_progress_v1';

/* ======================== 状态管理 ======================== */
const state = {
  stageIdx: 0,
  view: 'practice', // 'lesson' | 'practice' | 'summary'
  questionIdx: 0,
  // 当前题目的交互状态
  qState: null,
  // 折叠面板开关
  openRuleHint: false,
  openVocab: false,
  // 当轮答题记录 { [qId]: boolean }
  roundResults: {},
  // 持久化进度
  progress: loadProgress(),
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        currentStageIdx: parsed.currentStageIdx ?? 0,
        stages: parsed.stages ?? {},
      };
    }
  } catch {
    // 忽略损坏的存储
  }
  return { currentStageIdx: 0, stages: {} };
}

function saveProgress() {
  try {
    state.progress.currentStageIdx = state.stageIdx;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {
    // 忽略隐私模式配额错误
  }
}

/* ======================== 工具函数 ======================== */
function tokenizeSentence(sentence) {
  // 按空格拆成词，并剥离末尾标点以便单独渲染
  return sentence.split(/\s+/).map((raw, idx) => {
    const match = raw.match(/^([^.,!?;:]*)([.,!?;:]*)$/);
    return {
      idx,
      word: match ? match[1] : raw,
      punct: match ? match[2] : '',
      norm: (match ? match[1] : raw).toLowerCase(),
    };
  });
}

function arraysEqualAsSets(a, b) {
  const sa = [...new Set(a)].sort((x, y) => x - y);
  const sb = [...new Set(b)].sort((x, y) => x - y);
  return sa.length === sb.length && sa.every((v, i) => v === sb[i]);
}

function wordListToIndices(tokens, expectedWords) {
  // 按顺序匹配目标词组，避免重复词（如 the）误标
  const normExpected = expectedWords.map((w) => w.toLowerCase());
  const used = new Set();
  for (let start = 0; start <= tokens.length - normExpected.length; start++) {
    let ok = true;
    for (let k = 0; k < normExpected.length; k++) {
      if (tokens[start + k].norm !== normExpected[k]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      for (let k = 0; k < normExpected.length; k++) {
        used.add(start + k);
      }
      return [...used];
    }
  }
  // 回退：非连续匹配（如特殊句）
  const remaining = [...normExpected];
  tokens.forEach((tok) => {
    const pos = remaining.indexOf(tok.norm);
    if (pos !== -1) {
      used.add(tok.idx);
      remaining.splice(pos, 1);
    }
  });
  return [...used];
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function createInitialQState(stage, q) {
  if (stage.mode === 'sentence-check') {
    return {
      step: 1, // 1=判断成句, 2=双色涂色找主干
      completeChoice: null, // true | false | null
      step1Checked: false,
      step1Correct: false,
      brush: 'subj', // 'subj' | 'pred'
      marks: {}, // { [tokenIdx]: 'subj' | 'pred' }
      submitted: false,
      isCorrect: false,
    };
  }
  if (stage.mode === 'single-choice') {
    return {
      selected: null,
      submitted: false,
      isCorrect: false,
    };
  }
  if (stage.mode === 'component-mod') {
    return {
      chunkRoles: q.chunks.map(() => ''),
      modTarget: '',
      submitted: false,
      isCorrect: false,
    };
  }
  if (stage.mode === 'full-analysis') {
    return {
      step: 1, // 1=主干涂色+句型, 2=修饰语类型与对象
      brush: 'subj',
      marks: {},
      pattern: null,
      step1Checked: false,
      step1Correct: false,
      modSelections: q.modifiers.map(() => ({ type: '', target: '' })),
      submitted: false,
      isCorrect: false,
    };
  }
  return {};
}

function getCurrentStage() {
  return STAGES[state.stageIdx];
}

function getCurrentQuestion() {
  const stage = getCurrentStage();
  return stage.questions[state.questionIdx];
}

/* ======================== DOM 初始化 ======================== */
const els = {
  stageNav: document.getElementById('stage-nav'),
  mainContent: document.getElementById('main-content'),
  completedCount: document.getElementById('completed-count'),
  masteryCard: document.getElementById('mastery-card'),
  masteryTitle: document.getElementById('mastery-title'),
  masteryDesc: document.getElementById('mastery-desc'),
  masteryBarFill: document.getElementById('mastery-bar-fill'),
  masteryMeta: document.getElementById('mastery-meta'),
  menuToggle: document.getElementById('menu-toggle'),
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  resetProgressBtn: document.getElementById('reset-progress-btn'),
  brandHome: document.getElementById('brand-home'),
};

function closeMobileSidebar() {
  els.sidebar.classList.remove('open');
  els.sidebarBackdrop.classList.remove('open');
}

function selectStage(idx, view = 'practice') {
  state.stageIdx = idx;
  state.view = view;
  state.questionIdx = 0;
  state.roundResults = {};
  state.openRuleHint = false;
  state.openVocab = false;
  const stage = getCurrentStage();
  state.qState = createInitialQState(stage, stage.questions[0]);
  saveProgress();
  closeMobileSidebar();
  renderAll();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ======================== 侧边栏与总览渲染 ======================== */
function renderSidebar() {
  let doneCount = 0;
  let totalBestPct = 0;

  const html = STAGES.map((st, idx) => {
    const rec = state.progress.stages[st.id];
    const isDone = Boolean(rec && rec.completed);
    if (isDone) {
      doneCount++;
      totalBestPct += rec.bestPct ?? 100;
    }
    const active = idx === state.stageIdx ? 'active' : '';
    const statusHtml = isDone
      ? `<span class="stage-status-dot done" title="已通关，最高正确率 ${rec.bestPct}%">✓</span>`
      : `<span class="stage-status-dot pending">${st.questions.length}题</span>`;
    return `
      <button class="stage-nav-item ${active}" data-stage-idx="${idx}">
        <span class="stage-nav-left">
          <span class="stage-code">${st.code}</span>
          <span class="stage-name">${escapeHtml(st.shortTitle)}</span>
        </span>
        ${statusHtml}
      </button>
    `;
  }).join('');

  els.stageNav.innerHTML = html;
  els.stageNav.querySelectorAll('.stage-nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.stageIdx);
      selectStage(idx, 'practice');
    });
  });

  els.completedCount.textContent = String(doneCount);
  const pct = Math.round((doneCount / STAGES.length) * 100);
  const avgPct = doneCount > 0 ? Math.round(totalBestPct / doneCount) : null;
  els.masteryBarFill.style.width = `${pct}%`;
  els.masteryMeta.textContent = `当前进度 ${pct}% · 平均正确率 ${avgPct === null ? '—' : `${avgPct}%`}`;

  if (doneCount === STAGES.length) {
    els.masteryCard.classList.add('all-done');
    els.masteryTitle.textContent = '🎉 全部 6 关已通关';
    els.masteryDesc.textContent = '你已经走完成句判断、五大句型到综合长难句拆解的全部训练，随时可以重刷巩固。';
  } else {
    els.masteryCard.classList.remove('all-done');
    els.masteryTitle.textContent = `已完成 ${doneCount} / 6 关`;
    els.masteryDesc.textContent = '按顺序完成成句判断、五大句型与修饰拆解，全部记录自动保存在本地浏览器。';
  }
}

/* ======================== 通用组件 ======================== */
function renderHeaderBar(stage, view) {
  const backLabel = view === 'lesson' ? '进入本关练习 →' : '← 返回原理讲解';
  return `
    <button class="back-link" id="toggle-lesson-btn">${backLabel}</button>
    <div class="stage-header">
      <div class="stage-kicker">${stage.code} · ${escapeHtml(stage.shortTitle)}</div>
      <h1 class="stage-title">${escapeHtml(stage.title)}</h1>
      <p class="stage-subtitle">${escapeHtml(stage.subtitle)}</p>
    </div>
  `;
}

function renderProgressHeader(stage) {
  const total = stage.questions.length;
  const cur = state.questionIdx + 1;
  const pct = Math.round((cur / total) * 100);
  return `
    <div class="quiz-progress-wrap">
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="quiz-progress-row">
        <span class="quiz-mode-label">${escapeHtml(stage.shortTitle)}练习</span>
        <span>第 ${cur} / ${total} 题</span>
      </div>
    </div>
  `;
}

function renderAccordions(q) {
  const vocabHtml = (q.vocab || []).map((v) => `
    <div class="vocab-chip">
      <span class="vocab-word">${escapeHtml(v.word)}</span>
      <span class="vocab-pos">${escapeHtml(v.pos)}</span>
      <span class="vocab-zh">${escapeHtml(v.zh)}</span>
    </div>
  `).join('');

  return `
    <div class="accordion-group">
      <div class="accordion-item ${state.openRuleHint ? 'open' : ''}" id="acc-rule">
        <button class="accordion-trigger" type="button" data-acc="rule">
          <span>规则提示</span>
          <span class="accordion-chevron">⌄</span>
        </button>
        <div class="accordion-body">${escapeHtml(q.ruleHint || '先抓主干核心，再看其余附加修饰。')}</div>
      </div>
      <div class="accordion-item ${state.openVocab ? 'open' : ''}" id="acc-vocab">
        <button class="accordion-trigger" type="button" data-acc="vocab">
          <span>词义与生词（${(q.vocab || []).length}）</span>
          <span class="accordion-chevron">⌄</span>
        </button>
        <div class="accordion-body">
          <div class="vocab-grid">${vocabHtml || '<span>本题无生词提示。</span>'}</div>
        </div>
      </div>
    </div>
  `;
}

function bindAccordions() {
  els.mainContent.querySelectorAll('.accordion-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.acc === 'rule') {
        state.openRuleHint = !state.openRuleHint;
        document.getElementById('acc-rule')?.classList.toggle('open', state.openRuleHint);
      } else {
        state.openVocab = !state.openVocab;
        document.getElementById('acc-vocab')?.classList.toggle('open', state.openVocab);
      }
    });
  });
}

function renderNextButton(stage, disabled = false) {
  const isLast = state.questionIdx === stage.questions.length - 1;
  return `<button class="btn btn-primary" id="next-q-btn" ${disabled ? 'disabled' : ''}>${isLast ? '查看本关结果 →' : '下一题 →'}</button>`;
}

function renderPrevButton() {
  if (state.questionIdx === 0) return '';
  return `<button class="btn btn-secondary" id="prev-q-btn">上一题</button>`;
}

function bindPrevNext(stage) {
  document.getElementById('prev-q-btn')?.addEventListener('click', () => {
    if (state.questionIdx > 0) {
      state.questionIdx--;
      state.openRuleHint = false;
      state.openVocab = false;
      state.qState = createInitialQState(stage, stage.questions[state.questionIdx]);
      renderAll();
    }
  });
  document.getElementById('next-q-btn')?.addEventListener('click', () => {
    if (state.questionIdx < stage.questions.length - 1) {
      state.questionIdx++;
      state.openRuleHint = false;
      state.openVocab = false;
      state.qState = createInitialQState(stage, stage.questions[state.questionIdx]);
      renderAll();
    } else {
      finishStage(stage);
    }
  });
}

function finishStage(stage) {
  const total = stage.questions.length;
  const correct = stage.questions.filter((q) => state.roundResults[q.id]).length;
  const pct = Math.round((correct / total) * 100);
  const prev = state.progress.stages[stage.id];
  state.progress.stages[stage.id] = {
    completed: true,
    bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
    lastPct: pct,
    lastCorrect: correct,
    total,
  };
  saveProgress();
  state.view = 'summary';
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ======================== 原理讲解视图 ======================== */
function renderLessonView(stage) {
  const blocksHtml = stage.lesson.blocks.map((b) => {
    let inner = `<h3>${escapeHtml(b.heading)}</h3>`;
    if (b.body) inner += `<p>${escapeHtml(b.body)}</p>`;
    if (b.formulas) {
      inner += `<div class="formula-row">${b.formulas.map((f) => `<span class="formula-pill">${escapeHtml(f)}</span>`).join('')}</div>`;
    }
    if (b.table) {
      const rows = b.table.map((r) => `
        <tr>
          <td><strong>${escapeHtml(r.col1)}</strong></td>
          <td>${escapeHtml(r.col2)}</td>
          ${r.col3 ? `<td class="mono-en">${escapeHtml(r.col3)}</td>` : ''}
        </tr>
      `).join('');
      inner += `<table class="lesson-table"><tbody>${rows}</tbody></table>`;
    }
    if (b.example) {
      inner += `
        <div class="example-mini">
          <div class="example-mini-en">${escapeHtml(b.example.en)}</div>
          <div class="example-mini-zh">${escapeHtml(b.example.zh)}</div>
        </div>
      `;
    }
    return `<div class="lesson-block">${inner}</div>`;
  }).join('');

  els.mainContent.innerHTML = `
    ${renderHeaderBar(stage, 'lesson')}
    <div class="card">
      <div class="lesson-grid">${blocksHtml}</div>
      <div class="action-row">
        <button class="btn btn-primary" id="start-practice-btn">开始本关练习（${stage.questions.length} 题）→</button>
      </div>
    </div>
  `;

  document.getElementById('toggle-lesson-btn')?.addEventListener('click', () => {
    state.view = 'practice';
    renderAll();
  });
  document.getElementById('start-practice-btn')?.addEventListener('click', () => {
    state.view = 'practice';
    renderAll();
  });
}

/* ======================== 结算页视图 ======================== */
function renderSummaryView(stage) {
  const total = stage.questions.length;
  const correct = stage.questions.filter((q) => state.roundResults[q.id]).length;
  const pct = Math.round((correct / total) * 100);
  const hasNext = state.stageIdx < STAGES.length - 1;

  const listHtml = stage.questions.map((q, idx) => {
    const ok = Boolean(state.roundResults[q.id]);
    const displayText = q.sentence || (q.sentenceParts ? q.sentenceParts.map((p) => p.text).join('') : (q.segments ? q.segments.map((s) => s.text).join('') : ''));
    return `
      <div class="summary-item">
        <div>
          <div class="summary-item-en">${idx + 1}. ${escapeHtml(displayText)}</div>
        </div>
        <span class="${ok ? 'tag-ok' : 'tag-err'}">${ok ? '✓ 正确' : '待巩固'}</span>
      </div>
    `;
  }).join('');

  els.mainContent.innerHTML = `
    ${renderHeaderBar(stage, 'practice')}
    <div class="card">
      <div class="summary-hero">
        <div class="summary-badge">${pct >= 80 ? '✓' : '★'}</div>
        <div class="summary-score">${pct}%</div>
        <div class="summary-meta">本关答对 ${correct} / ${total} 题 · 已自动记录通关状态</div>
      </div>
      <div class="summary-list">${listHtml}</div>
      <div class="action-row" style="justify-content:center;">
        <button class="btn btn-secondary" id="retry-stage-btn">重新练习本关</button>
        ${hasNext ? `<button class="btn btn-primary" id="go-next-stage-btn">进入下一关 →</button>` : `<button class="btn btn-primary" id="go-first-stage-btn">回到第 01 关复习</button>`}
      </div>
    </div>
  `;

  document.getElementById('toggle-lesson-btn')?.addEventListener('click', () => {
    state.view = 'lesson';
    renderAll();
  });
  document.getElementById('retry-stage-btn')?.addEventListener('click', () => {
    selectStage(state.stageIdx, 'practice');
  });
  document.getElementById('go-next-stage-btn')?.addEventListener('click', () => {
    selectStage(state.stageIdx + 1, 'practice');
  });
  document.getElementById('go-first-stage-btn')?.addEventListener('click', () => {
    selectStage(0, 'lesson');
  });
}

/* ======================== 双色涂色共享渲染 ======================== */
function renderBrushSentenceUI(tokens, qs, readonly, labels) {
  const tokensHtml = tokens.map((t) => {
    const role = qs.marks[t.idx] || '';
    const cls = ['word-token', role, readonly ? 'readonly' : ''].filter(Boolean).join(' ');
    return `<span class="${cls}" data-tok-idx="${t.idx}">${escapeHtml(t.word)}</span>${t.punct ? `<span class="punct-token">${escapeHtml(t.punct)}</span>` : ' '}`;
  }).join('');

  const subjSelected = tokens.filter((t) => qs.marks[t.idx] === 'subj').map((t) => t.word).join(' ');
  const predSelected = tokens.filter((t) => qs.marks[t.idx] === 'pred').map((t) => t.word).join(' ');

  return `
    <div class="sentence-box">
      <div class="sentence-text">${tokensHtml}</div>
    </div>
    ${readonly ? '' : `
      <div class="brush-toolbar">
        <div class="brush-group">
          <button type="button" class="brush-btn subj ${qs.brush === 'subj' ? 'active' : ''}" data-brush="subj">
            <span class="brush-dot subj"></span>${escapeHtml(labels.subj)}
          </button>
          <button type="button" class="brush-btn pred ${qs.brush === 'pred' ? 'active' : ''}" data-brush="pred">
            <span class="brush-dot pred"></span>${escapeHtml(labels.pred)}
          </button>
        </div>
        <button type="button" class="text-btn muted-btn" id="clear-marks-btn">清除标记</button>
      </div>
    `}
    <div class="selected-preview">
      <div class="selected-slot">
        <span class="slot-label subj">${escapeHtml(labels.subjShort)}</span>
        <span class="slot-value">${subjSelected ? escapeHtml(subjSelected) : '<span style="color:#9ca3af">未选择</span>'}</span>
      </div>
      <div class="selected-slot">
        <span class="slot-label pred">${escapeHtml(labels.predShort)}</span>
        <span class="slot-value">${predSelected ? escapeHtml(predSelected) : '<span style="color:#9ca3af">未选择</span>'}</span>
      </div>
    </div>
  `;
}

function bindBrushEvents(tokens, qs, readonly, rerender) {
  if (readonly) return;
  els.mainContent.querySelectorAll('.brush-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      qs.brush = btn.dataset.brush;
      rerender();
    });
  });
  els.mainContent.querySelectorAll('.word-token').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.tokIdx);
      if (qs.marks[idx] === qs.brush) {
        delete qs.marks[idx];
      } else {
        qs.marks[idx] = qs.brush;
      }
      rerender();
    });
  });
  document.getElementById('clear-marks-btn')?.addEventListener('click', () => {
    qs.marks = {};
    rerender();
  });
}

/* ======================== 第 01 关：成句判断 ======================== */
function renderStage1(stage, q) {
  const qs = state.qState;
  const tokens = tokenizeSentence(q.sentence);
  const showStep2 = q.isComplete && qs.step === 2;

  const stepperHtml = `
    <div class="stepper">
      <div class="step-pill ${qs.step === 1 && !qs.submitted ? 'active' : 'done'}">
        <span class="step-num">${qs.step === 2 || qs.submitted ? '✓' : '1'}</span>
        <span>判断成句</span>
      </div>
      <span class="step-line"></span>
      <div class="step-pill ${showStep2 ? 'active' : ''}">
        <span class="step-num">2</span>
        <span>找原句主干</span>
      </div>
    </div>
  `;

  let bodyHtml = '';
  if (!showStep2) {
    bodyHtml = `
      <h2 class="prompt-title">这段话能单独成句吗？</h2>
      <p class="prompt-hint">用“×× 是什么 / ×× 做什么 / ×× 怎么样”检查它有没有完整的主体和谓语陈述。</p>
      <div class="sentence-box">
        <div class="sentence-text">${escapeHtml(q.sentence)}</div>
      </div>
      <div class="radio-group">
        <button type="button" class="radio-option ${qs.completeChoice === true ? 'selected' : ''}" data-complete="true">
          <span class="radio-circle"></span><span>能成句（完整句子）</span>
        </button>
        <button type="button" class="radio-option ${qs.completeChoice === false ? 'selected' : ''}" data-complete="false">
          <span class="radio-circle"></span><span>不能成句（残缺片段）</span>
        </button>
      </div>
    `;
  } else {
    bodyHtml = `
      <h2 class="prompt-title">找出原句主干</h2>
      <p class="prompt-hint">淡天蓝标出“谁/什么”，淡薄荷绿标出“是什么/做什么/怎么样”。地点、时间等可有可无的修饰不用涂。</p>
      ${renderBrushSentenceUI(tokens, qs, qs.submitted, {
        subj: '标 谁 / 什么',
        pred: '标 是什么 / 做什么 / 怎么样',
        subjShort: '谁 / 什么',
        predShort: '做什么 / 怎么样',
      })}
    `;
  }

  let feedbackHtml = '';
  if (qs.submitted) {
    const subjText = q.subjectWords ? q.subjectWords.join(' ') : '';
    const predText = q.predicateWords ? q.predicateWords.join(' ') : '';
    feedbackHtml = `
      <div class="feedback-box ${qs.isCorrect ? 'ok' : 'err'}">
        <div class="feedback-title">${qs.isCorrect ? '回答正确！' : '这里需要调整一下'}</div>
        <div class="feedback-detail">${escapeHtml(q.explanation)}</div>
        ${q.isComplete ? `<div class="answer-chips"><div><strong>标准主干：</strong><span class="slot-label subj">${escapeHtml(subjText)}</span> + <span class="slot-label pred">${escapeHtml(predText)}</span></div></div>` : ''}
        <div class="feedback-translation"><strong>参考译文：</strong>${escapeHtml(q.translation)}</div>
      </div>
    `;
  } else if (qs.step === 1 && qs.step1Checked && !qs.step1Correct) {
    feedbackHtml = `
      <div class="feedback-box err">
        <div class="feedback-title">判断有误，再试一次</div>
        <div class="feedback-detail">${escapeHtml(q.ruleHint)}</div>
      </div>
    `;
  }

  let actionsHtml = '';
  if (qs.submitted) {
    actionsHtml = `${renderNextButton(stage)}${renderPrevButton()}`;
  } else if (!showStep2) {
    actionsHtml = `<button class="btn btn-primary" id="check-step1-btn" ${qs.completeChoice === null ? 'disabled' : ''}>检查答案</button>${renderPrevButton()}`;
  } else {
    const hasBoth = Object.values(qs.marks).includes('subj') && Object.values(qs.marks).includes('pred');
    actionsHtml = `<button class="btn btn-primary" id="check-step2-btn" ${hasBoth ? '' : 'disabled'}>检查主干</button><button class="btn btn-secondary" id="back-step1-btn">上一步</button>`;
  }

  els.mainContent.innerHTML = `
    ${renderHeaderBar(stage, 'practice')}
    <div class="card">
      ${renderProgressHeader(stage)}
      ${stepperHtml}
      ${bodyHtml}
      ${renderAccordions(q)}
      ${feedbackHtml}
      <div class="action-row">${actionsHtml}</div>
    </div>
  `;

  document.getElementById('toggle-lesson-btn')?.addEventListener('click', () => {
    state.view = 'lesson';
    renderAll();
  });
  bindAccordions();
  bindPrevNext(stage);

  els.mainContent.querySelectorAll('[data-complete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (qs.submitted) return;
      qs.completeChoice = btn.dataset.complete === 'true';
      qs.step1Checked = false;
      renderAll();
    });
  });

  document.getElementById('check-step1-btn')?.addEventListener('click', () => {
    qs.step1Checked = true;
    qs.step1Correct = qs.completeChoice === q.isComplete;
    if (qs.step1Correct) {
      if (q.isComplete) {
        qs.step = 2;
      } else {
        qs.submitted = true;
        qs.isCorrect = true;
        state.roundResults[q.id] = true;
      }
    }
    renderAll();
  });

  document.getElementById('back-step1-btn')?.addEventListener('click', () => {
    qs.step = 1;
    renderAll();
  });

  bindBrushEvents(tokens, qs, qs.submitted, renderAll);

  document.getElementById('check-step2-btn')?.addEventListener('click', () => {
    const expSubj = wordListToIndices(tokens, q.subjectWords);
    const expPred = wordListToIndices(tokens, q.predicateWords);
    const gotSubj = Object.entries(qs.marks).filter(([, v]) => v === 'subj').map(([k]) => Number(k));
    const gotPred = Object.entries(qs.marks).filter(([, v]) => v === 'pred').map(([k]) => Number(k));
    const ok = arraysEqualAsSets(gotSubj, expSubj) && arraysEqualAsSets(gotPred, expPred);
    qs.submitted = true;
    qs.isCorrect = ok;
    state.roundResults[q.id] = ok;
    renderAll();
  });
}

/* ======================== 第 02 / 04 / 05 关：单选 ======================== */
function renderSingleChoiceStage(stage, q) {
  const qs = state.qState;
  const options = q.options || stage.options;
  const isVertical = options.some((o) => o.length > 8);

  let sentenceHtml = '';
  if (q.sentenceParts) {
    sentenceHtml = q.sentenceParts.map((part) => {
      if (part.style) {
        return `<span class="chunk-mark ${escapeHtml(part.style)}">${escapeHtml(part.text)}</span>`;
      }
      return escapeHtml(part.text);
    }).join('');
  } else {
    sentenceHtml = escapeHtml(q.sentence);
  }

  const optionsHtml = options.map((opt) => {
    const sel = qs.selected === opt ? 'selected' : '';
    return `
      <button type="button" class="radio-option ${sel}" data-opt="${escapeHtml(opt)}">
        <span class="radio-circle"></span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `;
  }).join('');

  let feedbackHtml = '';
  if (qs.submitted) {
    feedbackHtml = `
      <div class="feedback-box ${qs.isCorrect ? 'ok' : 'err'}">
        <div class="feedback-title">${qs.isCorrect ? '回答正确！' : `正确答案：${escapeHtml(q.answer)}`}</div>
        <div class="feedback-detail">${escapeHtml(q.explanation)}</div>
        <div class="feedback-translation"><strong>参考译文：</strong>${escapeHtml(q.translation)}</div>
      </div>
    `;
  }

  els.mainContent.innerHTML = `
    ${renderHeaderBar(stage, 'practice')}
    <div class="card">
      ${renderProgressHeader(stage)}
      <h2 class="prompt-title">${escapeHtml(stage.choicePrompt)}</h2>
      <div class="sentence-box">
        <div class="sentence-text">${sentenceHtml}</div>
      </div>
      <div class="radio-group ${isVertical ? 'vertical' : ''}">${optionsHtml}</div>
      ${renderAccordions(q)}
      ${feedbackHtml}
      <div class="action-row">
        ${qs.submitted
          ? `${renderNextButton(stage)}${renderPrevButton()}`
          : `<button class="btn btn-primary" id="submit-choice-btn" ${qs.selected ? '' : 'disabled'}>提交答案</button>${renderPrevButton()}`}
      </div>
    </div>
  `;

  document.getElementById('toggle-lesson-btn')?.addEventListener('click', () => {
    state.view = 'lesson';
    renderAll();
  });
  bindAccordions();
  bindPrevNext(stage);

  els.mainContent.querySelectorAll('[data-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (qs.submitted) return;
      qs.selected = btn.dataset.opt;
      renderAll();
    });
  });

  document.getElementById('submit-choice-btn')?.addEventListener('click', () => {
    const ok = qs.selected === q.answer;
    qs.submitted = true;
    qs.isCorrect = ok;
    state.roundResults[q.id] = ok;
    renderAll();
  });
}

/* ======================== 第 03 关：成分与修饰 ======================== */
function renderStage3(stage, q) {
  const qs = state.qState;

  const sentenceHtml = q.segments.map((seg) => {
    if (typeof seg.chunkIdx === 'number') {
      const num = q.chunks[seg.chunkIdx].num;
      return `<span class="chunk-sup">${num}</span><span class="chunk-mark">${escapeHtml(seg.text)}</span>`;
    }
    return escapeHtml(seg.text);
  }).join('');

  const chunkRowsHtml = q.chunks.map((c, idx) => {
    const opts = ROLE_OPTIONS.map((r) => `<option value="${escapeHtml(r)}" ${qs.chunkRoles[idx] === r ? 'selected' : ''}>${escapeHtml(r)}</option>`).join('');
    return `
      <div class="dropdown-row">
        <div class="dropdown-chunk-label">
          <span class="chunk-sup" style="vertical-align:middle;margin:0;">${c.num}</span>
          <span class="dropdown-chunk-text">${escapeHtml(c.text)}</span>
        </div>
        <select class="select-input" data-chunk-idx="${idx}" ${qs.submitted ? 'disabled' : ''}>
          <option value="">选择成分</option>
          ${opts}
        </select>
      </div>
    `;
  }).join('');

  const modOpts = q.modQuestion.options.map((o) => `<option value="${escapeHtml(o)}" ${qs.modTarget === o ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('');

  const allFilled = qs.chunkRoles.every(Boolean) && Boolean(qs.modTarget);

  let feedbackHtml = '';
  if (qs.submitted) {
    const ansLines = q.chunks.map((c) => `<div><strong>${c.num}. ${escapeHtml(c.text)}：</strong>${escapeHtml(c.answer)}</div>`).join('');
    feedbackHtml = `
      <div class="feedback-box ${qs.isCorrect ? 'ok' : 'err'}">
        <div class="feedback-title">${qs.isCorrect ? '全部判断正确！' : '部分选项有误，请看解析'}</div>
        <div class="feedback-detail">${escapeHtml(q.explanation)}</div>
        <div class="answer-chips">
          ${ansLines}
          <div><strong>修饰对象：</strong>${escapeHtml(q.modQuestion.answer)}</div>
        </div>
        <div class="feedback-translation"><strong>参考译文：</strong>${escapeHtml(q.translation)}</div>
      </div>
    `;
  }

  els.mainContent.innerHTML = `
    ${renderHeaderBar(stage, 'practice')}
    <div class="card">
      ${renderProgressHeader(stage)}
      <h2 class="prompt-title">判断三个语块的成分，并锁定修饰对象</h2>
      <div class="sentence-box">
        <div class="sentence-text">${sentenceHtml}</div>
      </div>
      <div class="dropdown-section">
        <div class="dropdown-section-title">每个标出的语块作什么成分？</div>
        <div class="dropdown-list">${chunkRowsHtml}</div>
      </div>
      <div class="dropdown-section">
        <div class="dropdown-section-title">修饰关系</div>
        <div class="dropdown-row">
          <div class="dropdown-chunk-label">
            <span class="dropdown-chunk-text" style="font-family:var(--font-sans);font-size:14px;">${escapeHtml(q.modQuestion.label)}</span>
          </div>
          <select class="select-input" id="mod-target-select" ${qs.submitted ? 'disabled' : ''}>
            <option value="">选择对象</option>
            ${modOpts}
          </select>
        </div>
      </div>
      ${renderAccordions(q)}
      ${feedbackHtml}
      <div class="action-row">
        ${qs.submitted
          ? `${renderNextButton(stage)}${renderPrevButton()}`
          : `<button class="btn btn-primary" id="submit-s3-btn" ${allFilled ? '' : 'disabled'}>提交答案</button>${renderPrevButton()}`}
      </div>
    </div>
  `;

  document.getElementById('toggle-lesson-btn')?.addEventListener('click', () => {
    state.view = 'lesson';
    renderAll();
  });
  bindAccordions();
  bindPrevNext(stage);

  els.mainContent.querySelectorAll('[data-chunk-idx]').forEach((sel) => {
    sel.addEventListener('change', () => {
      qs.chunkRoles[Number(sel.dataset.chunkIdx)] = sel.value;
      updateSubmitBtnState('submit-s3-btn', qs.chunkRoles.every(Boolean) && Boolean(qs.modTarget));
    });
  });

  document.getElementById('mod-target-select')?.addEventListener('change', (e) => {
    qs.modTarget = e.target.value;
    updateSubmitBtnState('submit-s3-btn', qs.chunkRoles.every(Boolean) && Boolean(qs.modTarget));
  });

  document.getElementById('submit-s3-btn')?.addEventListener('click', () => {
    const rolesOk = q.chunks.every((c, idx) => qs.chunkRoles[idx] === c.answer);
    const modOk = qs.modTarget === q.modQuestion.answer;
    const ok = rolesOk && modOk;
    qs.submitted = true;
    qs.isCorrect = ok;
    state.roundResults[q.id] = ok;
    renderAll();
  });
}

function updateSubmitBtnState(btnId, enabled) {
  const btn = document.getElementById(btnId);
  if (btn) btn.disabled = !enabled;
}

/* ======================== 第 06 关：两步综合拆句 ======================== */
function renderStage6(stage, q) {
  const qs = state.qState;
  const tokens = tokenizeSentence(q.sentence);

  const stepperHtml = `
    <div class="stepper">
      <div class="step-pill ${qs.step === 1 ? 'active' : 'done'}">
        <span class="step-num">${qs.step === 2 ? '✓' : '1'}</span>
        <span>主干与句型</span>
      </div>
      <span class="step-line"></span>
      <div class="step-pill ${qs.step === 2 ? 'active' : ''}">
        <span class="step-num">2</span>
        <span>修饰与关系</span>
      </div>
    </div>
  `;

  let bodyHtml = '';
  if (qs.step === 1) {
    const patternOpts = PATTERN_OPTIONS.map((p) => `
      <button type="button" class="radio-option ${qs.pattern === p ? 'selected' : ''}" data-pattern="${escapeHtml(p)}">
        <span class="radio-circle"></span><span>${escapeHtml(p)}</span>
      </button>
    `).join('');

    bodyHtml = `
      <h2 class="prompt-title">第一步：标出主干骨架，并选出基本句型</h2>
      <p class="prompt-hint">先剥离时间、原因、分词等修饰语，只涂最核心的“主语骨架”和“谓语骨架”。</p>
      ${renderBrushSentenceUI(tokens, qs, false, {
        subj: '标主语骨架',
        pred: '标谓语骨架',
        subjShort: '主语骨架',
        predShort: '谓语骨架',
      })}
      <div class="dropdown-section-title" style="margin-top:8px;">选择主干的基本句型</div>
      <div class="radio-group">${patternOpts}</div>
    `;
  } else {
    const modRowsHtml = q.modifiers.map((m, idx) => {
      const tOpts = MOD_TYPE_OPTIONS.map((t) => `<option value="${escapeHtml(t)}" ${qs.modSelections[idx].type === t ? 'selected' : ''}>${escapeHtml(t)}</option>`).join('');
      const targetOpts = m.targetOptions.map((o) => `<option value="${escapeHtml(o)}" ${qs.modSelections[idx].target === o ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('');
      return `
        <div class="dropdown-row dual">
          <div class="dropdown-chunk-label">
            <span class="chunk-sup" style="vertical-align:middle;margin:0;">${idx + 1}</span>
            <span class="dropdown-chunk-text">${escapeHtml(m.chunk)}</span>
          </div>
          <select class="select-input" data-mod-type="${idx}" ${qs.submitted ? 'disabled' : ''}>
            <option value="">选择类型</option>
            ${tOpts}
          </select>
          <select class="select-input" data-mod-target="${idx}" ${qs.submitted ? 'disabled' : ''}>
            <option value="">修饰对象</option>
            ${targetOpts}
          </select>
        </div>
      `;
    }).join('');

    bodyHtml = `
      <h2 class="prompt-title">第二步：判断每块修饰语的类型与挂载对象</h2>
      <div class="sentence-box">
        <div class="sentence-text">${escapeHtml(q.sentence)}</div>
      </div>
      <div class="dropdown-section">
        <div class="dropdown-list">${modRowsHtml}</div>
      </div>
    `;
  }

  let feedbackHtml = '';
  if (qs.step === 1 && qs.step1Checked && !qs.step1Correct) {
    feedbackHtml = `
      <div class="feedback-box err">
        <div class="feedback-title">主干或句型还有偏差</div>
        <div class="feedback-detail">请对照：主语骨架是 <strong>${escapeHtml(q.subjectWords.join(' '))}</strong>，谓语骨架是 <strong>${escapeHtml(q.predicateWords.join(' '))}</strong>，句型是 <strong>${escapeHtml(q.pattern)}</strong>。你可以调整后重试，也可以直接进入第二步。</div>
      </div>
    `;
  } else if (qs.submitted) {
    const ansLines = q.modifiers.map((m, i) => `<div><strong>${i + 1}. ${escapeHtml(m.chunk)}：</strong>${escapeHtml(m.typeAnswer)} → 修饰 <strong>${escapeHtml(m.targetAnswer)}</strong></div>`).join('');
    feedbackHtml = `
      <div class="feedback-box ${qs.isCorrect ? 'ok' : 'err'}">
        <div class="feedback-title">${qs.isCorrect ? '完整拆句通关！' : '拆句完成，请核对解析'}</div>
        <div class="feedback-detail">${escapeHtml(q.explanation)}</div>
        <div class="answer-chips">
          <div><strong>主干：</strong><span class="slot-label subj">${escapeHtml(q.subjectWords.join(' '))}</span> + <span class="slot-label pred">${escapeHtml(q.predicateWords.join(' '))}</span>（${escapeHtml(q.pattern)}）</div>
          ${ansLines}
        </div>
        <div class="feedback-translation"><strong>参考译文：</strong>${escapeHtml(q.translation)}</div>
      </div>
    `;
  }

  let actionsHtml = '';
  if (qs.step === 1) {
    const ready1 = Object.values(qs.marks).includes('subj') && Object.values(qs.marks).includes('pred') && Boolean(qs.pattern);
    actionsHtml = `
      <button class="btn btn-primary" id="submit-s6-step1" ${ready1 ? '' : 'disabled'}>提交主干与句型 →</button>
      ${qs.step1Checked && !qs.step1Correct ? `<button class="btn btn-secondary" id="skip-to-step2">继续第二步</button>` : ''}
      ${renderPrevButton()}
    `;
  } else if (!qs.submitted) {
    const ready2 = qs.modSelections.every((s) => s.type && s.target);
    actionsHtml = `
      <button class="btn btn-primary" id="submit-s6-step2" ${ready2 ? '' : 'disabled'}>提交拆句结果</button>
      <button class="btn btn-secondary" id="back-s6-step1">返回第一步</button>
    `;
  } else {
    actionsHtml = `${renderNextButton(stage)}${renderPrevButton()}`;
  }

  els.mainContent.innerHTML = `
    ${renderHeaderBar(stage, 'practice')}
    <div class="card">
      ${renderProgressHeader(stage)}
      ${stepperHtml}
      ${bodyHtml}
      ${renderAccordions(q)}
      ${feedbackHtml}
      <div class="action-row">${actionsHtml}</div>
    </div>
  `;

  document.getElementById('toggle-lesson-btn')?.addEventListener('click', () => {
    state.view = 'lesson';
    renderAll();
  });
  bindAccordions();
  bindPrevNext(stage);

  if (qs.step === 1) {
    bindBrushEvents(tokens, qs, false, renderAll);
    els.mainContent.querySelectorAll('[data-pattern]').forEach((btn) => {
      btn.addEventListener('click', () => {
        qs.pattern = btn.dataset.pattern;
        qs.step1Checked = false;
        renderAll();
      });
    });
    document.getElementById('submit-s6-step1')?.addEventListener('click', () => {
      const expSubj = wordListToIndices(tokens, q.subjectWords);
      const expPred = wordListToIndices(tokens, q.predicateWords);
      const gotSubj = Object.entries(qs.marks).filter(([, v]) => v === 'subj').map(([k]) => Number(k));
      const gotPred = Object.entries(qs.marks).filter(([, v]) => v === 'pred').map(([k]) => Number(k));
      const ok = arraysEqualAsSets(gotSubj, expSubj) && arraysEqualAsSets(gotPred, expPred) && qs.pattern === q.pattern;
      qs.step1Checked = true;
      qs.step1Correct = ok;
      if (ok) {
        qs.step = 2;
      }
      renderAll();
    });
    document.getElementById('skip-to-step2')?.addEventListener('click', () => {
      qs.step = 2;
      renderAll();
    });
  } else {
    els.mainContent.querySelectorAll('[data-mod-type]').forEach((sel) => {
      sel.addEventListener('change', () => {
        qs.modSelections[Number(sel.dataset.modType)].type = sel.value;
        updateSubmitBtnState('submit-s6-step2', qs.modSelections.every((s) => s.type && s.target));
      });
    });
    els.mainContent.querySelectorAll('[data-mod-target]').forEach((sel) => {
      sel.addEventListener('change', () => {
        qs.modSelections[Number(sel.dataset.modTarget)].target = sel.value;
        updateSubmitBtnState('submit-s6-step2', qs.modSelections.every((s) => s.type && s.target));
      });
    });
    document.getElementById('back-s6-step1')?.addEventListener('click', () => {
      qs.step = 1;
      renderAll();
    });
    document.getElementById('submit-s6-step2')?.addEventListener('click', () => {
      const modsOk = q.modifiers.every((m, idx) => {
        const s = qs.modSelections[idx];
        return s.type === m.typeAnswer && s.target === m.targetAnswer;
      });
      const ok = qs.step1Correct && modsOk;
      qs.submitted = true;
      qs.isCorrect = ok;
      state.roundResults[q.id] = ok;
      renderAll();
    });
  }
}

/* ======================== 总渲染入口 ======================== */
function renderAll() {
  renderSidebar();
  const stage = getCurrentStage();
  if (state.view === 'lesson') {
    renderLessonView(stage);
    return;
  }
  if (state.view === 'summary') {
    renderSummaryView(stage);
    return;
  }
  const q = getCurrentQuestion();
  if (stage.mode === 'sentence-check') {
    renderStage1(stage, q);
  } else if (stage.mode === 'single-choice') {
    renderSingleChoiceStage(stage, q);
  } else if (stage.mode === 'component-mod') {
    renderStage3(stage, q);
  } else if (stage.mode === 'full-analysis') {
    renderStage6(stage, q);
  }
}

/* ======================== 事件绑定与启动 ======================== */
els.menuToggle.addEventListener('click', () => {
  els.sidebar.classList.toggle('open');
  els.sidebarBackdrop.classList.toggle('open');
});

els.sidebarBackdrop.addEventListener('click', closeMobileSidebar);

els.brandHome.addEventListener('click', (e) => {
  e.preventDefault();
  selectStage(0, 'practice');
});

els.resetProgressBtn.addEventListener('click', () => {
  if (window.confirm('确定要重置全部 6 关的通关进度和正确率记录吗？')) {
    localStorage.removeItem(STORAGE_KEY);
    state.progress = { currentStageIdx: 0, stages: {} };
    selectStage(0, 'practice');
  }
});

// 初始化启动
state.stageIdx = Math.min(state.progress.currentStageIdx || 0, STAGES.length - 1);
state.qState = createInitialQState(STAGES[state.stageIdx], STAGES[state.stageIdx].questions[0]);
renderAll();
