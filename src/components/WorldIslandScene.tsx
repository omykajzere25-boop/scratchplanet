import { useEffect, useMemo, useRef, type CSSProperties } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  ExternalLink,
  Flag,
  Gamepad2,
  GitBranch,
  History,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Library,
  Puzzle,
  RefreshCw,
  Scale,
  School,
  Shield,
  Sparkles,
  Star,
  Table2,
  Users,
} from 'lucide-react';
import { COSMIC_BG_URL, ISLAND_ASSETS } from '../assets/islands';
import { SP_ASSETS } from '../assets/sp';
import type { SectionData } from '../data/sections';
import {
  WORLD_SCRATCH_LINKS,
  computeTopicPosition,
  type TopicIconKey,
  type WorldId,
  type WorldVisualTheme,
} from '../data/worldTopics';

interface WorldIslandSceneProps {
  section: SectionData;
  worldIndex: number;
  totalWorlds: number;
  theme: WorldVisualTheme;
  activeTopicId: string | null;
  visitedTopicIds: string[];
  motionEnabled: boolean;
  globeShot: string;
  onSelectTopic: (topicId: string) => void;
  onBackToPlanet: () => void;
  onNextWorld: () => void;
}

const WORLD_ISLAND_MEDIA: Record<WorldId, { src: string; alt: string; modelHtml?: string }> = {
  'scratch-intro': {
    src: ISLAND_ASSETS.totem,
    alt: 'Scratch блок тотемі 3D аралы',
    modelHtml: '/assets/aistudio/1.__Scratch___________________Intro___Discovery_Island__2__fc927194.html',
  },
  'block-programming': {
    src: ISLAND_ASSETS.digital,
    alt: 'Цифрлық кристалдар 3D аралы',
    modelHtml: '/assets/aistudio/3.__Scratch_________________Pedagogy___Collaborative_Learning_Island__2__51cfe310.html',
  },
  'scratch-pedagogy': {
    src: ISLAND_ASSETS.edu,
    alt: 'Педагогика және дидактика 3D аралы',
    modelHtml: '/assets/aistudio/2.___________________________Block-Based_Programming_Island__2__cd36cc56.html',
  },
  'qamal-project': {
    src: ISLAND_ASSETS.castle,
    alt: 'Қамал жобасының 3D аралы',
    modelHtml: '/assets/aistudio/4.______________________________Castle_Defense_Game_Island__2__fdb046b8.html',
  },
  'cyber-quest': {
    src: ISLAND_ASSETS.robotStation,
    alt: 'CYBER QUEST және ROBO-1 3D аралы',
    modelHtml: '/assets/aistudio/5.__CYBER_QUEST____Interactive_Quiz_Arena_Island_806ac76f.html',
  },
  'lesson-structure': {
    src: ISLAND_ASSETS.edu,
    alt: 'Сабақ құрылымының 3D аралы',
    modelHtml: '/assets/aistudio/6_a3bbafee.html',
  },
  conclusion: {
    src: ISLAND_ASSETS.finish,
    alt: 'Мәре және қорытынды 3D аралы',
    modelHtml: '/assets/aistudio/7_7afd8718.html',
  },
};

