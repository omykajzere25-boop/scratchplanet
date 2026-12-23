import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ZoomIn } from 'lucide-react';
import { PDF_SCREENSHOTS } from '../assets/pdf';
import { SP_ASSETS } from '../assets/sp';
import { DEMOS, QUIZ_QUESTIONS, type DemoKey } from '../data/sections';
import { BIBLIOGRAPHY, type WorldId } from '../data/worldTopics';
import {
  CreativeSpiralDiagram,
  CyberQuestFlowchart,
  LessonTimingChart,
  ScratchCategoriesInfographic,
} from './ResearchDiagrams';

interface TopicContentProps {
  worldId: WorldId;
  topicId: string;
  motionEnabled: boolean;
  globeShot: string;
  onZoomImage: (img: { src: string; caption: string }) => void;
  onBindSpace: (fn: (() => void) | null) => void;
}

function Picker({
  className = '',
  items,
}: {
  className?: string;
  items: Array<[string, string]>;
}) {
  const [selected, setSelected] = useState<number>(0);
  return (
    <div className={`pick ${className}`}>
      <div className="opts">
        {items.map(([label], idx) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === idx}
            onClick={() => setSelected(idx)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="out" aria-live="polite">
        {items[selected]?.[1]}
      </p>
    </div>
  );
}

function SequenceDemo({ motionEnabled }: { motionEnabled: boolean }) {
  const [demoKey, setDemoKey] = useState<DemoKey | null>('seq');
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [actorPos, setActorPos] = useState(0);
  const [output, setOutput] = useState('Команданы таңдап іске қосыңыз.');
  const runIdRef = useRef(0);

  useEffect(() => {
    return () => {
      runIdRef.current++;
    };
  }, []);

  const runDemo = async (k: DemoKey) => {
    const id = ++runIdRef.current;
    const wait = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, motionEnabled ? ms : Math.min(ms, 280)));

    setDemoKey(k);
    setOutput('');
    setActorPos(k === 'cond' ? 3 : 0);

    const step = async (idx: number, fn: () => void) => {
      if (runIdRef.current !== id) return false;
      setActiveStep(idx);
      fn();
      await wait(700);
      return runIdRef.current === id;
    };

    if (!(await step(0, () => {}))) return;

    if (k === 'seq') {
      if (await step(1, () => setActorPos(2))) {
        await step(2, () => setOutput('Сәлем!'));
      }
    } else if (k === 'loop') {
      for (let n = 1; n <= 3; n++) {
        if (!(await step(1, () => setOutput(`${n}-қайталау`)))) return;
        if (!(await step(2, () => setActorPos(n)))) return;
      }
    } else if (await step(1, () => setOutput('Шетте: иә (шарт орындалды)'))) {
      await step(2, () => {
        setOutput('Кері қайтамын!');
        setActorPos(1);
      });
    }
  };

  return (
    <div className="demo">
      <div className="ground">
        <img
          className="actor"
          src={SP_ASSETS.cat}
          alt="Scratch мысығы"
          style={{ left: `${actorPos * 22}%` }}
        />
        <output>{output}</output>
      </div>
      <div className="runs">
        <button type="button" onClick={() => runDemo('seq')}>
          Тізбек
        </button>
        <button type="button" onClick={() => runDemo('loop')}>
          Цикл
        </button>
        <button type="button" onClick={() => runDemo('cond')}>
          Шарт
        </button>
      </div>
      <div className="script" aria-live="polite">
        {demoKey &&
          DEMOS[demoKey].map(([cat, label], idx) => (
            <span
              key={`${demoKey}-${idx}`}
              className={activeStep === idx ? 'on' : undefined}
              style={
                {
                  '--c': `var(--${cat})`,
                  marginLeft: demoKey !== 'seq' && idx === 2 ? '18px' : '0px',
                } as CSSProperties
              }
            >
              {label}
            </span>
          ))}
      </div>
    </div>
  );
}

