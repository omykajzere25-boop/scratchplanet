import type { ScratchCategory } from './sections';

export type WorldId =
  | 'scratch-intro'
  | 'block-programming'
  | 'scratch-pedagogy'
  | 'qamal-project'
  | 'cyber-quest'
  | 'lesson-structure'
  | 'conclusion';

export type TopicIconKey =
  | 'compass'
  | 'history'
  | 'layout'
  | 'grid'
  | 'sparkles'
  | 'puzzle'
  | 'cpu'
  | 'scale'
  | 'brain'
  | 'school'
  | 'book'
  | 'users'
  | 'refresh'
  | 'shield'
  | 'layers'
  | 'image'
  | 'gamepad'
  | 'trophy'
  | 'bot'
  | 'workflow'
  | 'table'
  | 'clock'
  | 'chart'
  | 'balance'
  | 'check'
  | 'star'
  | 'flag'
  | 'library';

export interface WorldTopic {
  id: string;
  title: string;
  hint: string;
  icon: TopicIconKey;
  /** Spatial angle in degrees around the central island (0 = right, 90 = bottom, 180 = left, 270 = top) */
  angleDeg: number;
  /** Horizontal orbit radius ratio relative to scene width (e.g. 0.34) */
  radiusX: number;
  /** Vertical orbit radius ratio relative to scene height (e.g. 0.28) */
  radiusY: number;
  /** Virtual 3D depth in px (-90..+90) controlling scale, parallax, and z-index */
  zDepth: number;
  /** Gentle bobbing phase offset in seconds */
  floatPhase: number;
  /** Gentle bobbing amplitude in px */
  floatAmp: number;
  /** Subtle 3D tilt facing toward center (deg) */
  tiltY: number;
}

export interface WorldVisualTheme {
  id: WorldId;
  chapterLabel: string;
  subtitle: string;
  category: ScratchCategory;
  accent: string;
  accentSoft: string;
  glowSecondary: string;
  skyTintTop: string;
  skyTintBottom: string;
  ringColor: string;
  ringTiltDeg: number;
  propTheme: 'totem' | 'digital' | 'pedagogy' | 'castle' | 'cyber' | 'lesson' | 'finish';
  topics: WorldTopic[];
}

export interface TopicPoint {
  xPct: number;
  yPct: number;
  scale: number;
  zIndex: number;
  side: 'left' | 'right';
}

// =============================================================================
// SCRATCH PROJECT LINKS (Insert / update official Scratch project URLs here)
// =============================================================================
export const KAMAL_SCRATCH_URL = 'https://scratch.mit.edu/projects/1382481579';
export const CYBER_QUEST_SCRATCH_URL = 'https://scratch.mit.edu/projects/1445099963';

export const WORLD_SCRATCH_LINKS: Partial<Record<WorldId, { url: string; buttonLabel: string }>> = {
  'qamal-project': {
    url: KAMAL_SCRATCH_URL,
    buttonLabel: 'Ойынды Scratch-та ашу',
  },
  'cyber-quest': {
    url: CYBER_QUEST_SCRATCH_URL,
    buttonLabel: 'Ойынды Scratch-та ашу',
  },
};

