import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles, X } from 'lucide-react';
import { COSMIC_BG_URL, ISLAND_ASSETS } from '../assets/islands';
import { SP_ASSETS } from '../assets/sp';
import type { SectionData } from '../data/sections';
import {
  WORLD_CONFIGS,
  getAdjacentTopicId,
  markTopicVisited,
  type WorldId,
} from '../data/worldTopics';
import { TopicContent } from './TopicContent';
import { WorldIslandScene } from './WorldIslandScene';

const VISITED_TOPICS_KEY = 'sp-visited-topics';

function loadVisitedTopics(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(VISITED_TOPICS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

interface WorldModalProps {
  sections: SectionData[];
  activeIndex: number | null;
  showCompletion: boolean;
  motionEnabled: boolean;
  onClose: () => void;
  onNextFromWorld: (index: number) => void;
  onOpenWorld: (index: number) => void;
  onCloseCompletion: () => void;
  onRestartAll: () => void;
  getGlobeSnapshot: () => string;
}

export function WorldModal({
  sections,
  activeIndex,
  showCompletion,
  motionEnabled,
  onClose,
  onNextFromWorld,
  onOpenWorld,
  onCloseCompletion,
  onRestartAll,
  getGlobeSnapshot,
}: WorldModalProps) {
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const spaceActionRef = useRef<(() => void) | null>(null);
  const [globeShot, setGlobeShot] = useState('');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [visitedByWorld, setVisitedByWorld] = useState<Record<string, string[]>>(() =>
    loadVisitedTopics(),
  );
  const [zoomedImg, setZoomedImg] = useState<{ src: string; caption: string } | null>(null);

  const isWorldOpen = activeIndex !== null && Boolean(sections[activeIndex]?.done);
  const isVisible = isWorldOpen || showCompletion;
  const section = isWorldOpen && activeIndex !== null ? sections[activeIndex] : null;
  const worldId = (section?.id as WorldId | undefined) ?? null;
  const worldTheme = worldId ? WORLD_CONFIGS[worldId] : null;

  const activeTopic = useMemo(() => {
    if (!worldTheme || !activeTopicId) return null;
    return worldTheme.topics.find((t) => t.id === activeTopicId) ?? null;
  }, [worldTheme, activeTopicId]);

  const activeTopicIdx = useMemo(() => {
    if (!worldTheme || !activeTopicId) return -1;
    return worldTheme.topics.findIndex((t) => t.id === activeTopicId);
  }, [worldTheme, activeTopicId]);

  // Reset selected topic ONLY when switching to a different world or leaving the world
  useEffect(() => {
    setActiveTopicId(null);
    setZoomedImg(null);
  }, [worldId, showCompletion]);

  // Lock page scroll and signal hero canvas to rest while world or completion overlay is open
  useEffect(() => {
    if (isVisible) {
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.dataset.worldOpen = 'true';
      if ((worldId === 'conclusion' || showCompletion) && !globeShot) {
        setGlobeShot(getGlobeSnapshot());
      }
    } else {
      document.documentElement.style.overflow = '';
      delete document.documentElement.dataset.worldOpen;
      setZoomedImg(null);
    }
    return () => {
      document.documentElement.style.overflow = '';
      delete document.documentElement.dataset.worldOpen;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible, showCompletion, worldId]);

  // Scroll detail panel back to top when switching topics inside the crystal-glass panel
  useEffect(() => {
    if (activeTopicId && scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeTopicId]);

  // Persist visited topics
  useEffect(() => {
    try {
      localStorage.setItem(VISITED_TOPICS_KEY, JSON.stringify(visitedByWorld));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [visitedByWorld]);

  const handleSelectTopic = useCallback(
    (topicId: string) => {
      if (!worldId) return;
      setActiveTopicId(topicId);
      setVisitedByWorld((prev) => markTopicVisited(prev, worldId, topicId));
    },
    [worldId],
  );

  const handleCloseTopicPanel = useCallback(() => {
    setActiveTopicId(null);
    setZoomedImg(null);
  }, []);

  const handleStepTopic = useCallback(
    (dir: 1 | -1) => {
      if (!worldId || !activeTopicId) return;
      const nextId = getAdjacentTopicId(worldId, activeTopicId, dir);
      if (nextId) handleSelectTopic(nextId);
    },
    [worldId, activeTopicId, handleSelectTopic],
  );

  const handleBindSpace = useCallback((fn: (() => void) | null) => {
    spaceActionRef.current = fn;
  }, []);

  const handleRestartAll = useCallback(() => {
    setVisitedByWorld({});
    setActiveTopicId(null);
    setZoomedImg(null);
    try {
      localStorage.removeItem(VISITED_TOPICS_KEY);
    } catch {
      // Ignore storage errors
    }
    onRestartAll();
  }, [onRestartAll]);

  // Keyboard navigation: Escape unwinds Lightbox -> Topic Panel -> World Overlay
  useEffect(() => {
    if (!isVisible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedImg) {
          setZoomedImg(null);
        } else if (activeTopicId) {
          handleCloseTopicPanel();
        } else if (showCompletion) {
          onCloseCompletion();
        } else {
          onClose();
        }
      } else if (e.code === 'Space' && spaceActionRef.current && !zoomedImg) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
        e.preventDefault();
        if (!e.repeat) spaceActionRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isVisible, zoomedImg, activeTopicId, showCompletion, handleCloseTopicPanel, onClose, onCloseCompletion]);

  if (!isVisible) return null;

  return (
    <div
      className="sp-world-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby={showCompletion ? 'sp-complete-title' : 'sp-world-title'}
      data-active-world={worldId ?? (showCompletion ? 'completion' : '')}
      data-active-topic={activeTopicId ?? ''}
      style={
        {
          '--tone': section?.color ?? 'var(--cyan)',
        } as CSSProperties
      }
    >
      {showCompletion ? (
        <>
          <div
            className="sp-world-bg"
            style={{ backgroundImage: `url(${COSMIC_BG_URL})` }}
            aria-hidden="true"
          />
          <div className="sp-world-bg-tint" aria-hidden="true" />
          <div className="sp-complete-shell">
            <div className="sp-complete-card">
              <div className="sp-complete-visual">
                <img className="sp-complete-island" src={ISLAND_ASSETS.finish} alt="Мәре аралы" />
                {globeShot && <img className="sp-complete-globe" src={globeShot} alt="Ғаламшар" />}
                <img className="sp-complete-cat" src={SP_ASSETS.cat} alt="Scratch мысығы" />
              </div>

              <div className="sp-complete-kicker">
                <Sparkles size={15} aria-hidden="true" />
                <span>7 / 7 әлем аяқталды</span>
              </div>
              <h2 id="sp-complete-title">Барлық әлемдер сәтті зерттелді!</h2>
              <p className="sp-complete-sub">
                «Информатика пәнін оқытуда Scratch бағдарламасын қолдану» атты зерттеу саяхаты толық
                аяқталды. Кез келген бөлімді қайта ашуға немесе саяхатты басынан бастауға болады.
              </p>

              <div className="sp-complete-grid">
                {sections.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    className="sp-complete-tile"
                    style={{ '--tile-c': sec.color } as CSSProperties}
                    onClick={() => onOpenWorld(idx)}
                  >
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>
                      {idx + 1}. {sec.title}
                    </span>
                  </button>
                ))}
              </div>

              <div className="sp-complete-actions">
                <button type="button" className="sp-btn-primary" onClick={onCloseCompletion}>
                  Ғаламшарға оралу
                </button>
                <button type="button" className="sp-btn-secondary" onClick={handleRestartAll}>
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>Қайта бастау</span>
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        section &&
        worldId &&
        worldTheme &&
        activeIndex !== null && (
          <>
            {/* Always-mounted 3D-inspired floating island & orbiting topic crystals */}
            <WorldIslandScene
              section={section}
              worldIndex={activeIndex}
              totalWorlds={sections.length}
              theme={worldTheme}
              activeTopicId={activeTopicId}
              visitedTopicIds={visitedByWorld[worldId] ?? []}
              motionEnabled={motionEnabled}
              globeShot={globeShot}
              onSelectTopic={handleSelectTopic}
              onBackToPlanet={onClose}
              onNextWorld={() => onNextFromWorld(activeIndex)}
            />

            {/* Translucent Crystal-Glass Topic Information Panel overlay (does NOT reset island) */}
            {activeTopic && (
              <div
                className="sp3d-panel-backdrop"
                onClick={handleCloseTopicPanel}
                aria-hidden="false"
              >
                <article
                  className="sp3d-glass-panel"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="sp-topic-heading"
                  style={
                    {
                      '--panel-accent': worldTheme.accent,
                      '--panel-glow': worldTheme.glowSecondary,
                    } as CSSProperties
                  }
                  onClick={(e) => e.stopPropagation()}
                >
                  <header className="sp3d-panel-header">
                    <div className="sp3d-panel-titles">
                      <div className="sp3d-panel-kicker">
                        <span>{worldTheme.chapterLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {activeTopicIdx + 1} / {worldTheme.topics.length}
                        </span>
                      </div>
                      <h3 id="sp-topic-heading">{activeTopic.title}</h3>
                    </div>

                    <button
                      type="button"
                      className="sp3d-panel-close"
                      onClick={handleCloseTopicPanel}
                      aria-label="Тақырып терезесін жабу"
                    >
                      <X size={20} aria-hidden="true" />
                    </button>
                  </header>

                  <div className="sp3d-panel-scroll" ref={scrollBodyRef}>
                    <TopicContent
                      worldId={worldId}
                      topicId={activeTopic.id}
                      motionEnabled={motionEnabled}
                      globeShot={globeShot}
                      onZoomImage={setZoomedImg}
                      onBindSpace={handleBindSpace}
                    />
                  </div>

                  <footer className="sp3d-panel-footer">
                    <button
                      type="button"
                      className="sp3d-panel-nav-btn"
                      onClick={() => handleStepTopic(-1)}
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      <span>Алдыңғы тақырып</span>
                    </button>

                    <button
                      type="button"
                      className="sp3d-panel-done-btn"
                      onClick={handleCloseTopicPanel}
                    >
                      Аралға оралу
                    </button>

                    <button
                      type="button"
                      className="sp3d-panel-nav-btn"
                      onClick={() => handleStepTopic(1)}
                    >
                      <span>Келесі тақырып</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </footer>
                </article>
              </div>
            )}
          </>
        )
      )}

      {/* Lightbox for full-size PDF screenshot & infographic inspection */}
      {zoomedImg && (
        <div
          className="sp-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImg.caption}
          onClick={() => setZoomedImg(null)}
        >
          <div className="sp-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sp-lightbox-close"
              onClick={() => setZoomedImg(null)}
              aria-label="Үлкейтілген суретті жабу"
            >
              <X size={20} />
            </button>
            <img src={zoomedImg.src} alt={zoomedImg.caption} />
            <p>{zoomedImg.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
