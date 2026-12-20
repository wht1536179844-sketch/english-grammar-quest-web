// 第五世界（提问与否定 l-21..l-25） & 第六世界（让句子更丰富 l-26..l-30）
export const WORLD_5_6_LESSONS = [
  /* ===================== l-21 ===================== */
  {
    id: 'l-21', num: '21', worldId: 'w5',
    title: '我不想做这件事', subtitle: '只解决一件事：一般现在时否定动作，借用 don’t / doesn’t。',
    grammarTag: "don't / doesn't", estMinutes: 8,
    scene: {
      heading: '英文说“不吃、不去”不能直接写 not eat！',
      desc: '普通动作变否定，必须请助动词来帮忙：I/you/we/they 用 don’t，he/she/it 用 doesn’t，后面的动词全部变回原形！',
      goal: '本关目标：会用 don’t / doesn’t + 动词原形说否定句。',
      examples: [
        { en: "I don't like tea.", zh: '我不喜欢茶。' },
        { en: "He doesn't eat fish.", zh: '他不吃鱼。（注意 eat 不再加 s）' },
        { en: "We don't play games.", zh: '我们不玩游戏。' },
      ],
      vocab: [
        { word: "don't", zh: '不（do not）' }, { word: "doesn't", zh: '不（三单）' },
        { word: 'fish', zh: '鱼' }, { word: 'coffee', zh: '咖啡' },
      ],
    },
    bridge: {
      zhSentence: '他不喜欢咖啡。',
      slots: [
        { role: '第三人称单数', en: 'He', zh: '他', kind: 'subj' },
        { role: '否定帮手', en: "doesn't", zh: '不', kind: 'verb' },
        { role: '原形动作 + 对象', en: 'like coffee', zh: '喜欢咖啡', kind: 'obj' },
      ],
      enSentence: "He doesn't like coffee.",
      tip: '记住：doesn’t 已经把 s 拿走了，后面的 like 必须被打回原形，不能再写 likes！',
    },
    exercises: [
      { id: 'l21-e1', type: 'choice', errorType: '动词形式错误', prompt: '“我不喜欢茶”哪一句是对的？', zhHint: '普通动词否定要借用 don’t。', options: ["I not like tea.", "I don't like tea.", "I am not like tea."], answer: "I don't like tea.", hint1: 'like 是实义动词，不能直接加 not 或 am not。', explain2: "I don't like tea." },
      { id: 'l21-e2', type: 'choice', errorType: '动词形式错误', prompt: '“她不吃鱼”：', zhHint: 'doesn’t 后面动词回原形。', sentence: "She ___ eat fish.", options: ["don't", "doesn't", "isn't"], answer: "doesn't", hint1: '主语是 She（三单）。', explain2: "She doesn't eat fish." },
      { id: 'l21-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入否定帮手：', zhHint: '我不喝咖啡。', before: 'I ', after: ' drink coffee.', placeholder: "从 don't / doesn't 中选一个", accepted: ["don't", 'do not', 'dont'], hint1: '主语是 I，不用三单形式。', explain2: "I don't drink coffee." },
      { id: 'l21-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入动词 like 的正确形式：', zhHint: '他不喜欢牛奶。', before: "He doesn't ", after: ' milk.', placeholder: '输入动词原形', accepted: ['like'], hint1: 'doesn’t 已吸走 s，后面用原形。', explain2: "He doesn't like milk." },
      { id: 'l21-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我不喜欢茶”：', zhHint: '我不喜欢茶。', words: ['tea', "don't", 'I', 'like'], answer: ['I', "don't", 'like', 'tea'], hint1: "don't 紧跟主语 I 后面。", explain2: "正确顺序：I don't like tea." },
      { id: 'l21-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我不喜欢茶”：', zhHint: '我不喜欢茶。', accepted: ["I don't like tea", 'I do not like tea'], chips: ['tea', 'like', "don't", 'I'], checks: { subject: ['i'], verb: ["don't", 'do'], object: ['tea'] }, hint1: '记得请出否定帮手 don’t。', explain2: "标准答案：I don't like tea." },
    ],
    takeaways: [
      { en: "I don't like tea.", zh: '我不喜欢茶。' },
      { en: "He doesn't like coffee.", zh: '他不喜欢咖啡。' },
      { en: "She doesn't eat fish.", zh: '她不吃鱼。' },
    ],
  },

  /* ===================== l-22 ===================== */
  {
    id: 'l-22', num: '22', worldId: 'w5',
    title: '我昨天没有去', subtitle: '只解决一件事：过去动作变否定，统一借用 didn’t + 原形。',
    grammarTag: "didn't", estMinutes: 8,
    scene: {
      heading: '过去式的否定比现在时更简单！',
      desc: '不管主语是谁，说“昨天没做某事”统统只用 didn’t，而且后面的动词同样要被打回原形！',
      goal: '本关目标：掌握 didn’t + 动词原形。',
      examples: [
        { en: "I didn't go yesterday.", zh: '我昨天没有去。（go 变回原形）' },
        { en: "She didn't eat lunch.", zh: '她没有吃午饭。' },
        { en: "We didn't see him.", zh: '我们没有看见他。' },
      ],
      vocab: [
        { word: "didn't", zh: '没有（did not）' }, { word: 'see', zh: '看见' },
        { word: 'call', zh: '打电话' }, { word: 'buy', zh: '买' },
      ],
    },
    bridge: {
      zhSentence: '我昨天没有去学校。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '过去否定 + 原形', en: "didn't go", zh: '没有去', kind: 'verb' },
        { role: '地点 + 时间', en: 'to school yesterday', zh: '去学校（昨天）', kind: 'obj' },
      ],
      enSentence: "I didn't go to school yesterday.",
      tip: '“照妖镜”规则：didn’t 已经自带过去味了，所以后面的 go / eat / see 绝不能再写 went / ate / saw！',
    },
    exercises: [
      { id: 'l22-e1', type: 'choice', errorType: '动词形式错误', prompt: '“我昨天没有去”哪一句对？', zhHint: 'didn’t 后面动词回原形。', options: ["I didn't went.", "I didn't go.", "I don't go yesterday."], answer: "I didn't go.", hint1: 'go 的原形是什么？', explain2: "didn't 后面用原形 go → I didn't go." },
      { id: 'l22-e2', type: 'choice', errorType: '时态混淆', prompt: '“她昨天没有吃午饭”：', zhHint: '过去动作否定。', sentence: "She ___ eat lunch yesterday.", options: ["doesn't", "didn't", "wasn't"], answer: "didn't", hint1: '看见 yesterday，请出过去否定帮手。', explain2: "She didn't eat lunch yesterday." },
      { id: 'l22-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入动词原形（go）：', zhHint: '我们昨天没去公园。', before: "We didn't ", after: ' to the park yesterday.', placeholder: '输入动词原形', accepted: ['go'], hint1: 'didn’t 后面不写 went。', explain2: "We didn't go to the park yesterday." },
      { id: 'l22-e4', type: 'fill', errorType: '时态混淆', prompt: '填入过去否定帮手：', zhHint: '他昨天没给我打电话。', before: 'He ', after: ' call me yesterday.', placeholder: '输入过去否定助动词', accepted: ["didn't", 'did not', 'didnt'], hint1: 'did not 的缩写形式。', explain2: "He didn't call me yesterday." },
      { id: 'l22-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我们没看见他”：', zhHint: '我们没看见他。', words: ['him', "didn't", 'We', 'see'], answer: ['We', "didn't", 'see', 'him'], hint1: "We + didn't + 原形 + 宾格。", explain2: "正确顺序：We didn't see him." },
      { id: 'l22-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我昨天没去”：', zhHint: '我昨天没去。', accepted: ["I didn't go yesterday", 'I did not go yesterday'], chips: ['yesterday', 'go', "didn't", 'I'], checks: { subject: ['i'], verb: ["didn't", 'did'], object: ['go'] }, hint1: '注意 go 要保持原形。', explain2: "标准答案：I didn't go yesterday." },
    ],
    takeaways: [
      { en: "I didn't go yesterday.", zh: '我昨天没有去。' },
      { en: "She didn't eat lunch yesterday.", zh: '她昨天没有吃午饭。' },
      { en: "We didn't see him.", zh: '我们没有看见他。' },
    ],
  },

  /* ===================== l-23 ===================== */
  {
    id: 'l-23', num: '23', worldId: 'w5',
    title: '你是学生吗？', subtitle: '只解决一件事：把 am / is / are 挪到最前面就变问句。',
    grammarTag: 'be 动词疑问句', estMinutes: 8,
    scene: {
      heading: '问“是不是、好不好”，只要挪一步！',
      desc: '陈述句 You are a student. 只要把 are 拎到最前面，变成 Are you a student?，就是地道英文问句。',
      goal: '本关目标：会用 Am / Is / Are 开头提问身份与状态。',
      examples: [
        { en: 'Are you a student?', zh: '你是学生吗？' },
        { en: 'Is he happy?', zh: '他开心吗？' },
        { en: 'Are they ready?', zh: '他们准备好了吗？' },
      ],
      vocab: [
        { word: 'ready', zh: '准备好的' }, { word: 'busy', zh: '忙的' },
        { word: 'ok', zh: '好的/没事' }, { word: 'here', zh: '这里' },
      ],
    },
    bridge: {
      zhSentence: '你是学生吗？',
      slots: [
        { role: '把 are 拎最前', en: 'Are', zh: '是（吗）', kind: 'verb' },
        { role: '主语', en: 'you', zh: '你', kind: 'subj' },
        { role: '身份 + 问号', en: 'a student?', zh: '一名学生？', kind: 'obj' },
      ],
      enSentence: 'Are you a student?',
      tip: '回答也很顺口：Yes, I am. / No, I am not. 千万别用 Do 来问身份句！',
    },
    exercises: [
      { id: 'l23-e1', type: 'choice', errorType: '结构理解错误', prompt: '“他是老师吗？”哪一句对？', zhHint: '把 is 移到句首。', options: ['He is a teacher?', 'Is he a teacher?', 'Does he a teacher?'], answer: 'Is he a teacher?', hint1: '句中有 is，直接把它放最前面。', explain2: 'Is he a teacher?' },
      { id: 'l23-e2', type: 'choice', errorType: '动词形式错误', prompt: '补全问句：', zhHint: '他们准备好了吗？', sentence: '___ they ready?', options: ['Am', 'Is', 'Are'], answer: 'Are', hint1: 'they 配哪一个 be 动词？', explain2: 'Are they ready?' },
      { id: 'l23-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入句首的 be 动词：', zhHint: '你是学生吗？', before: '', after: ' you a student?', placeholder: '从 Am / Is / Are 中选一个', accepted: ['are', 'Are'], hint1: 'you 搭配哪一个？', explain2: 'Are you a student?' },
      { id: 'l23-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入句首的 be 动词：', zhHint: '她很忙吗？', before: '', after: ' she busy?', placeholder: '从 Am / Is / Are 中选一个', accepted: ['is', 'Is'], hint1: 'she 是单数第三人称。', explain2: 'Is she busy?' },
      { id: 'l23-e5', type: 'order', errorType: '语序错误', prompt: '拼出“他开心吗”：', zhHint: '他开心吗？', words: ['happy?', 'he', 'Is'], answer: ['Is', 'he', 'happy?'], hint1: 'Is 放最前面。', explain2: '正确顺序：Is he happy?' },
      { id: 'l23-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“你是学生吗？”：', zhHint: '你是学生吗？', accepted: ['Are you a student'], chips: ['student', 'Are', 'a', 'you'], checks: { subject: ['you'], verb: ['are'], article: ['a'], object: ['student'] }, hint1: '把 Are 放句首，别漏 a。', explain2: '标准答案：Are you a student?' },
    ],
    takeaways: [
      { en: 'Are you a student?', zh: '你是学生吗？' },
      { en: 'Is he happy?', zh: '他开心吗？' },
      { en: 'Are they ready?', zh: '他们准备好了吗？' },
    ],
  },

  /* ===================== l-24 ===================== */
  {
    id: 'l-24', num: '24', worldId: 'w5',
    title: '你喜欢英语吗？', subtitle: '只解决一件事：问动作就请 Do / Does 站句首。',
    grammarTag: 'do / does 疑问句', estMinutes: 8,
    scene: {
      heading: 'Are you…? 和 Do you…? 千万别混！',
      desc: '问身份状态（student / happy）用 Are you…；问具体动作（like / study / go）就请 Do / Does 放句首！',
      goal: '本关目标：分清什么时候用 Are，什么时候用 Do / Does。',
      examples: [
        { en: 'Do you like English?', zh: '你喜欢英语吗？' },
        { en: 'Does she read books?', zh: '她读书吗？（read 回原形）' },
        { en: 'Do they live here?', zh: '他们住在这里吗？' },
      ],
      vocab: [
        { word: 'Do / Does', zh: '疑问助动词' }, { word: 'live', zh: '居住' },
        { word: 'English', zh: '英语' }, { word: 'like', zh: '喜欢' },
      ],
    },
    bridge: {
      zhSentence: '她喜欢茶吗？',
      slots: [
        { role: '三单问动作', en: 'Does', zh: '（助动词）', kind: 'verb' },
        { role: '谁', en: 'she', zh: '她', kind: 'subj' },
        { role: '原形动作 + 对象', en: 'like tea?', zh: '喜欢茶？', kind: 'obj' },
      ],
      enSentence: 'Does she like tea?',
      tip: '铁律：句子里只要看到 like / eat / go 这些普通动作，问句就请 Do（I/you/we/they）或 Does（he/she/it）！',
    },
    exercises: [
      { id: 'l24-e1', type: 'choice', errorType: '结构理解错误', prompt: '“你喜欢英语吗？”该怎么问？', zhHint: 'like 是具体动作。', options: ['Are you like English?', 'Do you like English?', 'Is you like English?'], answer: 'Do you like English?', hint1: '问动作要用 Do / Does。', explain2: 'Do you like English?' },
      { id: 'l24-e2', type: 'choice', errorType: '动词形式错误', prompt: '“她喜欢茶吗？”：', zhHint: '主语是 she。', sentence: '___ she like tea?', options: ['Do', 'Does', 'Is'], answer: 'Does', hint1: '第三人称单数用哪个助动词？', explain2: 'Does she like tea?' },
      { id: 'l24-e3', type: 'fill', errorType: '动词形式错误', prompt: '填入句首助动词：', zhHint: '你住在这里吗？', before: '', after: ' you live here?', placeholder: '从 Do / Does 中选一个', accepted: ['do', 'Do'], hint1: 'you 搭配 Do。', explain2: 'Do you live here?' },
      { id: 'l24-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入动词 read 的正确形式：', zhHint: '他每天读书吗？', before: 'Does he ', after: ' books every day?', placeholder: '输入动词原形', accepted: ['read'], hint1: 'Does 后面用原形。', explain2: 'Does he read books every day?' },
      { id: 'l24-e5', type: 'order', errorType: '语序错误', prompt: '拼出“你喜欢英语吗”：', zhHint: '你喜欢英语吗？', words: ['English?', 'like', 'Do', 'you'], answer: ['Do', 'you', 'like', 'English?'], hint1: 'Do 放句首。', explain2: '正确顺序：Do you like English?' },
      { id: 'l24-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“你喜欢茶吗？”：', zhHint: '你喜欢茶吗？', accepted: ['Do you like tea'], chips: ['tea', 'Do', 'like', 'you'], checks: { subject: ['you'], verb: ['do'], object: ['tea'] }, hint1: '结构：Do + you + like + tea?', explain2: '标准答案：Do you like tea?' },
    ],
    takeaways: [
      { en: 'Do you like English?', zh: '你喜欢英语吗？' },
      { en: 'Does she like tea?', zh: '她喜欢茶吗？' },
      { en: 'Do you live here?', zh: '你住在这里吗？' },
    ],
  },

  /* ===================== l-25 ===================== */
  {
    id: 'l-25', num: '25', worldId: 'w5',
    title: '谁、什么、哪里、为什么', subtitle: '只解决一件事：把疑问词放最前面，后面照抄一般疑问句。',
    grammarTag: '特殊疑问句', estMinutes: 10,
    scene: {
      heading: '套公式秒造所有特殊疑问句！',
      desc: '想问具体信息，只要在一般疑问句前面贴一个疑问词：What（什么）、Where（哪里）、Who（谁）、Why（为什么）。',
      goal: '本关目标：记住公式“疑问词 + 一般疑问句”。',
      examples: [
        { en: 'Where do you live?', zh: '你住在哪里？' },
        { en: 'What do you like?', zh: '你喜欢什么？' },
        { en: 'Who is he?', zh: '他是谁？' },
      ],
      vocab: [
        { word: 'what', zh: '什么' }, { word: 'where', zh: '哪里' },
        { word: 'who', zh: '谁' }, { word: 'why', zh: '为什么' },
      ],
    },
    bridge: {
      zhSentence: '你住在哪里？',
      slots: [
        { role: '疑问词', en: 'Where', zh: '在哪里', kind: 'subj' },
        { role: '助动词 + 主语', en: 'do you', zh: '你', kind: 'verb' },
        { role: '原形动作', en: 'live?', zh: '住？', kind: 'obj' },
      ],
      enSentence: 'Where do you live?',
      tip: '中英大不同：中文把“哪里”放后面（你住在哪里）；英文必须把 Where 一脚踢到最前面！',
    },
    exercises: [
      { id: 'l25-e1', type: 'choice', errorType: '语序错误', prompt: '“你住在哪里？”哪一句地道？', zhHint: '疑问词放句首。', options: ['You live where?', 'Where do you live?', 'Where you live?'], answer: 'Where do you live?', hint1: 'Where 放最前面，后面接 do you live。', explain2: 'Where do you live?' },
      { id: 'l25-e2', type: 'choice', errorType: '结构理解错误', prompt: '想问“他是谁？”，用哪个疑问词？', zhHint: '问人用哪一个？', sentence: '___ is he?', options: ['What', 'Where', 'Who'], answer: 'Who', hint1: '问“谁”对应 3 个字母。', explain2: 'Who is he?（他是谁？）' },
      { id: 'l25-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入“什么”对应的疑问词：', zhHint: '你喜欢什么？', before: '', after: ' do you like?', placeholder: '输入对应的疑问词', accepted: ['what', 'What'], hint1: '4 个字母，以 w 开头。', explain2: 'What do you like?' },
      { id: 'l25-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入“哪里”对应的疑问词：', zhHint: '你在哪里？', before: '', after: ' are you?', placeholder: '输入对应的疑问词', accepted: ['where', 'Where'], hint1: '5 个字母，以 w 开头。', explain2: 'Where are you?' },
      { id: 'l25-e5', type: 'order', errorType: '语序错误', prompt: '拼出“你喜欢什么”：', zhHint: '你喜欢什么？', words: ['like?', 'do', 'What', 'you'], answer: ['What', 'do', 'you', 'like?'], hint1: 'What 站最前面。', explain2: '正确顺序：What do you like?' },
      { id: 'l25-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“你在哪里？”：', zhHint: '你在哪里？', accepted: ['Where are you'], chips: ['you', 'Where', 'are'], checks: { subject: ['you'], verb: ['are'], object: ['where'] }, hint1: '三个词：Where + are + you?', explain2: '标准答案：Where are you?' },
    ],
    takeaways: [
      { en: 'Where do you live?', zh: '你住在哪里？' },
      { en: 'What do you like?', zh: '你喜欢什么？' },
      { en: 'Who is he?', zh: '他是谁？' },
    ],
  },

  /* ===================== l-26 ===================== */
  {
    id: 'l-26', num: '26', worldId: 'w6',
    title: '给东西加特点', subtitle: '只解决一件事：形容词站在名词前面，或放在 be 动词后面。',
    grammarTag: '形容词', estMinutes: 8,
    scene: {
      heading: '让画面变彩色：big / red / happy / nice',
      desc: '形容词专门修饰人或东西。它只有两个常见岗位：贴在名词前面（a big room），或站在 is/are 后面（The room is big）。',
      goal: '本关目标：放对形容词的两个位置。',
      examples: [
        { en: 'I have a big room.', zh: '我有一个大房间。' },
        { en: 'The room is big.', zh: '这个房间很大。' },
        { en: 'She is a kind girl.', zh: '她是一个善良的女孩。' },
      ],
      vocab: [
        { word: 'big / small', zh: '大的 / 小的' }, { word: 'new / old', zh: '新的 / 旧的' },
        { word: 'kind', zh: '善良的' }, { word: 'nice', zh: '好的；愉快的' },
      ],
    },
    bridge: {
      zhSentence: '这是一辆新车。',
      slots: [
        { role: '主语 + be', en: 'This is', zh: '这是', kind: 'subj' },
        { role: '小标签 + 形容词', en: 'a new', zh: '一辆新的', kind: 'verb' },
        { role: '名词', en: 'car', zh: '车', kind: 'obj' },
      ],
      enSentence: 'This is a new car.',
      tip: '注意语序：形容词放在 a/an/the 和名词中间（a new car），别说成 a car new。',
    },
    exercises: [
      { id: 'l26-e1', type: 'choice', errorType: '语序错误', prompt: '“一个大房间”怎么说？', zhHint: '形容词放在名词前面。', options: ['a room big', 'a big room', 'big a room'], answer: 'a big room', hint1: 'a 后面先放特点，再放东西。', explain2: 'a big room（一个大房间）。' },
      { id: 'l26-e2', type: 'choice', errorType: '结构理解错误', prompt: '补全“这只狗很小”：', zhHint: '形容词放 is 后面。', sentence: 'The dog ___ small.', options: ['is', 'are', 'do'], answer: 'is', hint1: '状态形容词前面需要 be 动词。', explain2: 'The dog is small.' },
      { id: 'l26-e3', type: 'fill', errorType: '拼写与表达', prompt: '填入表示“新的”形容词：', zhHint: '这是一本新书。', before: 'This is a ', after: ' book.', placeholder: '输入对应的形容词', accepted: ['new'], hint1: '3 个字母，以 n 开头。', explain2: 'This is a new book.' },
      { id: 'l26-e4', type: 'fill', errorType: '拼写与表达', prompt: '填入表示“大的”形容词：', zhHint: '这个房间很大。', before: 'The room is ', after: '.', placeholder: '输入对应的形容词', accepted: ['big'], hint1: '3 个字母，以 b 开头。', explain2: 'The room is big.' },
      { id: 'l26-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我有一个大房间”：', zhHint: '我有一个大房间。', words: ['room', 'a', 'I', 'have', 'big'], answer: ['I', 'have', 'a', 'big', 'room'], hint1: 'big 夹在 a 和 room 中间。', explain2: '正确顺序：I have a big room.' },
      { id: 'l26-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“这辆车是新的”：', zhHint: '这辆车是新的。', accepted: ['The car is new', 'This car is new'], chips: ['new', 'The', 'is', 'car'], checks: { subject: ['car'], verb: ['is'], object: ['new'] }, hint1: '别漏掉中间的小桥 is。', explain2: '标准答案：The car is new.' },
    ],
    takeaways: [
      { en: 'I have a big room.', zh: '我有一个大房间。' },
      { en: 'This is a new book.', zh: '这是一本新书。' },
      { en: 'The car is new.', zh: '这辆车是新的。' },
    ],
  },

  /* ===================== l-27 ===================== */
  {
    id: 'l-27', num: '27', worldId: 'w6',
    title: '动作发生在哪里', subtitle: '只解决一件事：用画面感记住 in / on / under。',
    grammarTag: '地点介词', estMinutes: 8,
    scene: {
      heading: '3 张图秒记最常用的地点小词',
      desc: 'in = 在……里面；on = 贴在……表面上；under = 在……正下面。',
      goal: '本关目标：看到位置画面，马上选对 in / on / under。',
      examples: [
        { en: 'The cat is in the box.', zh: '猫在盒子里。' },
        { en: 'The cup is on the desk.', zh: '杯子在书桌上。' },
        { en: 'The bag is under the chair.', zh: '书包在椅子下面。' },
      ],
      vocab: [
        { word: 'in', zh: '在……里面' }, { word: 'on', zh: '在……上面' },
        { word: 'under', zh: '在……下面' }, { word: 'bed', zh: '床' },
      ],
    },
    bridge: {
      zhSentence: '书在桌子上。',
      slots: [
        { role: '什么东西', en: 'The book', zh: '书', kind: 'subj' },
        { role: '位置小桥', en: 'is', zh: '在', kind: 'verb' },
        { role: '介词 + 地点', en: 'on the desk', zh: '桌子表面上', kind: 'obj' },
      ],
      enSentence: 'The book is on the desk.',
      tip: '别漏掉前面的 is！英文说“猫在盒子里”必须写 The cat is in the box.',
    },
    exercises: [
      { id: 'l27-e1', type: 'choice', errorType: '结构理解错误', prompt: '“猫在盒子里”选哪个小词？', zhHint: '在封闭空间里面。', sentence: 'The cat is ___ the box.', options: ['in', 'on', 'under'], answer: 'in', hint1: '“里面”对应哪个？', explain2: 'in 表示在里面 → The cat is in the box.' },
      { id: 'l27-e2', type: 'choice', errorType: '结构理解错误', prompt: '“杯子贴在桌面上”：', zhHint: '接触表面。', sentence: 'The cup is ___ the table.', options: ['in', 'on', 'under'], answer: 'on', hint1: '接触表面用哪一个？', explain2: 'on 表示在表面上 → The cup is on the table.' },
      { id: 'l27-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“在……下面”的介词：', zhHint: '书包在椅子下面。', before: 'The bag is ', after: ' the chair.', placeholder: '从 in / on / under 中选一个', accepted: ['under'], hint1: '5 个字母，以 u 开头。', explain2: 'The bag is under the chair.' },
      { id: 'l27-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“在……里面”的介词：', zhHint: '牛奶在杯子里。', before: 'The milk is ', after: ' the cup.', placeholder: '从 in / on / under 中选一个', accepted: ['in'], hint1: '2 个字母。', explain2: 'The milk is in the cup.' },
      { id: 'l27-e5', type: 'order', errorType: '语序错误', prompt: '拼出“书在桌子上”：', zhHint: '书在桌子上。', words: ['the desk', 'on', 'The book', 'is'], answer: ['The book', 'is', 'on', 'the desk'], hint1: 'is 后面接介词短语 on the desk。', explain2: '正确顺序：The book is on the desk.' },
      { id: 'l27-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“猫在盒子里”：', zhHint: '猫在盒子里。', accepted: ['The cat is in the box', 'A cat is in the box'], chips: ['box', 'the', 'in', 'is', 'The cat'], checks: { subject: ['cat'], verb: ['is'], object: ['box'] }, hint1: '别漏中间的 is 和介词 in。', explain2: '标准答案：The cat is in the box.' },
    ],
    takeaways: [
      { en: 'The cat is in the box.', zh: '猫在盒子里。' },
      { en: 'The book is on the desk.', zh: '书在桌子上。' },
      { en: 'The bag is under the chair.', zh: '书包在椅子下面。' },
    ],
  },

  /* ===================== l-28 ===================== */
  {
    id: 'l-28', num: '28', worldId: 'w6',
    title: '动作发生在什么时候', subtitle: '只解决一件事：按时间大小选 at（点）/ on（天）/ in（大范围）。',
    grammarTag: '时间介词 at / on / in', estMinutes: 8,
    scene: {
      heading: '一座倒金字塔记住 at / on / in',
      desc: '最小的时间点（7点）用 at；具体某一天（周一/生日）用 on；大于一天（月份/年份/早中晚）用 in。',
      goal: '本关目标：看到时间就条件反射选对 at / on / in。',
      examples: [
        { en: 'at 7 o’clock / at night', zh: '在七点 / 在夜里（小时间点）' },
        { en: 'on Monday', zh: '在周一（具体某一天）' },
        { en: 'in June / in 2026', zh: '在六月 / 在2026年（大范围）' },
      ],
      vocab: [
        { word: 'Monday', zh: '星期一' }, { word: 'June', zh: '六月' },
        { word: 'morning', zh: '早上' }, { word: 'night', zh: '夜晚' },
      ],
    },
    bridge: {
      zhSentence: '我每天七点起床。',
      slots: [
        { role: '谁 + 动作', en: 'I get up', zh: '我起床', kind: 'subj' },
        { role: '具体时间点用 at', en: 'at seven', zh: '在七点', kind: 'verb' },
        { role: '频率放最后', en: 'every day', zh: '每天', kind: 'obj' },
      ],
      enSentence: 'I get up at seven every day.',
      tip: '黄金口诀：in 年 in 月 in 季节，on 加具体某一天，at 跟在时间点！',
    },
    exercises: [
      { id: 'l28-e1', type: 'choice', errorType: '结构理解错误', prompt: '“在周一”用哪一个？', zhHint: '具体某一天。', sentence: 'We meet ___ Monday.', options: ['at', 'on', 'in'], answer: 'on', hint1: '具体到星期几，用哪个？', explain2: '具体某一天用 on → on Monday.' },
      { id: 'l28-e2', type: 'choice', errorType: '结构理解错误', prompt: '“在七点”用哪一个？', zhHint: '小时间点。', sentence: 'I go home ___ 7.', options: ['at', 'on', 'in'], answer: 'at', hint1: '精确到几点几分。', explain2: '具体时间点用 at → at 7.' },
      { id: 'l28-e3', type: 'fill', errorType: '结构理解错误', prompt: '填入时间介词：', zhHint: '在早上。', before: 'I read ', after: ' the morning.', placeholder: '从 at / on / in 中选一个', accepted: ['in'], hint1: '早/中/晚固定用大范围词。', explain2: 'in the morning（在早上）。' },
      { id: 'l28-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入时间介词：', zhHint: '在六月。', before: 'We go there ', after: ' June.', placeholder: '从 at / on / in 中选一个', accepted: ['in'], hint1: '月份大于一天。', explain2: 'in June（在六月）。' },
      { id: 'l28-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我七点起床”：', zhHint: '我七点起床。', words: ['at 7', 'I', 'get up'], answer: ['I', 'get up', 'at 7'], hint1: '时间放句尾。', explain2: '正确顺序：I get up at 7.' },
      { id: 'l28-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我周一去”：', zhHint: '我周一去。', accepted: ['I go on Monday'], chips: ['Monday', 'on', 'go', 'I'], checks: { subject: ['i'], verb: ['go'], object: ['monday'] }, hint1: '具体某一天记得配 on。', explain2: '标准答案：I go on Monday.' },
    ],
    takeaways: [
      { en: 'I get up at 7.', zh: '我七点起床。' },
      { en: 'I go on Monday.', zh: '我周一去。' },
      { en: 'I read in the morning.', zh: '我在早上读书。' },
    ],
  },

  /* ===================== l-29 ===================== */
  {
    id: 'l-29', num: '29', worldId: 'w6',
    title: '动作是怎么发生的', subtitle: '只解决一件事：描述动作用副词（很多以 -ly 结尾）。',
    grammarTag: '副词', estMinutes: 8,
    scene: {
      heading: '形容词修饰东西，副词修饰动作',
      desc: '说“缓慢的乌龟”用 slow；说“慢慢地走”要在后面加上 ly 变成 slowly，而且通常放在动词后面！',
      goal: '本关目标：分清 slow / slowly、quick / quickly 的用法。',
      examples: [
        { en: 'He walks slowly.', zh: '他走得很慢。' },
        { en: 'She speaks clearly.', zh: '她说得很清楚。' },
        { en: 'They run fast.', zh: '他们跑得很快。（fast 不加 ly）' },
      ],
      vocab: [
        { word: 'slowly', zh: '慢慢地' }, { word: 'quickly', zh: '快速地' },
        { word: 'quietly', zh: '安静地' }, { word: 'speak', zh: '说话' },
      ],
    },
    bridge: {
      zhSentence: '他走得很慢。',
      slots: [
        { role: '谁', en: 'He', zh: '他', kind: 'subj' },
        { role: '动作', en: 'walks', zh: '走', kind: 'verb' },
        { role: '怎么走（副词）', en: 'slowly', zh: '慢慢地', kind: 'obj' },
      ],
      enSentence: 'He walks slowly.',
      tip: '中英区别：中文说“慢慢地 + 走”，英文习惯放动作后面：“walks + slowly”！',
    },
    exercises: [
      { id: 'l29-e1', type: 'choice', errorType: '词性混淆', prompt: '“她走得很慢”选哪个词？', zhHint: '修饰动作 walks。', sentence: 'She walks ___.', options: ['slow', 'slowly', 'slows'], answer: 'slowly', hint1: '描述动作怎么发生，通常要带 ly。', explain2: 'She walks slowly.' },
      { id: 'l29-e2', type: 'choice', errorType: '语序错误', prompt: '哪一句更符合英文语序？', zhHint: '方式副词常放动作后。', options: ['He quickly runs.', 'He runs quickly.', 'Quickly he is run.'], answer: 'He runs quickly.', hint1: '先说“他跑”，再说“很快地”。', explain2: 'He runs quickly.' },
      { id: 'l29-e3', type: 'fill', errorType: '词性混淆', prompt: '把 quiet 变成副词（安静地）：', zhHint: '他们安静地看书。', before: 'They read ', after: '.', placeholder: '输入 -ly 副词形式', accepted: ['quietly'], hint1: '在 quiet 尾巴加上 ly。', explain2: 'They read quietly.' },
      { id: 'l29-e4', type: 'fill', errorType: '词性混淆', prompt: '把 quick 变成副词（快速地）：', zhHint: '她很快地吃完了。', before: 'She eats ', after: '.', placeholder: '输入 -ly 副词形式', accepted: ['quickly'], hint1: '在 quick 尾巴加上 ly。', explain2: 'She eats quickly.' },
      { id: 'l29-e5', type: 'order', errorType: '语序错误', prompt: '拼出“他走得很慢”：', zhHint: '他走得很慢。', words: ['slowly', 'He', 'walks'], answer: ['He', 'walks', 'slowly'], hint1: 'slowly 放在动作 walks 后面。', explain2: '正确顺序：He walks slowly.' },
      { id: 'l29-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“他们安静地读书”：', zhHint: '他们安静地读书。', accepted: ['They read quietly'], chips: ['quietly', 'read', 'They'], checks: { subject: ['they'], verb: ['read'], object: ['quietly'] }, hint1: '把副词 quietly 放在句子末尾。', explain2: '标准答案：They read quietly.' },
    ],
    takeaways: [
      { en: 'He walks slowly.', zh: '他走得很慢。' },
      { en: 'They read quietly.', zh: '他们安静地读书。' },
      { en: 'She eats quickly.', zh: '她吃得很快。' },
    ],
  },

  /* ===================== l-30 ===================== */
  {
    id: 'l-30', num: '30', worldId: 'w6',
    title: '比一比谁更好', subtitle: '只解决一件事：两个比较用 -er than，三个及以上用 the -est。',
    grammarTag: '比较级 / 最高级', estMinutes: 10,
    scene: {
      heading: '两个比大小，多个找之最',
      desc: '短词尾巴加 -er 配 than 就是“比……更”；加 -est 前面带 the 就是“最……”！',
      goal: '本关目标：掌握 taller than / the tallest / better / best。',
      examples: [
        { en: 'He is taller than me.', zh: '他比我高。' },
        { en: 'This box is the biggest.', zh: '这个盒子是最大的。' },
        { en: 'Today is better.', zh: '今天更好了。（good → better）' },
      ],
      vocab: [
        { word: 'tall / taller', zh: '高 / 更高' }, { word: 'than', zh: '比' },
        { word: 'better / best', zh: '更好 / 最好' }, { word: 'old / older', zh: '年长/更老' },
      ],
    },
    bridge: {
      zhSentence: '他比我高。',
      slots: [
        { role: '主语 + be', en: 'He is', zh: '他是', kind: 'subj' },
        { role: '比较级', en: 'taller', zh: '更高的', kind: 'verb' },
        { role: 'than + 对象', en: 'than me', zh: '比我', kind: 'obj' },
      ],
      enSentence: 'He is taller than me.',
      tip: '看到 than（比），前面就要用比较级（taller / older / better）；看到 the，常是最高级（tallest / best）。',
    },
    exercises: [
      { id: 'l30-e1', type: 'choice', errorType: '词性混淆', prompt: '“他比我高”选哪一个？', zhHint: '两者比较用比较级。', sentence: 'He is ___ than me.', options: ['tall', 'taller', 'tallest'], answer: 'taller', hint1: '后面有 than，短词尾巴加什么？', explain2: 'He is taller than me.' },
      { id: 'l30-e2', type: 'choice', errorType: '词性混淆', prompt: '“这是最好的书”：', zhHint: 'good 的最高级。', sentence: 'This is the ___ book.', options: ['good', 'better', 'best'], answer: 'best', hint1: '前面有 the，表示“最”。', explain2: 'good → better → best → This is the best book.' },
      { id: 'l30-e3', type: 'fill', errorType: '词性混淆', prompt: '填入 old 的比较级：', zhHint: '她比我大。', before: 'She is ', after: ' than me.', placeholder: '输入 -er 比较级', accepted: ['older'], hint1: '在 old 后面直接加 er。', explain2: 'She is older than me.' },
      { id: 'l30-e4', type: 'fill', errorType: '结构理解错误', prompt: '填入表示“比”的词：', zhHint: '这本书比那本好。', before: 'This book is better ', after: ' that one.', placeholder: '输入 4 个字母的比较词', accepted: ['than'], hint1: '以 t 开头，表示“比”。', explain2: 'This book is better than that one.' },
      { id: 'l30-e5', type: 'order', errorType: '语序错误', prompt: '拼出“他比我高”：', zhHint: '他比我高。', words: ['than me', 'is', 'He', 'taller'], answer: ['He', 'is', 'taller', 'than me'], hint1: '比较对象 than me 放句尾。', explain2: '正确顺序：He is taller than me.' },
      { id: 'l30-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“今天更好”：', zhHint: '今天更好。', accepted: ['Today is better'], chips: ['better', 'is', 'Today'], checks: { subject: ['today'], verb: ['is'], object: ['better'] }, hint1: '三个词：Today + is + 比较级。', explain2: '标准答案：Today is better.' },
    ],
    takeaways: [
      { en: 'He is taller than me.', zh: '他比我高。' },
      { en: 'This is the best book.', zh: '这是最好的书。' },
      { en: 'Today is better.', zh: '今天更好。' },
    ],
  },
];
