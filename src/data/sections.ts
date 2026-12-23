export type ScratchCategory =
  | 'events'
  | 'motion'
  | 'looks'
  | 'control'
  | 'sensing'
  | 'variables'
  | 'operators'
  | 'sound'
  | 'myblocks';

export type ScratchShape = 'stack' | 'cap' | 'hat' | 'c' | 'reporter' | 'boolean';

export interface SectionData {
  id: string;
  title: string;
  category: ScratchCategory;
  shape: ScratchShape;
  color: string;
  scene: string;
  done: boolean;
}

export const INITIAL_SECTIONS: SectionData[] = [
  { id: 'scratch-intro', title: 'Scratch әлеміне саяхат', category: 'events', shape: 'hat', color: 'var(--events)', scene: 'scene-scratch-intro', done: false },
  { id: 'block-programming', title: 'Блоктық бағдарламалау', category: 'motion', shape: 'stack', color: 'var(--motion)', scene: 'scene-block-programming', done: false },
  { id: 'scratch-pedagogy', title: 'Scratch педагогикада', category: 'looks', shape: 'stack', color: 'var(--looks)', scene: 'scene-scratch-pedagogy', done: false },
  { id: 'qamal-project', title: 'Қамал — практикалық жоба', category: 'control', shape: 'stack', color: 'var(--control)', scene: 'scene-qamal-project', done: false },
  { id: 'cyber-quest', title: 'CYBER QUEST', category: 'sensing', shape: 'stack', color: 'var(--sensing)', scene: 'scene-cyber-quest', done: false },
  { id: 'lesson-structure', title: 'Сабақтың құрылымы', category: 'variables', shape: 'stack', color: 'var(--variables)', scene: 'scene-lesson-structure', done: false },
  { id: 'conclusion', title: 'Қорытынды және дереккөздер', category: 'operators', shape: 'cap', color: 'var(--operators)', scene: 'scene-conclusion', done: false },
];

export interface DecorativeBlock {
  shape: ScratchShape;
  category: ScratchCategory;
  text: string;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  depth: number;
  className?: string;
}

export const HERO_BLOCKS: DecorativeBlock[] = [
  { shape: 'hat', category: 'events', text: 'жалауша басылғанда', x: 5, y: 37, scale: 1.15, rotate: -9, depth: 14 },
  { shape: 'stack', category: 'motion', text: '10 қадам жүру', x: 17, y: 59, scale: 1, rotate: 7, depth: 22 },
  { shape: 'c', category: 'control', text: '10 рет қайталау', x: 76, y: 38, scale: 1.05, rotate: 8, depth: 16 },
  { shape: 'stack', category: 'looks', text: '«Сәлем!» деу', x: 68, y: 61, scale: 1.1, rotate: -8, depth: 24 },
  { shape: 'stack', category: 'sound', text: 'дыбысты ойнату', x: 3, y: 72, scale: 0.85, rotate: 6, depth: 10, className: 'optional' },
  { shape: 'boolean', category: 'operators', text: 'сан > 50', x: 84, y: 72, scale: 0.95, rotate: -5, depth: 18, className: 'optional' },
  { shape: 'reporter', category: 'variables', text: 'ұпай', x: 27, y: 45, scale: 0.65, rotate: -12, depth: 6, className: 'far' },
  { shape: 'reporter', category: 'sensing', text: 'жауап', x: 66, y: 47, scale: 0.65, rotate: 10, depth: 6, className: 'far' },
];

export const HERO_MOBILE_POS: Array<[number, number]> = [
  [3, 29],
  [2, 42],
  [61, 31],
  [63, 43],
];

export const HERO_END_WIDE: Array<[number, number]> = [
  [9, 20],
  [7, 50],
  [78, 22],
  [80, 52],
  [15, 77],
  [76, 78],
  [25, 7],
  [67, 6],
];

export const HERO_END_SMALL: Array<[number, number]> = [
  [2, 6],
  [1, 19],
  [60, 7],
  [61, 20],
  [0, 80],
  [70, 80],
  [30, 13],
  [52, 2],
];

export const ISLE_BLOCKS: DecorativeBlock[] = [
  { shape: 'stack', category: 'myblocks', text: 'қамал салу', x: 7, y: 45, scale: 0.95, rotate: -8, depth: 10 },
  { shape: 'cap', category: 'control', text: 'бәрін тоқтату', x: 56, y: 82, scale: 0.85, rotate: 7, depth: 14, className: 'optional' },
];

export const NAV_WIDE_SPOTS: Array<[number, number]> = [
  [4, 20],
  [76, 24],
  [3, 41],
  [77, 47],
  [6, 62],
  [74, 70],
  [3, 82],
];

export type DemoKey = 'seq' | 'loop' | 'cond';

export const DEMOS: Record<DemoKey, Array<[ScratchCategory, string]>> = {
  seq: [
    ['events', 'жалауша басылғанда'],
    ['motion', 'оңға жылжу'],
    ['looks', '«Сәлем!» деу'],
  ],
  loop: [
    ['events', 'жалауша басылғанда'],
    ['control', '3 рет қайталау'],
    ['motion', 'оңға жылжу'],
  ],
  cond: [
    ['events', 'жалауша басылғанда'],
    ['control', 'егер шетте болса'],
    ['looks', '«Кері қайтамын!» деу'],
  ],
};

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'Scratch қандай орта?',
    options: ['Мәтіндік', 'Визуалды блоктық', 'Кестелік', 'Дыбыстық'],
    correctIndex: 1,
  },
  {
    question: 'Командаларды бірнеше рет орындайтын не?',
    options: ['Айнымалы', 'Фон', 'Цикл', 'Спрайт'],
    correctIndex: 2,
  },
  {
    question: 'Ұпайды не сақтайды?',
    options: ['Айнымалы', 'Сахна', 'Костюм', 'Оқиға'],
    correctIndex: 0,
  },
  {
    question: 'Шарт қашан қолданылады?',
    options: ['Сурет салғанда ғана', 'Дыбыс өшіргенде', 'Жобаны сақтағанда', 'Таңдау жасағанда'],
    correctIndex: 3,
  },
];

export const PROGRESS_STORAGE_KEY = 'sp-progress';
