// 第三世界（学会表达动作 l-10..l-14） & 第四世界（时间魔法 l-15..l-20）
export const WORLD_3_4_LESSONS = [
  /* ===================== l-10 ===================== */
  {
    id: 'l-10', num: '10', worldId: 'w3',
    title: '我是、你是、他是', subtitle: '只解决一件事：用 am / is / are 介绍身份和状态。',
    grammarTag: 'am / is / are', estMinutes: 10,
    scene: {
      heading: '今天，我们来介绍自己！',
      desc: '说“我是学生”“他很开心”时，英文中间必须架一座小桥：am / is / are。',
      goal: '本关目标：记住固定搭配——I 配 am，You/We/They 配 are，He/She/It 配 is。',
      examples: [
        { en: 'I am a student.', zh: '我是一名学生。' },
        { en: 'He is happy.', zh: '他很开心。' },
        { en: 'They are friends.', zh: '他们是朋友。' },
      ],
      vocab: [
        { word: 'student', zh: '学生' }, { word: 'teacher', zh: '老师' },
        { word: 'happy', zh: '开心的' }, { word: 'today', zh: '今天' },
      ],
    },
    bridge: {
      zhSentence: '我今天很开心。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '状态小桥', en: 'am', zh: '（中文省略）', kind: 'verb' },
        { role: '怎么样', en: 'happy today', zh: '今天很开心', kind: 'obj' },
      ],
      enSentence: 'I am happy today.',
      tip: '中英差异提醒：中文说“他很开心”不用写“是”，但英文形容词前面必须补上 am / is / are！',
    },
    exercises: [
      { id: 'l10-e1', type: 'choice', errorType: '动词形式错误', prompt: '选出正确的词：', zhHint: '我是一名学生。', sentence: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 'am', hint1: '哪一个词是 I 的专属搭档？', explain2: 'I 永远搭配 am → I am a student.' },
      { id: 'l10-e2', type: 'choice', errorType: '动词形式错误', prompt: '选出正确的词：', zhHint: '她很开心。', sentence: 'She ___ happy.', options: ['am', 'is', 'are'], answer: 'is', hint1: 'He / She / It 共用同一个词。', explain2: '单数第三人称用 is → She is happy.' },
      { id: 'l10-e3', type: 'fill', errorType: '动词形式错误', prompt: '填上正确的词：', zhHint: '你是一名老师。', before: 'You ', after: ' a teacher.', placeholder: '从 am / is / are 中选一个输入', accepted: ['are'], hint1: 'You / We / They 都配 are。', explain2: 'You are a teacher.' },
      { id: 'l10-e4', type: 'fill', errorType: '动词形式错误', prompt: '填上正确的词：', zhHint: '他们是好朋友。', before: 'They ', after: ' good friends.', placeholder: '从 am / is / are 中选一个输入', accepted: ['are'], hint1: '复数主语配哪个？', explain2: 'They are good friends.' },
      { id: 'l10-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我今天很开心”：', zhHint: '我今天很开心。', words: ['happy', 'I', 'today', 'am'], answer: ['I', 'am', 'happy', 'today'], hint1: '先说 I am happy，时间放句尾。', explain2: '正确顺序：I am happy today.' },
      { id: 'l10-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我是一名老师”：', zhHint: '我是一名老师。', accepted: ['I am a teacher', "I'm a teacher"], chips: ['teacher', 'I', 'a', 'am'], checks: { subject: ['i', "i'm"], verb: ['am', "i'm"], article: ['a'], object: ['teacher'] }, hint1: '别漏掉 teacher 前面的小标签 a。', explain2: '标准答案：I am a teacher.' },
    ],
    takeaways: [
      { en: 'I am a student.', zh: '我是一名学生。' },
      { en: 'She is happy.', zh: '她很开心。' },
      { en: 'I am happy today.', zh: '我今天很开心。' },
    ],
  },

  /* ===================== l-11 ===================== */
  {
    id: 'l-11', num: '11', worldId: 'w3',
    title: '表达具体动作', subtitle: '只解决一件事：分清 I am a student 和 I study English。',
    grammarTag: '实义动词 vs be 动词', estMinutes: 10,
    scene: {
      heading: '为什么不能说 I am study English？',
      desc: '这是零基础最高频的坑！表达身份/状态用 am/is/are；表达具体动作直接用 study / go / play，不要再加 am。',
      goal: '本关目标：彻底分清“状态老板（be）”和“动作老板（实义动词）”。',
      examples: [
        { en: 'I am a student.', zh: '我是学生（身份 → 用 am）' },
        { en: 'I study English.', zh: '我学英语（动作 → 不用 am）' },
        { en: 'I go to school.', zh: '我去上学（动作 → 不用 am）' },
      ],
      vocab: [
        { word: 'study', zh: '学习' }, { word: 'English', zh: '英语' },
        { word: 'school', zh: '学校' }, { word: 'busy', zh: '忙的' },
      ],
    },
    bridge: {
      zhSentence: '我学习英语。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '动作（不加 am）', en: 'study', zh: '学习', kind: 'verb' },
        { role: '什么', en: 'English', zh: '英语', kind: 'obj' },
      ],
      enSentence: 'I study English.',
      tip: '一般现在时里，一句话只留一个老板：am/is/are 和 study/go/eat 不要同时站一起！',
    },
    exercises: [
      { id: 'l11-e1', type: 'choice', errorType: '动词形式错误', prompt: '哪一句“我学英语”是对的？', zhHint: 'study 已经是具体动作。', options: ['I am study English.', 'I study English.', 'I is study English.'], answer: 'I study English.', hint1: '动作老板已在岗，不需要再加 am。', explain2: '正确表达：I study English.' },
      { id: 'l11-e2', type: 'choice', errorType: '动词形式错误', prompt: '哪一句“我很忙”是对的？', zhHint: 'busy 是形容词（状态）。', options: ['I busy.', 'I am busy.', 'I do busy.'], answer: 'I am busy.', hint1: '形容词没有动作，需要 am 来帮忙。', explain2: 'busy 表示状态，必须搭配 am → I am busy.' },
      { id: 'l11-e3', type: 'fill', errorType: '动词形式错误', prompt: '填上表示“学习”的动词：', zhHint: '我每天学习英语。', before: 'I ', after: ' English every day.', placeholder: '输入对应的英文动词', accepted: ['study'], hint1: '5 个字母，以 s 开头。', explain2: '直接用实义动词 study → I study English every day.' },
      { id: 'l11-e4', type: 'fill', errorType: '动词形式错误', prompt: '表达身份“她是老师”，填上缺失的小桥：', zhHint: '她是一名老师。', before: 'She ', after: ' a teacher.', placeholder: '从 am / is / are 中选一个输入', accepted: ['is'], hint1: '这里是身份句，不是动作句。', explain2: 'She is a teacher.' },
      { id: 'l11-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我去上学”：', zhHint: '我去上学。', words: ['school', 'I', 'to', 'go'], answer: ['I', 'go', 'to', 'school'], hint1: '固定短语是 go to school。', explain2: '正确顺序：I go to school.' },
      { id: 'l11-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我学习英语”：', zhHint: '我学习英语。', accepted: ['I study English'], chips: ['English', 'study', 'I'], checks: { subject: ['i'], verb: ['study'], object: ['english'] }, hint1: '别多加 am，English 首字母大写。', explain2: '标准答案：I study English.' },
    ],
    takeaways: [
      { en: 'I study English.', zh: '我学习英语。' },
      { en: 'I am busy.', zh: '我很忙。' },
      { en: 'I go to school.', zh: '我去上学。' },
    ],
  },

  /* ===================== l-12 ===================== */
  {
    id: 'l-12', num: '12', worldId: 'w3',
    title: '动作后面加什么？', subtitle: '只解决一件事：人放在动词后面要换成宾格（me/him/her/them）。',
    grammarTag: '人称代词宾格', estMinutes: 8,
    scene: {
      heading: '“我喜欢她”不能说 I like she！',
      desc: '同一拨人称词，站在动词前面（主动做事）和站在动词后面（接受动作），长得不一样：I → me，he → him，she → her，we → us，they → them。',
      goal: '本关目标：记住动词后面的人称要变“宾格”。',
      examples: [
        { en: 'She helps me.', zh: '她帮助我。（不用 I）' },
        { en: 'I know him.', zh: '我认识他。（不用 he）' },
        { en: 'We like them.', zh: '我们喜欢他们。（不用 they）' },
      ],
      vocab: [
        { word: 'me', zh: '我（宾格）' }, { word: 'him / her', zh: '他 / 她（宾格）' },
        { word: 'us / them', zh: '我们 / 他们（宾格）' }, { word: 'help', zh: '帮助' },
      ],
    },
    bridge: {
      zhSentence: '她帮助我。',
      slots: [
        { role: '动作前（主格）', en: 'She', zh: '她', kind: 'subj' },
        { role: '动作', en: 'helps', zh: '帮助', kind: 'verb' },
        { role: '动作后（宾格）', en: 'me', zh: '我', kind: 'obj' },
      ],
      enSentence: 'She helps me.',
      tip: '位置决定长相：动词前 → 主格（I / he / she / they）；动词后 → 宾格（me / him / her / them）。',
    },
    exercises: [
      { id: 'l12-e1', type: 'choice', errorType: '主语选择错误', prompt: '“我认识他”选哪个词？', zhHint: '我认识他。', sentence: 'I know ___.', options: ['he', 'him', 'his'], answer: 'him', hint1: '他在动词 know 的后面。', explain2: '动词后面用宾格 him → I know him.' },
      { id: 'l12-e2', type: 'choice', errorType: '主语选择错误', prompt: '“他帮助我们”选哪个词？', zhHint: '他帮助我们。', sentence: 'He helps ___.', options: ['we', 'us', 'our'], answer: 'us', hint1: 'we 的宾格形式只有 2 个字母。', explain2: '动词后面用宾格 us → He helps us.' },
      { id: 'l12-e3', type: 'fill', errorType: '主语选择错误', prompt: '填入动词后表示“我”的词：', zhHint: '请帮助我。', before: 'Please help ', after: '.', placeholder: '输入宾格代词', accepted: ['me'], hint1: 'I 放到动词后面变成 2 个字母。', explain2: 'Please help me.' },
      { id: 'l12-e4', type: 'fill', errorType: '主语选择错误', prompt: '填入动词后表示“他们”的词：', zhHint: '我们喜欢他们。', before: 'We like ', after: '.', placeholder: '输入宾格代词', accepted: ['them'], hint1: 'they 变宾格，以 th 开头。', explain2: 'We like them.' },
      { id: 'l12-e5', type: 'order', errorType: '语序错误', prompt: '拼出“她帮助我”：', zhHint: '她帮助我。', words: ['me', 'She', 'helps'], answer: ['She', 'helps', 'me'], hint1: '主格在前，宾格在后。', explain2: '正确顺序：She helps me.' },
      { id: 'l12-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我认识他”：', zhHint: '我认识他。', accepted: ['I know him'], chips: ['him', 'I', 'know'], checks: { subject: ['i'], verb: ['know'], object: ['him'] }, hint1: '动词后面的“他”记得换成 him。', explain2: '标准答案：I know him.' },
    ],
    takeaways: [
      { en: 'Please help me.', zh: '请帮助我。' },
      { en: 'I know him.', zh: '我认识他。' },
      { en: 'We like them.', zh: '我们喜欢他们。' },
    ],
  },

  /* ===================== l-13 ===================== */
  {
    id: 'l-13', num: '13', worldId: 'w3',
    title: '我会做什么？', subtitle: '只解决一件事：can / could 后面永远接动词原形。',
    grammarTag: '情态动词 can / could', estMinutes: 8,
    scene: {
      heading: '表达“我会 / 我能 / 能不能”',
      desc: '加上 can（能/会）或 could（更礼貌的“能”），不管主语是谁，后面的动作都保持原形，超级省心！',
      goal: '本关目标：会用 can + 动词原形表达能力与请求。',
      examples: [
        { en: 'I can swim.', zh: '我会游泳。' },
        { en: 'She can sing well.', zh: '她唱歌唱得好。' },
        { en: 'Can you help me?', zh: '你能帮我吗？' },
      ],
      vocab: [
        { word: 'can', zh: '能；会' }, { word: 'swim', zh: '游泳' },
        { word: 'sing', zh: '唱歌' }, { word: 'cook', zh: '做饭' },
      ],
    },
    bridge: {
      zhSentence: '我会游泳。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '情态词', en: 'can', zh: '会/能', kind: 'verb' },
        { role: '动词原形', en: 'swim', zh: '游泳', kind: 'obj' },
      ],
      enSentence: 'I can swim.',
      tip: '省心规则：只要前面站着 can / could，后面的动词永远用原形，不加 s 也不加 to！',
    },
    exercises: [
      { id: 'l13-e1', type: 'choice', errorType: '动词形式错误', prompt: '“她会游泳”哪一句是对的？', zhHint: 'can 后面用动词原形。', options: ['She can swims.', 'She can swim.', 'She can to swim.'], answer: 'She can swim.', hint1: 'can 后面不用加 s，也不用加 to。', explain2: '正确表达：She can swim.' },
      { id: 'l13-e2', type: 'choice', errorType: '结构理解错误', prompt: '礼貌请求“你能帮我吗？”怎么问？', zhHint: '把 can 挪到句首。', options: ['You can help me?', 'Can you help me?', 'Do you can help me?'], answer: 'Can you help me?', hint1: 'can 问句直接把 can 放最前面。', explain2: 'Can you help me?（你能帮我吗？）' },
      { id: 'l13-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入表示“能/会”的情态词：', zhHint: '我会做饭。', before: 'I ', after: ' cook.', placeholder: '输入对应的情态词', accepted: ['can'], hint1: '3 个字母，以 c 开头。', explain2: 'I can cook.（我会做饭。）' },
      { id: 'l13-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入正确形式的动词“唱（sing）”：', zhHint: '他会唱歌。', before: 'He can ', after: '.', placeholder: '输入动词原形', accepted: ['sing'], hint1: 'can 后面直接放原形。', explain2: 'He can sing.' },
      { id: 'l13-e5', type: 'order', errorType: '语序错误', prompt: '拼出“你能帮我吗”：', zhHint: '你能帮我吗？', words: ['me', 'Can', 'help', 'you'], answer: ['Can', 'you', 'help', 'me'], hint1: '问句把 Can 放最前面。', explain2: '正确顺序：Can you help me?' },
      { id: 'l13-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我会游泳”：', zhHint: '我会游泳。', accepted: ['I can swim'], chips: ['swim', 'I', 'can'], checks: { subject: ['i'], verb: ['can'], object: ['swim'] }, hint1: '三个词：I + can + 原形动词。', explain2: '标准答案：I can swim.' },
    ],
    takeaways: [
      { en: 'I can swim.', zh: '我会游泳。' },
      { en: 'I can cook.', zh: '我会做饭。' },
      { en: 'Can you help me?', zh: '你能帮我吗？' },
    ],
  },

  /* ===================== l-14 ===================== */
  {
    id: 'l-14', num: '14', worldId: 'w3',
    title: '我想做什么？', subtitle: '只解决一件事：want / need / like 后面再跟动作，中间加 to。',
    grammarTag: 'want / need / like to do', estMinutes: 8,
    scene: {
      heading: '两个动作连在一起，中间架根 to',
      desc: '想说“我想睡觉”“我需要喝水”时，want 和 sleep 都是动词，不能直接贴在一起，中间要加个 to。',
      goal: '本关目标：掌握 want to / need to / like to + 动词原形。',
      examples: [
        { en: 'I want to sleep.', zh: '我想睡觉。' },
        { en: 'We need to go.', zh: '我们需要走了。' },
        { en: 'I like to read.', zh: '我喜欢阅读。' },
      ],
      vocab: [
        { word: 'want', zh: '想要' }, { word: 'need', zh: '需要' },
        { word: 'drink', zh: '喝' }, { word: 'water', zh: '水' },
      ],
    },
    bridge: {
      zhSentence: '我想睡觉。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '第一个动词 + to', en: 'want to', zh: '想要去', kind: 'verb' },
        { role: '第二个动作（原形）', en: 'sleep', zh: '睡觉', kind: 'obj' },
      ],
      enSentence: 'I want to sleep.',
      tip: '记住：两个实义动词直接见面会“打架”，用 to 把它们牵起来（want to sleep）！',
    },
    exercises: [
      { id: 'l14-e1', type: 'choice', errorType: '动词形式错误', prompt: '“我想睡觉”哪一句是对的？', zhHint: '两个动词之间要加 to。', options: ['I want sleep.', 'I want to sleep.', 'I want sleeping.'], answer: 'I want to sleep.', hint1: 'want 后面接动作时用什么牵线？', explain2: 'want to + 动词原形 → I want to sleep.' },
      { id: 'l14-e2', type: 'choice', errorType: '动词形式错误', prompt: '“我需要去”中间少了哪个词？', zhHint: '我需要走了。', sentence: 'I need ___ go.', options: ['to', 'am', 'is'], answer: 'to', hint1: 'need 和 go 都是动词。', explain2: 'I need to go.（我需要走了。）' },
      { id: 'l14-e3', type: 'fill', errorType: '动词形式错误', prompt: '填上牵线小词：', zhHint: '我想喝水。', before: 'I want ', after: ' drink water.', placeholder: '输入两个字母的小词', accepted: ['to'], hint1: 'want 后面接动作固定搭配它。', explain2: 'I want to drink water.' },
      { id: 'l14-e4', type: 'fill', errorType: '动词形式错误', prompt: '填上表示“需要”的动词：', zhHint: '我需要睡觉。', before: 'I ', after: ' to sleep.', placeholder: '输入对应的英文动词', accepted: ['need'], hint1: '4 个字母，以 n 开头。', explain2: 'I need to sleep.' },
      { id: 'l14-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我想喝水”：', zhHint: '我想喝水。', words: ['water', 'want', 'I', 'to', 'drink'], answer: ['I', 'want', 'to', 'drink', 'water'], hint1: '先说 I want to，再接 drink water。', explain2: '正确顺序：I want to drink water.' },
      { id: 'l14-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我想睡觉”：', zhHint: '我想睡觉。', accepted: ['I want to sleep'], chips: ['sleep', 'to', 'I', 'want'], checks: { subject: ['i'], verb: ['want'], object: ['sleep'] }, hint1: '两个动词之间别漏掉 to。', explain2: '标准答案：I want to sleep.' },
    ],
    takeaways: [
      { en: 'I want to sleep.', zh: '我想睡觉。' },
      { en: 'I want to drink water.', zh: '我想喝水。' },
      { en: 'I need to go.', zh: '我需要走了。' },
    ],
  },

  /* ===================== l-15 ===================== */
  {
    id: 'l-15', num: '15', worldId: 'w4',
    title: '每天都会发生的事', subtitle: '只解决一件事：用一般现在时说习惯和事实。',
    grammarTag: '一般现在时', estMinutes: 8,
    scene: {
      heading: '时间轴第 1 站：平时的习惯',
      desc: '每天起床、爱喝咖啡、太阳东升——这些“经常做”或“一直如此”的事，直接用动词原形（主语不是他/她/它时）。',
      goal: '本关目标：会用动词原形 + every day / always 说日常习惯。',
      examples: [
        { en: 'I drink water every day.', zh: '我每天喝水。' },
        { en: 'We walk to school.', zh: '我们步行上学。' },
        { en: 'They always read at night.', zh: '他们总是晚上看书。' },
      ],
      vocab: [
        { word: 'every day', zh: '每天' }, { word: 'always', zh: '总是' },
        { word: 'get up', zh: '起床' }, { word: 'early', zh: '早地' },
      ],
    },
    bridge: {
      zhSentence: '我每天早上喝牛奶。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '平时动作', en: 'drink milk', zh: '喝牛奶', kind: 'verb' },
        { role: '频率时间', en: 'every morning', zh: '每天早上', kind: 'obj' },
      ],
      enSentence: 'I drink milk every morning.',
      tip: '只要看见 every day / always / usually，就是日常习惯，主语是 I/you/we/they 就直接用动词原形。',
    },
    exercises: [
      { id: 'l15-e1', type: 'choice', errorType: '时态混淆', prompt: '表达“我每天很早起床”，选哪一个？', zhHint: '每天的习惯用一般现在时。', sentence: 'I ___ up early every day.', options: ['get', 'got', 'getting'], answer: 'get', hint1: '平时习惯直接用原形。', explain2: 'I get up early every day.' },
      { id: 'l15-e2', type: 'choice', errorType: '时态混淆', prompt: '哪个时间词最常和一般现在时搭档？', zhHint: '表示经常、每天的习惯。', options: ['yesterday', 'every day', 'tomorrow'], answer: 'every day', hint1: '不是昨天，也不是明天。', explain2: 'every day（每天）标志一般现在时。' },
      { id: 'l15-e3', type: 'fill', errorType: '时态混淆', prompt: '填入动词原形（喝 drink）：', zhHint: '我们每天喝茶。', before: 'We ', after: ' tea every day.', placeholder: '输入对应的动词原形', accepted: ['drink'], hint1: '原形即可，不用变形。', explain2: 'We drink tea every day.' },
      { id: 'l15-e4', type: 'fill', errorType: '时态混淆', prompt: '填入表示“总是”的副词：', zhHint: '我总是很早睡觉。', before: 'I ', after: ' sleep early.', placeholder: '输入对应的频率副词', accepted: ['always'], hint1: '6 个字母，以 a 开头。', explain2: 'I always sleep early.' },
      { id: 'l15-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我每天喝水”：', zhHint: '我每天喝水。', words: ['every day', 'water', 'I', 'drink'], answer: ['I', 'drink', 'water', 'every day'], hint1: '时间短语 every day 放句尾。', explain2: '正确顺序：I drink water every day.' },
      { id: 'l15-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我每天读书”：', zhHint: '我每天读书。', accepted: ['I read books every day', 'I read every day'], chips: ['every day', 'read', 'I', 'books'], checks: { subject: ['i'], verb: ['read'], object: ['book', 'books'] }, hint1: '先说 I read books，再把 every day 放最后。', explain2: '标准答案：I read books every day.' },
    ],
    takeaways: [
      { en: 'I get up early every day.', zh: '我每天早起。' },
      { en: 'I drink water every day.', zh: '我每天喝水。' },
      { en: 'I always sleep early.', zh: '我总是早睡。' },
    ],
  },

  /* ===================== l-16 ===================== */
  {
    id: 'l-16', num: '16', worldId: 'w4',
    title: '他和我有什么不同？', subtitle: '只解决一件事：主语是 He / She / It 时，动词尾巴加 -s / -es。',
    grammarTag: '第三人称单数', estMinutes: 10,
    scene: {
      heading: '为什么 I like，但 He likes？',
      desc: '一般现在时里，只要主语是“除你我之外的单个”（He / She / It / Tom / my mom），动词尾巴就必须多挂一个小 s！',
      goal: '本关目标：遇到 He / She / It 记得给动词加 -s / -es。',
      examples: [
        { en: 'I like tea. → He likes tea.', zh: '我喜欢茶 → 他喜欢茶' },
        { en: 'She reads books.', zh: '她读书。' },
        { en: 'Tom goes to school.', zh: '汤姆去上学。（go → goes）' },
      ],
      vocab: [
        { word: 'likes', zh: '喜欢（三单）' }, { word: 'goes', zh: '去（三单）' },
        { word: 'reads', zh: '读（三单）' }, { word: 'runs', zh: '跑（三单）' },
      ],
    },
    bridge: {
      zhSentence: '她喜欢牛奶。',
      slots: [
        { role: '第三人称单数', en: 'She', zh: '她', kind: 'subj' },
        { role: '动词加 -s', en: 'likes', zh: '喜欢', kind: 'verb' },
        { role: '什么', en: 'milk', zh: '牛奶', kind: 'obj' },
      ],
      enSentence: 'She likes milk.',
      tip: '小口诀：“你我之外单一个，动词尾巴加个 s（o/s/x/ch/sh 结尾加 es）”。',
    },
    exercises: [
      { id: 'l16-e1', type: 'choice', errorType: '动词形式错误', prompt: '选出正确形式：', zhHint: '他喜欢茶。', sentence: 'He ___ tea.', options: ['like', 'likes', 'liking'], answer: 'likes', hint1: '主语是 He（第三人称单数）。', explain2: 'He 后面动词要加 s → He likes tea.' },
      { id: 'l16-e2', type: 'choice', errorType: '动词形式错误', prompt: '选出正确形式：', zhHint: '汤姆每天去上学。', sentence: 'Tom ___ to school every day.', options: ['go', 'gos', 'goes'], answer: 'goes', hint1: 'go 以 o 结尾，三单加 es。', explain2: 'go 的三单形式是 goes → Tom goes to school every day.' },
      { id: 'l16-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入动词 read 的正确形式：', zhHint: '她每天读书。', before: 'She ', after: ' books every day.', placeholder: '输入第三人称单数形式', accepted: ['reads'], hint1: '主语是 She，动词尾巴要加 s。', explain2: 'She reads books every day.' },
      { id: 'l16-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入动词 run 的正确形式：', zhHint: '这只狗跑得很快。', before: 'The dog ', after: ' fast.', placeholder: '输入第三人称单数形式', accepted: ['runs'], hint1: 'The dog 是单数（相当于 It）。', explain2: 'The dog runs fast.' },
      { id: 'l16-e5', type: 'order', errorType: '语序错误', prompt: '拼出“他喜欢苹果”：', zhHint: '他喜欢苹果。', words: ['apples', 'likes', 'He'], answer: ['He', 'likes', 'apples'], hint1: 'He 放最前面，动词带 s。', explain2: '正确顺序：He likes apples.' },
      { id: 'l16-e6', type: 'compose', errorType: '动词形式错误', prompt: '自己写出“她喜欢茶”：', zhHint: '她喜欢茶。', accepted: ['She likes tea'], chips: ['tea', 'She', 'likes'], checks: { subject: ['she'], verb: ['likes'], object: ['tea'] }, hint1: '主语是 She，别忘了 like 尾巴加 s！', explain2: '标准答案：She likes tea.' },
    ],
    takeaways: [
      { en: 'He likes tea.', zh: '他喜欢茶。' },
      { en: 'She reads books every day.', zh: '她每天读书。' },
      { en: 'Tom goes to school every day.', zh: '汤姆每天去上学。' },
    ],
  },

  /* ===================== l-17 ===================== */
  {
    id: 'l-17', num: '17', worldId: 'w4',
    title: '事情正在发生', subtitle: '只解决一件事：用 be + 动词-ing 表示“正在做”。',
    grammarTag: '现在进行时', estMinutes: 8,
    scene: {
      heading: '时间轴第 2 站：此时此刻正在发生',
      desc: '平时说 I read，但“我现在正在读书”要把两个工具绑在一起：am/is/are + 动词-ing！',
      goal: '本关目标：掌握 am/is/are + doing 结构，别漏 be 也别漏 -ing。',
      examples: [
        { en: 'I am reading now.', zh: '我现在正在读书。' },
        { en: 'She is eating lunch.', zh: '她正在吃午饭。' },
        { en: 'They are playing games.', zh: '他们正在玩游戏。' },
      ],
      vocab: [
        { word: 'now', zh: '现在' }, { word: 'reading', zh: '正在读' },
        { word: 'eating', zh: '正在吃' }, { word: 'running', zh: '正在跑' },
      ],
    },
    bridge: {
      zhSentence: '我现在正在读书。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: 'be + 动词-ing', en: 'am reading', zh: '正在读', kind: 'verb' },
        { role: '此时此刻', en: 'now', zh: '现在', kind: 'obj' },
      ],
      enSentence: 'I am reading now.',
      tip: '这里 am 和 reading 是合法搭档！记住口诀：单独动词原形不能和 am 一起站；只有“正在做”（-ing）才能配 am/is/are！',
    },
    exercises: [
      { id: 'l17-e1', type: 'choice', errorType: '时态混淆', prompt: '表达“她现在正在吃苹果”：', zhHint: '此时此刻正在发生。', sentence: 'She ___ apples now.', options: ['eats', 'is eating', 'eating'], answer: 'is eating', hint1: '“正在做”需要 is 和 -ing 同时在场。', explain2: 'She is eating apples now.' },
      { id: 'l17-e2', type: 'choice', errorType: '动词形式错误', prompt: '哪一句“我正在睡觉”是对的？', zhHint: '别漏掉 am，也别漏 -ing。', options: ['I sleeping now.', 'I am sleep now.', 'I am sleeping now.'], answer: 'I am sleeping now.', hint1: 'be + doing 两件缺一不可。', explain2: 'I am sleeping now.' },
      { id: 'l17-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入动词 read 的“正在做”形式：', zhHint: '我正在读书。', before: 'I am ', after: ' now.', placeholder: '输入动词的 -ing 形式', accepted: ['reading'], hint1: '在 read 尾巴直接加 ing。', explain2: 'I am reading now.' },
      { id: 'l17-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入缺少的 be 动词：', zhHint: '他们正在玩游戏。', before: 'They ', after: ' playing games.', placeholder: '从 am / is / are 中选一个输入', accepted: ['are'], hint1: 'They 后面搭配哪个？', explain2: 'They are playing games.' },
      { id: 'l17-e5', type: 'order', errorType: '语序错误', prompt: '拼出“她正在吃午饭”：', zhHint: '她正在吃午饭。', words: ['lunch', 'is', 'She', 'eating'], answer: ['She', 'is', 'eating', 'lunch'], hint1: 'is 和 eating 紧紧挨着。', explain2: '正确顺序：She is eating lunch.' },
      { id: 'l17-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我正在读书”：', zhHint: '我正在读书。', accepted: ['I am reading', 'I am reading now', "I'm reading", "I'm reading now"], chips: ['reading', 'am', 'I'], checks: { subject: ['i', "i'm"], verb: ['am', "i'm"], object: ['reading'] }, hint1: '记住 be + -ing 缺一不可。', explain2: '标准答案：I am reading.' },
    ],
    takeaways: [
      { en: 'I am reading now.', zh: '我现在正在读书。' },
      { en: 'She is eating lunch.', zh: '她正在吃午饭。' },
      { en: 'They are playing games.', zh: '他们正在玩游戏。' },
    ],
  },

  /* ===================== l-18 ===================== */
  {
    id: 'l-18', num: '18', worldId: 'w4',
    title: '昨天发生了什么？', subtitle: '只解决一件事：把动作拨回过去（-ed 或常用不规则变化）。',
    grammarTag: '一般过去时', estMinutes: 10,
    scene: {
      heading: '时间轴第 3 站：已经发生过的事',
      desc: '说“昨天、上周”的事，把动词尾巴加上 -ed，常见不规则词记几个高频的就行（go→went, eat→ate）。',
      goal: '本关目标：会用过去式表达昨天/过去做过的事。',
      examples: [
        { en: 'I walked home yesterday.', zh: '我昨天走回家的。' },
        { en: 'She went to school.', zh: '她去学校了。（go → went）' },
        { en: 'We ate apples.', zh: '我们吃了苹果。（eat → ate）' },
      ],
      vocab: [
        { word: 'yesterday', zh: '昨天' }, { word: 'last week', zh: '上周' },
        { word: 'went', zh: '去（过去式）' }, { word: 'ate', zh: '吃（过去式）' },
      ],
    },
    bridge: {
      zhSentence: '我昨天去了学校。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '动词过去式', en: 'went', zh: '去了', kind: 'verb' },
        { role: '地点 + 过去时间', en: 'to school yesterday', zh: '去学校（昨天）', kind: 'obj' },
      ],
      enSentence: 'I went to school yesterday.',
      tip: '时间一跳到“yesterday / last week”，动词就要跟着换成过去式！',
    },
    exercises: [
      { id: 'l18-e1', type: 'choice', errorType: '时态混淆', prompt: '“我昨天打扫了房间”选哪个动词？', zhHint: 'yesterday 是过去时间。', sentence: 'I ___ my room yesterday.', options: ['clean', 'cleaned', 'cleaning'], answer: 'cleaned', hint1: '规则动词变过去式在尾巴加什么？', explain2: 'clean 的过去式是 cleaned → I cleaned my room yesterday.' },
      { id: 'l18-e2', type: 'choice', errorType: '时态混淆', prompt: '“她昨天去了公园”：', zhHint: 'go 的不规则过去式。', sentence: 'She ___ to the park yesterday.', options: ['go', 'goed', 'went'], answer: 'went', hint1: 'go 是不规则动词，4 个字母，以 w 开头。', explain2: 'go 的过去式是 went → She went to the park yesterday.' },
      { id: 'l18-e3', type: 'fill', errorType: '时态混淆', prompt: '填入 walk 的过去式：', zhHint: '我昨天走回家。', before: 'I ', after: ' home yesterday.', placeholder: '输入动词过去式', accepted: ['walked'], hint1: '规则变化，尾巴加 ed。', explain2: 'I walked home yesterday.' },
      { id: 'l18-e4', type: 'fill', errorType: '时态混淆', prompt: '填入 eat 的不规则过去式：', zhHint: '我们昨天吃了苹果。', before: 'We ', after: ' apples yesterday.', placeholder: '输入动词过去式', accepted: ['ate'], hint1: '3 个字母，把 eat 字母顺序重新排一下！', explain2: 'eat 的过去式是 ate → We ate apples yesterday.' },
      { id: 'l18-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我昨天去了学校”：', zhHint: '我昨天去了学校。', words: ['yesterday', 'went', 'I', 'to school'], answer: ['I', 'went', 'to school', 'yesterday'], hint1: 'yesterday 放在句子最后。', explain2: '正确顺序：I went to school yesterday.' },
      { id: 'l18-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我昨天走回家”：', zhHint: '我昨天走回家。', accepted: ['I walked home yesterday'], chips: ['yesterday', 'walked', 'I', 'home'], checks: { subject: ['i'], verb: ['walked'], object: ['home'] }, hint1: '别忘了把 walk 变成过去式 walked。', explain2: '标准答案：I walked home yesterday.' },
    ],
    takeaways: [
      { en: 'I walked home yesterday.', zh: '我昨天走回家了。' },
      { en: 'She went to the park yesterday.', zh: '她昨天去了公园。' },
      { en: 'We ate apples yesterday.', zh: '我们昨天吃了苹果。' },
    ],
  },

  /* ===================== l-19 ===================== */
  {
    id: 'l-19', num: '19', worldId: 'w4',
    title: '曾经发生过什么？', subtitle: '只解决一件事：用 have / has + 过去分词表示“已经/曾经”。',
    grammarTag: '现在完成时', estMinutes: 10,
    scene: {
      heading: '时间轴第 4 站：过去的事影响到了现在',
      desc: '想说“我已经吃完饭了（现在不饿）”“我读过这本书（现在知道内容）”，就用 have / has + 动词完成形态！',
      goal: '本关目标：认清 have / has + done 的基本画面感。',
      examples: [
        { en: 'I have finished it.', zh: '我已经做完它了。' },
        { en: 'She has cleaned the room.', zh: '她已经把房间打扫好了。' },
        { en: 'I have seen this film.', zh: '我看过这部电影。' },
      ],
      vocab: [
        { word: 'already', zh: '已经' }, { word: 'finished', zh: '完成（分词）' },
        { word: 'seen', zh: '看过（see 分词）' }, { word: 'film', zh: '电影' },
      ],
    },
    bridge: {
      zhSentence: '我已经完成作业了。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: 'have/has + 分词', en: 'have finished', zh: '已经完成', kind: 'verb' },
        { role: '什么', en: 'my work', zh: '我的工作/作业', kind: 'obj' },
      ],
      enSentence: 'I have finished my work.',
      tip: '小区分：I/you/we/they 配 have；he/she/it 配 has。它强调“到现在为止已经完成或有过经历”。',
    },
    exercises: [
      { id: 'l19-e1', type: 'choice', errorType: '时态混淆', prompt: '“我已经读完这本书了”：', zhHint: '主语是 I，用 have 还是 has？', sentence: 'I ___ finished this book.', options: ['have', 'has', 'am'], answer: 'have', hint1: 'I / you / we / they 配哪一个？', explain2: 'I have finished this book.' },
      { id: 'l19-e2', type: 'choice', errorType: '动词形式错误', prompt: '“她已经打扫好房间了”：', zhHint: '主语是 She（三单）。', sentence: 'She ___ cleaned the room.', options: ['have', 'has', 'is'], answer: 'has', hint1: 'He / She / It 要换成 has。', explain2: 'She has cleaned the room.' },
      { id: 'l19-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入 finish 的过去分词：', zhHint: '我已经完成它了。', before: 'I have ', after: ' it.', placeholder: '输入过去分词', accepted: ['finished'], hint1: '规则变化，尾巴加 ed。', explain2: 'I have finished it.' },
      { id: 'l19-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入 have 或 has：', zhHint: '他已经看过这部电影。', before: 'He ', after: ' seen this film.', placeholder: '从 have / has 中选一个输入', accepted: ['has'], hint1: 'He 是第三人称单数。', explain2: 'He has seen this film.' },
      { id: 'l19-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我已经完成它了”：', zhHint: '我已经完成它了。', words: ['it', 'finished', 'I', 'have'], answer: ['I', 'have', 'finished', 'it'], hint1: 'have 紧贴 finished。', explain2: '正确顺序：I have finished it.' },
      { id: 'l19-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我已经完成它了”：', zhHint: '我已经完成它了。', accepted: ['I have finished it'], chips: ['finished', 'I', 'it', 'have'], checks: { subject: ['i'], verb: ['have'], object: ['finished'] }, hint1: '结构：I + have + 分词 + it。', explain2: '标准答案：I have finished it.' },
    ],
    takeaways: [
      { en: 'I have finished it.', zh: '我已经完成它了。' },
      { en: 'She has cleaned the room.', zh: '她已经打扫好房间了。' },
      { en: 'He has seen this film.', zh: '他看过这部电影。' },
    ],
  },

  /* ===================== l-20 ===================== */
  {
    id: 'l-20', num: '20', worldId: 'w4',
    title: '明天我要做什么？', subtitle: '只解决一件事：用 will 或 be going to + 原形说将来计划。',
    grammarTag: '一般将来时', estMinutes: 8,
    scene: {
      heading: '时间轴第 5 站：把动作推向未来',
      desc: '说“明天、下周”打算做的事，只要在动词原形前面放个 will（将会），或者 am/is/are going to（打算去）。',
      goal: '本关目标：会用 will + 动词原形表达未来。',
      examples: [
        { en: 'I will go tomorrow.', zh: '我明天会去。' },
        { en: 'It will rain soon.', zh: '很快就要下雨了。' },
        { en: 'I am going to read.', zh: '我打算去读书。' },
      ],
      vocab: [
        { word: 'tomorrow', zh: '明天' }, { word: 'will', zh: '将要' },
        { word: 'soon', zh: '很快' }, { word: 'next week', zh: '下周' },
      ],
    },
    bridge: {
      zhSentence: '我明天会去公园。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: 'will + 原形', en: 'will go', zh: '将会去', kind: 'verb' },
        { role: '地点 + 将来时间', en: 'to the park tomorrow', zh: '明天去公园', kind: 'obj' },
      ],
      enSentence: 'I will go to the park tomorrow.',
      tip: '超省心：will 跟 can 一样，不管主语是谁都不会变，后面永远跟动词原形！',
    },
    exercises: [
      { id: 'l20-e1', type: 'choice', errorType: '动词形式错误', prompt: '“她明天会来”：', zhHint: 'will 后面用原形。', sentence: 'She will ___ tomorrow.', options: ['comes', 'come', 'came'], answer: 'come', hint1: 'will 后面不加 s，也不用过去式。', explain2: 'She will come tomorrow.' },
      { id: 'l20-e2', type: 'choice', errorType: '时态混淆', prompt: '哪个时间词表示“将来”？', zhHint: '配 will 使用。', options: ['yesterday', 'now', 'tomorrow'], answer: 'tomorrow', hint1: '意思是“明天”。', explain2: 'tomorrow（明天）用于一般将来时。' },
      { id: 'l20-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入表示“将会”的词：', zhHint: '很快就要下雨了。', before: 'It ', after: ' rain soon.', placeholder: '输入对应的助动词', accepted: ['will'], hint1: '4 个字母，以 w 开头。', explain2: 'It will rain soon.' },
      { id: 'l20-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入动词 go 的正确形式：', zhHint: '我明天打算去。', before: 'I will ', after: ' tomorrow.', placeholder: '输入动词原形', accepted: ['go'], hint1: 'will 后面永远跟原形。', explain2: 'I will go tomorrow.' },
      { id: 'l20-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我明天会读书”：', zhHint: '我明天会读书。', words: ['tomorrow', 'read', 'I', 'will'], answer: ['I', 'will', 'read', 'tomorrow'], hint1: 'tomorrow 放在最后。', explain2: '正确顺序：I will read tomorrow.' },
      { id: 'l20-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我明天会去”：', zhHint: '我明天会去。', accepted: ['I will go tomorrow'], chips: ['tomorrow', 'go', 'will', 'I'], checks: { subject: ['i'], verb: ['will'], object: ['go'] }, hint1: 'I + will + 原形动词 + tomorrow。', explain2: '标准答案：I will go tomorrow.' },
    ],
    takeaways: [
      { en: 'I will go tomorrow.', zh: '我明天会去。' },
      { en: 'It will rain soon.', zh: '很快就要下雨了。' },
      { en: 'She will come tomorrow.', zh: '她明天会来。' },
    ],
  },
];
