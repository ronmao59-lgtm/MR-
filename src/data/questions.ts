import { Question, Difficulty } from '../types';

export const questionBank: Question[] = [
  {
    id: '1',
    sentence: "______ tired, she still finished the report.",
    options: [
      { id: 'a', text: 'Although' },
      { id: 'b', text: 'Because' },
      { id: 'c', text: 'Unless' },
      { id: 'd', text: 'If' }
    ],
    correctAnswerId: 'a',
    explanation: {
      correctAnswer: 'Although',
      rule: 'Although 引导让步状语从句，表示“尽管”。句子前半部分表示“尽管累”，后半部分表示“她还是完成了报告”，逻辑上是转折关系。',
      example: 'Although it was raining, they went out for a walk.',
      commonMistakes: '容易与 But 连用（Although... but... 是错误的表达）。'
    },
    difficulty: Difficulty.Beginner,
    category: '状语从句'
  },
  {
    id: '2',
    sentence: "The boy ______ is wearing a red T-shirt is my brother.",
    options: [
      { id: 'a', text: 'which' },
      { id: 'b', text: 'who' },
      { id: 'c', text: 'whom' },
      { id: 'd', text: 'whose' }
    ],
    correctAnswerId: 'b',
    explanation: {
      correctAnswer: 'who',
      rule: 'who 引导定语从句，先行词是 the boy（人），且在从句中作主语。',
      example: 'The girl who is singing is my sister.',
      commonMistakes: '误用 which（which 用于修饰物）。'
    },
    difficulty: Difficulty.Beginner,
    category: '定语从句'
  },
  {
    id: '3',
    sentence: "______ his homework, he went out to play football.",
    options: [
      { id: 'a', text: 'Finish' },
      { id: 'b', text: 'Finished' },
      { id: 'c', text: 'Finishing' },
      { id: 'd', text: 'To finish' }
    ],
    correctAnswerId: 'c',
    explanation: {
      correctAnswer: 'Finishing',
      rule: '现在分词（doing）作时间状语，表示动作与主句动作同时发生或紧接着发生，且逻辑主语 he 与 finish 是主动关系。',
      example: 'Hearing the news, they jumped with joy.',
      commonMistakes: '误用 Finished（过去分词表示被动或完成）。'
    },
    difficulty: Difficulty.Intermediate,
    category: '非谓语动词'
  },
  {
    id: '4',
    sentence: "I don't know ______ he will come or not.",
    options: [
      { id: 'a', text: 'if' },
      { id: 'b', text: 'whether' },
      { id: 'c', text: 'that' },
      { id: 'd', text: 'what' }
    ],
    correctAnswerId: 'b',
    explanation: {
      correctAnswer: 'whether',
      rule: 'whether... or not 是固定搭配，表示“是否”。虽然 if 也可以表示“是否”，但在与 or not 直接连用时，通常只用 whether。',
      example: 'I wonder whether it will rain tomorrow.',
      commonMistakes: '在 or not 紧跟其后时使用 if。'
    },
    difficulty: Difficulty.Intermediate,
    category: '宾语从句'
  },
  {
    id: '5',
    sentence: "______ the weather is like tomorrow, we will go hiking.",
    options: [
      { id: 'a', text: 'Whatever' },
      { id: 'b', text: 'No matter' },
      { id: 'c', text: 'However' },
      { id: 'd', text: 'Whichever' }
    ],
    correctAnswerId: 'a',
    explanation: {
      correctAnswer: 'Whatever',
      rule: 'Whatever 引导让步状语从句，相当于 no matter what。此处 what 在从句中作 like 的宾语。',
      example: 'Whatever happens, keep calm.',
      commonMistakes: '误用 However（However 修饰形容词或副词）。'
    },
    difficulty: Difficulty.Advanced,
    category: '状语从句'
  },
  {
    id: '6',
    sentence: "It is important ______ us to protect the environment.",
    options: [
      { id: 'a', text: 'of' },
      { id: 'b', text: 'for' },
      { id: 'c', text: 'to' },
      { id: 'd', text: 'with' }
    ],
    correctAnswerId: 'b',
    explanation: {
      correctAnswer: 'for',
      rule: 'It is + adj. + for sb. to do sth. 句型。当形容词描述事物的性质（如 important, necessary）时用 for；描述人的品质（如 kind, nice）时用 of。',
      example: 'It is necessary for you to study hard.',
      commonMistakes: '误用 of（of 用于 It is kind of you...）。'
    },
    difficulty: Difficulty.Beginner,
    category: '固定句式'
  },
  {
    id: '7',
    sentence: "The news ______ our team won the game excited everyone.",
    options: [
      { id: 'a', text: 'which' },
      { id: 'b', text: 'that' },
      { id: 'c', text: 'what' },
      { id: 'd', text: 'who' }
    ],
    correctAnswerId: 'b',
    explanation: {
      correctAnswer: 'that',
      rule: 'that 引导同位语从句，解释说明 news 的具体内容。that 在从句中不作成分，只起连接作用。',
      example: 'The fact that he failed surprised us.',
      commonMistakes: '误用 which（which 在定语从句中作成分，而同位语从句中 that 不作成分）。'
    },
    difficulty: Difficulty.Advanced,
    category: '名词性从句'
  },
  {
    id: '8',
    sentence: "I'll give the book to ______ needs it most.",
    options: [
      { id: 'a', text: 'who' },
      { id: 'b', text: 'whom' },
      { id: 'c', text: 'whoever' },
      { id: 'd', text: 'whomever' }
    ],
    correctAnswerId: 'c',
    explanation: {
      correctAnswer: 'whoever',
      rule: 'whoever 引导宾语从句，并在从句中作主语，相当于 anyone who。',
      example: 'Whoever breaks the law should be punished.',
      commonMistakes: '误用 whomever（whomever 作宾语）。'
    },
    difficulty: Difficulty.Advanced,
    category: '名词性从句'
  }
];