export const WORLD_CONFIGS: Record<WorldId, WorldVisualTheme> = {
  'scratch-intro': {
    id: 'scratch-intro',
    chapterLabel: '1-әлем · Кіріспе және теория',
    subtitle: 'Scratch ортасының шығу тарихы, интерфейсі мен мүмкіндіктері',
    category: 'events',
    accent: '#F59E0B',
    accentSoft: '#FEF3C7',
    glowSecondary: '#55DFFF',
    skyTintTop: 'rgba(255, 232, 168, 0.26)',
    skyTintBottom: 'rgba(130, 218, 255, 0.22)',
    ringColor: 'rgba(255, 214, 102, 0.85)',
    ringTiltDeg: -11,
    propTheme: 'totem',
    topics: [
      {
        id: 'research-goal',
        title: 'Зерттеу мақсаты',
        hint: 'Мақсат, міндеттер, нысан',
        icon: 'compass',
        angleDeg: 208,
        radiusX: 0.34,
        radiusY: 0.28,
        zDepth: 28,
        floatPhase: 0.2,
        floatAmp: 8,
        tiltY: 9,
      },
      {
        id: 'scratch-history',
        title: 'Scratch тарихы',
        hint: 'MIT · 2007 / 2013 / 2019',
        icon: 'history',
        angleDeg: 332,
        radiusX: 0.34,
        radiusY: 0.28,
        zDepth: 42,
        floatPhase: 1.4,
        floatAmp: 9,
        tiltY: -9,
      },
      {
        id: 'scratch-interface',
        title: 'Scratch интерфейсі',
        hint: 'Сахна, спрайт, палитра',
        icon: 'layout',
        angleDeg: 158,
        radiusX: 0.35,
        radiusY: 0.27,
        zDepth: 16,
        floatPhase: 2.3,
        floatAmp: 7,
        tiltY: 8,
      },
      {
        id: 'block-categories',
        title: '9 блок санаты',
        hint: 'Түс коды · 1-сурет',
        icon: 'grid',
        angleDeg: 24,
        radiusX: 0.35,
        radiusY: 0.26,
        zDepth: 34,
        floatPhase: 3.1,
        floatAmp: 8,
        tiltY: -8,
      },
      {
        id: 'capabilities',
        title: 'Scratch мүмкіндіктері',
        hint: 'Анимация, ойын, ремикс',
        icon: 'sparkles',
        angleDeg: 90,
        radiusX: 0.0,
        radiusY: 0.34,
        zDepth: 56,
        floatPhase: 4.0,
        floatAmp: 6,
        tiltY: 0,
      },
    ],
  },

  'block-programming': {
    id: 'block-programming',
    chapterLabel: '2-әлем · Блоктық логика',
    subtitle: 'Пазл құрылымы, алгоритмдер және Python тілімен салыстыру',
    category: 'motion',
    accent: '#3B82F6',
    accentSoft: '#DBEAFE',
    glowSecondary: '#55DFFF',
    skyTintTop: 'rgba(130, 224, 255, 0.30)',
    skyTintBottom: 'rgba(116, 173, 255, 0.24)',
    ringColor: 'rgba(85, 223, 255, 0.92)',
    ringTiltDeg: 9,
    propTheme: 'digital',
    topics: [
      {
        id: 'block-types',
        title: 'Блоктардың ерекшелігі',
        hint: 'Пазл пішіні · қателер',
        icon: 'puzzle',
        angleDeg: 205,
        radiusX: 0.34,
        radiusY: 0.27,
        zDepth: 30,
        floatPhase: 0.5,
        floatAmp: 8,
        tiltY: 9,
      },
      {
        id: 'algo-structures',
        title: 'Алгоритмдік құрылымдар',
        hint: 'Тізбек, цикл, шарт',
        icon: 'cpu',
        angleDeg: 335,
        radiusX: 0.34,
        radiusY: 0.27,
        zDepth: 44,
        floatPhase: 1.9,
        floatAmp: 9,
        tiltY: -9,
      },
      {
        id: 'scratch-vs-python',
        title: 'Scratch және Python',
        hint: '1-кесте салыстыру',
        icon: 'scale',
        angleDeg: 152,
        radiusX: 0.33,
        radiusY: 0.30,
        zDepth: 20,
        floatPhase: 2.8,
        floatAmp: 7,
        tiltY: 8,
      },
      {
        id: 'computational-thinking',
        title: 'Есептеуіш ойлау',
        hint: 'Бреннан мен Резник [1]',
        icon: 'brain',
        angleDeg: 28,
        radiusX: 0.33,
        radiusY: 0.30,
        zDepth: 52,
        floatPhase: 3.7,
        floatAmp: 8,
        tiltY: -8,
      },
    ],
  },

  'scratch-pedagogy': {
    id: 'scratch-pedagogy',
    chapterLabel: '3-әлем · Дидактика',
    subtitle: 'Мектеп бағдарламасы, принциптер, әдістер және шығармашылық спираль',
    category: 'looks',
    accent: '#8B5CF6',
    accentSoft: '#EDE9FE',
    glowSecondary: '#55DFFF',
    skyTintTop: 'rgba(206, 184, 255, 0.30)',
    skyTintBottom: 'rgba(165, 224, 255, 0.22)',
    ringColor: 'rgba(196, 181, 253, 0.90)',
    ringTiltDeg: -8,
    propTheme: 'pedagogy',
    topics: [
      {
        id: 'school-curriculum',
        title: 'Мектепте оқытылуы',
        hint: '3–4 және 5–7-сыныптар',
        icon: 'school',
        angleDeg: 204,
        radiusX: 0.34,
        radiusY: 0.27,
        zDepth: 26,
        floatPhase: 0.3,
        floatAmp: 7,
        tiltY: 9,
      },
      {
        id: 'didactic-principles',
        title: 'Дидактикалық принциптер',
        hint: '2-кесте · 6 принцип',
        icon: 'book',
        angleDeg: 336,
        radiusX: 0.34,
        radiusY: 0.27,
        zDepth: 48,
        floatPhase: 1.5,
        floatAmp: 9,
        tiltY: -9,
      },
      {
        id: 'teaching-methods',
        title: 'Оқыту әдістері',
        hint: 'Жеке, жұптық, топтық',
        icon: 'users',
        angleDeg: 152,
        radiusX: 0.33,
        radiusY: 0.30,
        zDepth: 34,
        floatPhase: 2.6,
        floatAmp: 8,
        tiltY: 8,
      },
      {
        id: 'creative-spiral',
        title: 'Шығармашылық спираль',
        hint: 'М. Резник · 2-сурет',
        icon: 'refresh',
        angleDeg: 28,
        radiusX: 0.33,
        radiusY: 0.30,
        zDepth: 20,
        floatPhase: 3.4,
        floatAmp: 7,
        tiltY: -8,
      },
    ],
  },

  'qamal-project': {
    id: 'qamal-project',
    chapterLabel: '4-әлем · Практикалық жоба',
    subtitle: '«Қамал» ойыны — айнымалылар, клондар, циклдер және логикалық оператор',
    category: 'control',
    accent: '#F97316',
    accentSoft: '#FFEDD5',
    glowSecondary: '#FDE047',
    skyTintTop: 'rgba(255, 214, 153, 0.28)',
    skyTintBottom: 'rgba(130, 218, 255, 0.22)',
    ringColor: 'rgba(255, 198, 92, 0.90)',
    ringTiltDeg: 7,
    propTheme: 'castle',
    topics: [
      {
        id: 'qamal-goal',
        title: '«Қамал» мақсаты',
        hint: '4.4.2.1 · 4.4.1.2 [8]',
        icon: 'shield',
        angleDeg: 208,
        radiusX: 0.34,
        radiusY: 0.28,
        zDepth: 22,
        floatPhase: 0.4,
        floatAmp: 7,
        tiltY: 9,
      },
      {
        id: 'qamal-vars-clones',
        title: 'Айнымалылар мен клондар',
        hint: 'қамал хп · жау хп · клон',
        icon: 'layers',
        angleDeg: 332,
        radiusX: 0.34,
        radiusY: 0.28,
        zDepth: 40,
        floatPhase: 1.6,
        floatAmp: 9,
        tiltY: -9,
      },
      {
        id: 'qamal-screenshots',
        title: 'Жоба скриншоттары',
        hint: '3, 4, 5-суреттер · скрипт',
        icon: 'image',
        angleDeg: 158,
        radiusX: 0.35,
        radiusY: 0.27,
        zDepth: 32,
        floatPhase: 2.4,
        floatAmp: 8,
        tiltY: 8,
      },
      {
        id: 'qamal-demo',
        title: 'Ойын алгоритмі (демо)',
        hint: 'Шарттар · цикл · соққы',
        icon: 'gamepad',
        angleDeg: 24,
        radiusX: 0.35,
        radiusY: 0.26,
        zDepth: 52,
        floatPhase: 3.3,
        floatAmp: 8,
        tiltY: -8,
      },
    ],
  },

  'cyber-quest': {
    id: 'cyber-quest',
    chapterLabel: '5-әлем · Викторина',
    subtitle: '«CYBER QUEST» — ROBO-1 кейіпкері мен кері байланыс алгоритмі',
    category: 'sensing',
    accent: '#06B6D4',
    accentSoft: '#CFFAFE',
    glowSecondary: '#A78BFA',
    skyTintTop: 'rgba(120, 232, 245, 0.30)',
    skyTintBottom: 'rgba(165, 196, 255, 0.26)',
    ringColor: 'rgba(85, 223, 255, 0.94)',
    ringTiltDeg: -12,
    propTheme: 'cyber',
    topics: [
      {
        id: 'cq-overview',
        title: 'CYBER QUEST жобасы',
        hint: '6-сурет · мақсаты',
        icon: 'trophy',
        angleDeg: 205,
        radiusX: 0.34,
        radiusY: 0.27,
        zDepth: 26,
        floatPhase: 0.2,
        floatAmp: 8,
        tiltY: 9,
      },
      {
        id: 'cq-robo1',
        title: 'ROBO-1 викторинасы',
        hint: 'Интерактивті тестілеу',
        icon: 'bot',
        angleDeg: 335,
        radiusX: 0.34,
        radiusY: 0.27,
        zDepth: 50,
        floatPhase: 1.8,
        floatAmp: 9,
        tiltY: -9,
      },
      {
        id: 'cq-algorithm',
        title: 'Викторина механикасы',
        hint: 'Блок-схема · 7-сурет',
        icon: 'workflow',
        angleDeg: 152,
        radiusX: 0.33,
        radiusY: 0.30,
        zDepth: 34,
        floatPhase: 2.7,
        floatAmp: 7,
        tiltY: 8,
      },
      {
        id: 'cq-compare',
        title: 'Жобаларды салыстыру',
        hint: '3-кесте · бағалау',
        icon: 'table',
        angleDeg: 28,
        radiusX: 0.33,
        radiusY: 0.30,
        zDepth: 18,
        floatPhase: 3.9,
        floatAmp: 8,
        tiltY: -8,
      },
    ],
  },

  'lesson-structure': {
    id: 'lesson-structure',
    chapterLabel: '6-әлем · Әдістеме',
    subtitle: '45 минуттық сабақтың кезеңдері, уақыт үлесі және бағалау',
    category: 'variables',
    accent: '#EA580C',
    accentSoft: '#FFEDD5',
    glowSecondary: '#55DFFF',
    skyTintTop: 'rgba(255, 224, 178, 0.26)',
    skyTintBottom: 'rgba(150, 220, 255, 0.24)',
    ringColor: 'rgba(255, 176, 86, 0.88)',
    ringTiltDeg: 10,
    propTheme: 'lesson',
    topics: [
      {
        id: 'lesson-stages',
        title: 'Сабақтың кезеңдері',
        hint: '5 кезеңдік құрылым',
        icon: 'clock',
        angleDeg: 208,
        radiusX: 0.34,
        radiusY: 0.28,
        zDepth: 28,
        floatPhase: 0.6,
        floatAmp: 8,
        tiltY: 9,
      },
      {
        id: 'lesson-timing',
        title: 'Уақытты бөлу',
        hint: '8-сурет · 45 мин',
        icon: 'chart',
        angleDeg: 332,
        radiusX: 0.34,
        radiusY: 0.28,
        zDepth: 46,
        floatPhase: 1.5,
        floatAmp: 9,
        tiltY: -9,
      },
      {
        id: 'lesson-pros-cons',
        title: 'Артықшылық пен қиындық',
        hint: '4-кесте · шешу жолы',
        icon: 'balance',
        angleDeg: 158,
        radiusX: 0.35,
        radiusY: 0.27,
        zDepth: 22,
        floatPhase: 2.5,
        floatAmp: 7,
        tiltY: 8,
      },
      {
        id: 'teacher-student',
        title: 'Мұғалім мен оқушы',
        hint: 'Әрекеттер үйлесімі',
        icon: 'users',
        angleDeg: 24,
        radiusX: 0.35,
        radiusY: 0.26,
        zDepth: 34,
        floatPhase: 3.2,
        floatAmp: 8,
        tiltY: -8,
      },
      {
        id: 'assessment',
        title: 'Бағалау критерийлері',
        hint: '4 негізгі критерий',
        icon: 'check',
        angleDeg: 90,
        radiusX: 0.0,
        radiusY: 0.34,
        zDepth: 54,
        floatPhase: 4.1,
        floatAmp: 6,
        tiltY: 0,
      },
    ],
  },

  conclusion: {
    id: 'conclusion',
    chapterLabel: '7-әлем · Қорытынды',
    subtitle: 'Зерттеу нәтижелері, практикалық маңызы және дереккөздер тізімі',
    category: 'operators',
    accent: '#22C55E',
    accentSoft: '#DCFCE7',
    glowSecondary: '#FACC15',
    skyTintTop: 'rgba(176, 245, 200, 0.26)',
    skyTintBottom: 'rgba(180, 212, 255, 0.28)',
    ringColor: 'rgba(110, 231, 183, 0.90)',
    ringTiltDeg: -9,
    propTheme: 'finish',
    topics: [
      {
        id: 'research-results',
        title: 'Зерттеу нәтижелері',
        hint: 'Қарастырылған мәселелер',
        icon: 'star',
        angleDeg: 205,
        radiusX: 0.34,
        radiusY: 0.27,
        zDepth: 30,
        floatPhase: 0.4,
        floatAmp: 8,
        tiltY: 9,
      },
      {
        id: 'key-conclusions',
        title: 'Негізгі қорытындылар',
        hint: '«Қамал» · «CYBER QUEST»',
        icon: 'flag',
        angleDeg: 335,
        radiusX: 0.34,
        radiusY: 0.27,
        zDepth: 48,
        floatPhase: 1.7,
        floatAmp: 9,
        tiltY: -9,
      },
      {
        id: 'practical-value',
        title: 'Практикалық маңызы',
        hint: 'Педагогикалық тәжірибе',
        icon: 'sparkles',
        angleDeg: 152,
        radiusX: 0.33,
        radiusY: 0.30,
        zDepth: 22,
        floatPhase: 2.9,
        floatAmp: 7,
        tiltY: 8,
      },
      {
        id: 'bibliography',
        title: 'Пайдаланылған әдебиеттер',
        hint: '1–9 ресми дереккөз',
        icon: 'library',
        angleDeg: 28,
        radiusX: 0.33,
        radiusY: 0.30,
        zDepth: 40,
        floatPhase: 3.8,
        floatAmp: 8,
        tiltY: -8,
      },
    ],
  },
};

