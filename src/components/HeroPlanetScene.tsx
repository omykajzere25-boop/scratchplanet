import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ChevronDown, Sparkles, Pause } from 'lucide-react';
import { SP_ASSETS } from '../assets/sp';
import {
  HERO_BLOCKS,
  HERO_END_SMALL,
  HERO_END_WIDE,
  HERO_MOBILE_POS,
  NAV_WIDE_SPOTS,
  type SectionData,
} from '../data/sections';
import { getScratchBlockGeometry } from '../utils/scratchBlock';

interface HeroPlanetSceneProps {
  sections: SectionData[];
  nextIndex: number;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  onPlaceSection: (index: number) => void;
  onResetProgress: () => void;
  onOpenSection: (index: number) => void;
  globeCanvasRef: React.RefObject<HTMLCanvasElement | null>;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (t: number) => Math.min(1, Math.max(0, t));

interface NavPhysicsItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  init: boolean;
  placedAt: number;
}

interface DragState {
  index: number;
  pointerId: number;
  dx: number;
  dy: number;
  sx: number;
  sy: number;
}

export function HeroPlanetScene({
  sections,
  nextIndex,
  motionEnabled,
  onToggleMotion,
  onPlaceSection,
  onResetProgress,
  onOpenSection,
  globeCanvasRef,
}: HeroPlanetSceneProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const globeRef = useRef<HTMLDivElement | null>(null);
  const orbitRef = useRef<HTMLDivElement | null>(null);
  const catRef = useRef<HTMLImageElement | null>(null);
  const shadeRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLButtonElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const pulseRef = useRef<HTMLDivElement | null>(null);
  const ghostRef = useRef<HTMLDivElement | null>(null);
  const heroBlockRefs = useRef<Array<HTMLDivElement | null>>([]);
  const navBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Re-measure SVG block text after web fonts finish loading (never blocks initial render)
  const [fontVersion, setFontVersion] = useState(0);
  const [isSmall, setIsSmall] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 700 : false,
  );

  // Refs synced for zero-lag 60fps animation loop
  const sectionsRef = useRef(sections);
  const nextRef = useRef(nextIndex);
  const motionRef = useRef(motionEnabled);
  const hopAtRef = useRef(-1e5);
  const dragRef = useRef<DragState | null>(null);
  const physicsRef = useRef<NavPhysicsItem[]>(
    sections.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, init: false, placedAt: 0 })),
  );

  useEffect(() => {
    sectionsRef.current = sections;
  }, [sections]);

  useEffect(() => {
    nextRef.current = nextIndex;
  }, [nextIndex]);

  useEffect(() => {
    motionRef.current = motionEnabled;
  }, [motionEnabled]);

  useEffect(() => {
    let active = true;
    const onResize = () => setIsSmall(window.innerWidth < 700);
    window.addEventListener('resize', onResize, { passive: true });
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontVersion((v) => v + 1);
      });
    }
    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const heroGeoms = useMemo(
    () =>
      HERO_BLOCKS.map((b, i) => {
        const g = getScratchBlockGeometry(b.shape, b.category, b.text);
        const mobilePos = isSmall && i < HERO_MOBILE_POS.length ? HERO_MOBILE_POS[i] : null;
        return {
          ...b,
          geom: g,
          startX: mobilePos ? mobilePos[0] : b.x,
          startY: mobilePos ? mobilePos[1] : b.y,
        };
      }),
    [fontVersion, isSmall],
  );

  const navGeoms = useMemo(
    () => sections.map((sec) => getScratchBlockGeometry(sec.shape, sec.category, sec.title)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fontVersion],
  );

  const navGeomsRef = useRef(navGeoms);
  useEffect(() => {
    navGeomsRef.current = navGeoms;
  }, [navGeoms]);

  const metricsRef = useRef({ W: 1280, H: 720, cx: 640, top: 288, D: 600, m: 0 });

  const getScale = () => {
    const { W, H } = metricsRef.current;
    if (W < 700) return Math.min(0.85, (W - 20) / 310, H / 990);
    return Math.min(1.22, H / 740, W / 1080);
  };

  const getSlotPos = (i: number): [number, number] => {
    const { W, H, cx } = metricsRef.current;
    const s = getScale();
    const maxW = Math.max(...navGeomsRef.current.map((g) => g.width));
    const small = W < 700;
    const x = Math.max(8, Math.min(W - maxW * s - 8, cx - (maxW * s) / 2));
    const y = H * (small ? 0.645 : 0.44) + (i ? 60 + (i - 1) * 44 : 0) * s;
    return [x, y];
  };

  const getHomePos = (i: number, t: number): [number, number] => {
    const { W, H } = metricsRef.current;
    const s = getScale();
    const w = navGeomsRef.current[i].width * s;
    const small = W < 700;
    let x: number;
    let y: number;
    if (small) {
      x = i % 2 ? W - w - 8 : 8;
      y = H * 0.085 + i * Math.min(46, H * 0.054);
    } else {
      const [px, py] = NAV_WIDE_SPOTS[i];
      x = Math.max(10, Math.min((px * W) / 100, W - w - 12));
      y = Math.max(76, Math.min((py * H) / 100, H - 64));
    }
    const animate = motionRef.current;
    return [
      x + (animate ? Math.sin(t * 0.7 + i * 2) * (small ? 3 : 8) : 0),
      y + (animate ? Math.sin(t * 0.9 + i) * (small ? 2 : 9) : 0),
    ];
  };

  const isNearSlot = (i: number, x: number, y: number) => {
    const [sx, sy] = getSlotPos(i);
    const threshold = metricsRef.current.W < 700 ? 84 : 124;
    return Math.hypot(x - sx, y - sy) < threshold;
  };

  const shakeBlock = (i: number) => {
    const el = navBtnRefs.current[i];
    if (!el) return;
    el.classList.remove('no');
    void el.offsetWidth;
    el.classList.add('no');
  };

  const triggerReaction = (i: number) => {
    hopAtRef.current = performance.now();
    if (!motionRef.current) return;

    const stage = stageRef.current;
    const pulse = pulseRef.current;
    if (pulse) {
      const { cx, top, D } = metricsRef.current;
      const d = D * 1.04;
      pulse.style.width = `${d}px`;
      pulse.style.height = `${d}px`;
      pulse.style.left = `${cx - d / 2}px`;
      pulse.style.top = `${top + D / 2 - d / 2}px`;
      pulse.animate(
        [
          { opacity: 0.9, transform: 'scale(0.97)' },
          { opacity: 0, transform: 'scale(1.16)' },
        ],
        { duration: 900, easing: 'ease-out' },
      );
    }

    if (stage) {
      const [sx, sy] = getSlotPos(i);
      const s = getScale();
      const w = navGeomsRef.current[i].width * s;
      for (let k = 0; k < 10; k++) {
        const spark = document.createElement('i');
        const angle = (k / 10) * Math.PI * 2;
        spark.className = 'spark';
        spark.style.left = `${sx + w / 2}px`;
        spark.style.top = `${sy + 22 * s}px`;
        stage.appendChild(spark);
        spark.animate(
          [
            { opacity: 1, transform: 'none' },
            {
              opacity: 0,
              transform: `translate(${Math.cos(angle) * (w / 2 + 50)}px, ${Math.sin(angle) * 70}px) scale(0.3)`,
            },
          ],
          { duration: 800, easing: 'ease-out' },
        ).onfinish = () => spark.remove();
      }
    }
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag) return;
    navBtnRefs.current[drag.index]?.classList.remove('drag');
    ghostRef.current?.classList.remove('near');
    dragRef.current = null;
  };

  const commitPlace = (i: number) => {
    physicsRef.current[i].placedAt = performance.now();
    triggerReaction(i);
    onPlaceSection(i);
  };

  const handleReset = () => {
    endDrag();
    physicsRef.current.forEach((p) => {
      p.vx = 0;
      p.vy = 0;
      p.placedAt = 0;
    });
    onResetProgress();
  };

  const handleJumpToPlanet = () => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const target = top + Math.max(0, track.offsetHeight - stage.clientHeight) * 0.72;
    window.scrollTo({ top: target, behavior: motionRef.current ? 'smooth' : 'auto' });
  };

  // Core Canvas 2D rotating sphere + scroll hero transition + spring drag-and-drop loop
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const globe = globeRef.current;
    const cv = globeCanvasRef.current;
    const orbit = orbitRef.current;
    const cat = catRef.current;
    const shade = shadeRef.current;
    const title = titleRef.current;
    const cue = cueRef.current;
    const hud = hudRef.current;
    const ghost = ghostRef.current;
    if (!track || !stage || !globe || !cv || !orbit || !cat || !shade || !title || !cue || !hud || !ghost) {
      return;
    }

    const smallAtBoot = window.innerWidth < 700;
    const N = smallAtBoot ? 360 : 540;
    cv.width = cv.height = N;
    const g = cv.getContext('2d');
    if (!g) return;

    const out = g.createImageData(N, N);
    const o32 = new Uint32Array(out.data.buffer);
    const U = new Uint16Array(N * N);
    const V = new Uint32Array(N * N);
    let tex: Uint32Array | null = null;

    const paint = (shift: number) => {
      if (!tex) return;
      for (let i = 0; i < o32.length; i++) {
        o32[i] = tex[V[i] + ((U[i] + shift) & 1023)];
      }
      g.putImageData(out, 0, 0);
    };

    const im = new Image();
    im.onload = () => {
      const tmp = document.createElement('canvas');
      tmp.width = 1024;
      tmp.height = 512;
      const x = tmp.getContext('2d');
      if (!x) return;
      x.drawImage(im, 0, 0, 1024, 512);
      tex = new Uint32Array(x.getImageData(0, 0, 1024, 512).data.buffer);
      const tilt = 0.38;
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      for (let j = 0, i = 0; j < N; j++) {
        for (let k = 0; k < N; k++, i++) {
          const X = ((k + 0.5) / N) * 2 - 1;
          const Y = 1 - ((j + 0.5) / N) * 2;
          const q = 1 - X * X - Y * Y;
          const Z = q > 0 ? Math.sqrt(q) : 0;
          const y = Y * ct + Z * st;
          const z = Z * ct - Y * st;
          U[i] = (((Math.atan2(X, z) / (2 * Math.PI) + 1) * 1024) | 0) & 1023;
          V[i] = Math.min(511, Math.max(0, (Math.acos(Math.max(-1, Math.min(1, y))) / Math.PI) * 512 | 0)) * 1024;
        }
      }
      paint(0);
    };
    im.src = SP_ASSETS.tex;

    let W = stage.clientWidth || window.innerWidth;
    let H = stage.clientHeight || window.innerHeight;
    let tick = 0;
    let last = performance.now();
    let rafId = 0;

    const measure = () => {
      W = stage.clientWidth || window.innerWidth;
      H = stage.clientHeight || window.innerHeight;
    };

    const resizeObserver = new ResizeObserver(() => measure());
    resizeObserver.observe(stage);
    window.addEventListener('resize', measure, { passive: true });

    const loop = (ms: number) => {
      rafId = requestAnimationFrame(loop);
      if (document.documentElement.dataset.worldOpen === 'true') {
        last = ms;
        return;
      }
      const dt = Math.min(0.033, Math.max(0.001, (ms - last) / 1000));
      last = ms;

      const animate = motionRef.current;
      const t = animate ? ms / 1000 : 0;
      const r = track.getBoundingClientRect();
      if (r.bottom < -120) return;

      const small = W < 700;
      const scrollable = Math.max(1, r.height - H);
      const p = clamp(-r.top / scrollable);
      const m = ease(clamp((p - 0.06) / 0.56));

      const D = lerp(
        Math.max(W * 1.45, 900),
        small ? Math.min(W * 1.2, H * 0.66) : Math.min(W * 0.74, H * 1.02),
        m,
      );
      const top = lerp(H * 0.68, H * (small ? 0.62 : 0.4), m);
      const cx = W / 2;
      const cy = top + D / 2;

      metricsRef.current = { W, H, cx, top, D, m };

      globe.style.width = `${D}px`;
      globe.style.height = `${D}px`;
      globe.style.transform = `translate(${cx - D / 2}px, ${top}px)`;

      const catRatio = cat.naturalHeight > 0 ? cat.naturalWidth / cat.naturalHeight : 0.85;
      const ch = Math.min(lerp(H * 0.36, H * (small ? 0.14 : 0.3), m), W * 0.7);
      const cw = ch * catRatio;
      const walk = animate ? Math.abs(Math.sin(t * 4)) * 7 * m : 0;
      const idle = animate ? Math.sin(t * 1.6) * 3 * (1 - m) : 0;
      const feet = top + D * 0.018 + 8;
      const hop = Math.max(0, 1 - (ms - hopAtRef.current) / 600);
      const jump = animate ? Math.sin(hop * Math.PI) * 22 : 0;

      cat.style.height = `${ch}px`;
      cat.style.transform = `translate(${cx - cw / 2}px, ${feet - ch - walk + idle - jump}px)`;

      shade.style.width = `${cw * 0.8}px`;
      shade.style.transform = `translate(${cx - cw * 0.4}px, ${feet - 13}px) scale(${1 - walk / 40})`;

      const ow = Math.min(D * 1.4, W * 1.15);
      const oh = ow * 0.3;
      orbit.style.width = `${ow}px`;
      orbit.style.height = `${oh}px`;
      orbit.style.opacity = `${m}`;
      orbit.style.transform = `translate(${cx - ow / 2}px, ${cy - oh / 2}px) rotate(-9deg)`;

      const endPositions = small ? HERO_END_SMALL : HERO_END_WIDE;
      heroBlockRefs.current.forEach((b, i) => {
        if (!b) return;
        const cfg = HERO_BLOCKS[i];
        const mobilePos = small && i < HERO_MOBILE_POS.length ? HERO_MOBILE_POS[i] : null;
        const sx = mobilePos ? mobilePos[0] : cfg.x;
        const sy = mobilePos ? mobilePos[1] : cfg.y;
        const far = cfg.className === 'far';
        const [ex, ey] = endPositions[i];
        const x = lerp((sx * W) / 100, (ex * W) / 100, m) + (animate ? Math.sin(t * 0.35 + i) * 8 : 0);
        const y = lerp((sy * H) / 100, (ey * H) / 100, m);
        b.style.zIndex = far ? '0' : '4';
        b.style.opacity = `${(far ? 0.8 : 1) * (1 - clamp(m * 1.5 - 0.4))}`;
        b.style.visibility = m > 0.96 ? 'hidden' : 'visible';
        const clampedX = Math.max(-20, Math.min(x, W - b.offsetWidth - 4));
        b.style.transform = `translate(${clampedX}px, ${y}px) rotate(${cfg.rotate}deg) scale(${1 + (far ? 0.05 : 0.14) * m})`;
      });

      const titleFade = clamp(1 - p / 0.28);
      title.style.opacity = `${titleFade}`;
      title.style.transform = `translateY(${(titleFade - 1) * 90}px)`;
      title.style.visibility = titleFade > 0.01 ? 'visible' : 'hidden';

      cue.style.opacity = `${titleFade}`;
      cue.style.pointerEvents = titleFade > 0.25 ? 'auto' : 'none';

      // Smoothly paint rotating sphere texture (pause heavy pixel blit while a full-screen island world is open)
      if (tex && animate && r.bottom > 0 && document.documentElement.dataset.worldOpen !== 'true' && (tick ^= 1)) {
        paint((t * 28 + nextRef.current * 24) & 1023);
      }

      // Nav blocks & HUD fade in seamlessly at the end of hero transition
      const navAlpha = clamp((m - 0.86) / 0.12);
      const showNav = navAlpha > 0.02;
      hud.style.opacity = `${navAlpha}`;
      hud.style.visibility = showNav ? 'visible' : 'hidden';
      hud.style.transform = `translateY(${(1 - navAlpha) * -14}px)`;

      const curNext = nextRef.current;
      const showGhost = showNav && curNext < sectionsRef.current.length;
      ghost.style.visibility = showGhost ? 'visible' : 'hidden';
      ghost.style.opacity = showGhost ? `${navAlpha * (ghost.classList.contains('near') ? 1 : 0.78)}` : '0';

      if (!showNav) {
        endDrag();
        navBtnRefs.current.forEach((btn, i) => {
          if (btn) btn.style.visibility = 'hidden';
          physicsRef.current[i].init = false;
        });
        return;
      }

      const s = getScale();
      if (curNext < sectionsRef.current.length) {
        const [gx, gy] = getSlotPos(curNext);
        ghost.style.width = `${navGeomsRef.current[curNext].width * s}px`;
        ghost.style.transform = `translate(${gx}px, ${gy}px)`;
      }

      const activeDrag = dragRef.current;
      sectionsRef.current.forEach((sec, i) => {
        const btn = navBtnRefs.current[i];
        const ph = physicsRef.current[i];
        if (!btn) return;
        btn.style.visibility = 'visible';
        btn.style.width = `${navGeomsRef.current[i].width * s}px`;

        if (activeDrag?.index === i) {
          btn.style.opacity = '1';
          btn.style.transform = `translate(${ph.x}px, ${ph.y}px)`;
          return;
        }

        const [tx, ty] = sec.done ? getSlotPos(i) : getHomePos(i, ms / 1000);
        if (!animate || !ph.init) {
          ph.x = tx;
          ph.y = ty;
          ph.vx = 0;
          ph.vy = 0;
          ph.init = true;
        } else {
          // Spring-like physics for floating & snapping smoothly into slot
          ph.vx += ((tx - ph.x) * 170 - ph.vx * 20) * dt;
          ph.vy += ((ty - ph.y) * 170 - ph.vy * 20) * dt;
          ph.x += ph.vx * dt;
          ph.y += ph.vy * dt;
        }

        btn.style.opacity = `${navAlpha}`;
        btn.style.transform = `translate(${ph.x}px, ${ph.y}px)`;
      });
    };

    // Paint initial frame synchronously before first rAF tick so laptop users never see a blank frame
    loop(performance.now());

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePointerDown = (i: number, e: React.PointerEvent<HTMLButtonElement>) => {
    if (sections[i].done) return;
    if (i !== nextIndex) {
      if (i > nextIndex) shakeBlock(i);
      return;
    }
    const stage = stageRef.current;
    const btn = navBtnRefs.current[i];
    if (!stage || !btn) return;
    e.preventDefault();
    const stageRect = stage.getBoundingClientRect();
    const px = e.clientX - stageRect.left;
    const py = e.clientY - stageRect.top;
    const ph = physicsRef.current[i];

    try {
      btn.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic or unsupported trackpad capture errors
    }

    dragRef.current = {
      index: i,
      pointerId: e.pointerId,
      dx: px - ph.x,
      dy: py - ph.y,
      sx: e.clientX,
      sy: e.clientY,
    };
    btn.classList.add('drag');
  };

  const handlePointerMove = (i: number, e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.index !== i || e.pointerId !== drag.pointerId) return;
    const stage = stageRef.current;
    const btn = navBtnRefs.current[i];
    if (!stage || !btn) return;

    const stageRect = stage.getBoundingClientRect();
    const px = e.clientX - stageRect.left;
    const py = e.clientY - stageRect.top;
    const { W, H } = metricsRef.current;
    const ph = physicsRef.current[i];

    ph.x = Math.max(4, Math.min(W - btn.offsetWidth - 4, px - drag.dx));
    ph.y = Math.max(4, Math.min(H - btn.offsetHeight - 4, py - drag.dy));
    ph.vx = 0;
    ph.vy = 0;

    ghostRef.current?.classList.toggle('near', isNearSlot(i, ph.x, ph.y));
    btn.style.transform = `translate(${ph.x}px, ${ph.y}px)`;
  };

  const handlePointerUp = (i: number, e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.index !== i || e.pointerId !== drag.pointerId) return;
    const ph = physicsRef.current[i];
    const ok = isNearSlot(i, ph.x, ph.y);
    const moved = Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 8;
    const btn = navBtnRefs.current[i];
    try {
      if (btn?.hasPointerCapture(e.pointerId)) {
        btn.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Safe fallback
    }
    endDrag();
    if (ok) {
      commitPlace(i);
    } else if (moved) {
      shakeBlock(i);
    }
  };

  const handleClick = (i: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const ph = physicsRef.current[i];
    if (performance.now() - ph.placedAt < 500) return;
    if (sections[i].done) {
      onOpenSection(i);
    } else if (e.detail === 0) {
      // Keyboard activation (Enter / Space)
      if (i === nextIndex) commitPlace(i);
      else shakeBlock(i);
    }
  };

  const nextGeom = nextIndex < navGeoms.length ? navGeoms[nextIndex] : null;

  return (
    <section className="hero" id="hero" ref={trackRef}>
      <div className="stage scene" id="stage" ref={stageRef}>
        <div className="stars" />

        <div className="title" ref={titleRef}>
          <h1>SCRATCH PLANET</h1>
          <p>Информатика пәнін оқытуда Scratch бағдарламасын қолдану</p>
        </div>

        <div className="orbit" ref={orbitRef} />

        <div
          className="globe"
          ref={globeRef}
          role="img"
          aria-label="Айналып тұрған планета"
          style={{
            filter: `brightness(${1 + nextIndex * 0.018}) saturate(${1 + nextIndex * 0.04})`,
          }}
        >
          <canvas ref={globeCanvasRef} />
        </div>

        <div className="shade" ref={shadeRef} />

        <img
          ref={catRef}
          className="cat"
          src={SP_ASSETS.cat}
          alt="Планетадағы Scratch мысығы"
        />

        {heroGeoms.map((b, i) => (
          <div
            key={b.text}
            ref={(el) => {
              heroBlockRefs.current[i] = el;
            }}
            className={`block ${b.className ?? ''}`}
            style={
              {
                '--x': `${b.startX}%`,
                '--y': `${b.startY}%`,
                '--s': b.geom.width * b.scale,
                '--r': `${b.rotate}deg`,
                '--d': b.depth,
                '--t': `${6 + (i % 4)}s`,
                '--dl': `-${i}s`,
              } as CSSProperties
            }
          >
            <svg viewBox={b.geom.viewBox} role="img" aria-label={b.geom.label}>
              <path d={b.geom.path} fill={b.geom.fill} transform="translate(0 7)" />
              <path d={b.geom.path} fill="#0004" transform="translate(0 7)" />
              <path d={b.geom.path} fill={b.geom.fill} />
              <path d={b.geom.path} fill="url(#gloss)" stroke="#fff9" strokeWidth="1.5" />
              <text x={b.geom.textX} y={b.geom.textY}>
                {b.geom.label}
              </text>
            </svg>
          </div>
        ))}

        <button
          type="button"
          className="cue"
          ref={cueRef}
          onClick={handleJumpToPlanet}
        >
          <span>Төмен қарай айналдырыңыз</span>
          <ChevronDown size={16} className="cue-arrow" aria-hidden="true" />
        </button>

        <div className="pulse" ref={pulseRef} />

        <div
          className="ghost"
          ref={ghostRef}
          aria-hidden="true"
          hidden={nextIndex >= sections.length}
        >
          {nextGeom && (
            <svg viewBox={nextGeom.viewBox}>
              <path d={nextGeom.path} fill="none" />
            </svg>
          )}
        </div>

        {sections.map((sec, i) => {
          const g = navGeoms[i];
          const isNext = i === nextIndex;
          const isLocked = i > nextIndex;
          const cls = `nav${isNext ? ' next' : ''}${sec.done ? ' done' : ''}${isLocked ? ' locked' : ''}`;
          return (
            <button
              key={sec.id}
              ref={(el) => {
                navBtnRefs.current[i] = el;
              }}
              type="button"
              className={cls}
              data-section={sec.id}
              aria-label={sec.title}
              aria-disabled={isLocked}
              style={{ visibility: 'hidden' }}
              onPointerDown={(e) => handlePointerDown(i, e)}
              onPointerMove={(e) => handlePointerMove(i, e)}
              onPointerUp={(e) => handlePointerUp(i, e)}
              onPointerCancel={endDrag}
              onLostPointerCapture={endDrag}
              onClick={(e) => handleClick(i, e)}
            >
              <svg viewBox={g.viewBox} role="img" aria-label={g.label}>
                <path d={g.path} fill={g.fill} transform="translate(0 7)" />
                <path d={g.path} fill="#0004" transform="translate(0 7)" />
                <path d={g.path} fill={g.fill} />
                <path d={g.path} fill="url(#gloss)" stroke="#fff9" strokeWidth="1.5" />
                <text x={g.textX} y={g.textY}>
                  {g.label}
                </text>
              </svg>
            </button>
          );
        })}

        <div className="hud" ref={hudRef} style={{ opacity: 0, visibility: 'hidden' }}>
          <p>
            {nextIndex === sections.length
              ? 'Барлық әлемдер ашылуға дайын! Блокты басыңыз.'
              : 'Блокты таңдап, ғарышқа орналастыр!'}
          </p>
          <b aria-live="polite">Зерттеу саяхаты: {nextIndex} / 7</b>
          <button type="button" hidden={nextIndex === 0} onClick={handleReset}>
            Қайта бастау
          </button>
        </div>

        <button
          type="button"
          className="motion-toggle"
          onClick={onToggleMotion}
          aria-pressed={motionEnabled}
          title={motionEnabled ? 'Анимацияны бәсеңдету' : 'Анимацияны қосу'}
        >
          {motionEnabled ? <Sparkles size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
          <span>{motionEnabled ? 'Анимация' : 'Тыныш'}</span>
        </button>
      </div>
    </section>
  );
}
