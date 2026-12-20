// 第九世界（四级阅读核心语法 l-41..l-45） & 第十世界（四级阅读长难句实战 l-46..l-50）
export const WORLD_9_10_CET4_LESSONS = [
  /* ===================== l-41 ===================== */
  {
    id: 'l-41', num: '41', worldId: 'w9',
    title: '分清真谓语与分词定语', subtitle: '四级阅读第一杀手：遇到 -ing / -ed 紧跟名词，先别把它当主句谓语！',
    grammarTag: '-ing / -ed 后置定语', estMinutes: 10,
    scene: {
      heading: '为什么四级长句里总感觉有“两个动词”？',
      desc: '比如 The study published last year shows...，published 不是主句谓语，它只是贴在 study 后面的“小标签”（去年发表的），真正的谓语是后面的 shows！',
      goal: '本关目标：一眼识别名词后的 -ing（主动）和 -ed（被动）后置定语，直奔真正的谓语动词。',
      examples: [
        { en: 'The study published last year shows a clear trend.', zh: '去年发表的那项研究显示出明显趋势。' },
        { en: 'Students living on campus save time.', zh: '住在校内的学生节省时间。' },
        { en: 'The report written by experts warns of risks.', zh: '专家撰写的报告警告了风险。' },
      ],
      vocab: [
        { word: 'publish', zh: '发表；出版' }, { word: 'trend', zh: '趋势' },
        { word: 'campus', zh: '校园' }, { word: 'expert', zh: '专家' },
        { word: 'warn', zh: '警告' },
      ],
    },
    bridge: {
      zhSentence: '去年发表的研究显示出一个明显趋势。',
      slots: [
        { role: '主语', en: 'The study', zh: '这项研究', kind: 'subj' },
        { role: '后置定语（先跳过）', en: 'published last year', zh: '去年发表的', kind: 'obj' },
        { role: '真正谓语 + 宾语', en: 'shows a clear trend.', zh: '显示出明显趋势', kind: 'verb' },
      ],
      enSentence: 'The study published last year shows a clear trend.',
      tip: '四级阅读提速神技：看到“名词 + -ed / -ing”，心里画个括号先括起来，直接往后找真正承载时态的主句谓语！',
    },
    exercises: [
      { id: 'l41-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 The study published last year shows a clear trend. 中，真正的谓语动词是？', zhHint: 'published 只是限定哪项研究。', options: ['published', 'shows', 'trend'], answer: 'shows', hint1: '哪一个动词真正决定句子“主干在干嘛”？', explain2: 'published last year 是过去分词作后置定语修饰 study，真正的主句谓语是 shows。' },
      { id: 'l41-e2', type: 'choice', errorType: '动词形式错误', prompt: '“住在校内的学生”用主动 -ing 还是被动 -ed？', zhHint: '学生是自己“住”在校园。', sentence: 'Students ___ on campus save time.', options: ['living', 'lived', 'live'], answer: 'living', hint1: '学生主动“居住”，非谓语用哪一种？', explain2: '主动关系用现在分词 living → Students living on campus save time.' },
      { id: 'l41-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入 write 的被动分词形式：', zhHint: '专家写的报告警告了风险。', before: 'The report ', after: ' by experts warns of risks.', placeholder: '输入 -ed/不规则过去分词', accepted: ['written'], hint1: 'by experts 提示被动关系，回忆 write 的过去分词。', explain2: 'The report written by experts warns of risks.' },
      { id: 'l41-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入 publish 的被动分词形式：', zhHint: '去年发表的论文很受欢迎。', before: 'The paper ', after: ' last year is popular.', placeholder: '输入对应的分词形式', accepted: ['published'], hint1: '论文是被发表的，规则动词加 ed。', explain2: 'The paper published last year is popular.' },
      { id: 'l41-e5', type: 'order', errorType: '语序错误', prompt: '按正确阅读语序拼出四级长句：', zhHint: '去年发表的研究显示出趋势。', words: ['shows a trend.', 'The study', 'published last year'], answer: ['The study', 'published last year', 'shows a trend.'], hint1: '后置定语紧贴被修饰名词 The study 后面。', explain2: '正确顺序：The study published last year shows a trend.' },
      { id: 'l41-e6', type: 'compose', errorType: '拼写与表达', prompt: '写出“住在校内的学生省时间”：', zhHint: '住在校内的学生节省时间。', accepted: ['Students living on campus save time'], chips: ['save time', 'living on campus', 'Students'], checks: { subject: ['students'], verb: ['save'], object: ['campus'] }, hint1: '主语后紧跟 living on campus，最后接谓语 save time。', explain2: '标准答案：Students living on campus save time.' },
    ],
    takeaways: [
      { en: 'The study published last year shows a clear trend.', zh: '去年发表的研究显示出明显趋势。' },
      { en: 'Students living on campus save time.', zh: '住在校内的学生节省时间。' },
      { en: 'The report written by experts warns of risks.', zh: '专家撰写的报告警告了风险。' },
    ],
  },

  /* ===================== l-42 ===================== */
  {
    id: 'l-42', num: '42', worldId: 'w9',
    title: '句首/句尾非谓语作状语', subtitle: '看懂 Faced with… / Turning to… / To reduce… 的逻辑关系。',
    grammarTag: '非谓语作状语', estMinutes: 10,
    scene: {
      heading: '四级文章最爱用非谓语开头！',
      desc: '句首逗号前没有主语、只有 -ing / -ed / to do 时，它的逻辑主语通常就是逗号后面主句的主语！',
      goal: '本关目标：看懂句首/句尾非谓语表达的原因、条件、伴随或目的。',
      examples: [
        { en: 'Faced with high costs, many firms cut jobs.', zh: '面对高成本，许多公司裁员了。' },
        { en: 'To reduce waste, the city banned plastic bags.', zh: '为了减少浪费，这座城市禁用了塑料袋。' },
        { en: 'He sat there, reading a paper.', zh: '他坐在那里读报。（伴随）' },
      ],
      vocab: [
        { word: 'firm', zh: '公司；企业' }, { word: 'reduce', zh: '减少' },
        { word: 'waste', zh: '浪费；垃圾' }, { word: 'ban', zh: '禁止' },
      ],
    },
    bridge: {
      zhSentence: '为了减少浪费，这座城市禁用了塑料袋。',
      slots: [
        { role: '目的状语（to do）', en: 'To reduce waste,', zh: '为了减少浪费', kind: 'obj' },
        { role: '主句主语', en: 'the city', zh: '这座城市', kind: 'subj' },
        { role: '主句谓语 + 宾语', en: 'banned plastic bags.', zh: '禁用了塑料袋', kind: 'verb' },
      ],
      enSentence: 'To reduce waste, the city banned plastic bags.',
      tip: '四级速读法则：句首看见 To do… 读成“为了……”；看见 -ing / -ed… 读成“由于/面对/在……的同时”。',
    },
    exercises: [
      { id: 'l42-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 Faced with high costs, many firms cut jobs. 中，谁在“面对高成本”？', zhHint: '逻辑主语看逗号后面的主句。', options: ['high costs', 'many firms', 'jobs'], answer: 'many firms', hint1: '主句的主语是谁？', explain2: '句首非谓语的逻辑主语通常是主句主语 many firms。' },
      { id: 'l42-e2', type: 'choice', errorType: '结构理解错误', prompt: '句首 To reduce waste, 表达什么逻辑？', zhHint: 'To do 放句首最常见的功能。', options: ['目的（为了减少浪费）', '结果（结果浪费了）', '转折（虽然浪费）'], answer: '目的（为了减少浪费）', hint1: '为了达到某种效果。', explain2: '不定式 To reduce waste 放在句首通常表目的状语。' },
      { id: 'l42-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入表示“为了”的不定式标记：', zhHint: '为了节省成本，他们改用了新方法。', before: '', after: ' save costs, they used a new method.', placeholder: '输入两个字母的小词', accepted: ['to', 'To'], hint1: 'to do 放句首表目的。', explain2: 'To save costs, they used a new method.' },
      { id: 'l42-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入面对（be faced with）的分词形式：', zhHint: '面对巨大压力，她没有放弃。', before: '', after: ' with great stress, she did not give up.', placeholder: '输入对应的过去分词', accepted: ['faced', 'Faced'], hint1: '固定表达 faced with 表示“面对……”。', explain2: 'Faced with great stress, she did not give up.' },
      { id: 'l42-e5', type: 'order', errorType: '语序错误', prompt: '拼出“为了减少浪费，该市禁用塑料袋”：', zhHint: '为了减少浪费，这座城市禁用了塑料袋。', words: ['banned plastic bags.', 'To reduce waste,', 'the city'], answer: ['To reduce waste,', 'the city', 'banned plastic bags.'], hint1: '目的状语放句首，后面跟主谓宾。', explain2: '正确顺序：To reduce waste, the city banned plastic bags.' },
      { id: 'l42-e6', type: 'compose', errorType: '拼写与表达', prompt: '写出“为了省时间，他坐了地铁”：', zhHint: '为了省时间，他坐了地铁。', accepted: ['To save time he took the subway', 'To save time, he took the subway'], chips: ['he took the subway', 'To save time'], checks: { subject: ['he'], verb: ['took'], object: ['time'] }, hint1: '用 To save time 开头引出目的。', explain2: '标准答案：To save time, he took the subway.' },
    ],
    takeaways: [
      { en: 'Faced with high costs, many firms cut jobs.', zh: '面对高成本，许多公司裁员了。' },
      { en: 'To reduce waste, the city banned plastic bags.', zh: '为了减少浪费，这座城市禁用了塑料袋。' },
      { en: 'To save time, he took the subway.', zh: '为了省时间，他坐了地铁。' },
    ],
  },

  /* ===================== l-43 ===================== */
  {
    id: 'l-43', num: '43', worldId: 'w9',
    title: '定语从句进阶（四级高频）', subtitle: '搞定非限制性 “, which”、所有格 “whose” 与 “介词 + which”。',
    grammarTag: ', which / whose / in which', estMinutes: 10,
    scene: {
      heading: '读懂四级阅读最爱的“逗号 + which”',
      desc: '普通定语从句只修饰一个名词；逗号后面的 which 经常直接代表前面“整件事”！而 whose 等于“……的”。',
      goal: '本关目标：秒判 , which 指代整句，秒懂 whose 与 in which。',
      examples: [
        { en: 'Sales dropped sharply, which worried investors.', zh: '销量大幅下滑，这件事令投资者担忧。' },
        { en: 'Students whose parents read often score higher.', zh: '父母常阅读的学生得分更高。' },
        { en: 'The way in which we learn is changing.', zh: '我们学习的方式正在改变。' },
      ],
      vocab: [
        { word: 'sharply', zh: '急剧地' }, { word: 'investor', zh: '投资者' },
        { word: 'score', zh: '得分' }, { word: 'way', zh: '方式' },
      ],
    },
    bridge: {
      zhSentence: '销量下滑了，这让投资者很担心。',
      slots: [
        { role: '前面整件事', en: 'Sales dropped,', zh: '销量下滑了', kind: 'subj' },
        { role: '指代整件事', en: 'which', zh: '这件事', kind: 'verb' },
        { role: '引发的结果', en: 'worried investors.', zh: '让投资者担忧', kind: 'obj' },
      ],
      enSentence: 'Sales dropped, which worried investors.',
      tip: '四级顺译神器：看到逗号 + which，直接把它翻译成“而这件事 / 这一点”，顺着往下读完全不用倒回来！',
    },
    exercises: [
      { id: 'l43-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 Sales dropped, which worried investors. 中，which 指代什么？', zhHint: '逗号 + which 的经典用法。', options: ['investors', '前面“销量下滑”整件事', 'sales 单词本身'], answer: '前面“销量下滑”整件事', hint1: '是什么让投资者担忧？', explain2: '非限制性定语从句 , which 常用来指代前面整件事。' },
      { id: 'l43-e2', type: 'choice', errorType: '结构理解错误', prompt: '“父母常读书的学生”空格里填什么？', zhHint: '相当于 the students’ parents。', sentence: 'Students ___ parents read often score higher.', options: ['who', 'which', 'whose'], answer: 'whose', hint1: '表示“……的”，后面紧跟名词 parents。', explain2: 'whose 表示所属关系（他们的父母）→ Students whose parents...' },
      { id: 'l43-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入逗号后指代整件事的关系词：', zhHint: '价格上涨了，这影响了很多家庭。', before: 'Prices rose, ', after: ' affected many families.', placeholder: '从 which / that 中选一个', accepted: ['which'], hint1: '非限制性逗号后面不能用 that！', explain2: '逗号后指代整件事必须用 which。' },
      { id: 'l43-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入表示所属关系的词：', zhHint: '那家屋顶坏了的商店关门了。', before: 'The shop ', after: ' roof broke is closed.', placeholder: '输入对应的关系代词', accepted: ['whose'], hint1: '表示“它的屋顶”。', explain2: 'The shop whose roof broke is closed.' },
      { id: 'l43-e5', type: 'order', errorType: '语序错误', prompt: '拼出“销量下滑了，这让投资者担忧”：', zhHint: '销量下滑了，这让投资者担忧。', words: ['worried investors.', 'which', 'Sales dropped,'], answer: ['Sales dropped,', 'which', 'worried investors.'], hint1: '先说整件事，再用 which 顺接结果。', explain2: '正确顺序：Sales dropped, which worried investors.' },
      { id: 'l43-e6', type: 'compose', errorType: '拼写与表达', prompt: '写出“我们学习的方式正在改变”：', zhHint: '我们学习的方式正在改变。', accepted: ['The way in which we learn is changing', 'The way we learn is changing'], chips: ['is changing', 'in which we learn', 'The way'], checks: { subject: ['way'], verb: ['changing'], object: ['learn'] }, hint1: '主干是 The way is changing，中间插定语。', explain2: '标准答案：The way in which we learn is changing.' },
    ],
    takeaways: [
      { en: 'Sales dropped sharply, which worried investors.', zh: '销量大幅下滑，这件事令投资者担忧。' },
      { en: 'Students whose parents read often score higher.', zh: '父母常阅读的学生得分更高。' },
      { en: 'The way in which we learn is changing.', zh: '我们学习的方式正在改变。' },
    ],
  },

  /* ===================== l-44 ===================== */
  {
    id: 'l-44', num: '44', worldId: 'w9',
    title: '主语从句与同位语从句', subtitle: '一眼认出 It is clear that… 与 the fact that…（不是定语从句！）。',
    grammarTag: 'It is…that… / 同位语从句', estMinutes: 10,
    scene: {
      heading: '四级议论文作者表达观点的固定起手式',
      desc: '作者不想把很长的一句话放主语位，就会先丢个 It 占位：It is clear that…；想解释 fact / idea / evidence 的具体内容，就在后面直接接 that + 完整句！',
      goal: '本关目标：看到 It is…that… 和 the fact that… 能瞬间抓住作者核心观点。',
      examples: [
        { en: 'It is clear that sleep improves memory.', zh: '很明显，睡眠能改善记忆。' },
        { en: 'They ignored the fact that costs were rising.', zh: '他们忽略了成本在上升这一事实。' },
      ],
      vocab: [
        { word: 'clear', zh: '明显的' }, { word: 'improve', zh: '改善；提升' },
        { word: 'ignore', zh: '忽略' }, { word: 'fact', zh: '事实' },
      ],
    },
    bridge: {
      zhSentence: '很明显，睡眠能改善记忆力。',
      slots: [
        { role: '形式主语（态度评价）', en: 'It is clear', zh: '很明显', kind: 'subj' },
        { role: '引导真正内容', en: 'that', zh: '（引出）', kind: 'verb' },
        { role: '真正核心观点', en: 'sleep improves memory.', zh: '睡眠改善记忆力', kind: 'obj' },
      ],
      enSentence: 'It is clear that sleep improves memory.',
      tip: '阅读提速秘诀：It is + 形容词 + that 只是作者的“态度外套”，真正要划线的答案往往在 that 后面！',
    },
    exercises: [
      { id: 'l44-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 It is clear that sleep improves memory. 中，作者真正想表达的核心信息是？', zhHint: 'It 只是占位形式主语。', options: ['It is clear', 'sleep improves memory', 'memory'], answer: 'sleep improves memory', hint1: 'that 后面藏着真正的主语内容。', explain2: 'It is clear 只是态度评价，真正的核心是 that 后的 sleep improves memory。' },
      { id: 'l44-e2', type: 'choice', errorType: '结构理解错误', prompt: '在 the fact that costs were rising 中，that 从句起什么作用？', zhHint: '它解释 fact 的具体内容。', options: ['同位语从句（解释 fact 的内容）', '时间状语从句', '并列句'], answer: '同位语从句（解释 fact 的内容）', hint1: '从句本身成分完整，直接说出“什么事实”。', explain2: 'fact / idea / evidence + that + 完整句子，构成同位语从句。' },
      { id: 'l44-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入占位置的形式主语：', zhHint: '很明显，我们需要更多数据。', before: '', after: ' is clear that we need more data.', placeholder: '输入 2 个字母的形式主语', accepted: ['it', 'It'], hint1: 'It is + adj. + that 固定结构。', explain2: 'It is clear that we need more data.' },
      { id: 'l44-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入引出 fact 内容的引导词：', zhHint: '我们必须面对时间有限这个事实。', before: 'We must face the fact ', after: ' time is limited.', placeholder: '输入 4 个字母的引导词', accepted: ['that'], hint1: '同位语从句最常用的无实义引导词。', explain2: 'We must face the fact that time is limited.' },
      { id: 'l44-e5', type: 'order', errorType: '语序错误', prompt: '拼出“很明显睡眠改善记忆”：', zhHint: '很明显，睡眠改善记忆。', words: ['sleep improves memory.', 'that', 'It is clear'], answer: ['It is clear', 'that', 'sleep improves memory.'], hint1: '先放评价 It is clear，再接 that 从句。', explain2: '正确顺序：It is clear that sleep improves memory.' },
      { id: 'l44-e6', type: 'compose', errorType: '拼写与表达', prompt: '写出“很明显我们需要更多时间”：', zhHint: '很明显，我们需要更多时间。', accepted: ['It is clear that we need more time'], chips: ['we need more time', 'that', 'It is clear'], checks: { subject: ['it'], verb: ['clear'], object: ['time'] }, hint1: 'It is clear that + 完整句子。', explain2: '标准答案：It is clear that we need more time.' },
    ],
    takeaways: [
      { en: 'It is clear that sleep improves memory.', zh: '很明显，睡眠能改善记忆。' },
      { en: 'They ignored the fact that costs were rising.', zh: '他们忽略了成本在上升这一事实。' },
      { en: 'It is clear that we need more time.', zh: '很明显，我们需要更多时间。' },
    ],
  },

  /* ===================== l-45 ===================== */
  {
    id: 'l-45', num: '45', worldId: 'w9',
    title: '被动 + 完成时叠加结构', subtitle: '秒懂四级阅读高频 “has been shown to…” 与 “is expected to…”。',
    grammarTag: 'has been done / is expected to', estMinutes: 10,
    scene: {
      heading: '科普/新闻类四级文章最爱用的“学术外壳”',
      desc: '老外不爱说“人们证明了”，爱说“It has been shown that…” 或 “Exercise has been proven to…”（已经被证明能……）。',
      goal: '本关目标：遇到三四个动词叠一起（has been shown to）不再晕，瞬间读出核心意思。',
      examples: [
        { en: 'Exercise has been shown to lower stress.', zh: '运动已被证明能减轻压力。' },
        { en: 'The plan is expected to create new jobs.', zh: '该计划预计将创造新岗位。' },
      ],
      vocab: [
        { word: 'exercise', zh: '锻炼；运动' }, { word: 'stress', zh: '压力' },
        { word: 'expect', zh: '预计；期待' }, { word: 'create', zh: '创造' },
      ],
    },
    bridge: {
      zhSentence: '运动已经被证明能减轻压力。',
      slots: [
        { role: '主语', en: 'Exercise', zh: '运动', kind: 'subj' },
        { role: '完成 + 被动', en: 'has been shown', zh: '已经被证明', kind: 'verb' },
        { role: '后续结果（to do）', en: 'to lower stress.', zh: '能减轻压力', kind: 'obj' },
      ],
      enSentence: 'Exercise has been shown to lower stress.',
      tip: '拆解公式：have/has been + 过去分词 = “已经被……”；看到 is expected to 直接翻译成“预计将……”！',
    },
    exercises: [
      { id: 'l45-e1', type: 'choice', errorType: '时态混淆', prompt: 'has been shown 在句中表示什么意思？', zhHint: '完成时 + 被动语态。', options: ['正在展示', '已经被证明/显示', '将要展示'], answer: '已经被证明/显示', hint1: 'has 表示“已经”，been shown 表示“被显示/证明”。', explain2: 'has been done = 已经被……（现在完成被动语态）。' },
      { id: 'l45-e2', type: 'choice', errorType: '结构理解错误', prompt: 'The plan is expected to create jobs. 最地道的意思是？', zhHint: 'be expected to 固定搭配。', options: ['计划期待工作', '该计划预计将创造岗位', '计划已经取消'], answer: '该计划预计将创造岗位', hint1: 'is expected to 是被动“被预计会……”。', explain2: 'be expected to do = 预计将做某事。' },
      { id: 'l45-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入完成被动的中间助动词：', zhHint: '这个问题已经被解决了。', before: 'The problem has ', after: ' solved.', placeholder: '输入 4 个字母的 be 分词', accepted: ['been'], hint1: 'be 的过去分词。', explain2: 'The problem has been solved.' },
      { id: 'l45-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入预计（expect）的被动分词：', zhHint: '物价预计会上涨。', before: 'Prices are ', after: ' to rise.', placeholder: '输入对应的过去分词', accepted: ['expected'], hint1: 'are expected to rise（预计将上涨）。', explain2: 'Prices are expected to rise.' },
      { id: 'l45-e5', type: 'order', errorType: '语序错误', prompt: '拼出“运动已被证明能减压”：', zhHint: '运动已被证明能减轻压力。', words: ['to lower stress.', 'Exercise', 'has been shown'], answer: ['Exercise', 'has been shown', 'to lower stress.'], hint1: '主语后紧跟完成被动动词组。', explain2: '正确顺序：Exercise has been shown to lower stress.' },
      { id: 'l45-e6', type: 'compose', errorType: '拼写与表达', prompt: '写出“这个问题已经被解决了”：', zhHint: '这个问题已经被解决了。', accepted: ['The problem has been solved'], chips: ['solved', 'has been', 'The problem'], checks: { subject: ['problem'], verb: ['been'], object: ['solved'] }, hint1: '完成被动：has been + solved。', explain2: '标准答案：The problem has been solved.' },
    ],
    takeaways: [
      { en: 'Exercise has been shown to lower stress.', zh: '运动已被证明能减轻压力。' },
      { en: 'The plan is expected to create new jobs.', zh: '该计划预计将创造新岗位。' },
      { en: 'The problem has been solved.', zh: '这个问题已经被解决了。' },
    ],
  },

  /* ===================== l-46 ===================== */
  {
    id: 'l-46', num: '46', worldId: 'w10',
    title: '插入语与双逗号跳读法', subtitle: '四级长句瞬间变短一半：一眼跳过主谓之间的“插话”。',
    grammarTag: '双逗号插入语', estMinutes: 10,
    scene: {
      heading: '为什么你读长句总是读到一半忘了主语？',
      desc: '作者特别喜欢在“主语”和“谓语”之间强行塞一段解释（用两个逗号或破折号夹住）。读的时候直接先跳过它！',
      goal: '本关目标：养成“看到双逗号/双破折号，先跳过去连主谓”的阅读肌肉记忆。',
      examples: [
        { en: 'AI, according to many experts, will reshape jobs.', zh: '根据许多专家的说法，AI 将重塑工作。' },
        { en: 'The city, once a quiet town, is now booming.', zh: '这座曾是安静小镇的城市如今正在蓬勃发展。' },
      ],
      vocab: [
        { word: 'according to', zh: '根据' }, { word: 'reshape', zh: '重塑' },
        { word: 'boom', zh: '蓬勃发展' }, { word: 'however', zh: '然而' },
      ],
    },
    bridge: {
      zhSentence: '根据许多专家的说法，AI 将重塑工作。',
      slots: [
        { role: '主语', en: 'AI,', zh: '人工智能', kind: 'subj' },
        { role: '插入语（跳读！）', en: 'according to many experts,', zh: '据许多专家说', kind: 'obj' },
        { role: '真正谓语 + 宾语', en: 'will reshape jobs.', zh: '将重塑工作', kind: 'verb' },
      ],
      enSentence: 'AI, according to many experts, will reshape jobs.',
      tip: '跳过两个逗号之间的内容，整句瞬间变成极简的 “AI will reshape jobs.”！这就是四级阅读破局的核心能力。',
    },
    exercises: [
      { id: 'l46-e1', type: 'choice', errorType: '结构理解错误', prompt: '跳过插入语后，The city, once a quiet town, is now booming. 的主干是？', zhHint: '把两个逗号中间的部分拿掉。', options: ['The town is booming.', 'The city is now booming.', 'Once a quiet town.'], answer: 'The city is now booming.', hint1: '只保留双逗号之外的内容。', explain2: '去掉插入语 once a quiet town 后，主干就是 The city is now booming.' },
      { id: 'l46-e2', type: 'choice', errorType: '结构理解错误', prompt: '在 AI, according to many experts, will reshape jobs. 中，will reshape 的主语是谁？', zhHint: '跳过插入语往左看。', options: ['experts', 'AI', 'jobs'], answer: 'AI', hint1: 'experts 藏在逗号插话里。', explain2: '真正的主语是句首的 AI。' },
      { id: 'l46-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入引出“根据……”的介词：', zhHint: '根据这份报告，销量上升了。', before: 'Sales, according ', after: ' the report, rose.', placeholder: '输入 2 个字母的介词', accepted: ['to'], hint1: '固定短语 according ___。', explain2: 'according to the report（根据报告）。' },
      { id: 'l46-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入表达“然而”的插入副词：', zhHint: '然而，成本依然很高。', before: 'The cost, ', after: ', remains high.', placeholder: '输入 7 个字母的转折副词', accepted: ['however'], hint1: '以 h 开头，四级阅读高频转折词。', explain2: 'The cost, however, remains high.' },
      { id: 'l46-e5', type: 'order', errorType: '语序错误', prompt: '拼出“然而，成本依然很高”：', zhHint: '然而，成本依然很高。', words: ['remains high.', 'The cost,', 'however,'], answer: ['The cost,', 'however,', 'remains high.'], hint1: 'however 插在主语和谓语中间。', explain2: '正确顺序：The cost, however, remains high.' },
      { id: 'l46-e6', type: 'compose', errorType: '拼写与表达', prompt: '去掉插入语，写出核心主干“AI将重塑工作”：', zhHint: 'AI 将重塑工作。', accepted: ['AI will reshape jobs'], chips: ['jobs', 'will reshape', 'AI'], checks: { subject: ['ai'], verb: ['reshape'], object: ['jobs'] }, hint1: '三个部分：AI + will reshape + jobs。', explain2: '标准答案：AI will reshape jobs.' },
    ],
    takeaways: [
      { en: 'AI, according to many experts, will reshape jobs.', zh: '据许多专家称，AI 将重塑工作。' },
      { en: 'The city, once a quiet town, is now booming.', zh: '这座昔日宁静的小镇如今正蓬勃发展。' },
      { en: 'The cost, however, remains high.', zh: '然而，成本依然很高。' },
    ],
  },

  /* ===================== l-47 ===================== */
  {
    id: 'l-47', num: '47', worldId: 'w10',
    title: '强调句与倒装句', subtitle: '看懂 Not only does… / Only when… / It is…that… 的阅读重点。',
    grammarTag: '倒装与强调', estMinutes: 10,
    scene: {
      heading: '作者把词提到最前面，往往就是出题点！',
      desc: '遇到 Not only / Never / Only when 放句首，后面会像问句一样倒装；遇到 It is A that B，重点强调的就是 A！',
      goal: '本关目标：认懂倒装和强调结构，不再把陈述句误读成疑问句。',
      examples: [
        { en: 'Not only does it save money, but it also saves time.', zh: '它不仅省钱，而且省时间。' },
        { en: 'It is hard work that leads to success.', zh: '正是努力带来了成功。' },
      ],
      vocab: [
        { word: 'not only', zh: '不仅' }, { word: 'but also', zh: '而且' },
        { word: 'lead to', zh: '导致；通向' }, { word: 'success', zh: '成功' },
      ],
    },
    bridge: {
      zhSentence: '正是努力带来了成功。',
      slots: [
        { role: '强调框架', en: 'It is', zh: '正是', kind: 'subj' },
        { role: '被强调的核心', en: 'hard work', zh: '努力工作', kind: 'verb' },
        { role: 'that + 其余部分', en: 'that leads to success.', zh: '带来了成功', kind: 'obj' },
      ],
      enSentence: 'It is hard work that leads to success.',
      tip: '验证强调句的绝招：把 It is 和 that 一起划掉，剩下的 “hard work leads to success.” 依然完整通顺，那就是强调句！',
    },
    exercises: [
      { id: 'l47-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 Not only does it save money, but it also saves time. 中，这是不是疑问句？', zhHint: 'Not only 放句首触发倒装。', options: ['是疑问句', '不是疑问句，是部分倒装陈述句', '是祈使句'], answer: '不是疑问句，是部分倒装陈述句', hint1: '否定词放句首会借 does/did 倒装来强调。', explain2: '不是问句！这是四级阅读常见的部分倒装，意思是“它不仅省钱，还省时间”。' },
      { id: 'l47-e2', type: 'choice', errorType: '结构理解错误', prompt: '在 It is hard work that leads to success. 中，作者强调的是？', zhHint: 'It is 与 that 中间夹着谁？', options: ['It', 'hard work', 'that'], answer: 'hard work', hint1: '强调框架中间放的就是重点。', explain2: '被强调的核心是 hard work（努力）。' },
      { id: 'l47-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入强调句的固定连接词：', zhHint: '正是你的帮助改变了我的计划。', before: 'It is your help ', after: ' changed my plan.', placeholder: '输入 4 个字母的强调连接词', accepted: ['that'], hint1: 'It is … ___ … 固定搭配。', explain2: 'It is your help that changed my plan.' },
      { id: 'l47-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入部分倒装助动词（一般现在时三单）：', zhHint: '他不仅工作努力，而且学习刻苦。', before: 'Not only ', after: ' he work hard, but he also studies well.', placeholder: '从 do / does 中选一个', accepted: ['does'], hint1: '主语是 he（三单），且后面 work 是原形。', explain2: 'Not only does he work hard, but he also studies well.' },
      { id: 'l47-e5', type: 'order', errorType: '语序错误', prompt: '拼出“正是努力带来了成功”：', zhHint: '正是努力带来了成功。', words: ['that leads to success.', 'hard work', 'It is'], answer: ['It is', 'hard work', 'that leads to success.'], hint1: '把 hard work 夹在 It is 和 that 中间。', explain2: '正确顺序：It is hard work that leads to success.' },
      { id: 'l47-e6', type: 'compose', errorType: '拼写与表达', prompt: '用强调句写出“正是努力带来成功”：', zhHint: '正是努力带来了成功。', accepted: ['It is hard work that leads to success'], chips: ['that leads to success', 'It is', 'hard work'], checks: { subject: ['it'], verb: ['work'], object: ['success'] }, hint1: 'It is + 强调内容 + that leads to success.', explain2: '标准答案：It is hard work that leads to success.' },
    ],
    takeaways: [
      { en: 'It is hard work that leads to success.', zh: '正是努力带来了成功。' },
      { en: 'Not only does it save money, but it also saves time.', zh: '它不仅省钱，而且省时间。' },
      { en: 'It is your help that changed my plan.', zh: '正是你的帮助改变了我的计划。' },
    ],
  },

  /* ===================== l-48 ===================== */
  {
    id: 'l-48', num: '48', worldId: 'w10',
    title: '阅读高频比较与转折陷阱', subtitle: '看懂 “the more…, the more…”、“rather than” 与 “not…until…”。',
    grammarTag: '四级高频句型', estMinutes: 10,
    scene: {
      heading: '3 个最容易把意思读反的四级结构',
      desc: '读懂它们就能避开大量阅读干扰项：the more..., the more...（越……越……）、A rather than B（是 A 而不是 B）、not...until...（直到……才……）。',
      goal: '本关目标：遇到这三个结构瞬间译出正确逻辑方向。',
      examples: [
        { en: 'The more you read, the faster you learn.', zh: '你读得越多，学得就越快。' },
        { en: 'She chose quality rather than speed.', zh: '她选择了质量，而不是速度。' },
        { en: 'He did not leave until the rain stopped.', zh: '直到雨停他才离开。' },
      ],
      vocab: [
        { word: 'rather than', zh: '而不是' }, { word: 'quality', zh: '质量' },
        { word: 'speed', zh: '速度' }, { word: 'until', zh: '直到' },
      ],
    },
    bridge: {
      zhSentence: '她选择了质量，而不是速度。',
      slots: [
        { role: '选的是 A', en: 'She chose quality', zh: '她选择了质量', kind: 'subj' },
        { role: '否定掉 B', en: 'rather than', zh: '而不是', kind: 'verb' },
        { role: '没选的 B', en: 'speed.', zh: '速度', kind: 'obj' },
      ],
      enSentence: 'She chose quality rather than speed.',
      tip: '注意逻辑方向：A rather than B 肯定的是 A、否定的是 B！四级选项最爱把 A 和 B 反过来骗你。',
    },
    exercises: [
      { id: 'l48-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 She chose quality rather than speed. 中，她最终选了什么？', zhHint: 'rather than = 而不是。', options: ['speed', 'quality', 'both'], answer: 'quality', hint1: 'rather than 后面的内容是被否定/放弃的。', explain2: '她选择了 quality（质量），放弃了 speed（速度）。' },
      { id: 'l48-e2', type: 'choice', errorType: '结构理解错误', prompt: 'He did not leave until the rain stopped. 意思是？', zhHint: 'not…until… = 直到……才……。', options: ['雨停之前他就走了', '直到雨停他才离开', '他根本没走'], answer: '直到雨停他才离开', hint1: '“直到某个时刻才开始做”。', explain2: '雨停之前他一直没走，雨停之后他才走。' },
      { id: 'l48-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入“而不是”的第一个词：', zhHint: '我喜欢喝茶而不是咖啡。', before: 'I prefer tea ', after: ' than coffee.', placeholder: '输入 6 个字母的比较词', accepted: ['rather'], hint1: '固定短语 ___ than 表示“而不是”。', explain2: 'I prefer tea rather than coffee.' },
      { id: 'l48-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入“直到……才”的连词：', zhHint: '直到九点他才到。', before: 'He did not arrive ', after: ' nine.', placeholder: '输入 5 个字母的时间连词', accepted: ['until'], hint1: 'not … ___ 表示“直到……才……”。', explain2: 'He did not arrive until nine.' },
      { id: 'l48-e5', type: 'order', errorType: '语序错误', prompt: '拼出“你读得越多，学得越快”：', zhHint: '你读得越多，学得越快。', words: ['the faster you learn.', 'you read,', 'The more'], answer: ['The more', 'you read,', 'the faster you learn.'], hint1: 'The more 放句首，the faster 放后半句。', explain2: '正确顺序：The more you read, the faster you learn.' },
      { id: 'l48-e6', type: 'compose', errorType: '拼写与表达', prompt: '写出“她选了质量而不是速度”：', zhHint: '她选择了质量，而不是速度。', accepted: ['She chose quality rather than speed'], chips: ['speed', 'rather than', 'She chose quality'], checks: { subject: ['she'], verb: ['chose'], object: ['quality'] }, hint1: '把选中的 quality 放在 rather than 前面。', explain2: '标准答案：She chose quality rather than speed.' },
    ],
    takeaways: [
      { en: 'The more you read, the faster you learn.', zh: '你读得越多，学得越快。' },
      { en: 'She chose quality rather than speed.', zh: '她选择了质量而不是速度。' },
      { en: 'He did not leave until the rain stopped.', zh: '直到雨停他才离开。' },
    ],
  },

  /* ===================== l-49 ===================== */
  {
    id: 'l-49', num: '49', worldId: 'w10',
    title: '四级长难句实战（一）：科技与教育', subtitle: '把第 41–48 关全叠起来，用“括修饰、找主干”拆穿 25 词长句！',
    grammarTag: '四级阅读长难句综合', estMinutes: 12,
    scene: {
      heading: '真题难度热身：科技与教育类长句',
      desc: '遇到 25–35 词的四级阅读长句，绝不从头死翻！按顺序做 3 步：① 括出非谓语/从句/插入语；② 连起主语+真正谓语；③ 再把修饰挂回原处。',
      goal: '本关目标：能在多层修饰嵌套中一眼锁定主句核心意思。',
      examples: [
        { en: 'Online tools designed for beginners allow students to learn at their own pace, which boosts confidence.', zh: '为初学者设计的在线工具让学生按自己的节奏学习，这增强了信心。' },
      ],
      vocab: [
        { word: 'tool', zh: '工具' }, { word: 'design', zh: '设计' },
        { word: 'pace', zh: '节奏；速度' }, { word: 'boost', zh: '提升；增强' },
        { word: 'confidence', zh: '信心' },
      ],
    },
    bridge: {
      zhSentence: '为初学者设计的在线工具让学生按自己的节奏学习，这增强了信心。',
      slots: [
        { role: '主语 + 分词定语', en: 'Online tools (designed for beginners)', zh: '（为初学者设计的）在线工具', kind: 'subj' },
        { role: '真正谓语 + 宾语', en: 'allow students to learn', zh: '允许学生学习', kind: 'verb' },
        { role: '顺接结果（, which）', en: 'which boosts confidence.', zh: '这增强了信心', kind: 'obj' },
      ],
      enSentence: 'Online tools designed for beginners allow students to learn, which boosts confidence.',
      tip: '拆完之后是不是超级简单？主干其实就是 “Online tools allow students to learn.”，其余全是装饰！',
    },
    exercises: [
      { id: 'l49-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 Online tools designed for beginners allow students to learn. 中，真正谓语是？', zhHint: 'designed for beginners 是后置定语。', options: ['designed', 'allow', 'learn'], answer: 'allow', hint1: '跳过 designed for beginners 往后看。', explain2: 'Online tools allow students to learn 是真正主干，allow 是主句谓语。' },
      { id: 'l49-e2', type: 'choice', errorType: '结构理解错误', prompt: '句尾 , which boosts confidence. 的意思最接近？', zhHint: '非限制性定语从句指代整件事。', options: ['在线工具是自信的', '让学生按自己节奏学习这件事增强了信心', '初学者设计了信心'], answer: '让学生按自己节奏学习这件事增强了信心', hint1: 'boosts confidence（增强信心）是整件事带来的结果。', explain2: ', which 指代前面整句所描述的学习方式带来的结果。' },
      { id: 'l49-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入动词 design 的被动分词：', zhHint: '为初学者设计的工具。', before: 'Tools ', after: ' for beginners are easy to use.', placeholder: '输入对应的过去分词', accepted: ['designed'], hint1: '工具是“被设计”的。', explain2: 'Tools designed for beginners are easy to use.' },
      { id: 'l49-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入指代整件事的非限制性关系词：', zhHint: '他每天练习，这提升了他的阅读速度。', before: 'He practices daily, ', after: ' improves his reading.', placeholder: '输入对应的关系代词', accepted: ['which'], hint1: '逗号后面指代整件事。', explain2: 'He practices daily, which improves his reading.' },
      { id: 'l49-e5', type: 'order', errorType: '语序错误', prompt: '把拆好的模块拼成完整四级句：', zhHint: '为初学者设计的工具帮助学生学习。', words: ['help students learn.', 'Tools', 'designed for beginners'], answer: ['Tools', 'designed for beginners', 'help students learn.'], hint1: '分词定语紧跟主语 Tools。', explain2: '正确顺序：Tools designed for beginners help students learn.' },
      { id: 'l49-e6', type: 'compose', errorType: '拼写与表达', prompt: '写出上面长句的核心主干（在线工具允许学生学习）：', zhHint: '在线工具允许学生学习。', accepted: ['Online tools allow students to learn'], chips: ['to learn', 'allow students', 'Online tools'], checks: { subject: ['tools'], verb: ['allow'], object: ['learn'] }, hint1: '剥离修饰语后就是简单三段。', explain2: '标准答案：Online tools allow students to learn.' },
    ],
    takeaways: [
      { en: 'Online tools designed for beginners allow students to learn.', zh: '为初学者设计的在线工具让学生学习。' },
      { en: 'He practices daily, which improves his reading.', zh: '他每天练习，这提升了他的阅读。' },
      { en: 'Tools designed for beginners help students learn.', zh: '为初学者设计的工具帮助学生学习。' },
    ],
  },

  /* ===================== l-50 ===================== */
  {
    id: 'l-50', num: '50', worldId: 'w10',
    title: '四级长难句实战（二）：社会与经济', subtitle: '终极通关：综合运用“插入语 + 被动完成 + 定语从句 + 目的状语”！',
    grammarTag: '四级阅读长难句终极战', estMinutes: 12,
    scene: {
      heading: '最后一关：真正站上四级阅读真题视角！',
      desc: '这句话融合了四级阅读里最常见的 4 个结构。拆穿它，你就正式拥有了自主阅读四级文章的语法钥匙！',
      goal: '本关目标：独立剥离多层嵌套，抓出社会经济类长难句主干与逻辑。',
      examples: [
        { en: 'Although the policy, introduced last year, was criticized at first, it has been proven to help small firms survive.', zh: '尽管去年推出的这项政策起初受到批评，但事实证明它帮助小企业生存了下来。' },
      ],
      vocab: [
        { word: 'policy', zh: '政策' }, { word: 'introduce', zh: '推出；引入' },
        { word: 'criticize', zh: '批评' }, { word: 'survive', zh: '生存下来' },
      ],
    },
    bridge: {
      zhSentence: '尽管去年推出的政策起初受批评，但它已被证明能帮助小企业生存。',
      slots: [
        { role: '让步状语（跳过插入语）', en: 'Although the policy (introduced last year) was criticized,', zh: '尽管该政策起初受批评', kind: 'obj' },
        { role: '真正主句', en: 'it has been proven', zh: '它已被证明', kind: 'subj' },
        { role: '结果/能力', en: 'to help small firms survive.', zh: '能帮助小企业生存', kind: 'verb' },
      ],
      enSentence: 'Although the policy, introduced last year, was criticized, it has been proven to help small firms survive.',
      tip: '恭喜通关全部 50 关！以后在四级阅读里遇到任何长难句，都按这三步走：① 跳插话 ② 括从句/分词 ③ 连主谓！',
    },
    exercises: [
      { id: 'l50-e1', type: 'choice', errorType: '结构理解错误', prompt: '在例句中，真正决定作者最终结论（主句）的是哪一部分？', zhHint: 'Although 引导的是让步背景。', options: ['introduced last year', 'it was criticized at first', 'it has been proven to help small firms survive'], answer: 'it has been proven to help small firms survive', hint1: '“虽然……但是……”，作者强调的是逗号后面那一半。', explain2: 'Although 从句只是让步铺垫，主句 it has been proven to help small firms survive 才是作者的真正结论。' },
      { id: 'l50-e2', type: 'choice', errorType: '结构理解错误', prompt: '双逗号中间的 introduced last year 修饰谁？', zhHint: '紧跟在主语名词后面。', options: ['the policy', 'small firms', 'last year'], answer: 'the policy', hint1: '是什么“去年推出”的？', explain2: '过去分词短语作非限制性后置定语，修饰 the policy。' },
      { id: 'l50-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入“已被证明”缺少的词（完成被动）：', zhHint: '它已经被证明是有效的。', before: 'It has ', after: ' proven to help small firms.', placeholder: '输入 4 个字母的 be 分词', accepted: ['been'], hint1: 'has ___ proven。', explain2: 'It has been proven to help small firms.' },
      { id: 'l50-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入引导让步状语的连词：', zhHint: '尽管它很贵，但它很实用。', before: '', after: ' it is expensive, it is useful.', placeholder: '输入表示“尽管/虽然”的词', accepted: ['although', 'Although', 'though', 'Though'], hint1: '不要和 but 同时出现哦。', explain2: 'Although it is expensive, it is useful.' },
      { id: 'l50-e5', type: 'order', errorType: '语序错误', prompt: '拼出主句结论：', zhHint: '它已被证明能帮助小企业生存。', words: ['to help small firms survive.', 'has been proven', 'It'], answer: ['It', 'has been proven', 'to help small firms survive.'], hint1: '主语 + 完成被动 + to do。', explain2: '正确顺序：It has been proven to help small firms survive.' },
      { id: 'l50-e6', type: 'compose', errorType: '拼写与表达', prompt: '写出核心结论句“它已被证明有效（has been proven to work）”：', zhHint: '它已被证明是管用的。', accepted: ['It has been proven to work'], chips: ['to work', 'has been proven', 'It'], checks: { subject: ['it'], verb: ['been'], object: ['work'] }, hint1: 'It + has been proven + to work。', explain2: '标准答案：It has been proven to work. 恭喜你通关全部 50 关四级阅读语法！' },
    ],
    takeaways: [
      { en: 'Although the policy, introduced last year, was criticized, it has been proven to help small firms survive.', zh: '尽管去年推出的政策起初受批评，但它已被证明能帮助小企业生存。' },
      { en: 'It has been proven to help small firms.', zh: '它已被证明能帮助小企业。' },
      { en: 'It has been proven to work.', zh: '它已被证明是有效的。' },
    ],
  },
];
