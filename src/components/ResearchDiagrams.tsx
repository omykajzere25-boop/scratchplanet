import { useState } from 'react';
import type { ScratchCategory } from '../data/sections';

export interface CategoryInfo {
  name: string;
  category: ScratchCategory;
  desc: string;
}

const SCRATCH_CATEGORIES: CategoryInfo[] = [
  { name: 'Қозғалыс', category: 'motion', desc: 'Спрайтты жылжытады, бұрады және сахнадағы орнын (x, y) өзгертеді.' },
  { name: 'Сыртқы түр', category: 'looks', desc: 'Костюмді, фонды, өлшемді, эффектіні және сөз көпіршігін басқарады.' },
  { name: 'Дыбыс', category: 'sound', desc: 'Дыбысты ойнату, биіктігі мен дыбыс деңгейін реттеу командалары.' },
  { name: 'Оқиғалар', category: 'events', desc: 'Жасыл жалауша немесе перне басылғанда скриптті іске қосады.' },
  { name: 'Басқару', category: 'control', desc: 'Циклдерді, шарттарды, күтуді және клондармен жұмысты ұйымдастырады.' },
  { name: 'Сенсорлар', category: 'sensing', desc: 'Жанасуды, пернетақтадан енгізуді және «жауап» мәнін тексереді.' },
  { name: 'Операторлар', category: 'operators', desc: 'Арифметикалық, салыстыру (<, =, >) және логикалық (және, немесе) амалдар.' },
  { name: 'Айнымалылар', category: 'variables', desc: 'Ұпай, өмір, қамал HP сияқты өзгермелі мәндерді сақтайды.' },
  { name: 'Менің блоктарым', category: 'myblocks', desc: 'Қайталанатын командаларды жеке жаңа блок ретінде біріктіреді.' },
];