function CastleGame({ onBindSpace }: { onBindSpace: (fn: (() => void) | null) => void }) {
  const [castleHp, setCastleHp] = useState(3);
  const [foeHp, setFoeHp] = useState(0);
  const [enemiesLeft, setEnemiesLeft] = useState(5);
  const [foeX, setFoeX] = useState(88);
  const [alive, setAlive] = useState(false);
  const [keyLit, setKeyLit] = useState(false);
  const [msg, setMsg] = useState('Жау клонын жасап, оның жауынгерге тиюін күтіңіз.');

  const stateRef = useRef({ castleHp, foeHp, foeX, alive, enemiesLeft });
  stateRef.current = { castleHp, foeHp, foeX, alive, enemiesLeft };

  const attack = () => {
    setKeyLit(true);
    setTimeout(() => setKeyLit(false), 300);
    const st = stateRef.current;
    if (st.castleHp <= 0) {
      setMsg('Game Over — қамал HP = 0. Қайта бастаңыз.');
    } else if (!st.alive || st.foeX > 42) {
      setMsg('Жанасу жоқ: «және» операторы орындалмады.');
    } else {
      const nextFoe = st.foeHp - 1;
      if (nextFoe <= 0) {
        setAlive(false);
        setFoeHp(0);
        setEnemiesLeft((n) => Math.max(0, n - 1));
        setMsg(
          st.enemiesLeft - 1 <= 0
            ? 'Жеңіс! Барлық клондар жойылды.'
            : 'Жау жеңілді: клон жойылды.',
        );
      } else {
        setFoeHp(nextFoe);
        setMsg('Екі шарт та орындалды: жау HP −1!');
      }
    }
  };

  useEffect(() => {
    onBindSpace(attack);
    return () => onBindSpace(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const st = stateRef.current;
      if (!st.alive) return;
      if (st.foeX > 38) {
        setFoeX((x) => x - 4);
      } else if (Math.random() < 0.25) {
        setCastleHp((hp) => {
          const next = Math.max(0, hp - 1);
          if (next === 0) setAlive(false);
          return next;
        });
        setMsg('Жау қамалға тиді: қамал HP −1!');
      }
    }, 450);
    return () => clearInterval(timer);
  }, []);

  const spawnClone = () => {
    if (alive || castleHp <= 0 || enemiesLeft <= 0) return;
    setAlive(true);
    setFoeHp(3);
    setFoeX(88);
    setMsg('Жаңа жау клоны жасалды.');
  };

  const resetGame = () => {
    setCastleHp(3);
    setFoeHp(0);
    setEnemiesLeft(5);
    setFoeX(88);
    setAlive(false);
    setMsg('Жау клонын жасап, оның жауынгерге тиюін күтіңіз.');
  };

  return (
    <div className="game">
      <div className="field" style={{ backgroundImage: `url(${SP_ASSETS.qamal})` }}>
        <span className="foe" hidden={!alive} style={{ left: `${foeX}%` }}>
          👾
          <small>{foeHp}</small>
        </span>
      </div>
      <div className="sp-hud-vars" aria-live="polite">
        <span className="sp-var-item">қамал хп: <b>{castleHp}</b></span>
        <span aria-hidden="true">·</span>
        <span className="sp-var-item">тірі жаулар: <b>{enemiesLeft}</b></span>
        <span aria-hidden="true">·</span>
        <span className="sp-var-item">жау хп: <b>{foeHp}</b></span>
      </div>
      <div className="runs">
        <button type="button" onClick={spawnClone} disabled={alive || castleHp <= 0 || enemiesLeft <= 0}>
          Жау клонын жасау
        </button>
        <button type="button" onClick={attack}>
          Шабуыл (бос орын)
        </button>
        <button type="button" onClick={resetGame}>
          Қайта бастау
        </button>
      </div>
      <p className="lamps">
        <span className={alive && foeX <= 42 ? 'lit' : undefined}>жанасу</span>{' '}
        ЖӘНЕ{' '}
        <span className={keyLit ? 'lit' : undefined}>бос орын басылды</span>
      </p>
      <p className="msg" aria-live="polite">
        {msg}
      </p>
    </div>
  );
}

function CyberQuiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [wrongList, setWrongList] = useState<string[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const reset = () => {
    setStep(0);
    setScore(0);
    setLives(3);
    setCorrectCount(0);
    setWrongCount(0);
    setWrongList([]);
    setPicked(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="quiz" aria-live="polite">
        <div className="sp-hud-vars">
          <span className="sp-var-item">Ұпай: <b>{score}</b></span>
          <span aria-hidden="true">·</span>
          <span className="sp-var-item">Өмір: <b>{lives}</b></span>
          <span aria-hidden="true">·</span>
          <span className="sp-var-item">Дұрыс: <b>{correctCount}</b></span>
          <span aria-hidden="true">·</span>
          <span className="sp-var-item">Қате: <b>{wrongCount}</b></span>
        </div>
        {wrongList.length ? (
          <p>
            <strong>Талдаңыз:</strong> {wrongList.join('; ')}
          </p>
        ) : (
          <p>
            <strong>Жарайсың! Барлық сұраққа қатесіз жауап бердіңіз.</strong>
          </p>
        )}
        <button type="button" onClick={reset}>
          Қайта бастау
        </button>
      </div>
    );
  }

  const q = QUIZ_QUESTIONS[step];
  const handlePick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.correctIndex) {
      setScore((s) => s + 5);
      setCorrectCount((c) => c + 1);
    } else {
      setLives((l) => l - 1);
      setWrongCount((w) => w + 1);
      setWrongList((list) => [...list, q.question]);
    }
  };

  const handleNext = () => {
    const nextStep = step + 1;
    if (nextStep < QUIZ_QUESTIONS.length && lives > 0) {
      setStep(nextStep);
      setPicked(null);
    } else {
      setDone(true);
    }
  };

  return (
    <div className="quiz" aria-live="polite">
      <div className="sp-hud-vars">
        <span className="sp-var-item">Ұпай: <b>{score}</b></span>
        <span aria-hidden="true">·</span>
        <span className="sp-var-item">Өмір: <b>{lives}</b></span>
        <span aria-hidden="true">·</span>
        <span className="sp-var-item">Сұрақ: <b>{step + 1} / {QUIZ_QUESTIONS.length}</b></span>
      </div>
      <b>
        {step + 1}. {q.question}
      </b>
      <div className="answers">
        {q.options.map((opt, idx) => {
          let cls = '';
          if (picked !== null) {
            if (idx === q.correctIndex) cls = 'right';
            else if (idx === picked) cls = 'wrong';
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls || undefined}
              disabled={picked !== null}
              onClick={() => handlePick(idx)}
            >
              {idx + 1}. {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p className="msg">
          {picked === q.correctIndex
            ? `ДҰРЫС! +5 ұпай. Жарайсың! (жауап = ${q.correctIndex + 1})`
            : `ҚАТЕ! −1 өмір. Дұрыс жауап: ${q.correctIndex + 1}`}{' '}
          <button type="button" onClick={handleNext}>
            Келесі сұрақ
          </button>
        </p>
      )}
    </div>
  );
}

function ShotCard({
  src,
  caption,
  onZoom,
}: {
  src: string;
  caption: string;
  onZoom: (img: { src: string; caption: string }) => void;
}) {
  return (
    <figure className="sp-shot-card">
      <button
        type="button"
        className="sp-shot-btn"
        onClick={() => onZoom({ src, caption })}
        aria-label={`${caption} — үлкейтіп қарау`}
      >
        <img src={src} alt={caption} referrerPolicy="no-referrer" />
        <span className="sp-shot-zoom" aria-hidden="true">
          <ZoomIn size={16} />
          <span>Үлкейту</span>
        </span>
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function TopicContent({
  worldId,
  topicId,
  motionEnabled,
  globeShot,
  onZoomImage,
  onBindSpace,
}: TopicContentProps) {
  /* WORLD 1 — Scratch әлеміне саяхат */
  if (worldId === 'scratch-intro') {
    if (topicId === 'research-goal') {
      return (
        <>
          <div className="sp-meta-block">
            <strong>ПСӨЖ (РЕФЕРАТ): «Информатика пәнін оқытуда Scratch бағдарламасын қолдану»</strong>
            <p>
              «М.Мәметова атындағы Қызылорда педагогикалық жоғары колледжі» · Орындаған:
              Орынтай Айзере (И-И-25) · Тексерген: Султанова Тоты Асановна · Қызылорда, 2026
            </p>
          </div>
          <p>
            Қазіргі цифрлық қоғамда оқушылардың алгоритмдік және логикалық ойлауын дамыту —
            информатика пәнінің маңызды міндеттерінің бірі. Scratch ортасында командалар дайын
            блоктардан құрастырылатындықтан, оқушы синтаксистік қателерге алаңдамай, алгоритмнің
            мазмұнына көңіл бөледі.
          </p>
          <h4>Жұмыстың мақсаты</h4>
          <p>Информатика пәнін оқытуда Scratch бағдарламасын қолданудың мүмкіндіктерін анықтау.</p>
          <h4>Жұмыстың міндеттері</h4>
          <ul>
            <li>Scratch ортасының мүмкіндіктері мен блоктық бағдарламалаудың ерекшеліктерін сипаттау;</li>
            <li>оны сабақта қолданудың дидактикалық принциптері мен әдістерін қарастыру;</li>
            <li>өзім жасаған жобалар негізінде қолдану жолдарын көрсетіп, артықшылықтары мен қиындықтарын талдау.</li>
          </ul>
          <div className="two">
            <p>
              <b>Зерттеу нысаны</b>
              <br />
              Мектепте информатика пәнін оқыту үдерісі.
            </p>
            <p>
              <b>Зерттеу пәні</b>
              <br />
              Осы үдерісте Scratch ортасын қолдану тәсілдері.
            </p>
          </div>
          <p>
            Жұмыста әдебиеттерді талдау, салыстыру, жүйелеу және жоба жасау әдістері пайдаланылды.
          </p>
        </>
      );
    }

    if (topicId === 'scratch-history') {
      return (
        <>
          <p>
            Scratch — Массачусетс технологиялық институтының (MIT) Media Lab зертханасындағы{' '}
            <b>Lifelong Kindergarten</b> тобы жасаған визуалды бағдарламалау ортасы. Жобаны
            мазмұндаушы Митчел Резник бастаған топ бағдарламалауды тек мамандарға емес, барлық
            балаға қолжетімді етуді көздеді [6].
          </p>
          <div className="years">
            <span>
              <b>2007</b>көпшілікке ұсынылды [6]
            </span>
            <span>
              <b>2013</b>Scratch 2.0 (браузерлік)
            </span>
            <span>
              <b>2019</b>Scratch 3.0 нұсқасы
            </span>
          </div>
          <p>
            Бүгінде Scratch браузерде де, офлайн нұсқада да жұмыс істейді, сондықтан мектеп
            кабинетінде интернетсіз де сабақ өткізуге мүмкіндік береді.
          </p>
        </>
      );
    }

    if (topicId === 'scratch-interface') {
      return (
        <>
          <p>
            Scratch ортасы бірнеше негізгі бөліктен тұрады: сахна, спрайттар (кейіпкерлер),
            блоктар палитрасы және скрипт жинау аймағы. Әр бөлікті басып сипаттамасын көріңіз:
          </p>
          <Picker
            className="workspace"
            items={[
              ['Блоктар палитрасы', 'Командалық блоктар санаттар бойынша орналасқан аймақ.'],
              ['Скрипт жинау аймағы', 'Блоктар осында біріктіріліп, бағдарлама құралады.'],
              ['Сахна', 'Жобаның нәтижесі көрінетін аймақ.'],
              ['Спрайттар', 'Сахнада әрекет ететін кейіпкерлер мен нысандар.'],
            ]}
          />
        </>
      );
    }

    if (topicId === 'block-categories') {
      return (
        <>
          <p>
            Әр санаттың өз түсі бар. Бұл оқушыға қажетті блокты тез табуға және команданың
            қызметін ажыратуға көмектеседі. Мысалы, «Басқару» блоктары цикл мен шартты
            ұйымдастырса, «Сенсорлар» блоктары пернетақтадан енгізуді немесе нысандардың жанасуын
            тексереді.
          </p>
          <ScratchCategoriesInfographic />
          <ShotCard
            src={PDF_SCREENSHOTS.scratchCategoriesImg}
            caption="Түпнұсқа инфографика: 1-сурет. Scratch блоктарының негізгі санаттары"
            onZoom={onZoomImage}
          />
        </>
      );
    }

    return (
      <>
        <p>
          Оқушы кейіпкерді қозғалтып, оның костюмін ауыстырып, дыбыс қосып, келесі жобаларды
          жасай алады [2]:
        </p>
        <ul>
          <li>интерактивті анимациялар мен қысқа мультфильмдер;</li>
          <li>білімдік және ойын-сауық ойындары («Қамал» сияқты);</li>
          <li>оқу мақсатындағы викториналар («CYBER QUEST» сияқты);</li>
          <li>интерактивті әңгімелер мен таныстырылымдар.</li>
        </ul>
        <p>
          Дайын жобаны интернет қауымдастығында бөлісуге және басқа оқушының жобасын өзгертіп,{' '}
          <b>ремикс</b> жасауға болады [6].
        </p>
      </>
    );
  }

  /* WORLD 2 — Блоктық бағдарламалау */
  if (worldId === 'block-programming') {
    if (topicId === 'block-types') {
      return (
        <>
          <p>
            Блоктық бағдарламалауда команда мәтінмен терілмейді, пазл бөліктері сияқты
            біріктіріледі. Блоктардың пішіні бір-біріне сәйкес келмейтін командаларды қосуға
            мүмкіндік бермейді, сондықтан <b>синтаксистік қателер</b> айтарлықтай азаяды [2].
          </p>
          <p>
            Алайда <b>логикалық қате</b> жіберу мүмкін — мысалы, цикл ішіне дұрыс емес шарт қою
            немесе айнымалыны нөлге түсірмеу. Оны табу мен түзету оқушының талдау дағдысын
            дамытады.
          </p>
        </>
      );
    }

    if (topicId === 'algo-structures') {
      return (
        <>
          <p>
            Scratch ортасында негізгі үш алгоритмдік құрылымды (тізбек, цикл, шарт) бірден
            сахнада сынап көруге болады:
          </p>
          <SequenceDemo motionEnabled={motionEnabled} />
        </>
      );
    }

    if (topicId === 'scratch-vs-python') {
      return (
        <>
          <p>1-кесте. Блоктық және мәтіндік бағдарламалауды салыстыру:</p>
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Көрсеткіш</th>
                  <th>Scratch (блоктық)</th>
                  <th>Мәтіндік тіл (мысалы, Python)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Команданы енгізу</td>
                  <td>Блокты сүйреп апару</td>
                  <td>Пернетақтадан теру</td>
                </tr>
                <tr>
                  <td>Синтаксистік қате</td>
                  <td>Өте сирек</td>
                  <td>Бастаушыда жиі кездеседі</td>
                </tr>
                <tr>
                  <td>Нәтиже</td>
                  <td>Сахнада бірден көрінеді</td>
                  <td>Көбіне мәтін түрінде шығады</td>
                </tr>
                <tr>
                  <td>Қолайлы кезең</td>
                  <td>Бастапқы оқыту</td>
                  <td>Негіздерді меңгергеннен кейін</td>
                </tr>
                <tr>
                  <td>Мүмкіндігі</td>
                  <td>Оқу жобаларына жеткілікті</td>
                  <td>Кәсіби әзірлемеге кең</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Кестеден Scratch мәтіндік тілдерді алмастырмайтыны, бірақ оларға өтуге дайындық сатысы
            бола алатыны көрінеді.
          </p>
        </>
      );
    }

    return (
      <>
        <p>
          Бреннан мен Резник есептеу ойлауын үш өлшем арқылы сипаттайды [1]:
        </p>
        <div className="sp-three-cards">
          <details open>
            <summary>Ұғымдар</summary>
            <ul>
              <li>Тізбек</li>
              <li>Цикл</li>
              <li>Оқиға</li>
              <li>Шарт</li>
              <li>Оператор</li>
              <li>Деректер</li>
            </ul>
          </details>
          <details open>
            <summary>Тәжірибелер</summary>
            <ul>
              <li>Сынау (тестілеу)</li>
              <li>Түзету (отладка)</li>
              <li>Қайта пайдалану және ремикстеу</li>
            </ul>
          </details>
          <details open>
            <summary>Көзқарастар</summary>
            <ul>
              <li>Өзін көрсету</li>
              <li>Бірлесу</li>
              <li>Сұрақ қою</li>
            </ul>
          </details>
        </div>
      </>
    );
  }

  /* WORLD 3 — Scratch педагогикада */
  if (worldId === 'scratch-pedagogy') {
    if (topicId === 'school-curriculum') {
      return (
        <>
          <p>
            Қазақстан мектептерінде Scratch негізінен 3–4-сыныптарда «Цифрлық сауаттылық» пәнінде
            оқытылады [8].
          </p>
          <div className="steps">
            <details open>
              <summary>3-сынып</summary>
              <div>
                Сахна, спрайт, фон және қайталау ұғымдарымен танысып, дайын сценарий бойынша
                анимация мен қарапайым ойын жасайды.
              </div>
            </details>
            <details open>
              <summary>4-сынып</summary>
              <div>
                Айнымалыларды, кірістірілген циклдерді, логикалық және салыстыру операторларын
                қолданып, өз жобасын құрастырады [8].
              </div>
            </details>
            <details open>
              <summary>5–7-сыныптар</summary>
              <div>
                Үйірме, факультатив және жоба жұмыстарында пайдаланылып, мәтіндік бағдарламалауға
                көшуге дайындық болады.
              </div>
            </details>
          </div>
        </>
      );
    }

    if (topicId === 'didactic-principles') {
      return (
        <>
          <p>
            Scratch-пен жұмыс дидактиканың негізгі принциптерін жүзеге асыруға мүмкіндік береді.
            2-кесте. Дидактикалық принциптердің Scratch сабағында жүзеге асуы:
          </p>
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Принцип</th>
                  <th>Сабақтағы көрінісі</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Көрнекілік</td>
                  <td>Алгоритм нәтижесі кейіпкердің әрекетінен көрінеді</td>
                </tr>
                <tr>
                  <td>Қолжетімділік</td>
                  <td>Тапсырма қарапайымнан күрделіге қарай беріледі</td>
                </tr>
                <tr>
                  <td>Белсенділік</td>
                  <td>Оқушы дайын ақпаратты тыңдап қана қоймай, өнім жасайды</td>
                </tr>
                <tr>
                  <td>Теория мен тәжірибенің байланысы</td>
                  <td>Цикл мен шарт ұғымы бірден жобада қолданылады</td>
                </tr>
                <tr>
                  <td>Жүйелілік</td>
                  <td>Тізбек, шарт, цикл, айнымалы, клон ретімен меңгеріледі</td>
                </tr>
                <tr>
                  <td>Кері байланыс</td>
                  <td>Жобаны іске қосқанда қате бірден байқалады</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      );
    }

    if (topicId === 'teaching-methods') {
      return (
        <>
          <p>
            Оқыту барысында түсіндіру, көрсету, ішінара ізденіс, жоба әдісі және ойын арқылы оқыту
            әдістерін үйлестіруге болады. Жұмыс <b>жеке</b>, <b>жұппен</b> немесе{' '}
            <b>шағын топпен</b> ұйымдастырылады.
          </p>
          <p>
            Мұғалім алдымен үлгіні көрсетеді, кейін оқушы оны өзгертеді, соңында өз жобасын
            жасайды.
          </p>
          <Picker
            items={[
              ['Түсіндіру', 'Мұғалім жаңа ұғым мен блоктың қызметін ауызша ашады.'],
              ['Көрсету', 'Блоктарды құрастыру ретін экранда тікелей көрсетеді.'],
              ['Ішінара ізденіс', 'Оқушы дайын үлгінің бір бөлігін өзі өзгертіп табады.'],
              ['Жоба әдісі', 'Оқушы толық аяқталған интерактивті өнім жасайды.'],
              ['Ойын арқылы оқыту', 'Оқу мақсаты ойын механикасы арқылы орындалады.'],
            ]}
          />
        </>
      );
    }

    return (
      <>
        <p>
          М. Резник шығармашылық оқытуды елестету, жасау, ойнау, бөлісу және ой толғау
          кезеңдерінен тұратын спираль ретінде сипаттайды [5]. Әр кезеңді басып көріңіз:
        </p>
        <CreativeSpiralDiagram />
        <ShotCard
          src={PDF_SCREENSHOTS.creativeSpiralImg}
          caption="Түпнұсқа схема: 2-сурет. Шығармашылық оқыту спиралі (М. Резник бойынша [5])"
          onZoom={onZoomImage}
        />
      </>
    );
  }

  /* WORLD 4 — Қамал — практикалық жоба */
  if (worldId === 'qamal-project') {
    if (topicId === 'qamal-goal') {
      return (
        <>
          <p>
            Жұмыстың практикалық бөлімінде Scratch ортасында жасалған екі жоба қарастырылды:
            «Қамал» ойыны және «CYBER QUEST» викторинасы. Олар жай ғана ойын емес, информатика
            сабағының белгілі бір кезеңінде оқу мақсатына жетуге арналған дидактикалық құрал.
          </p>
          <div className="sp-obj-banner">
            <strong>
              Сабақта қолдану: 4-сынып, «Айнымалылар және логикалық операторлар» тақырыбы [8]
            </strong>
            <ul>
              <li>
                <b>4.4.2.1</b> — айнымалыларды қолдану;
              </li>
              <li>
                <b>4.4.1.2</b> — логикалық операторларды пайдалану.
              </li>
            </ul>
          </div>
          <p>
            <b>Тапсырма:</b> «жанасу» мен «пернені басу» шарты «және» операторымен қалай
            біріктірілгенін түсіндіріңіз; қамалдың өмірін өзгертіп, нәтижесін бақылаңыз.
          </p>
        </>
      );
    }

    if (topicId === 'qamal-vars-clones') {
      return (
        <>
          <p>
            «Қамал» ойынында жауынгер қамалды жаулардан қорғайды. Жобада <b>клондар</b>,{' '}
            <b>айнымалылар</b>, циклдер мен шартты операторлар қолданылды:
          </p>
          <ul>
            <li>
              <b>қамал хп</b> — қамалдың қалған өмірі;
            </li>
            <li>
              <b>жау хп</b> — жеке жау клонының өмірі;
            </li>
            <li>
              <b>тірі жаулар</b> — сахнада қалған жау саны.
            </li>
          </ul>
          <p>
            Жау жауынгерге тиіп тұрғанда «бос орын» пернесі басылса, жаудың өмірі бірге азаяды.
            Өмірі таусылған клон жойылады. Клондармен жұмысты қосымша тапсырма ретінде үйірмеде
            беруге болады.
          </p>
        </>
      );
    }

    if (topicId === 'qamal-screenshots') {
      return (
        <>
          <p>«Қамал» ойынының түпнұсқа Scratch скриншоттары (үлкейту үшін суретті басыңыз):</p>
          <ShotCard
            src={PDF_SCREENSHOTS.qamalStart}
            caption="3-сурет. «Қамал» ойынының бастапқы беті"
            onZoom={onZoomImage}
          />
          <div className="sp-shot-duo">
            <ShotCard
              src={PDF_SCREENSHOTS.qamalPlay}
              caption="4-сурет. «Қамал» ойынының барысы және соққы беру скрипті"
              onZoom={onZoomImage}
            />
            <ShotCard
              src={PDF_SCREENSHOTS.qamalGameOver}
              caption="5-сурет. «Қамал» ойынының аяқталуы (Game Over)"
              onZoom={onZoomImage}
            />
          </div>
        </>
      );
    }

    return (
      <>
        <p>
          Интерактивті демонстрацияда «жанасу» ЖӘНЕ «бос орын пернесі басылды» шарттарының қалай
          бірге орындалатынын тексеріңіз:
        </p>
        <CastleGame onBindSpace={onBindSpace} />
        <details open>
          <summary>Неге екі шарт қажет?</summary>
          <div>
            «Жанасу» жаудың соққы қашықтығында екенін, ал «бос орын пернесі» ойыншының әрекетін
            білдіреді. Олар «және» логикалық операторымен біріктірілгендіктен, біреуі ғана
            орындалса, шабуыл болмайды.
          </div>
        </details>
      </>
    );
  }

  /* WORLD 5 — CYBER QUEST */
  if (worldId === 'cyber-quest') {
    if (topicId === 'cq-overview') {
      return (
        <>
          <p>
            «CYBER QUEST» — Scratch бойынша білімді тексеруге арналған ойын-викторина. Ол
            3–4-сыныптарда Scratch тақырыбын қорытындылау кезеңінде қолданылады. Мақсаты — негізгі
            ұғымдарды қайталау және білімді тексеру.
          </p>
          <ShotCard
            src={PDF_SCREENSHOTS.cyberQuestShot}
            caption="6-сурет. «CYBER QUEST» ойыны және оның скрипті"
            onZoom={onZoomImage}
          />
          <p>
            Тапсырма: сұрақтарға жауап беру, қате жауаптарды жұппен талдау және өз тақырыбы
            бойынша бір жаңа сұрақ қосу. Уақытқа қарай сұрақтардың бір бөлігін ғана алуға болады.
          </p>
        </>
      );
    }

    if (topicId === 'cq-robo1') {
      return (
        <>
          <div className="sp-robo-intro">
            <img src={SP_ASSETS.robot} alt="ROBO-1 кейіпкері" referrerPolicy="no-referrer" />
            <p>
              <b>ROBO-1</b> кейіпкері сұрақ қояды, оқушы 1–4 нұсқаның бірін енгізеді. Дұрыс
              жауапқа <b>+5 ұпай</b> қосылады, қате жауапта <b>бір өмір азаяды</b>. Осылайша ойын
              бірден кері байланыс береді.
            </p>
          </div>
          <CyberQuiz />
        </>
      );
    }

    if (topicId === 'cq-algorithm') {
      return (
        <>
          <p>Бір сұрақтың орындалу алгоритмі төмендегі блок-схемада көрсетілген:</p>
          <CyberQuestFlowchart />
          <ShotCard
            src={PDF_SCREENSHOTS.cyberFlowImg}
            caption="Түпнұсқа схема: 7-сурет. «CYBER QUEST» ойынындағы бір сұрақтың алгоритмі"
            onZoom={onZoomImage}
          />
          <label className="own">
            Өз сұрағыңызды құрастырыңыз:
            <textarea
              rows={3}
              placeholder="Мысалы: Scratch-та цикл қандай санатта орналасқан?"
            />
          </label>
        </>
      );
    }

    return (
      <>
        <p>3-кесте. Жобаларда қолданылған бағдарламалау ұғымдары:</p>
        <div className="sp-table-wrap">
          <table className="sp-table">
            <thead>
              <tr>
                <th>Ұғым</th>
                <th>«Қамал»</th>
                <th>«CYBER QUEST»</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Айнымалы</td>
                <td>Қамал мен жаудың өмірі</td>
                <td>Ұпай, өмір, жауаптар саны</td>
              </tr>
              <tr>
                <td>Шарт</td>
                <td>Жанасу және пернені тексеру</td>
                <td>Жауаптың дұрыстығын тексеру</td>
              </tr>
              <tr>
                <td>Цикл</td>
                <td>Үздіксіз тексеру, қайталау</td>
                <td>—</td>
              </tr>
              <tr>
                <td>Клон</td>
                <td>Жаулар</td>
                <td>—</td>
              </tr>
              <tr>
                <td>Енгізу</td>
                <td>«Бос орын» пернесі</td>
                <td>«Сұрау және күту» блогы</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    );
  }

  /* WORLD 6 — Сабақтың құрылымы */
  if (worldId === 'lesson-structure') {
    if (topicId === 'lesson-stages') {
      return (
        <>
          <p>
            Scratch қолданылатын 45 минуттық сабақты 5 кезеңге бөлу ұсынылады. Уақыттың ең үлкен
            бөлігі — практикалық жұмысқа беріледі:
          </p>
          <ol className="sp-stage-list">
            <li>
              <b>Ұйымдастыру (5 мин)</b> — сәлемдесу, сабақ мақсаты мен бағалау критерийлерін
              таныстыру.
            </li>
            <li>
              <b>Жаңа тақырып (10 мин)</b> — жаңа ұғым мен блоктарды түсіндіріп, Scratch-та үлгі
              көрсету.
            </li>
            <li>
              <b>Scratch-та практика (20 мин)</b> — оқушылар өз жобасын құрастырып, тексереді және
              қателерін түзетеді.
            </li>
            <li>
              <b>Жобаны таныстыру (5 мин)</b> — орындалған жобаны көрсетіп, қолданылған алгоритмді
              түсіндіру.
            </li>
            <li>
              <b>Бағалау, рефлексия (5 мин)</b> — критерийлер бойынша бағалау, кері байланыс және
              қорытынды жасау.
            </li>
          </ol>
        </>
      );
    }

    if (topicId === 'lesson-timing') {
      return (
        <>
          <p>45 минуттық сабақтың ұсынылатын уақыт үлесі (диаграмманың қатарларын басып көріңіз):</p>
          <LessonTimingChart />
          <ShotCard
            src={PDF_SCREENSHOTS.lessonTimingImg}
            caption="Түпнұсқа диаграмма: 8-сурет. 45 минуттық сабақтың ұсынылатын уақыт үлесі"
            onZoom={onZoomImage}
          />
        </>
      );
    }

    if (topicId === 'lesson-pros-cons') {
      return (
        <>
          <p>4-кесте. Артықшылықтары, қиындықтары және шешу жолдары:</p>
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Артықшылығы</th>
                  <th>Қиындығы</th>
                  <th>Шешу жолы</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Оқуға қызығушылық артады</td>
                  <td>Оқушы безендіруге әуес болып кетуі мүмкін</td>
                  <td>Нақты мақсат пен уақыт шегін қою</td>
                </tr>
                <tr>
                  <td>Алгоритмдік ойлау дамиды</td>
                  <td>Дайындық деңгейі әртүрлі</td>
                  <td>Деңгейлік тапсырмалар беру</td>
                </tr>
                <tr>
                  <td>Нәтиже бірден көрінеді</td>
                  <td>Техника мен интернет жетіспеуі мүмкін</td>
                  <td>Офлайн нұсқаны пайдалану, жұппен жұмыс</td>
                </tr>
                <tr>
                  <td>Шығармашылық дамиды</td>
                  <td>Жоба жасау көп уақыт алады</td>
                  <td>Жобаны кезеңдерге бөлу</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      );
    }

    if (topicId === 'teacher-student') {
      return (
        <>
          <p>
            Зерттеудегі 2.1 және 2.3-бөлімдер негізінде мұғалім мен оқушының сабақтағы өзара
            әрекеті:
          </p>
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Кезең</th>
                  <th>Мұғалім әрекеті</th>
                  <th>Оқушы әрекеті</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Үлгіні көрсету</td>
                  <td>Жаңа блокты түсіндіріп, дайын үлгіні экранда көрсетеді</td>
                  <td>Бақылайды, сұрақ қояды, алгоритмді түсінеді</td>
                </tr>
                <tr>
                  <td>Практика</td>
                  <td>Жеке, жұптық немесе топтық жұмысты бағыттап отырады</td>
                  <td>Үлгіні өзгертіп, кейін өз жобасын құрастырады, қатесін түзетеді</td>
                </tr>
                <tr>
                  <td>Қорытындылау</td>
                  <td>Алдын ала жарияланған критерийлер бойынша кері байланыс береді</td>
                  <td>Жобасын таныстырып, өз нәтижесін талдайды</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      );
    }

    return (
      <>
        <p>
          Жобаны бағалағанда келесі критерийлерді алдын ала хабарлаған жөн. Өзіңізді тексеріп
          көріңіз:
        </p>
        <div className="checks">
          {[
            'Алгоритмнің дұрыс жұмыс істеуі',
            'Блоктардың орынды қолданылуы',
            'Қатені түзете алу',
            'Жобаны түсіндіру',
          ].map((label) => (
            <label key={label}>
              <input type="checkbox" />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </>
    );
  }

  /* WORLD 7 — Қорытынды және дереккөздер */
  if (topicId === 'research-results') {
    return (
      <>
        <div className="finale">
          {globeShot && <img className="globe-shot" src={globeShot} alt="Ғаламшар" />}
          <img src={SP_ASSETS.cat} alt="Scratch мысығы" />
        </div>
        <p>
          Жұмыс барысында Scratch ортасының мүмкіндіктері, блоктық бағдарламалаудың ерекшеліктері
          және оны информатика сабағында қолдану жолдары қарастырылды.
        </p>
        <p>
          Қазақстан мектептерінде ол әсіресе 3–4-сыныптардағы «Цифрлық сауаттылық» пәнінде маңызды
          орын алады. Scratch бағдарламалаудың негізгі ұғымдарын көрнекі әрі қолжетімді түрде
          меңгеруге жағдай жасайды.
        </p>
      </>
    );
  }

  if (topicId === 'key-conclusions') {
    return (
      <>
        <p>
          «Қамал» және «CYBER QUEST» жобалары айнымалы, шарт, цикл, клон ұғымдарын ойын арқылы
          көрсетуге және білімді тексеруге болатынын дәлелдейді.
        </p>
        <p>
          Сонымен қатар оқу нәтижесі бағдарламаның өзіне ғана емес, тапсырманың дұрыс құрылуына,
          оқыту әдісі мен мұғалімнің жетекшілігіне байланысты.
        </p>
      </>
    );
  }

  if (topicId === 'practical-value') {
    return (
      <>
        <p>
          Қорыта келе, Scratch ортасын дидактикалық принциптерге сүйеніп, жүйелі қолдану
          информатиканы оқытудың тиімді құралдарының бірі бола алады.
        </p>
        <p>
          Болашақ мұғалім ретінде мұндай жобаларды педагогикалық практикада қолдануды жоспарлау
          орынды. Ұсынылған сабақ құрылымы мен дайын Scratch жобаларын 3–4-сыныптарда тікелей
          пайдалануға болады.
        </p>
      </>
    );
  }

  return (
    <>
      <p>Пайдаланылған әдебиеттер тізімі (PDF, 13-бет):</p>
      <ol className="sp-bib-list">
        {BIBLIOGRAPHY.map((src) => (
          <li key={src.num}>
            {src.text}{' '}
            {src.url && (
              <a href={src.url} target="_blank" rel="noreferrer">
                {src.url}
              </a>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}