function TopicIcon({ icon, size = 18 }: { icon: TopicIconKey; size?: number }) {
  switch (icon) {
    case 'compass': return <Compass size={size} aria-hidden="true" />;
    case 'history': return <History size={size} aria-hidden="true" />;
    case 'layout': return <LayoutTemplate size={size} aria-hidden="true" />;
    case 'grid': return <LayoutGrid size={size} aria-hidden="true" />;
    case 'sparkles': return <Sparkles size={size} aria-hidden="true" />;
    case 'puzzle': return <Puzzle size={size} aria-hidden="true" />;
    case 'cpu': return <Cpu size={size} aria-hidden="true" />;
    case 'scale': return <Scale size={size} aria-hidden="true" />;
    case 'brain': return <Sparkles size={size} aria-hidden="true" />;
    case 'school': return <School size={size} aria-hidden="true" />;
    case 'book': return <BookOpen size={size} aria-hidden="true" />;
    case 'users': return <Users size={size} aria-hidden="true" />;
    case 'refresh': return <RefreshCw size={size} aria-hidden="true" />;
    case 'shield': return <Shield size={size} aria-hidden="true" />;
    case 'layers': return <Layers size={size} aria-hidden="true" />;
    case 'image': return <ImageIcon size={size} aria-hidden="true" />;
    case 'gamepad': return <Gamepad2 size={size} aria-hidden="true" />;
    case 'trophy': return <Award size={size} aria-hidden="true" />;
    case 'bot': return <Bot size={size} aria-hidden="true" />;
    case 'workflow': return <GitBranch size={size} aria-hidden="true" />;
    case 'table': return <Table2 size={size} aria-hidden="true" />;
    case 'clock': return <Clock size={size} aria-hidden="true" />;
    case 'chart': return <BarChart3 size={size} aria-hidden="true" />;
    case 'balance': return <Scale size={size} aria-hidden="true" />;
    case 'check': return <CheckCircle2 size={size} aria-hidden="true" />;
    case 'star': return <Star size={size} aria-hidden="true" />;
    case 'flag': return <Flag size={size} aria-hidden="true" />;
    case 'library': return <Library size={size} aria-hidden="true" />;
  }
}

/** World-specific 3D depth accents rendered around/above the island sculpture */
function WorldDepthProps({
  propTheme,
  accent,
  globeShot,
}: {
  propTheme: WorldVisualTheme['propTheme'];
  accent: string;
  globeShot: string;
}) {
  if (propTheme === 'totem') {
    return (
      <>
        <div className="sp3d-prop sp3d-mini-block sp3d-mb-1" aria-hidden="true">қозғалыс</div>
        <div className="sp3d-prop sp3d-mini-block sp3d-mb-2" aria-hidden="true">оқиға</div>
        <div className="sp3d-prop sp3d-mini-block sp3d-mb-3" aria-hidden="true">цикл</div>
      </>
    );
  }
  if (propTheme === 'digital') {
    return (
      <>
        <div className="sp3d-prop sp3d-crystal sp3d-cr-1" aria-hidden="true" />
        <div className="sp3d-prop sp3d-crystal sp3d-cr-2" aria-hidden="true" />
        <div className="sp3d-prop sp3d-crystal sp3d-cr-3" aria-hidden="true" />
        <div className="sp3d-data-grid" aria-hidden="true" />
      </>
    );
  }
  if (propTheme === 'pedagogy') {
    return (
      <>
        <div className="sp3d-prop sp3d-orb sp3d-orb-lav-1" aria-hidden="true" />
        <div className="sp3d-prop sp3d-orb sp3d-orb-lav-2" aria-hidden="true" />
        <div className="sp3d-spiral-halo" aria-hidden="true" />
      </>
    );
  }
  if (propTheme === 'castle') {
    return (
      <>
        <div className="sp3d-prop sp3d-orb sp3d-orb-gold-1" aria-hidden="true" />
        <div className="sp3d-prop sp3d-orb sp3d-orb-gold-2" aria-hidden="true" />
        <div className="sp3d-prop sp3d-orb sp3d-orb-cyan-1" aria-hidden="true" />
        <div className="sp3d-castle-shield" aria-hidden="true" />
      </>
    );
  }
  if (propTheme === 'cyber') {
    return (
      <>
        <div className="sp3d-radar-wave sp3d-rw-1" aria-hidden="true" />
        <div className="sp3d-radar-wave sp3d-rw-2" aria-hidden="true" />
        <img
          className="sp3d-companion sp3d-companion-robo"
          src={SP_ASSETS.robot}
          alt=""
          aria-hidden="true"
        />
      </>
    );
  }
  if (propTheme === 'lesson') {
    return (
      <>
        {/* Distinct futuristic holographic 45-min clock halo differentiating World 6 from World 3 */}
        <svg className="sp3d-lesson-dial" viewBox="0 0 280 280" aria-hidden="true">
          <defs>
            <linearGradient id="sp-dial-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.95" />
              <stop offset="100%" stopColor="#55DFFF" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <circle cx="140" cy="140" r="118" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" strokeDasharray="6 8" />
          <circle cx="140" cy="140" r="102" fill="rgba(255,255,255,0.10)" stroke="url(#sp-dial-grad)" strokeWidth="8" strokeDasharray="160 481" strokeLinecap="round" transform="rotate(-90 140 140)" />
          <circle cx="140" cy="140" r="102" fill="none" stroke="rgba(76,151,255,0.72)" strokeWidth="8" strokeDasharray="78 563" strokeDashoffset="-174" strokeLinecap="round" transform="rotate(-90 140 140)" />
          <circle cx="140" cy="140" r="102" fill="none" stroke="rgba(255,191,0,0.8)" strokeWidth="8" strokeDasharray="46 595" strokeDashoffset="-266" strokeLinecap="round" transform="rotate(-90 140 140)" />
          <text x="140" y="34" textAnchor="middle" fill="#1E3466" fontSize="13" fontWeight="800">45 мин</text>
        </svg>
        <div className="sp3d-prop sp3d-stage-chip sp3d-sc-1" aria-hidden="true">5 мин · Басталу</div>
        <div className="sp3d-prop sp3d-stage-chip sp3d-sc-2" aria-hidden="true">20 мин · Практика</div>
      </>
    );
  }
  return (
    <>
      {globeShot && (
        <img
          className="sp3d-companion sp3d-companion-globe"
          src={globeShot}
          alt=""
          aria-hidden="true"
        />
      )}
      <img
        className="sp3d-companion sp3d-companion-cat"
        src={SP_ASSETS.cat}
        alt=""
        aria-hidden="true"
      />
      <div className="sp3d-prop sp3d-star sp3d-st-1" aria-hidden="true" />
      <div className="sp3d-prop sp3d-star sp3d-st-2" aria-hidden="true" />
      <div className="sp3d-prop sp3d-star sp3d-st-3" aria-hidden="true" />
    </>
  );
}