export const WORLD_ORDER: WorldId[] = [
  'scratch-intro',
  'block-programming',
  'scratch-pedagogy',
  'qamal-project',
  'cyber-quest',
  'lesson-structure',
  'conclusion',
];

export const BIBLIOGRAPHY: Array<{ num: number; text: string; url?: string }> = [
  {
    num: 1,
    text: 'Brennan K., Resnick M. New frameworks for studying and assessing the development of computational thinking. – AERA Annual Meeting, Vancouver, 2012.',
  },
  {
    num: 2,
    text: 'Maloney J., Resnick M., Rusk N., Silverman B., Eastmond E. The Scratch Programming Language and Environment // ACM Transactions on Computing Education. – 2010. – Vol. 10, № 4.',
  },
  {
    num: 3,
    text: 'Marji M. Learn to Program with Scratch. – San Francisco: No Starch Press, 2014.',
  },
  {
    num: 4,
    text: 'Papert S. Mindstorms: Children, Computers, and Powerful Ideas. – New York: Basic Books, 1980.',
  },
  {
    num: 5,
    text: 'Resnick M. Lifelong Kindergarten: Cultivating Creativity through Projects, Passion, Peers, and Play. – Cambridge: MIT Press, 2017.',
  },
  {
    num: 6,
    text: 'Resnick M., Maloney J., Monroy-Hernández A. et al. Scratch: Programming for All // Communications of the ACM. – 2009. – Vol. 52, № 11. – P. 60–67.',
  },
  {
    num: 7,
    text: 'Scratch ресми сайты.',
    url: 'https://scratch.mit.edu',
  },
  {
    num: 8,
    text: 'Жалпы білім беретін пәндер мен таңдау курстарының үлгілік оқу бағдарламаларын бекіту туралы: ҚР Оқу-ағарту министрінің 2022 жылғы 16 қыркүйектегі № 399 бұйрығы.',
  },
  {
    num: 9,
    text: 'Мектепке дейінгі тәрбие мен оқытудың, бастауыш, негізгі орта, жалпы орта, техникалық және кәсіптік, орта білімнен кейінгі білім берудің мемлекеттік жалпыға міндетті стандарттарын бекіту туралы: ҚР Оқу-ағарту министрінің 2022 жылғы 3 тамыздағы № 348 бұйрығы.',
    url: 'https://adilet.zan.kz/kaz/docs/V2200029031',
  },
];

