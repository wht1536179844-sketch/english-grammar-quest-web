// 零基础英语语法闯关中心 —— 10 大世界 · 50 关全量开放（含四级阅读长难句专场）
import { WORLD_1_2_LESSONS } from './lessons/world1_2.js';
import { WORLD_3_4_LESSONS } from './lessons/world3_4.js';
import { WORLD_5_6_LESSONS } from './lessons/world5_6.js';
import { WORLD_7_8_LESSONS } from './lessons/world7_8.js';
import { WORLD_9_10_CET4_LESSONS } from './lessons/world9_10_cet4.js';

export const MASTERY_LABELS = [
  { label: '未接触', cls: 'mastery-0' },
  { label: '初步认识', cls: 'mastery-1' },
  { label: '正在掌握', cls: 'mastery-2' },
  { label: '基本掌握', cls: 'mastery-3' },
  { label: '熟练掌握', cls: 'mastery-4' },
];

export const ALL_LESSONS = [
  ...WORLD_1_2_LESSONS,
  ...WORLD_3_4_LESSONS,
  ...WORLD_5_6_LESSONS,
  ...WORLD_7_8_LESSONS,
  ...WORLD_9_10_CET4_LESSONS,
];

export const WORLD_BADGES = [
  { id: 'bw-1', worldId: 'w1', emoji: '🧱', name: '句子启蒙师', desc: '掌握第一世界全部 4 关' },
  { id: 'bw-2', worldId: 'w2', emoji: '🏷️', name: '命名小专家', desc: '掌握第二世界全部 5 关' },
  { id: 'bw-3', worldId: 'w3', emoji: '🚀', name: '动作表达手', desc: '掌握第三世界全部 5 关' },
  { id: 'bw-4', worldId: 'w4', emoji: '⏳', name: '时间魔法师', desc: '掌握第四世界全部 6 关' },
  { id: 'bw-5', worldId: 'w5', emoji: '❓', name: '提问否定王', desc: '掌握第五世界全部 5 关' },
  { id: 'bw-6', worldId: 'w6', emoji: '🎨', name: '细节修饰家', desc: '掌握第六世界全部 5 关' },
  { id: 'bw-7', worldId: 'w7', emoji: '🔗', name: '连句建筑师', desc: '掌握第七世界全部 5 关' },
  { id: 'bw-8', worldId: 'w8', emoji: '🏔️', name: '长句征服者', desc: '掌握第八世界全部 5 关' },
  { id: 'bw-9', worldId: 'w9', emoji: '🎯', name: '四级阅读破局者', desc: '掌握第九世界全部 5 关' },
  { id: 'bw-10', worldId: 'w10', emoji: '🔥', name: '长难句终结者', desc: '掌握第十世界全部 5 关' },
  { id: 'bw-all', worldId: 'all', emoji: '👑', name: '语法全通关', desc: '掌握全部 10 世界 50 关！' },
];

