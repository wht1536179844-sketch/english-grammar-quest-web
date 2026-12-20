// 第七世界（连接多个想法 l-31..l-35） & 第八世界（复杂句子挑战 l-36..l-40）
export const WORLD_7_8_LESSONS = [
  /* ===================== l-31 ===================== */
  {
    id: 'l-31', num: '31', worldId: 'w7',
    title: '把两句话连起来', subtitle: '只解决一件事：用 and（并且）/ but（但是）/ or（或者）连句。',
    grammarTag: '并列连词', estMinutes: 8,
    scene: {
      heading: '不再只说一蹦一蹦的短句！',
      desc: '用三个万能胶水词就能把两个短句粘在一起：并列用 and，转折用 but，选择用 or。',
      goal: '本关目标：按逻辑关系选对 and / but / or。',
      examples: [
        { en: 'I like tea and coffee.', zh: '我喜欢茶和咖啡。' },
        { en: 'He is young, but smart.', zh: '他很年轻，但很聪明。' },
        { en: 'Do you want tea or milk?', zh: '你想要茶还是牛奶？' },
      ],
      vocab: [
        { word: 'and', zh: '和；并且' }, { word: 'but', zh: '但是' },
        { word: 'or', zh: '或者；还是' }, { word: 'smart', zh: '聪明的' },
      ],
    },
    bridge: {
      zhSentence: '我很累，但是我很开心。',
      slots: [
        { role: '前一句', en: 'I am tired,', zh: '我很累', kind: 'subj' },
        { role: '转折胶水', en: 'but', zh: '但是', kind: 'verb' },
        { role: '后一句', en: 'I am happy.', zh: '我很开心', kind: 'obj' },
      ],
      enSentence: 'I am tired, but I am happy.',
      tip: '一眼辨认：两件事顺着说 → and；意思反转 → but；二选一 → or。',
    },
    exercises: [
      { id: 'l31-e1', type: 'choice', errorType: '结构理解错误', prompt: '“我很累，但是我很开心”：', zhHint: '前后意思反转。', sentence: 'I am tired, ___ I am happy.', options: ['and', 'but', 'or'], answer: 'but', hint1: '转折关系用哪个胶水词？', explain2: 'I am tired, but I am happy.' },
      { id: 'l31-e2', type: 'choice', errorType: '结构理解错误', prompt: '“你想要茶还是牛奶？”：', zhHint: '二选一。', sentence: 'Do you want tea ___ milk?', options: ['and', 'but', 'or'], answer: 'or', hint1: '选择关系用哪个？', explain2: 'Do you want tea or milk?' },
      { id: 'l31-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“和/并且”的连词：', zhHint: '我喜欢苹果和香蕉。', before: 'I like apples ', after: ' bananas.', placeholder: '从 and / but / or 中选一个', accepted: ['and'], hint1: '顺着并列两样水果。', explain2: 'I like apples and bananas.' },
      { id: 'l31-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入转折连词：', zhHint: '这个包很小，但是很贵。', before: 'The bag is small, ', after: ' it is nice.', placeholder: '从 and / but / or 中选一个', accepted: ['but'], hint1: '前后对比转折。', explain2: 'The bag is small, but it is nice.' },
      { id: 'l31-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我喜欢茶和牛奶”：', zhHint: '我喜欢茶和牛奶。', words: ['milk', 'and', 'I like', 'tea'], answer: ['I like', 'tea', 'and', 'milk'], hint1: 'and 夹在茶和牛奶中间。', explain2: '正确顺序：I like tea and milk.' },
      { id: 'l31-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我累了，但我开心”：', zhHint: '我很累，但是我很开心。', accepted: ['I am tired but I am happy', 'I am tired, but I am happy'], chips: ['happy', 'but', 'I am tired', 'I am'], checks: { subject: ['i'], verb: ['but'], object: ['happy'] }, hint1: '两句之间用 but 连接。', explain2: '标准答案：I am tired, but I am happy.' },
    ],
    takeaways: [
      { en: 'I like tea and milk.', zh: '我喜欢茶和牛奶。' },
      { en: 'I am tired, but I am happy.', zh: '我很累，但是我很开心。' },
      { en: 'Do you want tea or milk?', zh: '你想要茶还是牛奶？' },
    ],
  },

  /* ===================== l-32 ===================== */
  {
    id: 'l-32', num: '32', worldId: 'w7',
    title: '因为所以', subtitle: '只解决一件事：because 和 so 二选一，绝不同时出现在一句里。',
    grammarTag: 'because / so', estMinutes: 8,
    scene: {
      heading: '中英超级大坑：“因为……所以……”',
      desc: '中文爱说“因为下雨，所以我没去”；英文里 because 和 so 是王不见王，一句里只能留一个！',
      goal: '本关目标：会用 because（引出原因）或 so（引出结果）。',
      examples: [
        { en: 'I stayed home because it rained.', zh: '我待在家里，因为下雨了。' },
        { en: 'It rained, so I stayed home.', zh: '下雨了，所以我待在家里。' },
      ],
      vocab: [
        { word: 'because', zh: '因为' }, { word: 'so', zh: '所以' },
        { word: 'late', zh: '迟到的' }, { word: 'tired', zh: '累的' },
      ],
    },
    bridge: {
      zhSentence: '我很累，所以我回家了。',
      slots: [
        { role: '原因句', en: 'I am tired,', zh: '我很累', kind: 'subj' },
        { role: '只留一个连词', en: 'so', zh: '所以', kind: 'verb' },
        { role: '结果句', en: 'I go home.', zh: '我回家', kind: 'obj' },
      ],
      enSentence: 'I am tired, so I go home.',
      tip: '铁律：写了 because 就删掉 so；写了 so 就删掉 because！',
    },
    exercises: [
      { id: 'l32-e1', type: 'choice', errorType: '结构理解错误', prompt: '下面哪一句语法正确？', zhHint: 'because 和 so 不能同时用。', options: ['Because it rained, so I stayed home.', 'It rained, so I stayed home.', 'Because it rained, I so stayed home.'], answer: 'It rained, so I stayed home.', hint1: '一句里只能留 because 或 so 其中一个。', explain2: 'It rained, so I stayed home.' },
      { id: 'l32-e2', type: 'choice', errorType: '结构理解错误', prompt: '“我待在家，因为下雨了”：', zhHint: '后面接的是原因。', sentence: 'I stay home ___ it rains.', options: ['because', 'so', 'but'], answer: 'because', hint1: '“因为”后面跟原因。', explain2: 'I stay home because it rains.' },
      { id: 'l32-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“所以”的词：', zhHint: '下雨了，所以我没去。', before: 'It rained, ', after: " I didn't go.", placeholder: '从 because / so 中选一个', accepted: ['so'], hint1: '后面引出的是结果。', explain2: "It rained, so I didn't go." },
      { id: 'l32-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“因为”的词：', zhHint: '我高兴是因为你来了。', before: 'I am happy ', after: ' you are here.', placeholder: '从 because / so 中选一个', accepted: ['because'], hint1: '后面引出的是原因。', explain2: 'I am happy because you are here.' },
      { id: 'l32-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我很累所以我睡觉”：', zhHint: '我很累，所以我睡觉。', words: ['I sleep', 'I am tired,', 'so'], answer: ['I am tired,', 'so', 'I sleep'], hint1: 'so 放在结果句 I sleep 前面。', explain2: '正确顺序：I am tired, so I sleep.' },
      { id: 'l32-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我很累所以我睡觉”：', zhHint: '我很累，所以我睡觉。', accepted: ['I am tired so I sleep', 'I am tired, so I sleep'], chips: ['I sleep', 'so', 'I am tired'], checks: { subject: ['i'], verb: ['so'], object: ['sleep'] }, hint1: '记住不要再加 because。', explain2: '标准答案：I am tired, so I sleep.' },
    ],
    takeaways: [
      { en: 'I stay home because it rains.', zh: '我待在家，因为下雨了。' },
      { en: 'It rained, so I stayed home.', zh: '下雨了，所以我待在家。' },
      { en: 'I am tired, so I sleep.', zh: '我很累，所以我睡觉。' },
    ],
  },

  /* ===================== l-33 ===================== */
  {
    id: 'l-33', num: '33', worldId: 'w7',
    title: '如果发生怎么办', subtitle: '只解决一件事：用 if 表达条件（主将从现）。',
    grammarTag: 'if 条件句', estMinutes: 10,
    scene: {
      heading: '说“如果明天下雨，我就待在家”',
      desc: '英文的 if 条件句有一个超级可爱的规律：if 后面那半句用一般现在时，结果那半句用 will！',
      goal: '本关目标：会用 “If + 现在时, 主语 + will…”。',
      examples: [
        { en: 'If it rains, I will stay home.', zh: '如果下雨，我就待在家里。' },
        { en: 'If you study, you will pass.', zh: '如果你学习，你就会通过。' },
      ],
      vocab: [
        { word: 'if', zh: '如果' }, { word: 'stay', zh: '停留/待' },
        { word: 'pass', zh: '通过' }, { word: 'call', zh: '打电话' },
      ],
    },
    bridge: {
      zhSentence: '如果下雨，我就待在家。',
      slots: [
        { role: '条件（用现在时）', en: 'If it rains,', zh: '如果下雨', kind: 'subj' },
        { role: '结果（用 will）', en: 'I will stay home.', zh: '我就待在家', kind: 'obj' },
      ],
      enSentence: 'If it rains, I will stay home.',
      tip: '高频口诀：“主将从现”——if 带着的从句不用 will，主句（结果）才用 will！',
    },
    exercises: [
      { id: 'l33-e1', type: 'choice', errorType: '时态混淆', prompt: '“如果明天下雨，我就待在家”：', zhHint: '主将从现。', sentence: 'If it ___ tomorrow, I will stay home.', options: ['rains', 'will rain', 'rained'], answer: 'rains', hint1: 'if 后面那半句不用 will。', explain2: 'If it rains tomorrow, I will stay home.' },
      { id: 'l33-e2', type: 'choice', errorType: '结构理解错误', prompt: '哪个词表示“如果”？', zhHint: '引导条件。', sentence: '___ you study, you will pass.', options: ['If', 'So', 'But'], answer: 'If', hint1: '2 个字母，以 i 开头。', explain2: 'If you study, you will pass.' },
      { id: 'l33-e3', type: 'fill', errorType: '时态混淆', prompt: '填入条件连词：', zhHint: '如果你累了，就睡吧。', before: '', after: ' you are tired, go to sleep.', placeholder: '输入表示“如果”的词', accepted: ['if', 'If'], hint1: '2 个字母。', explain2: 'If you are tired, go to sleep.' },
      { id: 'l33-e4', type: 'fill', errorType: '时态混淆', prompt: '填入主句将来助动词：', zhHint: '如果你需要帮助，我会帮你。', before: 'If you need help, I ', after: ' help you.', placeholder: '输入将来助动词', accepted: ['will'], hint1: '“将会”，4 个字母。', explain2: 'If you need help, I will help you.' },
      { id: 'l33-e5', type: 'order', errorType: '语序错误', prompt: '拼出“如果下雨我会待在家”：', zhHint: '如果下雨，我就待在家。', words: ['I will stay home', 'If', 'it rains,'], answer: ['If', 'it rains,', 'I will stay home'], hint1: 'If 条件句放前面，主句放后面。', explain2: '正确顺序：If it rains, I will stay home.' },
      { id: 'l33-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“如果你学习，你会通过”：', zhHint: '如果你学习，你就会通过。', accepted: ['If you study you will pass', 'If you study, you will pass'], chips: ['you will pass', 'If', 'you study'], checks: { subject: ['if'], verb: ['study'], object: ['pass'] }, hint1: '前半句用 study，后半句用 will pass。', explain2: '标准答案：If you study, you will pass.' },
    ],
    takeaways: [
      { en: 'If it rains, I will stay home.', zh: '如果下雨，我就待在家。' },
      { en: 'If you study, you will pass.', zh: '如果你学习，就会通过。' },
      { en: 'If you need help, I will help you.', zh: '如果你需要帮助，我会帮你。' },
    ],
  },

  /* ===================== l-34 ===================== */
  {
    id: 'l-34', num: '34', worldId: 'w7',
    title: '虽然如此', subtitle: '只解决一件事：although 和 but 二选一，绝不同时用。',
    grammarTag: 'although / though', estMinutes: 8,
    scene: {
      heading: '又一个中英超级大坑：“虽然……但是……”',
      desc: '中文爱说“虽然很冷，但我还是出门了”；英文里 although/though 和 but 不能在同一句里见面！',
      goal: '本关目标：正确使用 although / though 表达让步转折。',
      examples: [
        { en: 'Although it was cold, I went out.', zh: '虽然很冷，我还是出去了。' },
        { en: 'Though he is tired, he keeps going.', zh: '尽管他累了，他还在坚持。' },
      ],
      vocab: [
        { word: 'although', zh: '虽然；尽管' }, { word: 'though', zh: '虽然（更口语）' },
        { word: 'cold', zh: '冷的' }, { word: 'go out', zh: '出去' },
      ],
    },
    bridge: {
      zhSentence: '虽然他很累，但他还是学习了。',
      slots: [
        { role: '让步句（只用 although）', en: 'Although he is tired,', zh: '虽然他很累', kind: 'subj' },
        { role: '主句（不加 but！）', en: 'he still studies.', zh: '他还是学习', kind: 'obj' },
      ],
      enSentence: 'Although he is tired, he still studies.',
      tip: '记住和 because/so 一样的铁律：用了 although 就不要再用 but！',
    },
    exercises: [
      { id: 'l34-e1', type: 'choice', errorType: '结构理解错误', prompt: '哪一句语法正确？', zhHint: 'although 和 but 不共存。', options: ['Although he is tired, but he works.', 'Although he is tired, he works.', 'He is although tired, but works.'], answer: 'Although he is tired, he works.', hint1: '去掉多余的 but。', explain2: 'Although he is tired, he works.' },
      { id: 'l34-e2', type: 'choice', errorType: '结构理解错误', prompt: '哪个词意思是“虽然/尽管”？', zhHint: '表达让步。', sentence: '___ it rained, we walked home.', options: ['Because', 'Although', 'So'], answer: 'Although', hint1: '前后是让步反差关系。', explain2: 'Although it rained, we walked home.' },
      { id: 'l34-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“虽然”的词：', zhHint: '虽然很冷，他还是出去了。', before: '', after: ' it was cold, he went out.', placeholder: '输入 although 或 though', accepted: ['although', 'Although', 'though', 'Though'], hint1: '表达“虽然/尽管”。', explain2: 'Although it was cold, he went out.' },
      { id: 'l34-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入主句主语（不要填 but）：', zhHint: '虽然我累了，我还是看书。', before: 'Although I am tired, ', after: ' read.', placeholder: '输入对应的主语', accepted: ['i', 'I'], hint1: '不加 but，直接写主句主语“我”。', explain2: 'Although I am tired, I read.' },
      { id: 'l34-e5', type: 'order', errorType: '语序错误', prompt: '拼出“虽然下雨，我们还是去了”：', zhHint: '虽然下雨，我们还是去了。', words: ['we went', 'it rained,', 'Although'], answer: ['Although', 'it rained,', 'we went'], hint1: 'Although 引导前半句。', explain2: '正确顺序：Although it rained, we went.' },
      { id: 'l34-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“虽然很冷，我还是出去了”：', zhHint: '虽然很冷，我还是出去了。', accepted: ['Although it was cold I went out', 'Although it was cold, I went out', 'Though it was cold, I went out'], chips: ['I went out', 'it was cold', 'Although'], checks: { subject: ['although', 'though'], verb: ['went'], object: ['cold'] }, hint1: '记得不要加 but！', explain2: '标准答案：Although it was cold, I went out.' },
    ],
    takeaways: [
      { en: 'Although it was cold, I went out.', zh: '虽然很冷，我还是出去了。' },
      { en: 'Although he is tired, he works.', zh: '虽然他很累，他还在工作。' },
      { en: 'Though it rained, we walked home.', zh: '虽然下雨了，我们还是走回家了。' },
    ],
  },

  /* ===================== l-35 ===================== */
  {
    id: 'l-35', num: '35', worldId: 'w7',
    title: '什么时候发生', subtitle: '只解决一件事：用 when / before / after 把两件事按时间排好。',
    grammarTag: '时间状语从句', estMinutes: 8,
    scene: {
      heading: '给两件事排出先后顺序',
      desc: 'when = 当……时；before = 在……之前；after = 在……之后。把这半句话挂在句首或句尾都行！',
      goal: '本关目标：会用 when / before / after 串起两件事。',
      examples: [
        { en: 'When he arrived, we started.', zh: '当他到达时，我们开始了。' },
        { en: 'Wash hands before you eat.', zh: '吃饭前要洗手。' },
        { en: 'After lunch, I took a walk.', zh: '午饭后，我散了步。' },
      ],
      vocab: [
        { word: 'when', zh: '当……时候' }, { word: 'before', zh: '在……之前' },
        { word: 'after', zh: '在……之后' }, { word: 'arrived', zh: '到达（过去式）' },
      ],
    },
    bridge: {
      zhSentence: '当你回家时，给我打电话。',
      slots: [
        { role: '时间小分句', en: 'When you get home,', zh: '当你到家时', kind: 'subj' },
        { role: '主句动作', en: 'call me.', zh: '给我打电话', kind: 'obj' },
      ],
      enSentence: 'When you get home, call me.',
      tip: '拆长句秘诀：看到 when / before / after 开头的半句话，先用括号括起来当“时间背景”，剩下的就是主干！',
    },
    exercises: [
      { id: 'l35-e1', type: 'choice', errorType: '结构理解错误', prompt: '“吃饭前洗手”用哪个词？', zhHint: '表示“在……之前”。', sentence: 'Wash your hands ___ you eat.', options: ['when', 'before', 'after'], answer: 'before', hint1: '先洗手，再吃饭。', explain2: 'before 表示“在……之前”。' },
      { id: 'l35-e2', type: 'choice', errorType: '结构理解错误', prompt: '“雨停后我们出去”：', zhHint: '表示“在……之后”。', sentence: '___ the rain stops, we go out.', options: ['When', 'Before', 'After'], answer: 'After', hint1: '先雨停，再出门。', explain2: 'After the rain stops, we go out.' },
      { id: 'l35-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“当……时”的连词：', zhHint: '当他到家时，天黑了。', before: '', after: ' he got home, it was dark.', placeholder: '从 when / before / after 中选一个', accepted: ['when', 'When'], hint1: '4 个字母，以 w 开头。', explain2: 'When he got home, it was dark.' },
      { id: 'l35-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“在……之后”的连词：', zhHint: '下课后我喝了水。', before: 'I drank water ', after: ' the class ended.', placeholder: '从 when / before / after 中选一个', accepted: ['after'], hint1: '5 个字母，以 a 开头。', explain2: 'I drank water after the class ended.' },
      { id: 'l35-e5', type: 'order', errorType: '语序错误', prompt: '拼出“到家时给我打电话”：', zhHint: '当你到家时，给我打电话。', words: ['call me', 'you get home,', 'When'], answer: ['When', 'you get home,', 'call me'], hint1: 'When 引导时间背景放句首。', explain2: '正确顺序：When you get home, call me.' },
      { id: 'l35-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“当你到家时给我打电话”：', zhHint: '当你到家时，给我打电话。', accepted: ['When you get home call me', 'When you get home, call me'], chips: ['call me', 'you get home', 'When'], checks: { subject: ['when'], verb: ['call'], object: ['home'] }, hint1: 'When + you get home + call me.', explain2: '标准答案：When you get home, call me.' },
    ],
    takeaways: [
      { en: 'When you get home, call me.', zh: '当你到家时，给我打电话。' },
      { en: 'Wash your hands before you eat.', zh: '吃饭前要洗手。' },
      { en: 'After the rain stops, we go out.', zh: '雨停后我们出去。' },
    ],
  },

  /* ===================== l-36 ===================== */
  {
    id: 'l-36', num: '36', worldId: 'w8',
    title: '给名词补充说明', subtitle: '只解决一件事：中文长定语放前面，英文长定语（who/that）放后面。',
    grammarTag: '定语从句', estMinutes: 10,
    scene: {
      heading: '读长句最关键的一关：后置“小标签”',
      desc: '中文说“我昨晚遇到的那个女孩”；英文说 “the girl [that/who I met last night]”，把整句修饰语贴在名词屁股后面！',
      goal: '本关目标：看到 who / that / which，秒懂它在修饰前面哪个名词。',
      examples: [
        { en: 'I like the boy who helps me.', zh: '我喜欢帮我的那个男孩。' },
        { en: 'This is the book that I bought.', zh: '这就是我买的那本书。' },
      ],
      vocab: [
        { word: 'who', zh: '修饰人' }, { word: 'that', zh: '人/物都能修饰' },
        { word: 'which', zh: '修饰物' }, { word: 'bought', zh: '买（过去式）' },
      ],
    },
    bridge: {
      zhSentence: '我喜欢你买的那本书。',
      slots: [
        { role: '主干（核心名词在末尾）', en: 'I like the book', zh: '我喜欢那本书', kind: 'subj' },
        { role: '连接词', en: 'that', zh: '（它）', kind: 'verb' },
        { role: '后置小句子', en: 'you bought.', zh: '你买的', kind: 'obj' },
      ],
      enSentence: 'I like the book that you bought.',
      tip: '拆句秘诀：看到名词后面的 who / that / which，直接先往后划到小句子结束，翻译成“……的那个名词”！',
    },
    exercises: [
      { id: 'l36-e1', type: 'choice', errorType: '结构理解错误', prompt: '修饰“人（the girl）”优先用哪个词？', zhHint: '那个帮我的女孩。', sentence: 'The girl ___ helped me is kind.', options: ['who', 'which', 'where'], answer: 'who', hint1: '“谁”那个词也能用来修饰人。', explain2: '修饰人常用 who（或 that）→ The girl who helped me is kind.' },
      { id: 'l36-e2', type: 'choice', errorType: '结构理解错误', prompt: '在 I like the book that you bought. 里，that you bought 修饰谁？', zhHint: '看它紧跟在哪个名词后面。', options: ['I', 'like', 'the book'], answer: 'the book', hint1: '“你买的”是谁？', explain2: '紧跟在 the book 后面，修饰 the book。' },
      { id: 'l36-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入修饰人的关系词：', zhHint: '我认识那个每天跑步的男孩。', before: 'I know the boy ', after: ' runs every day.', placeholder: '从 who / which 中选一个', accepted: ['who', 'that'], hint1: '修饰人用 who（也可以用 that）。', explain2: 'I know the boy who runs every day.' },
      { id: 'l36-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入修饰物的关系词：', zhHint: '这就是我喜欢的那首歌。', before: 'This is the song ', after: ' I like.', placeholder: '从 that / which / who 中选一个', accepted: ['that', 'which'], hint1: '修饰物品/事情用 that 或 which。', explain2: 'This is the song that I like.' },
      { id: 'l36-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我喜欢你买的那本书”：', zhHint: '我喜欢你买的那本书。', words: ['that you bought', 'the book', 'I like'], answer: ['I like', 'the book', 'that you bought'], hint1: '先说主干 I like the book，再把修饰贴后面。', explain2: '正确顺序：I like the book that you bought.' },
      { id: 'l36-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我喜欢那本你买的书”：', zhHint: '我喜欢你买的那本书。', accepted: ['I like the book that you bought', 'I like the book which you bought', 'I like the book you bought'], chips: ['you bought', 'that', 'I like the book'], checks: { subject: ['i'], verb: ['like'], object: ['book'] }, hint1: '主干放前面，修饰小句放后面。', explain2: '标准答案：I like the book that you bought.' },
    ],
    takeaways: [
      { en: 'I like the book that you bought.', zh: '我喜欢你买的那本书。' },
      { en: 'The girl who helped me is kind.', zh: '帮我的那个女孩很善良。' },
      { en: 'I know the boy who runs every day.', zh: '我认识那个每天跑步的男孩。' },
    ],
  },

  /* ===================== l-37 ===================== */
  {
    id: 'l-37', num: '37', worldId: 'w8',
    title: '句子里还有句子', subtitle: '只解决一件事：用 think / know / say + that + 完整小句子。',
    grammarTag: '宾语从句', estMinutes: 8,
    scene: {
      heading: '怎么表达“我觉得……”“我知道……”',
      desc: '把一整句话打包放进 think / know / say / hope 后面，中间可以放个 that（口语里常常省略）！',
      goal: '本关目标：看懂并写出 “I think (that) + 完整陈述句”。',
      examples: [
        { en: 'I think that he is right.', zh: '我觉得他是对的。' },
        { en: 'I know she likes tea.', zh: '我知道她喜欢茶。（省了 that）' },
      ],
      vocab: [
        { word: 'think', zh: '认为/觉得' }, { word: 'know', zh: '知道' },
        { word: 'right', zh: '正确的' }, { word: 'hope', zh: '希望' },
      ],
    },
    bridge: {
      zhSentence: '我认为他是对的。',
      slots: [
        { role: '主句骨架', en: 'I think', zh: '我认为', kind: 'subj' },
        { role: '打包胶水（可省）', en: 'that', zh: '（无实义）', kind: 'verb' },
        { role: '完整小句子', en: 'he is right.', zh: '他是对的', kind: 'obj' },
      ],
      enSentence: 'I think that he is right.',
      tip: '这里 that 没有任何意思，只是帮英语把后面一整句话“打包”成 think 的宾语。',
    },
    exercises: [
      { id: 'l37-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 I think that he is right. 里，he is right 是什么？', zhHint: '它站立在动词 think 后面。', options: ['宾语从句（完整小句子）', '定语', '时间状语'], answer: '宾语从句（完整小句子）', hint1: '“我认为”的内容是什么？', explain2: '整句 he is right 充当 think 的宾语，叫宾语从句。' },
      { id: 'l37-e2', type: 'choice', errorType: '结构理解错误', prompt: '“我知道她喜欢茶”哪一句对？', zhHint: 'that 后跟正常陈述语序。', options: ['I know that likes she tea.', 'I know that she likes tea.', 'I know that she like tea.'], answer: 'I know that she likes tea.', hint1: '从句里保持正常语序 + 三单。', explain2: 'I know that she likes tea.' },
      { id: 'l37-e3', type: 'fill', errorType: '拼写与表达', prompt: '填入打包胶水词：', zhHint: '我觉得他是对的。', before: 'I think ', after: ' he is right.', placeholder: '输入 4 个字母的引导词', accepted: ['that'], hint1: '以 t 开头，经常用来引导宾语从句。', explain2: 'I think that he is right.' },
      { id: 'l37-e4', type: 'fill', errorType: '拼写与表达', prompt: '填入表示“知道”的动词：', zhHint: '我知道你很忙。', before: 'I ', after: ' you are busy.', placeholder: '输入对应的英文动词', accepted: ['know'], hint1: '4 个字母，以 k 开头。', explain2: 'I know you are busy.' },
      { id: 'l37-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我认为他是对的”：', zhHint: '我认为他是对的。', words: ['he is right', 'that', 'I think'], answer: ['I think', 'that', 'he is right'], hint1: '主句放最前，that 放中间。', explain2: '正确顺序：I think that he is right.' },
      { id: 'l37-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我觉得他是对的”：', zhHint: '我觉得他是对的。', accepted: ['I think that he is right', 'I think he is right'], chips: ['he is right', 'that', 'I think'], checks: { subject: ['i'], verb: ['think'], object: ['right'] }, hint1: '主句 I think + 从句 he is right。', explain2: '标准答案：I think that he is right.' },
    ],
    takeaways: [
      { en: 'I think that he is right.', zh: '我觉得他是对的。' },
      { en: 'I know that she likes tea.', zh: '我知道她喜欢茶。' },
      { en: 'I know you are busy.', zh: '我知道你很忙。' },
    ],
  },

  /* ===================== l-38 ===================== */
  {
    id: 'l-38', num: '38', worldId: 'w8',
    title: '让动作变成一件事', subtitle: '只解决一件事：把动作变成 -ing（动名词）或 to do 当名词用。',
    grammarTag: '动名词 / 不定式', estMinutes: 8,
    scene: {
      heading: '“读书很有趣”不能说 Read is fun！',
      desc: '英文动词想站到主语位置当“一件事”，必须先化个妆：变成 Reading（动名词）或者 To read（不定式）。',
      goal: '本关目标：看懂并会用 doing 作主语或宾语。',
      examples: [
        { en: 'Reading is fun.', zh: '读书很有趣。' },
        { en: 'I enjoy reading.', zh: '我享受阅读。' },
        { en: 'I want to learn English.', zh: '我想学英语。' },
      ],
      vocab: [
        { word: 'reading', zh: '阅读（动名词）' }, { word: 'fun', zh: '有趣的' },
        { word: 'enjoy', zh: '享受；喜欢' }, { word: 'swimming', zh: '游泳（动名词）' },
      ],
    },
    bridge: {
      zhSentence: '读书很有趣。',
      slots: [
        { role: '动作变名词（主语）', en: 'Reading', zh: '读书这件事', kind: 'subj' },
        { role: '单数配 is', en: 'is', zh: '是', kind: 'verb' },
        { role: '怎么样', en: 'fun.', zh: '有趣的', kind: 'obj' },
      ],
      enSentence: 'Reading is fun.',
      tip: '记住：一个动词不能赤裸裸当主语，给它穿上 -ing 外套（Reading / Swimming），后面的 be 动词用单数 is！',
    },
    exercises: [
      { id: 'l38-e1', type: 'choice', errorType: '动词形式错误', prompt: '“读书很有趣”哪一句对？', zhHint: '动词作主语要加 -ing。', options: ['Read is fun.', 'Reading is fun.', 'Reads is fun.'], answer: 'Reading is fun.', hint1: '给动作穿上 -ing 外套变成“一件事”。', explain2: 'Reading is fun.' },
      { id: 'l38-e2', type: 'choice', errorType: '动词形式错误', prompt: '“我享受阅读”：', zhHint: 'enjoy 后面接 -ing。', sentence: 'I enjoy ___.', options: ['read', 'reading', 'to read'], answer: 'reading', hint1: 'enjoy 固定喜欢和 -ing 搭档。', explain2: 'I enjoy reading.' },
      { id: 'l38-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入 swim 的动名词形式（双写 m）：', zhHint: '游泳很棒。', before: '', after: ' is great.', placeholder: '输入 -ing 形式', accepted: ['swimming', 'Swimming'], hint1: 's-w-i-m-m-i-n-g。', explain2: 'Swimming is great.' },
      { id: 'l38-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入 read 的动名词形式：', zhHint: '我喜欢阅读。', before: 'I enjoy ', after: '.', placeholder: '输入 -ing 形式', accepted: ['reading'], hint1: 'read 后面直接加 ing。', explain2: 'I enjoy reading.' },
      { id: 'l38-e5', type: 'order', errorType: '语序错误', prompt: '拼出“读书很有趣”：', zhHint: '读书很有趣。', words: ['fun', 'is', 'Reading'], answer: ['Reading', 'is', 'fun'], hint1: '动名词当主语放最前面。', explain2: '正确顺序：Reading is fun.' },
      { id: 'l38-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我享受阅读”：', zhHint: '我享受阅读。', accepted: ['I enjoy reading'], chips: ['reading', 'enjoy', 'I'], checks: { subject: ['i'], verb: ['enjoy'], object: ['reading'] }, hint1: 'enjoy 后面记得用 reading。', explain2: '标准答案：I enjoy reading.' },
    ],
    takeaways: [
      { en: 'Reading is fun.', zh: '读书很有趣。' },
      { en: 'I enjoy reading.', zh: '我享受阅读。' },
      { en: 'Swimming is great.', zh: '游泳很棒。' },
    ],
  },

  /* ===================== l-39 ===================== */
  {
    id: 'l-39', num: '39', worldId: 'w8',
    title: '事情是被谁做的', subtitle: '只解决一件事：用 be + 过去分词（done）表达“被……”。',
    grammarTag: '被动语态', estMinutes: 10,
    scene: {
      heading: '把“承受者”请上主角位',
      desc: '不想强调是谁干的，只想说“蛋糕被吃了”“房间被打扫了”，就用：东西 + be + 过去分词（+ by 谁）。',
      goal: '本关目标：认清并会用 is/was + done (+ by…)。',
      examples: [
        { en: 'The cake was made by Mom.', zh: '蛋糕是妈妈做的。' },
        { en: 'The room is cleaned every day.', zh: '房间每天都会被打扫。' },
      ],
      vocab: [
        { word: 'made', zh: '做（过去分词）' }, { word: 'cleaned', zh: '打扫（过去分词）' },
        { word: 'written', zh: '写（过去分词）' }, { word: 'by', zh: '被（某人）' },
      ],
    },
    bridge: {
      zhSentence: '这封信是安娜写的。',
      slots: [
        { role: '承受者', en: 'The letter', zh: '这封信', kind: 'subj' },
        { role: 'be + 过去分词', en: 'was written', zh: '被写', kind: 'verb' },
        { role: 'by + 做事的人', en: 'by Anna.', zh: '被安娜', kind: 'obj' },
      ],
      enSentence: 'The letter was written by Anna.',
      tip: '看到 be + 过去分词，心里马上反应成“被……”；如果后面还有 by 某人，翻译时优先先读“某人做的……”。',
    },
    exercises: [
      { id: 'l39-e1', type: 'choice', errorType: '动词形式错误', prompt: '“蛋糕是妈妈做的（过去）”：', zhHint: 'be + 过去分词。', sentence: 'The cake ___ made by Mom.', options: ['is', 'was', 'did'], answer: 'was', hint1: '蛋糕是单数，且是已经做好（过去）。', explain2: 'The cake was made by Mom.' },
      { id: 'l39-e2', type: 'choice', errorType: '结构理解错误', prompt: '被动句里用哪个小词引出“被谁”？', zhHint: '被安娜写的。', sentence: 'The letter was written ___ Anna.', options: ['by', 'to', 'in'], answer: 'by', hint1: '只有 2 个字母，以 b 开头。', explain2: 'by 表示动作的执行者 → by Anna.' },
      { id: 'l39-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入 clean 的过去分词：', zhHint: '房间每天被打扫。', before: 'The room is ', after: ' every day.', placeholder: '输入过去分词', accepted: ['cleaned'], hint1: '规则变化，加 ed。', explain2: 'The room is cleaned every day.' },
      { id: 'l39-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入引出“被谁”的介词：', zhHint: '蛋糕被妈妈做了。', before: 'The cake was made ', after: ' Mom.', placeholder: '输入 2 个字母的介词', accepted: ['by'], hint1: '“被/由”。', explain2: 'The cake was made by Mom.' },
      { id: 'l39-e5', type: 'order', errorType: '语序错误', prompt: '拼出“蛋糕是妈妈做的”：', zhHint: '蛋糕是妈妈做的。', words: ['by Mom', 'was made', 'The cake'], answer: ['The cake', 'was made', 'by Mom'], hint1: 'The cake 是主角，by Mom 放最后。', explain2: '正确顺序：The cake was made by Mom.' },
      { id: 'l39-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“房间每天被打扫”：', zhHint: '房间每天被打扫。', accepted: ['The room is cleaned every day'], chips: ['every day', 'cleaned', 'is', 'The room'], checks: { subject: ['room'], verb: ['is'], object: ['cleaned'] }, hint1: '结构：The room + is + cleaned + every day.', explain2: '标准答案：The room is cleaned every day.' },
    ],
    takeaways: [
      { en: 'The cake was made by Mom.', zh: '蛋糕是妈妈做的。' },
      { en: 'The letter was written by Anna.', zh: '这封信是安娜写的。' },
      { en: 'The room is cleaned every day.', zh: '房间每天被打扫。' },
    ],
  },

  /* ===================== l-40 ===================== */
  {
    id: 'l-40', num: '40', worldId: 'w8',
    title: '如果当初就好了', subtitle: '只解决一件事：用过去式 + would 表达与现在相反的想象。',
    grammarTag: '虚拟语气', estMinutes: 10,
    scene: {
      heading: '最后一关：怎么表达“假如我是你 / 假如我有钱”',
      desc: '说一件“现在并不真实、只是想象一下”的事，英文把时间往回退一格：If I were you, I would…',
      goal: '本关目标：认懂并会用 If I were you, I would + 动词原形。',
      examples: [
        { en: 'If I were you, I would go.', zh: '如果我是你，我就会去。' },
        { en: 'If I had time, I would help.', zh: '如果我有时间，我就会帮忙。' },
      ],
      vocab: [
        { word: 'were', zh: '虚拟句中统一用' }, { word: 'would', zh: '就会（假设）' },
        { word: 'time', zh: '时间' }, { word: 'had', zh: '有（过去式）' },
      ],
    },
    bridge: {
      zhSentence: '如果我是你，我就会去。',
      slots: [
        { role: '假设条件（退一格）', en: 'If I were you,', zh: '如果我是你', kind: 'subj' },
        { role: '假设结果（would+原形）', en: 'I would go.', zh: '我就会去', kind: 'obj' },
      ],
      enSentence: 'If I were you, I would go.',
      tip: '恭喜通关 40 关！记住虚拟语气小口诀：现实假设用 If + 现在时 / will；不真实的想象统一往后退一步：If + 过去式（be 用 were）/ would！',
    },
    exercises: [
      { id: 'l40-e1', type: 'choice', errorType: '动词形式错误', prompt: '“如果我是你，我就会去”：', zhHint: '虚拟条件句里 be 动词习惯用 were。', sentence: 'If I ___ you, I would go.', options: ['am', 'were', 'will be'], answer: 'were', hint1: '不真实的假设，be 动词统一用哪一个？', explain2: 'If I were you, I would go.' },
      { id: 'l40-e2', type: 'choice', errorType: '动词形式错误', prompt: '后半句表示“我就会帮忙”：', zhHint: '不真实假设的结果用 would。', sentence: 'If I had time, I ___ help.', options: ['will', 'would', 'am'], answer: 'would', hint1: 'will 往过去退一格是什么？', explain2: 'If I had time, I would help.' },
      { id: 'l40-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入虚拟句中的 be 动词：', zhHint: '如果我是你，我会休息。', before: 'If I ', after: ' you, I would rest.', placeholder: '输入虚拟句专用 be 动词', accepted: ['were'], hint1: '不管是 I / he / she，虚拟句都用它。', explain2: 'If I were you, I would rest.' },
      { id: 'l40-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入虚拟结果助动词：', zhHint: '如果我有时间，我就会读这本书。', before: 'If I had time, I ', after: ' read it.', placeholder: '输入 5 个字母的假设助动词', accepted: ['would'], hint1: 'will 的过去形式。', explain2: 'If I had time, I would read it.' },
      { id: 'l40-e5', type: 'order', errorType: '语序错误', prompt: '拼出“如果我是你，我就会去”：', zhHint: '如果我是你，我就会去。', words: ['I would go', 'were you,', 'If I'], answer: ['If I', 'were you,', 'I would go'], hint1: 'If I were you 放前面。', explain2: '正确顺序：If I were you, I would go.' },
      { id: 'l40-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“如果我是你，我就会去”：', zhHint: '如果我是你，我就会去。', accepted: ['If I were you I would go', 'If I were you, I would go'], chips: ['I would go', 'If I were you'], checks: { subject: ['if'], verb: ['were'], object: ['would'] }, hint1: '前半句 were，后半句 would go。', explain2: '标准答案：If I were you, I would go. 恭喜你通关全部 40 关！' },
    ],
    takeaways: [
      { en: 'If I were you, I would go.', zh: '如果我是你，我就会去。' },
      { en: 'If I had time, I would help.', zh: '如果我有时间，我就会帮忙。' },
      { en: 'If I were you, I would rest.', zh: '如果我是你，我会休息。' },
    ],
  },
];
