// 第一世界（英语句子启蒙 l-01..l-04） & 第二世界（给事物起名字 l-05..l-09）
export const WORLD_1_2_LESSONS = [
  /* ===================== l-01 ===================== */
  {
    id: 'l-01', num: '01', worldId: 'w1',
    title: '英语句子搭积木', subtitle: '只解决一件事：一句话至少要有“谁”+“干嘛/是啥”。',
    grammarTag: '主语 + 动词', estMinutes: 8,
    scene: {
      heading: '今天，我们来搭出你的第一句英语！',
      desc: '零基础最容易像中文一样只说半句话。记住英文造句的最低配置：必须有“谁”和“做什么/是什么”。',
      goal: '本关目标：判断一段话是不是完整句子，并写出“谁 + 动词”的简单句。',
      examples: [
        { en: 'I run.', zh: '我跑步。' },
        { en: 'I eat apples.', zh: '我吃苹果。' },
        { en: 'Birds fly.', zh: '鸟儿飞。' },
      ],
      vocab: [
        { word: 'eat', zh: '吃' }, { word: 'apple', zh: '苹果' },
        { word: 'read', zh: '读' }, { word: 'book', zh: '书' },
        { word: 'sleep', zh: '睡觉' },
      ],
    },
    bridge: {
      zhSentence: '我吃苹果。',
      slots: [
        { role: '谁（主语）', en: 'I', zh: '我', kind: 'subj' },
        { role: '做什么（动词）', en: 'eat', zh: '吃', kind: 'verb' },
        { role: '对谁/什么（宾语）', en: 'apples', zh: '苹果', kind: 'obj' },
      ],
      enSentence: 'I eat apples.',
      tip: '先别背“主谓宾”！只要在脑子里排好队：谁 → 做什么 → 什么。记住英语几乎每句话都不能没有动词。',
    },
    exercises: [
      { id: 'l01-e1', type: 'choice', errorType: '结构理解错误', prompt: '下面哪一句是完整的英语句子？', zhHint: '检查一下：哪一句同时有“谁”和“做什么”？', options: ['A red apple.', 'I eat apples.', 'On the desk.'], answer: 'I eat apples.', hint1: '看看哪个选项里有真正的“动作”？', explain2: 'A red apple 和 On the desk 都没有动词，只有 I eat apples. 是完整句子。' },
      { id: 'l01-e2', type: 'choice', errorType: '主语选择错误', prompt: '“我读书”应该把哪个词放最前面？', zhHint: '英语里“谁”通常站第一位。', sentence: '___ read books.', options: ['I', 'read', 'books'], answer: 'I', hint1: '问自己：是谁在读书？', explain2: '主语（谁）站第一个位置，表示“我”的是 I → I read books.' },
      { id: 'l01-e3', type: 'fill', errorType: '动词形式错误', prompt: '补全句中的动作词（吃）：', zhHint: '我吃苹果。', before: 'I ', after: ' apples.', placeholder: '输入对应的英文动词', accepted: ['eat'], hint1: '“吃”的英文有 3 个字母，以 e 开头。', explain2: '补上动词 eat，就是完整的 I eat apples.' },
      { id: 'l01-e4', type: 'fill', errorType: '主语选择错误', prompt: '补全句中的“谁”（我）：', zhHint: '我睡觉。', before: '', after: ' sleep.', placeholder: '输入对应的人称词', accepted: ['i', 'I'], hint1: '英文里“我”永远是大写字母 I。', explain2: '补上主语 I，成为完整的 I sleep.（我睡觉。）' },
      { id: 'l01-e5', type: 'order', errorType: '语序错误', prompt: '点击下面单词，拼出“我读书”：', zhHint: '我读书。', words: ['books', 'I', 'read'], answer: ['I', 'read', 'books'], hint1: '按“谁 → 做什么 → 什么”排列。', explain2: '正确顺序：I read books.' },
      { id: 'l01-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出这句英语：', zhHint: '我吃苹果。', accepted: ['I eat apples', 'I eat an apple'], chips: ['apples', 'I', 'eat'], checks: { subject: ['i'], verb: ['eat'], object: ['apple', 'apples'] }, hint1: '写出三个词：我 + 吃 + 苹果。', explain2: '标准答案：I eat apples.' },
    ],
    takeaways: [
      { en: 'I eat apples.', zh: '我吃苹果。' },
      { en: 'I read books.', zh: '我读书。' },
      { en: 'I sleep.', zh: '我睡觉。' },
    ],
  },

  /* ===================== l-02 ===================== */
  {
    id: 'l-02', num: '02', worldId: 'w1',
    title: '谁在做事情？', subtitle: '只解决一件事：一眼认出句子的主人（主语）。',
    grammarTag: '主语', estMinutes: 8,
    scene: {
      heading: '每句话都要有一个“主角”',
      desc: '英文不像中文常常省掉“我、他、天气”。说“下雨了”也要补上 It；说“我很好”必须写 I。找到主角，句子就稳了一半。',
      goal: '本关目标：知道句子的主角可以是人、物、动物或 It。',
      examples: [
        { en: 'The dog runs.', zh: '这只狗在跑。（主角：The dog）' },
        { en: 'Tom likes tea.', zh: '汤姆喜欢茶。（主角：Tom）' },
        { en: 'It rains today.', zh: '今天下雨了。（英文用 It 占位）' },
      ],
      vocab: [
        { word: 'dog', zh: '狗' }, { word: 'cat', zh: '猫' },
        { word: 'rain', zh: '下雨' }, { word: 'boy', zh: '男孩' },
      ],
    },
    bridge: {
      zhSentence: '今天下雨了。',
      slots: [
        { role: '主角占位（不能省）', en: 'It', zh: '它/天气', kind: 'subj' },
        { role: '动作', en: 'rains', zh: '下雨', kind: 'verb' },
        { role: '时间', en: 'today', zh: '今天', kind: 'obj' },
      ],
      enSentence: 'It rains today.',
      tip: '中英大不同：中文说“下雨了”可以没有“谁”；英文必须找一个主语占位，谈天气、时间通常都用 It。',
    },
    exercises: [
      { id: 'l02-e1', type: 'choice', errorType: '主语选择错误', prompt: '在 The cat sleeps. 里，谁是句子的主角？', zhHint: '猫在睡觉。', options: ['The cat', 'sleeps', 'sleep'], answer: 'The cat', hint1: '问自己：是谁在睡觉？', explain2: 'The cat（这只猫）是动作的发出者，也就是主语。' },
      { id: 'l02-e2', type: 'choice', errorType: '主语选择错误', prompt: '英文表达“天气很冷”，前面要加哪个词占位？', zhHint: '天气很冷。', sentence: '___ is cold.', options: ['It', 'Cold', 'Not'], answer: 'It', hint1: '谈天气时，英文固定请哪一个词来当主语？', explain2: '谈天气、时间都用 It 占主语位置 → It is cold.' },
      { id: 'l02-e3', type: 'fill', errorType: '主语选择错误', prompt: '补上表达天气的主语词：', zhHint: '今天很热。', before: '', after: ' is hot today.', placeholder: '输入占主语位置的小词', accepted: ['it', 'It'], hint1: '两个字母，表示天气/时间。', explain2: 'It is hot today.（今天很热。）' },
      { id: 'l02-e4', type: 'fill', errorType: '主语选择错误', prompt: '补上表示“男孩”的单词：', zhHint: '那个男孩跑得很快。', before: 'The ', after: ' runs fast.', placeholder: '输入对应的名词', accepted: ['boy'], hint1: '3 个字母，以 b 开头。', explain2: 'The boy 是句子的主语 → The boy runs fast.' },
      { id: 'l02-e5', type: 'order', errorType: '语序错误', prompt: '拼出“这只狗跑得快”：', zhHint: '这只狗跑得快。', words: ['runs', 'The dog', 'fast'], answer: ['The dog', 'runs', 'fast'], hint1: '主角 The dog 放在最前面。', explain2: '正确语序：The dog runs fast.' },
      { id: 'l02-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“天很冷”：', zhHint: '天很冷。', accepted: ['It is cold', "It's cold"], chips: ['cold', 'It', 'is'], checks: { subject: ['it', "it's"], verb: ['is', "it's"], object: ['cold'] }, hint1: '别漏掉天气主语 It 和状态词 is。', explain2: '标准答案：It is cold.' },
    ],
    takeaways: [
      { en: 'The dog runs fast.', zh: '这只狗跑得快。' },
      { en: 'It is cold.', zh: '天很冷。' },
      { en: 'It is hot today.', zh: '今天很热。' },
    ],
  },

  /* ===================== l-03 ===================== */
  {
    id: 'l-03', num: '03', worldId: 'w1',
    title: '动作放在哪里？', subtitle: '只解决一件事：把动词牢牢放在主语后面。',
    grammarTag: '谓语动词', estMinutes: 8,
    scene: {
      heading: '英文动词几乎永远站在“第二顺位”',
      desc: '中文有时说“我昨天在家里吃饭”，把时间地点塞在动词前面；英文更喜欢先说“我吃饭”，再补时间地点。',
      goal: '本关目标：养成“主语一说完，马上接动词”的语感。',
      examples: [
        { en: 'I walk home.', zh: '我走回家。' },
        { en: 'We eat lunch at home.', zh: '我们在家吃午饭。' },
        { en: 'They play soccer.', zh: '他们踢足球。' },
      ],
      vocab: [
        { word: 'walk', zh: '走' }, { word: 'lunch', zh: '午饭' },
        { word: 'home', zh: '家' }, { word: 'play', zh: '玩/踢' },
      ],
    },
    bridge: {
      zhSentence: '我在家吃午饭。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '马上接动作', en: 'eat lunch', zh: '吃午饭', kind: 'verb' },
        { role: '地点放后面', en: 'at home', zh: '在家', kind: 'obj' },
      ],
      enSentence: 'I eat lunch at home.',
      tip: '中英语序差异：中文“在家 + 吃午饭”，英文正好反过来：“eat lunch + at home”。',
    },
    exercises: [
      { id: 'l03-e1', type: 'choice', errorType: '语序错误', prompt: '“我在家吃午饭”哪一句语序更地道？', zhHint: '先说谁 + 做什么，再说在哪里。', options: ['I at home eat lunch.', 'I eat lunch at home.', 'At home eat I lunch.'], answer: 'I eat lunch at home.', hint1: '动词要紧跟在主语 I 后面。', explain2: '英文习惯把地点 at home 放句尾：I eat lunch at home.' },
      { id: 'l03-e2', type: 'choice', errorType: '动词形式错误', prompt: '选出句子里的动作词（动词）：', zhHint: '我走回家。', options: ['I', 'walk', 'home'], answer: 'walk', hint1: '哪个词表示身体发出的动作？', explain2: 'walk 表示“走”，是本句的核心动词。' },
      { id: 'l03-e3', type: 'fill', errorType: '动词形式错误', prompt: '填上表示“走”的动词：', zhHint: '我走回家。', before: 'I ', after: ' home.', placeholder: '输入对应的英文动词', accepted: ['walk'], hint1: '4 个字母，以 w 开头。', explain2: 'I walk home.（我走回家。）' },
      { id: 'l03-e4', type: 'fill', errorType: '动词形式错误', prompt: '填上表示“吃”的动词：', zhHint: '我们在家吃午饭。', before: 'We ', after: ' lunch at home.', placeholder: '输入对应的英文动词', accepted: ['eat'], hint1: '和第 1 关学的“吃”同一个词。', explain2: 'We eat lunch at home.' },
      { id: 'l03-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我在家吃午饭”：', zhHint: '我在家吃午饭。', words: ['at home', 'eat', 'I', 'lunch'], answer: ['I', 'eat', 'lunch', 'at home'], hint1: '先说 I eat lunch，地点放最后。', explain2: '正确顺序：I eat lunch at home.' },
      { id: 'l03-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我走回家”：', zhHint: '我走回家。', accepted: ['I walk home'], chips: ['home', 'I', 'walk'], checks: { subject: ['i'], verb: ['walk'], object: ['home'] }, hint1: '主语 + 走 + 家，不用加多余介词。', explain2: '标准答案：I walk home.' },
    ],
    takeaways: [
      { en: 'I walk home.', zh: '我走回家。' },
      { en: 'I eat lunch at home.', zh: '我们在家吃午饭。' },
      { en: 'They play soccer.', zh: '他们踢足球。' },
    ],
  },

  /* ===================== l-04 ===================== */
  {
    id: 'l-04', num: '04', worldId: 'w1',
    title: '谁、做什么、对谁？', subtitle: '只解决一件事：给动作补上承受对象（宾语）。',
    grammarTag: '主谓宾', estMinutes: 8,
    scene: {
      heading: '把话说完整：动作作用在谁身上？',
      desc: '如果只说“我喜欢……”“我买了……”，对方会追问“喜欢啥？买了啥？”。加上动作的对象，一句日常表达就彻底完整了。',
      goal: '本关目标：熟练搭出“谁 + 做什么 + 什么”的完整句子。',
      examples: [
        { en: 'I love music.', zh: '我喜欢音乐。' },
        { en: 'Ben drinks milk.', zh: '本喝牛奶。' },
        { en: 'We buy bread.', zh: '我们买面包。' },
      ],
      vocab: [
        { word: 'love', zh: '爱/很喜欢' }, { word: 'music', zh: '音乐' },
        { word: 'milk', zh: '牛奶' }, { word: 'bread', zh: '面包' }, { word: 'buy', zh: '买' },
      ],
    },
    bridge: {
      zhSentence: '我们买面包。',
      slots: [
        { role: '谁（主语）', en: 'We', zh: '我们', kind: 'subj' },
        { role: '做什么（动词）', en: 'buy', zh: '买', kind: 'verb' },
        { role: '买什么（宾语）', en: 'bread', zh: '面包', kind: 'obj' },
      ],
      enSentence: 'We buy bread.',
      tip: '主语、动词、宾语的顺序和中文几乎一模一样！这就是最容易上手的英文黄金句型。',
    },
    exercises: [
      { id: 'l04-e1', type: 'choice', errorType: '结构理解错误', prompt: '在 I love music. 里，music 是什么角色？', zhHint: '我喜欢音乐。', options: ['谁（主语）', '动作（动词）', '动作的对象（宾语）'], answer: '动作的对象（宾语）', hint1: '问自己：love（喜欢）的那个东西是什么？', explain2: 'music 跟在动词 love 后面，是动作的对象（宾语）。' },
      { id: 'l04-e2', type: 'choice', errorType: '结构理解错误', prompt: '下面哪一句把“买东西”说完整了？', zhHint: '我们买面包。', options: ['We buy.', 'We buy bread.', 'Buy bread.'], answer: 'We buy bread.', hint1: '既要有“谁”，也要有“买什么”。', explain2: 'We buy bread. 同时具备主语、动词和宾语。' },
      { id: 'l04-e3', type: 'fill', errorType: '拼写与表达', prompt: '填入表示“音乐”的英文词：', zhHint: '我热爱音乐。', before: 'I love ', after: '.', placeholder: '输入对应的英文名词', accepted: ['music'], hint1: '5 个字母，以 m 开头。', explain2: 'I love music.' },
      { id: 'l04-e4', type: 'fill', errorType: '动词形式错误', prompt: '填入表示“买”的英文动词：', zhHint: '我们买面包。', before: 'We ', after: ' bread.', placeholder: '输入对应的英文动词', accepted: ['buy'], hint1: '3 个字母，以 b 开头。', explain2: 'We buy bread.' },
      { id: 'l04-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我喜欢牛奶”：', zhHint: '我喜欢牛奶。', words: ['milk', 'love', 'I'], answer: ['I', 'love', 'milk'], hint1: '谁 → 动作 → 对象。', explain2: '正确语序：I love milk.' },
      { id: 'l04-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我们买面包”：', zhHint: '我们买面包。', accepted: ['We buy bread'], chips: ['bread', 'We', 'buy'], checks: { subject: ['we'], verb: ['buy'], object: ['bread'] }, hint1: '三个词直接排下来：我们 + 买 + 面包。', explain2: '标准答案：We buy bread.' },
    ],
    takeaways: [
      { en: 'I love music.', zh: '我热爱音乐。' },
      { en: 'We buy bread.', zh: '我们买面包。' },
      { en: 'Ben drinks milk.', zh: '本喝牛奶。' },
    ],
  },

  /* ===================== l-05 ===================== */
  {
    id: 'l-05', num: '05', worldId: 'w2',
    title: '一个还是多个？', subtitle: '只解决一件事：名词变复数，后面记得加 -s / -es。',
    grammarTag: '名词单复数', estMinutes: 8,
    scene: {
      heading: '英文很在意“1 个”还是“好几个”',
      desc: '中文说“一本书、三本书”，书字完全不变；英文只要大于 1 个，名词尾巴通常就要加上 s（或 es）！',
      goal: '本关目标：分清常见可数名词的单数和复数写法。',
      examples: [
        { en: 'one book → two books', zh: '一本书 → 两本书' },
        { en: 'one box → two boxes', zh: '一个盒子 → 两个盒子（x 结尾加 es）' },
        { en: 'I have three pens.', zh: '我有三支笔。' },
      ],
      vocab: [
        { word: 'pen / pens', zh: '钢笔（单/复）' }, { word: 'cup / cups', zh: '杯子' },
        { word: 'box / boxes', zh: '盒子' }, { word: 'bus / buses', zh: '公交车' },
      ],
    },
    bridge: {
      zhSentence: '我有两本书。',
      slots: [
        { role: '谁', en: 'I', zh: '我', kind: 'subj' },
        { role: '有', en: 'have', zh: '有', kind: 'verb' },
        { role: '多个物品（加 s）', en: 'two books', zh: '两本书', kind: 'obj' },
      ],
      enSentence: 'I have two books.',
      tip: '顺口溜：普通名词尾巴直接加 -s；以 s / x / ch / sh 结尾为了好读，加上 -es（如 box → boxes）。',
    },
    exercises: [
      { id: 'l05-e1', type: 'choice', errorType: '名词形式错误', prompt: '“三支钢笔”正确写法是？', zhHint: '数量大于 1，名词要变复数。', options: ['three pen', 'three pens', 'three penes'], answer: 'three pens', hint1: 'pen 是普通名词，直接加什么？', explain2: 'three pens（三支笔），普通名词直接加 s。' },
      { id: 'l05-e2', type: 'choice', errorType: '名词形式错误', prompt: '“两个盒子”正确写法是？', zhHint: 'box 以 x 结尾。', options: ['two box', 'two boxs', 'two boxes'], answer: 'two boxes', hint1: '以 s / x 结尾的词直接加 s 不好读，要加 es。', explain2: 'box 以 x 结尾，复数是 boxes → two boxes.' },
      { id: 'l05-e3', type: 'fill', errorType: '名词形式错误', prompt: '写出 cup 的复数形式：', zhHint: '桌子上有三个杯子。', before: 'I have three ', after: '.', placeholder: '输入复数形式', accepted: ['cups'], hint1: '在 cup 后面直接加上 s。', explain2: 'three 后面接复数 cups → I have three cups.' },
      { id: 'l05-e4', type: 'fill', errorType: '名词形式错误', prompt: '写出 bus 的复数形式：', zhHint: '我看到两辆公交车。', before: 'I see two ', after: '.', placeholder: '输入复数形式', accepted: ['buses'], hint1: 'bus 以 s 结尾，尾巴加 es。', explain2: 'bus 的复数是 buses → I see two buses.' },
      { id: 'l05-e5', type: 'order', errorType: '语序错误', prompt: '拼出“我有两本书”：', zhHint: '我有两本书。', words: ['books', 'I', 'two', 'have'], answer: ['I', 'have', 'two', 'books'], hint1: '先说 I have，再放数量和复数名词。', explain2: '正确顺序：I have two books.' },
      { id: 'l05-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我有三支笔”：', zhHint: '我有三支笔。', accepted: ['I have three pens'], chips: ['pens', 'three', 'I', 'have'], checks: { subject: ['i'], verb: ['have'], object: ['pens'] }, hint1: '别忘了 pen 后面要加 s 变成 pens。', explain2: '标准答案：I have three pens.' },
    ],
    takeaways: [
      { en: 'I have two books.', zh: '我有两本书。' },
      { en: 'I have three pens.', zh: '我有三支笔。' },
      { en: 'I see two buses.', zh: '我看到两辆公交车。' },
    ],
  },

  /* ===================== l-06 ===================== */
  {
    id: 'l-06', num: '06', worldId: 'w2',
    title: '名词前面的小标签', subtitle: '只解决一件事：什么时候加 a / an，什么时候加 the。',
    grammarTag: '冠词 a / an / the', estMinutes: 10,
    scene: {
      heading: '为什么名词老要带个“小帽子”？',
      desc: '英文单数可数名词前面通常要戴顶小帽子：a（随便一个）、an（元音开头的随便一个）、the（双方都知道的那个）。',
      goal: '本关目标：分清 a / an / the 的基本用法。',
      examples: [
        { en: 'I have a book.', zh: '我有一本书。' },
        { en: 'I eat an apple.', zh: '我吃一个苹果。' },
        { en: 'The book is good.', zh: '那本书很好看。' },
      ],
      vocab: [
        { word: 'have', zh: '有' }, { word: 'egg', zh: '鸡蛋' },
        { word: 'orange', zh: '橙子' }, { word: 'sun', zh: '太阳' }, { word: 'good', zh: '好的' },
      ],
    },
    bridge: {
      zhSentence: '我有一个苹果。这个苹果很甜。',
      slots: [
        { role: '第一次提到（元音）', en: 'an apple', zh: '一个苹果', kind: 'subj' },
        { role: '第二次提到（特指）', en: 'the apple', zh: '这个/那个苹果', kind: 'obj' },
      ],
      enSentence: 'I have an apple. The apple is sweet.',
      tip: '超好记口诀：第一次随口说一个 → a / an（看读音是不是元音开头）；再提到或独一无二（the sun）→ the！',
    },
    exercises: [
      { id: 'l06-e1', type: 'choice', errorType: '冠词遗漏', prompt: '选择正确的小标签：', zhHint: '我有一本书。', sentence: 'I have ___ book.', options: ['a', 'an', 'the'], answer: 'a', hint1: '第一次提到，book 不是元音开头。', explain2: 'book 以辅音 /b/ 开头，用 a → I have a book.' },
      { id: 'l06-e2', type: 'choice', errorType: '冠词遗漏', prompt: '选择正确的小标签：', zhHint: '我吃一个鸡蛋。', sentence: 'I eat ___ egg.', options: ['a', 'an', 'the'], answer: 'an', hint1: '看看 egg 开头是不是元音？', explain2: 'egg 以元音音素开头，用 an → I eat an egg.' },
      { id: 'l06-e3', type: 'fill', errorType: '冠词遗漏', prompt: '填入正确的小标签：', zhHint: '太阳很亮。', before: '', after: ' sun is bright.', placeholder: '从 a / an / the 中选一个输入', accepted: ['the', 'The'], hint1: '天上只有一个太阳，大家都知道是哪一个。', explain2: '独一无二的事物前面用 the → The sun is bright.' },
      { id: 'l06-e4', type: 'fill', errorType: '冠词遗漏', prompt: '填入正确的小标签：', zhHint: '她有一个橙子。', before: 'She has ', after: ' orange.', placeholder: '从 a / an / the 中选一个输入', accepted: ['an'], hint1: 'orange 以元音字母 o 开头。', explain2: '元音开头用 an → She has an orange.' },
      { id: 'l06-e5', type: 'order', errorType: '语序错误', prompt: '拼出“那本书很棒”：', zhHint: '那本书很棒。', words: ['good', 'The', 'is', 'book'], answer: ['The', 'book', 'is', 'good'], hint1: 'The 要紧贴在 book 前面。', explain2: '正确顺序：The book is good.' },
      { id: 'l06-e6', type: 'compose', errorType: '冠词遗漏', prompt: '自己写出“我有一个苹果”：', zhHint: '我有一个苹果。', accepted: ['I have an apple'], chips: ['apple', 'have', 'an', 'I'], checks: { subject: ['i'], verb: ['have'], article: ['an'], object: ['apple'] }, hint1: 'apple 元音开头，前面配 an。', explain2: '标准答案：I have an apple.' },
    ],
    takeaways: [
      { en: 'I have a book.', zh: '我有一本书。' },
      { en: 'I have an apple.', zh: '我有一个苹果。' },
      { en: 'The book is good.', zh: '那本书很棒。' },
    ],
  },

  /* ===================== l-07 ===================== */
  {
    id: 'l-07', num: '07', worldId: 'w2',
    title: '我、你、他、她', subtitle: '只解决一件事：不用重复人名，轻松切换主语。',
    grammarTag: '人称代词主格', estMinutes: 8,
    scene: {
      heading: '怎么指代不同的人？',
      desc: '英文用 He（他）、She（她）、It（它）、We（我们）、They（他们）来代替重复出现的名字。',
      goal: '本关目标：分清 I / You / He / She / It / We / They。',
      examples: [
        { en: 'He likes tea.', zh: '他喜欢茶。' },
        { en: 'She likes milk.', zh: '她喜欢牛奶。' },
        { en: 'They play games.', zh: '他们玩游戏。' },
      ],
      vocab: [
        { word: 'I / we', zh: '我 / 我们' }, { word: 'you', zh: '你 / 你们' },
        { word: 'he / she', zh: '他 / 她' }, { word: 'they', zh: '他们' },
      ],
    },
    bridge: {
      zhSentence: '他喝水。',
      slots: [
        { role: '男生→He / 女生→She', en: 'He', zh: '他', kind: 'subj' },
        { role: '动作', en: 'drinks', zh: '喝', kind: 'verb' },
        { role: '什么', en: 'water', zh: '水', kind: 'obj' },
      ],
      enSentence: 'He drinks water.',
      tip: '中文“他 / 她 / 它”读音一样，英文里必须分清男生 He、女生 She、物品动物 It。',
    },
    exercises: [
      { id: 'l07-e1', type: 'choice', errorType: '主语选择错误', prompt: '指代“妈妈（女性）”，应该用哪个词？', zhHint: '她很友好。', options: ['He', 'She', 'It'], answer: 'She', hint1: '女性单数用哪一个？', explain2: '女性单数用 She，男性单数用 He。' },
      { id: 'l07-e2', type: 'choice', errorType: '主语选择错误', prompt: '指代“汤姆和艾米（不包含我）”，用哪个词？', zhHint: '他们在公园里。', options: ['He', 'We', 'They'], answer: 'They', hint1: '没有“我”，说的是另外两个人。', explain2: '不包含“我”的复数用 They（他们）。' },
      { id: 'l07-e3', type: 'fill', errorType: '主语选择错误', prompt: '填入表示“她”的英文词：', zhHint: '她看书。', before: '', after: ' reads books.', placeholder: '输入对应的人称代词', accepted: ['she', 'She'], hint1: '注意中文是“女字旁”的她。', explain2: '女性单数用 She → She reads books.' },
      { id: 'l07-e4', type: 'fill', errorType: '主语选择错误', prompt: '填入表示“我们”的英文词：', zhHint: '我们喜欢音乐。', before: '', after: ' like music.', placeholder: '输入对应的人称代词', accepted: ['we', 'We'], hint1: '两个字母，表示我和别人。', explain2: 'We 表示“我们” → We like music.' },
      { id: 'l07-e5', type: 'order', errorType: '语序错误', prompt: '拼出“他们喜欢茶”：', zhHint: '他们喜欢茶。', words: ['tea', 'They', 'like'], answer: ['They', 'like', 'tea'], hint1: '先找主语“他们”。', explain2: '正确顺序：They like tea.' },
      { id: 'l07-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“我们喜欢音乐”：', zhHint: '我们喜欢音乐。', accepted: ['We like music'], chips: ['music', 'We', 'like'], checks: { subject: ['we'], verb: ['like'], object: ['music'] }, hint1: '三个词：我们 + 喜欢 + 音乐。', explain2: '标准答案：We like music.' },
    ],
    takeaways: [
      { en: 'She reads books.', zh: '她看书。' },
      { en: 'We like music.', zh: '我们喜欢音乐。' },
      { en: 'They like tea.', zh: '他们喜欢茶。' },
    ],
  },

  /* ===================== l-08 ===================== */
  {
    id: 'l-08', num: '08', worldId: 'w2',
    title: '我的东西属于谁？', subtitle: '只解决一件事：学会表达“我的、你的、汤姆的”。',
    grammarTag: '物主代词与所有格', estMinutes: 8,
    scene: {
      heading: '东西是谁的，一眼说清楚',
      desc: '说“我的书、她的包、汤姆的狗”时，前面换上 my / your / his / her，或者在人名后加 ’s 就行。',
      goal: '本关目标：熟练使用 my / your / his / her 与 Tom’s。',
      examples: [
        { en: 'This is my book.', zh: '这是我的书。' },
        { en: 'Her bag is red.', zh: '她的包是红色的。' },
        { en: "Tom's dog is cute.", zh: '汤姆的狗很可爱。' },
      ],
      vocab: [
        { word: 'my / your', zh: '我的 / 你的' }, { word: 'his / her', zh: '他的 / 她的' },
        { word: 'our / their', zh: '我们的 / 他们的' }, { word: 'cute', zh: '可爱的' },
      ],
    },
    bridge: {
      zhSentence: '这是她的包。',
      slots: [
        { role: '这', en: 'This', zh: '这', kind: 'subj' },
        { role: '是', en: 'is', zh: '是', kind: 'verb' },
        { role: '她的 + 名词', en: 'her bag', zh: '她的包', kind: 'obj' },
      ],
      enSentence: 'This is her bag.',
      tip: '注意区分：she = 她（放主语位）；her = 她的（必须紧跟名词，如 her bag）。',
    },
    exercises: [
      { id: 'l08-e1', type: 'choice', errorType: '主语选择错误', prompt: '“这是我的书”应该选哪个词？', zhHint: '这是我的书。', sentence: 'This is ___ book.', options: ['I', 'my', 'me'], answer: 'my', hint1: '名词前面要放表示“我的”那个词。', explain2: 'my 修饰名词 book → This is my book.' },
      { id: 'l08-e2', type: 'choice', errorType: '结构理解错误', prompt: '“汤姆的狗”英语怎么写？', zhHint: '汤姆的狗很可爱。', options: ['Tom dog', "Tom's dog", 'dog Tom'], answer: "Tom's dog", hint1: '在人名后面加一个小撇和 s。', explain2: "英文用人名 + 's 表示“……的” → Tom's dog." },
      { id: 'l08-e3', type: 'fill', errorType: '主语选择错误', prompt: '填入“她的”：', zhHint: '她的包是红色的。', before: '', after: ' bag is red.', placeholder: '输入对应的物主代词', accepted: ['her', 'Her'], hint1: '3 个字母，以 h 开头，指女生。', explain2: 'Her bag is red.（她的包是红色的。）' },
      { id: 'l08-e4', type: 'fill', errorType: '主语选择错误', prompt: '填入“他的”：', zhHint: '这是他的杯子。', before: 'This is ', after: ' cup.', placeholder: '输入对应的物主代词', accepted: ['his'], hint1: '3 个字母，以 h 开头，指男生。', explain2: 'This is his cup.（这是他的杯子。）' },
      { id: 'l08-e5', type: 'order', errorType: '语序错误', prompt: '拼出“这是我的书”：', zhHint: '这是我的书。', words: ['book', 'is', 'This', 'my'], answer: ['This', 'is', 'my', 'book'], hint1: '先说 This is，再接“我的书”。', explain2: '正确顺序：This is my book.' },
      { id: 'l08-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“这是我的包”：', zhHint: '这是我的包。', accepted: ['This is my bag'], chips: ['bag', 'my', 'is', 'This'], checks: { subject: ['this'], verb: ['is'], object: ['bag'] }, hint1: 'This is + 我的 + 包。', explain2: '标准答案：This is my bag.' },
    ],
    takeaways: [
      { en: 'This is my book.', zh: '这是我的书。' },
      { en: 'Her bag is red.', zh: '她的包是红色的。' },
      { en: "Tom's dog is cute.", zh: '汤姆的狗很可爱。' },
    ],
  },

  /* ===================== l-09 ===================== */
  {
    id: 'l-09', num: '09', worldId: 'w2',
    title: '这一个还是那一个？', subtitle: '只解决一件事：按远近和单复数选 this/that/these/those。',
    grammarTag: '指示代词', estMinutes: 8,
    scene: {
      heading: '指着东西说话，4 个小词搞定',
      desc: '离得近用 this / these，离得远用 that / those；一个用 is，多个用 are。',
      goal: '本关目标：分清 this / that（单数）和 these / those（复数）。',
      examples: [
        { en: 'This is a pen.', zh: '这是一支笔。（近，单数）' },
        { en: 'That is a bus.', zh: '那是一辆公交车。（远，单数）' },
        { en: 'These are books.', zh: '这些是书。（近，复数）' },
      ],
      vocab: [
        { word: 'this', zh: '这个（近）' }, { word: 'that', zh: '那个（远）' },
        { word: 'these', zh: '这些（近）' }, { word: 'those', zh: '那些（远）' },
      ],
    },
    bridge: {
      zhSentence: '这些是苹果。',
      slots: [
        { role: '近处+多个', en: 'These', zh: '这些', kind: 'subj' },
        { role: '复数配 are', en: 'are', zh: '是', kind: 'verb' },
        { role: '复数名词', en: 'apples', zh: '苹果', kind: 'obj' },
      ],
      enSentence: 'These are apples.',
      tip: '黄金配对：this / that 永远配 is；these / those 永远配 are！',
    },
    exercises: [
      { id: 'l09-e1', type: 'choice', errorType: '主语选择错误', prompt: '指着手里拿着的一个杯子，怎么说？', zhHint: '这是一个杯子。', options: ['This is a cup.', 'These are a cup.', 'Those is a cup.'], answer: 'This is a cup.', hint1: '离得近且只有一个。', explain2: '近处单数用 This is → This is a cup.' },
      { id: 'l09-e2', type: 'choice', errorType: '动词形式错误', prompt: '“那些是猫”选哪一个动词？', zhHint: '那些是猫。', sentence: 'Those ___ cats.', options: ['am', 'is', 'are'], answer: 'are', hint1: 'Those 指的是好几只（复数）。', explain2: '复数主语 Those 搭配 are → Those are cats.' },
      { id: 'l09-e3', type: 'fill', errorType: '主语选择错误', prompt: '填入表示“那个（远处单数）”的词：', zhHint: '那是一辆车。', before: '', after: ' is a car.', placeholder: '从 this / that / these / those 选一个', accepted: ['that', 'That'], hint1: '远处单个，以 t 开头。', explain2: 'That is a car.（那是一辆车。）' },
      { id: 'l09-e4', type: 'fill', errorType: '主语选择错误', prompt: '填入表示“这些（近处复数）”的词：', zhHint: '这些是好书。', before: '', after: ' are good books.', placeholder: '从 this / that / these / those 选一个', accepted: ['these', 'These'], hint1: '近处多个。', explain2: 'These are good books.（这些是好书。）' },
      { id: 'l09-e5', type: 'order', errorType: '语序错误', prompt: '拼出“那些是苹果”：', zhHint: '那些是苹果。', words: ['apples', 'Those', 'are'], answer: ['Those', 'are', 'apples'], hint1: 'Those 放句首，后面配 are。', explain2: '正确顺序：Those are apples.' },
      { id: 'l09-e6', type: 'compose', errorType: '拼写与表达', prompt: '自己写出“这些是书”：', zhHint: '这些是书。', accepted: ['These are books'], chips: ['books', 'are', 'These'], checks: { subject: ['these'], verb: ['are'], object: ['books'] }, hint1: '近处多个 + are + 复数名词。', explain2: '标准答案：These are books.' },
    ],
    takeaways: [
      { en: 'This is a cup.', zh: '这是一个杯子。' },
      { en: 'That is a car.', zh: '那是一辆车。' },
      { en: 'These are books.', zh: '这些是书。' },
    ],
  },
];