export function WorldIslandScene({
  section,
  worldIndex,
  totalWorlds,
  theme,
  activeTopicId,
  visitedTopicIds,
  motionEnabled,
  globeShot,
  onSelectTopic,
  onBackToPlanet,
  onNextWorld,
}: WorldIslandSceneProps) {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const motionRef = useRef(motionEnabled);

  useEffect(() => {
    motionRef.current = motionEnabled;
  }, [motionEnabled]);

  const media = WORLD_ISLAND_MEDIA[theme.id];
  const scratchLink = WORLD_SCRATCH_LINKS[theme.id];

  const topicLayouts = useMemo(
    () =>
      theme.topics.map((topic) => ({
        topic,
        pos: computeTopicPosition(topic),
      })),
    [theme.topics],
  );

  // Persistent pointer-driven 3D tilt + harmonic float loop — NEVER resets when topic panel opens/closes
  useEffect(() => {
    const sceneEl = sceneRef.current;
    const rigEl = rigRef.current;
    if (!sceneEl || !rigEl) return;

    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!motionRef.current) return;
      const rect = sceneEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      targetRy = nx * 8.5;
      targetRx = -ny * 6.5;
    };

    const handlePointerLeave = () => {
      targetRx = 0;
      targetRy = 0;
    };

    sceneEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    sceneEl.addEventListener('pointerleave', handlePointerLeave);

    const tick = (ms: number) => {
      rafId = requestAnimationFrame(tick);
      if (motionRef.current) {
        const t = ms / 1000;
        const swayRy = Math.sin(t * 0.45) * 3.2;
        const swayRx = Math.cos(t * 0.38) * 1.8;
        const bobY = Math.sin(t * 0.85) * 10;
        curRx += (targetRx + swayRx - curRx) * 0.06;
        curRy += (targetRy + swayRy - curRy) * 0.06;
        rigEl.style.transform = `translate3d(0, ${bobY.toFixed(2)}px, 0) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
      } else {
        rigEl.style.transform = 'translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)';
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      sceneEl.removeEventListener('pointermove', handlePointerMove);
      sceneEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  // Lightweight ambient cosmic dust & crystal bokeh layer (Canvas 2D)
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = Math.min(48, Math.max(22, Math.floor(window.innerWidth / 32)));
    const particles = Array.from({ length: count }, (_, i) => ({
      x: ((i * 197.3) % 100) / 100,
      y: ((i * 83.7) % 100) / 100,
      r: 1.4 + (i % 4) * 0.9,
      speed: 0.008 + (i % 5) * 0.003,
      phase: i * 1.3,
      hue: i % 3 === 0 ? '255,255,255' : i % 3 === 1 ? '85,223,255' : '220,213,255',
    }));

    let rafId = 0;
    let lastDraw = 0;
    const render = (ms: number) => {
      rafId = requestAnimationFrame(render);
      if (lastDraw && ms - lastDraw < 32) return;
      lastDraw = ms;
      const w = cv.width;
      const h = cv.height;
      ctx.clearRect(0, 0, w, h);
      const t = motionRef.current ? ms / 1000 : 0;

      for (const p of particles) {
        const px = ((p.x + Math.sin(t * 0.25 + p.phase) * 0.015) * w + w) % w;
        const py = ((p.y - t * p.speed) * h % h + h) % h;
        const alpha = 0.28 + 0.36 * (0.5 + 0.5 * Math.sin(t * 1.4 + p.phase));

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (p.r > 2.8) {
          ctx.beginPath();
          ctx.arc(px, py, p.r * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, ${(alpha * 0.16).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const visitedCount = theme.topics.filter((t) => visitedTopicIds.includes(t.id)).length;

  return (
    <div
      className={`sp3d-scene${activeTopicId ? ' has-panel-open' : ''}`}
      ref={sceneRef}
      data-world={theme.id}
      style={
        {
          '--world-accent': theme.accent,
          '--world-soft': theme.accentSoft,
          '--world-glow-2': theme.glowSecondary,
          '--sky-top': theme.skyTintTop,
          '--sky-bottom': theme.skyTintBottom,
          '--ring-color': theme.ringColor,
          '--ring-tilt': `${theme.ringTiltDeg}deg`,
        } as CSSProperties
      }
    >
      {/* Cosmic luminous backdrop matching bright futuristic SCRATCH PLANET aesthetic */}
      <div
        className="sp3d-bg"
        style={{ backgroundImage: `url(${COSMIC_BG_URL})` }}
        aria-hidden="true"
      />
      <div className="sp3d-atmosphere" aria-hidden="true" />
      <div className="sp3d-rays" aria-hidden="true" />
      <canvas ref={canvasRef} className="sp3d-particles" aria-hidden="true" />

      {/* Clean unboxed top navigation HUD */}
      <header className="sp3d-hud">
        <button type="button" className="sp3d-hud-back" onClick={onBackToPlanet}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Ғаламшарға оралу</span>
        </button>

        <div className="sp3d-hud-title">
          <div className="sp3d-hud-meta">
            <span>{theme.chapterLabel}</span>
            <span aria-hidden="true">·</span>
            <span>
              {visitedCount} / {theme.topics.length} тақырып зерттелді
            </span>
          </div>
          <h2 id="sp-world-title">{section.title}</h2>
        </div>

        <button type="button" className="sp3d-hud-next" onClick={onNextWorld}>
          <span>{worldIndex === totalWorlds - 1 ? 'Қорытынды' : 'Келесі әлем'}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </header>

      {/* Main 3D spatial arena */}
      <div className="sp3d-arena">
        {/* Delicate energy tethers linking floating topics to the central island (desktop only) */}
        <svg className="sp3d-tethers" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {topicLayouts.map(({ topic, pos }) => {
            const isActive = activeTopicId === topic.id;
            const isVisited = visitedTopicIds.includes(topic.id);
            const midX = (50 + pos.xPct) / 2;
            const midY = (51 + pos.yPct) / 2 - 4;
            return (
              <path
                key={topic.id}
                d={`M 50 51 Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${pos.xPct.toFixed(1)} ${pos.yPct.toFixed(1)}`}
                className={`sp3d-tether${isActive ? ' active' : ''}${isVisited ? ' visited' : ''}`}
              />
            );
          })}
        </svg>

        {/* CENTRAL 3D-LAYERED FLOATING ISLAND DIORAMA */}
        <div className="sp3d-island-perspective">
          <div className="sp3d-island-rig" ref={rigRef}>
            {/* FAR DEPTH PLANE (-110px) */}
            <div className="sp3d-layer sp3d-layer-back" aria-hidden="true">
              <div className="sp3d-core-aura" />
              <div className="sp3d-ring sp3d-ring-back" />
              <span className="sp3d-rock sp3d-rock-1" />
              <span className="sp3d-rock sp3d-rock-2" />
              <span className="sp3d-rock sp3d-rock-3" />
            </div>

            {/* MID DEPTH PLANE (0px) — Grounded shadow + 3D-lit island sculpture */}
            <div className="sp3d-layer sp3d-layer-mid">
              <div className="sp3d-island-shadow" aria-hidden="true" />
              <div className="sp3d-island-rim" aria-hidden="true" />
              {media.modelHtml ? (
                <iframe
                  src={media.modelHtml}
                  title={media.alt}
                  className="sp3d-island-model sp3d-island-frame"
                  loading="eager"
                />
              ) : (
                <img
                  src={media.src}
                  alt={media.alt}
                  className={`sp3d-island-model${theme.propTheme === 'lesson' ? ' is-lesson-tint' : ''}`}
                  referrerPolicy="no-referrer"
                />
              )}
              <WorldDepthProps
                propTheme={theme.propTheme}
                accent={theme.accent}
                globeShot={globeShot}
              />
            </div>

            {/* FRONT DEPTH PLANE (+56px) — Wrapping orbital ring front arc + foreground crystals */}
            <div className="sp3d-layer sp3d-layer-front" aria-hidden="true">
              <div className="sp3d-ring sp3d-ring-front" />
              <span className="sp3d-shard sp3d-shard-1" />
              <span className="sp3d-shard sp3d-shard-2" />
            </div>
          </div>
        </div>

        {/* DIRECT SCRATCH LAUNCH PORTAL (only for «Қамал» and «CYBER QUEST» islands) */}
        {scratchLink && (
          <div className="sp3d-scratch-launch">
            <a
              href={scratchLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sp3d-scratch-btn"
              data-testid={`scratch-launch-${theme.id}`}
              aria-label={`${section.title} — ${scratchLink.buttonLabel} (жаңа қойындыда ашылады)`}
            >
              <span className="sp3d-scratch-gem" aria-hidden="true">
                <Gamepad2 size={19} />
              </span>
              <span className="sp3d-scratch-label">{scratchLink.buttonLabel}</span>
              <span className="sp3d-scratch-ext" aria-hidden="true">
                <ExternalLink size={15} />
              </span>
            </a>
          </div>
        )}

        {/* FLOATING INTERACTIVE CRYSTAL-GLASS TOPIC NODES */}
        <nav className="sp3d-topics-layer" aria-label={`${section.title} бөлімінің тақырыптары`}>
          {topicLayouts.map(({ topic, pos }, idx) => {
            const isActive = activeTopicId === topic.id;
            const isVisited = visitedTopicIds.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                data-testid={`topic-node-${topic.id}`}
                className={`sp3d-topic-node${isActive ? ' active' : ''}${isVisited ? ' visited' : ''}`}
                aria-pressed={isActive}
                aria-label={`${idx + 1}. ${topic.title} — ${topic.hint}${isVisited ? ' (қаралды)' : ''}`}
                style={
                  {
                    '--tx': `${pos.xPct}%`,
                    '--ty': `${pos.yPct}%`,
                    '--tz': `${topic.zDepth}px`,
                    '--tscale': pos.scale,
                    '--tfloat': `${topic.floatAmp}px`,
                    '--tphase': `${-topic.floatPhase}s`,
                    '--ttilt': `${topic.tiltY}deg`,
                    zIndex: isActive ? 35 : pos.zIndex,
                  } as CSSProperties
                }
                onClick={() => onSelectTopic(topic.id)}
              >
                <span className="sp3d-topic-icon">
                  {isVisited && !isActive ? (
                    <Check size={17} aria-hidden="true" />
                  ) : (
                    <TopicIcon icon={topic.icon} size={17} />
                  )}
                </span>
                <span className="sp3d-topic-copy">
                  <strong>{topic.title}</strong>
                  <small>{topic.hint}</small>
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Subtle bottom instruction hint when no topic panel is open */}
      <footer className="sp3d-hint" aria-live="polite">
        <p>
          {activeTopicId
            ? 'Ақпаратты оқып, «Жабу» батырмасы арқылы аралға оралыңыз'
            : 'Арал айналасындағы кристалды тақырыптардың бірін басып, толық ақпаратты ашыңыз'}
        </p>
      </footer>
    </div>
  );
}