export function ScratchCategoriesInfographic() {
  const [selected, setSelected] = useState<number>(0);
  const current = SCRATCH_CATEGORIES[selected];

  return (
    <figure className="sp-diagram">
      <div className="sp-cat-grid" role="group" aria-label="Scratch блоктарының негізгі санаттары">
        {SCRATCH_CATEGORIES.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            className={`sp-cat-tile${selected === idx ? ' active' : ''}`}
            style={{ '--tile-c': `var(--${item.category})` } as React.CSSProperties}
            aria-pressed={selected === idx}
            onClick={() => setSelected(idx)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div
        className="sp-cat-detail"
        style={{ '--tile-c': `var(--${current.category})` } as React.CSSProperties}
        aria-live="polite"
      >
        <strong>{current.name}</strong>
        <span>{current.desc}</span>
      </div>
      <figcaption>1-сурет. Scratch блоктарының негізгі санаттары (инфографика)</figcaption>
    </figure>
  );
}

const SPIRAL_STAGES = [
  { num: 1, title: 'Елестету', en: 'Imagine', desc: 'Жаңа идея ойлап табу және жобаның мақсатын елестету.' },
  { num: 2, title: 'Жасау', en: 'Create', desc: 'Идеяны Scratch блоктары арқылы нақты жобаға айналдыру.' },
  { num: 3, title: 'Ойнау', en: 'Play', desc: 'Жобаны іске қосып, сынап көру және тәжірибе жасау.' },
  { num: 4, title: 'Бөлісу', en: 'Share', desc: 'Нәтижені сыныптастарымен немесе қауымдастықпен бөлісу.' },
  { num: 5, title: 'Ой толғау', en: 'Reflect', desc: 'Не үйренгенін талдап, келесі жаңа идеяға көшу.' },
];

export function CreativeSpiralDiagram() {
  const [active, setActive] = useState(0);
  const st = SPIRAL_STAGES[active];

  return (
    <figure className="sp-diagram">
      <div className="sp-spiral-wrap">
        <svg viewBox="0 0 560 320" className="sp-spiral-svg" role="img" aria-label="Шығармашылық оқыту спиралі">
          <defs>
            <marker id="sp-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E3466" />
            </marker>
          </defs>

          {/* Connecting cycle arrows matching PDF Fig. 2 */}
          <path d="M 355 52 L 420 108" stroke="#1E3466" strokeWidth="2.5" fill="none" markerEnd="url(#sp-arrow)" />
          <path d="M 465 170 L 420 232" stroke="#1E3466" strokeWidth="2.5" fill="none" markerEnd="url(#sp-arrow)" />
          <path d="M 328 265 L 236 265" stroke="#1E3466" strokeWidth="2.5" fill="none" markerEnd="url(#sp-arrow)" />
          <path d="M 140 232 L 96 170" stroke="#1E3466" strokeWidth="2.5" fill="none" markerEnd="url(#sp-arrow)" />
          <path d="M 140 108 L 205 52" stroke="#1E3466" strokeWidth="2.5" fill="none" markerEnd="url(#sp-arrow)" />

          {/* Center label */}
          <text x="280" y="152" textAnchor="middle" fill="#1E3466" fontSize="15" fontWeight="800">
            Шығармашылық
          </text>
          <text x="280" y="172" textAnchor="middle" fill="#1E3466" fontSize="15" fontWeight="800">
            оқыту спиралі
          </text>
        </svg>

        {/* Interactive HTML node buttons overlaid at exact matching coordinates */}
        {SPIRAL_STAGES.map((stage, idx) => {
          const pos = [
            { left: '50%', top: '14%' },
            { left: '82%', top: '44%' },
            { left: '72%', top: '83%' },
            { left: '28%', top: '83%' },
            { left: '18%', top: '44%' },
          ][idx];
          return (
            <button
              key={stage.title}
              type="button"
              className={`sp-spiral-node${active === idx ? ' active' : ''}`}
              style={{ left: pos.left, top: pos.top }}
              aria-pressed={active === idx}
              onClick={() => setActive(idx)}
            >
              {stage.num}. {stage.title}
            </button>
          );
        })}
      </div>

      <div className="sp-cat-detail" style={{ '--tile-c': 'var(--motion)' } as React.CSSProperties} aria-live="polite">
        <strong>
          {st.num}. {st.title} ({st.en})
        </strong>
        <span>{st.desc}</span>
      </div>
      <figcaption>2-сурет. Шығармашылық оқыту спиралі (М. Резник бойынша [5])</figcaption>
    </figure>
  );
}

export function CyberQuestFlowchart() {
  return (
    <figure className="sp-diagram">
      <svg viewBox="0 0 600 410" className="sp-flow-svg" role="img" aria-label="CYBER QUEST алгоритмінің блок-схемасы">
        <defs>
          <marker id="flow-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f6d9a" />
          </marker>
        </defs>

        {/* Start node */}
        <rect x="175" y="14" width="250" height="58" rx="29" fill="#2c8fd6" stroke="#fff" strokeWidth="2.5" />
        <text x="300" y="48" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">
          Сұрақ қою (1–4 нұсқа)
        </text>

        <line x1="300" y1="72" x2="300" y2="108" stroke="#4f6d9a" strokeWidth="2.5" markerEnd="url(#flow-arr)" />

        {/* Decision diamond */}
        <polygon points="300,112 405,168 300,224 195,168" fill="#d9a404" stroke="#fff" strokeWidth="2.5" />
        <text x="300" y="164" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">
          Жауап
        </text>
        <text x="300" y="185" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">
          дұрыс па?
        </text>

        {/* Branch labels + lines */}
        <path d="M 195 168 L 135 168 L 135 232" stroke="#4f6d9a" strokeWidth="2.5" fill="none" markerEnd="url(#flow-arr)" />
        <text x="155" y="158" textAnchor="middle" fill="#1E3466" fontSize="14" fontWeight="800">
          Иә
        </text>

        <path d="M 405 168 L 465 168 L 465 232" stroke="#4f6d9a" strokeWidth="2.5" fill="none" markerEnd="url(#flow-arr)" />
        <text x="442" y="158" textAnchor="middle" fill="#1E3466" fontSize="14" fontWeight="800">
          Жоқ
        </text>

        {/* Yes box */}
        <rect x="42" y="236" width="186" height="62" rx="14" fill="#46a346" stroke="#fff" strokeWidth="2.5" />
        <text x="135" y="262" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">
          Ұпай +5
        </text>
        <text x="135" y="283" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">
          Дұрыс жауап +1
        </text>

        {/* No box */}
        <rect x="372" y="236" width="186" height="62" rx="14" fill="#e04f4f" stroke="#fff" strokeWidth="2.5" />
        <text x="465" y="262" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">
          Өмір −1
        </text>
        <text x="465" y="283" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">
          Қате жауап +1
        </text>

        {/* Merge arrows */}
        <path d="M 135 298 L 135 358 L 195 358" stroke="#4f6d9a" strokeWidth="2.5" fill="none" markerEnd="url(#flow-arr)" />
        <path d="M 465 298 L 465 358 L 405 358" stroke="#4f6d9a" strokeWidth="2.5" fill="none" markerEnd="url(#flow-arr)" />

        {/* End node */}
        <rect x="200" y="330" width="200" height="56" rx="28" fill="#2c8fd6" stroke="#fff" strokeWidth="2.5" />
        <text x="300" y="363" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">
          Келесі сұраққа өту
        </text>
      </svg>
      <figcaption>7-сурет. «CYBER QUEST» ойынындағы бір сұрақтың алгоритмі (блок-схема)</figcaption>
    </figure>
  );
}

const LESSON_TIMING = [
  { label: 'Ұйымдастыру', minutes: 5, color: '#4C97FF', desc: 'Сәлемдесу, сабақ мақсатын және бағалау критерийлерін таныстыру.' },
  { label: 'Жаңа тақырып', minutes: 10, color: '#3974cc', desc: 'Мұғалім жаңа ұғымды түсіндіріп, Scratch-та үлгі көрсетеді.' },
  { label: 'Scratch-та практика', minutes: 20, color: '#2b5ca8', desc: 'Оқушылар өз жобасын құрастырып, тексереді және қателерін түзетеді.' },
  { label: 'Жобаны таныстыру', minutes: 5, color: '#3974cc', desc: 'Жобаларды көрсетіп, қолданылған блоктар мен алгоритмді түсіндіру.' },
  { label: 'Бағалау, рефлексия', minutes: 5, color: '#4C97FF', desc: 'Критерий бойынша бағалау, кері байланыс және қорытынды жасау.' },
];

export function LessonTimingChart() {
  const [selected, setSelected] = useState(2);
  const cur = LESSON_TIMING[selected];

  return (
    <figure className="sp-diagram">
      <div className="sp-bar-chart" role="group" aria-label="45 минуттық сабақтың уақыт үлесі">
        {LESSON_TIMING.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            className={`sp-bar-row${selected === idx ? ' active' : ''}`}
            aria-pressed={selected === idx}
            onClick={() => setSelected(idx)}
          >
            <span className="sp-bar-label">{item.label}</span>
            <span className="sp-bar-track">
              <span
                className="sp-bar-fill"
                style={{ width: `${(item.minutes / 20) * 100}%`, background: item.color }}
              />
            </span>
            <span className="sp-bar-val">{item.minutes} мин</span>
          </button>
        ))}
        <div className="sp-bar-axis">
          <span>0</span>
          <span>5</span>
          <span>10</span>
          <span>15</span>
          <span>20 мин</span>
        </div>
      </div>
      <div className="sp-cat-detail" style={{ '--tile-c': cur.color } as React.CSSProperties} aria-live="polite">
        <strong>
          {cur.label} — {cur.minutes} мин
        </strong>
        <span>{cur.desc}</span>
      </div>
      <figcaption>8-сурет. 45 минуттық сабақтың ұсынылатын уақыт үлесі (диаграмма)</figcaption>
    </figure>
  );
}