/**
 * Pure spatial projection helper for floating topic crystals around the central island.
 * Returns percentage screen coordinates centered around (50%, 51%) with depth scaling.
 */
export function computeTopicPosition(topic: WorldTopic): TopicPoint {
  const rad = (topic.angleDeg * Math.PI) / 180;
  const rawX = 50 + Math.cos(rad) * topic.radiusX * 100;
  const rawY = 51 + Math.sin(rad) * topic.radiusY * 100;

  // Keep crystal anchors cleanly inside the visible viewport margin
  const xPct = Math.min(86, Math.max(14, rawX));
  const yPct = Math.min(85, Math.max(20, rawY));

  const scale = Number((0.92 + ((topic.zDepth + 60) / 120) * 0.14).toFixed(3));
  const zIndex = 10 + Math.round((topic.zDepth + 60) / 10);
  const side: 'left' | 'right' = Math.cos(rad) < 0 ? 'left' : 'right';

  return { xPct, yPct, scale, zIndex, side };
}

/**
 * Pure helper to mark a topic as visited in an immutable map keyed by world ID.
 */
export function markTopicVisited(
  visited: Record<string, string[]>,
  worldId: string,
  topicId: string,
): Record<string, string[]> {
  const current = visited[worldId] ?? [];
  if (current.includes(topicId)) return visited;
  return {
    ...visited,
    [worldId]: [...current, topicId],
  };
}

/**
 * Pure helper to compute visited topic progress for a given world.
 */
export function getWorldTopicProgress(
  visited: Record<string, string[]>,
  worldId: WorldId,
): { done: number; total: number } {
  const cfg = WORLD_CONFIGS[worldId];
  const validIds = new Set(cfg.topics.map((t) => t.id));
  const done = (visited[worldId] ?? []).filter((id) => validIds.has(id)).length;
  return { done, total: cfg.topics.length };
}

/**
 * Pure helper to return the next or previous topic ID inside a world (cyclic).
 */
export function getAdjacentTopicId(
  worldId: WorldId,
  currentTopicId: string,
  direction: 1 | -1,
): string | null {
  const topics = WORLD_CONFIGS[worldId].topics;
  const idx = topics.findIndex((t) => t.id === currentTopicId);
  if (idx === -1 || topics.length === 0) return null;
  const nextIdx = (idx + direction + topics.length) % topics.length;
  return topics[nextIdx].id;
}