export const WORLDS = [
  {
    id: 'w1',
    code: '第一世界',
    title: '英语句子启蒙',
    goal: '第一次真正理解英语句子是怎么搭起来的',
    levels: [
      { num: '01', name: '英语句子搭积木', struct: '主语 + 动词', lessonId: 'l-01' },
      { num: '02', name: '谁在做事情？', struct: '主语', lessonId: 'l-02' },
      { num: '03', name: '动作放在哪里？', struct: '谓语动词', lessonId: 'l-03' },
      { num: '04', name: '谁、做什么、对谁？', struct: '主谓宾', lessonId: 'l-04' },
    ],
  },
  {
    id: 'w2',
    code: '第二世界',
    title: '给事物起名字',
    goal: '人、物品、数量与所属关系',
    levels: [
      { num: '05', name: '一个还是多个？', struct: '名词单复数', lessonId: 'l-05' },
      { num: '06', name: '名词前面的小标签', struct: 'a / an / the', lessonId: 'l-06' },
      { num: '07', name: '我、你、他、她', struct: '人称代词', lessonId: 'l-07' },
      { num: '08', name: '我的东西属于谁？', struct: '物主代词/所有格', lessonId: 'l-08' },
      { num: '09', name: '这一个还是那一个？', struct: '指示代词', lessonId: 'l-09' },
    ],
  },
  {
    id: 'w3',
    code: '第三世界',
    title: '学会表达动作',
    goal: '分清身份状态与具体动作，说出想做与会做的事',
    levels: [
      { num: '10', name: '我是、你是、他是', struct: 'am / is / are', lessonId: 'l-10' },
      { num: '11', name: '表达具体动作', struct: '实义动词', lessonId: 'l-11' },
      { num: '12', name: '动作后面加什么？', struct: '动词 + 宾语', lessonId: 'l-12' },
      { num: '13', name: '我会做什么？', struct: 'can / could', lessonId: 'l-13' },
      { num: '14', name: '我想做什么？', struct: 'want / need to', lessonId: 'l-14' },
    ],
  },
  {
    id: 'w4',
    code: '第四世界',
    title: '时间魔法',
    goal: '用时间轴看懂过去、现在和将来',
    levels: [
      { num: '15', name: '每天都会发生的事', struct: '一般现在时', lessonId: 'l-15' },
      { num: '16', name: '他和我有何不同？', struct: '第三人称单数', lessonId: 'l-16' },
      { num: '17', name: '事情正在发生', struct: '现在进行时', lessonId: 'l-17' },
      { num: '18', name: '昨天发生了什么？', struct: '一般过去时', lessonId: 'l-18' },
      { num: '19', name: '曾经发生过什么？', struct: '现在完成时', lessonId: 'l-19' },
      { num: '20', name: '明天我要做什么？', struct: '一般将来时', lessonId: 'l-20' },
    ],
  },
  {
    id: 'w5',
    code: '第五世界',
    title: '提问与否定',
    goal: '学会问问题、说“不”',
    levels: [
      { num: '21', name: '我不想做这件事', struct: "don't / doesn't", lessonId: 'l-21' },
      { num: '22', name: '我昨天没有去', struct: "didn't", lessonId: 'l-22' },
      { num: '23', name: '你是学生吗？', struct: 'be 动词疑问句', lessonId: 'l-23' },
      { num: '24', name: '你喜欢英语吗？', struct: 'do / does 疑问句', lessonId: 'l-24' },
      { num: '25', name: '谁、什么、哪里', struct: '特殊疑问句', lessonId: 'l-25' },
    ],
  },
  {
    id: 'w6',
    code: '第六世界',
    title: '让句子更丰富',
    goal: '描述人、物品、地点、时间与方式',
    levels: [
      { num: '26', name: '给东西加特点', struct: '形容词', lessonId: 'l-26' },
      { num: '27', name: '动作发生在哪里', struct: '地点介词', lessonId: 'l-27' },
      { num: '28', name: '动作发生在什么时候', struct: 'at / on / in', lessonId: 'l-28' },
      { num: '29', name: '动作是怎么发生的', struct: '副词', lessonId: 'l-29' },
      { num: '30', name: '比一比谁更好', struct: '比较级/最高级', lessonId: 'l-30' },
    ],
  },
  {
    id: 'w7',
    code: '第七世界',
    title: '连接多个想法',
    goal: '连成复句，表达原因、条件与转折',
    levels: [
      { num: '31', name: '把两句话连起来', struct: 'and / but / or', lessonId: 'l-31' },
      { num: '32', name: '因为所以', struct: 'because / so', lessonId: 'l-32' },
      { num: '33', name: '如果发生怎么办', struct: 'if 条件句', lessonId: 'l-33' },
      { num: '34', name: '虽然如此', struct: 'although / though', lessonId: 'l-34' },
      { num: '35', name: '什么时候发生', struct: 'when / before / after', lessonId: 'l-35' },
    ],
  },
  {
    id: 'w8',
    code: '第八世界',
    title: '复杂句子挑战',
    goal: '掌握定语/宾语从句、被动、动名词与虚拟',
    levels: [
      { num: '36', name: '给名词补充说明', struct: '定语从句', lessonId: 'l-36' },
      { num: '37', name: '句子里还有句子', struct: '宾语从句', lessonId: 'l-37' },
      { num: '38', name: '让动作变成一件事', struct: '动名词/不定式', lessonId: 'l-38' },
      { num: '39', name: '事情是被谁做的', struct: '被动语态', lessonId: 'l-39' },
      { num: '40', name: '如果当初就好了', struct: '虚拟语气', lessonId: 'l-40' },
    ],
  },
  {
    id: 'w9',
    code: '第九世界 · 四级阅读',
    title: '四级阅读核心语法',
    goal: '专攻阅读最容易卡壳的分词定语、状语、进阶从句与被动完成',
    levels: [
      { num: '41', name: '分清真谓语与分词定语', struct: '-ing/-ed 后置定语', lessonId: 'l-41' },
      { num: '42', name: '句首/句尾非谓语状语', struct: 'Faced with / To do', lessonId: 'l-42' },
      { num: '43', name: '定语从句进阶', struct: ', which / whose', lessonId: 'l-43' },
      { num: '44', name: '主语与同位语从句', struct: 'It is…that / the fact', lessonId: 'l-44' },
      { num: '45', name: '被动 + 完成时叠加', struct: 'has been done', lessonId: 'l-45' },
    ],
  },
  {
    id: 'w10',
    code: '第十世界 · 四级阅读',
    title: '四级长难句实战',
    goal: '跳读插入语、看穿倒装强调与转折陷阱，拆解真题难度长句',
    levels: [
      { num: '46', name: '插入语与双逗号跳读', struct: '双逗号插话', lessonId: 'l-46' },
      { num: '47', name: '强调句与倒装句', struct: 'It is…that / Not only', lessonId: 'l-47' },
      { num: '48', name: '高频比较与转折陷阱', struct: 'rather than / until', lessonId: 'l-48' },
      { num: '49', name: '长难句实战（一）', struct: '科技与教育类', lessonId: 'l-49' },
      { num: '50', name: '长难句实战（二）', struct: '社会与经济类', lessonId: 'l-50' },
    ],
  },
];
