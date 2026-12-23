import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HeroPlanetScene } from './components/HeroPlanetScene';
import { IslesSection } from './components/IslesSection';
import { WorldModal } from './components/WorldModal';
import { INITIAL_SECTIONS, PROGRESS_STORAGE_KEY } from './data/sections';

function loadSavedProgress(): number {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return Math.min(INITIAL_SECTIONS.length, Math.max(0, Number(raw) || 0));
  } catch {
    return 0;
  }
}

export default function App() {
  const [nextIndex, setNextIndex] = useState<number>(() => loadSavedProgress());
  const [activeWorld, setActiveWorld] = useState<number | null>(null);
  const [showCompletion, setShowCompletion] = useState(false);
  // Default ON so laptop OS battery-saver/reduced-motion flags don't silently freeze hero transitions.
  const [motionEnabled, setMotionEnabled] = useState(true);
  const globeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const autoOpenTimerRef = useRef<number | null>(null);

  const sections = useMemo(
    () => INITIAL_SECTIONS.map((s, i) => ({ ...s, done: i < nextIndex })),
    [nextIndex],
  );

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, String(nextIndex));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [nextIndex]);

  useEffect(() => {
    return () => {
      if (autoOpenTimerRef.current !== null) {
        window.clearTimeout(autoOpenTimerRef.current);
      }
    };
  }, []);

  const clearAutoOpenTimer = useCallback(() => {
    if (autoOpenTimerRef.current !== null) {
      window.clearTimeout(autoOpenTimerRef.current);
      autoOpenTimerRef.current = null;
    }
  }, []);

  // Placing a block triggers the planet reaction, then automatically opens that world
  const handlePlaceSection = useCallback(
    (index: number) => {
      clearAutoOpenTimer();
      setNextIndex((prev) => (index === prev ? Math.min(INITIAL_SECTIONS.length, prev + 1) : prev));
      autoOpenTimerRef.current = window.setTimeout(() => {
        setShowCompletion(false);
        setActiveWorld(index);
        autoOpenTimerRef.current = null;
      }, 650);
    },
    [clearAutoOpenTimer],
  );

  const handleNextFromWorld = useCallback(
    (index: number) => {
      clearAutoOpenTimer();
      if (index >= INITIAL_SECTIONS.length - 1) {
        setActiveWorld(null);
        setShowCompletion(true);
      } else {
        setActiveWorld(null);
        setShowCompletion(false);
      }
    },
    [clearAutoOpenTimer],
  );

  const handleOpenWorld = useCallback(
    (index: number) => {
      clearAutoOpenTimer();
      setShowCompletion(false);
      setActiveWorld(index);
    },
    [clearAutoOpenTimer],
  );

  const handleResetProgress = useCallback(() => {
    clearAutoOpenTimer();
    setActiveWorld(null);
    setShowCompletion(false);
    setNextIndex(0);
  }, [clearAutoOpenTimer]);

  const getGlobeSnapshot = useCallback(() => {
    try {
      return globeCanvasRef.current?.toDataURL() ?? '';
    } catch {
      return '';
    }
  }, []);

  return (
    <div className={motionEnabled ? undefined : 'reduced-motion'}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#fff" stopOpacity="0.6" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0.05" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.18" />
          </linearGradient>
        </defs>
      </svg>

      <main>
        <HeroPlanetScene
          sections={sections}
          nextIndex={nextIndex}
          motionEnabled={motionEnabled}
          onToggleMotion={() => setMotionEnabled((v) => !v)}
          onPlaceSection={handlePlaceSection}
          onResetProgress={handleResetProgress}
          onOpenSection={handleOpenWorld}
          globeCanvasRef={globeCanvasRef}
        />
        <IslesSection />
      </main>

      <WorldModal
        sections={sections}
        activeIndex={activeWorld}
        showCompletion={showCompletion}
        motionEnabled={motionEnabled}
        onClose={() => {
          clearAutoOpenTimer();
          setActiveWorld(null);
        }}
        onNextFromWorld={handleNextFromWorld}
        onOpenWorld={handleOpenWorld}
        onCloseCompletion={() => setShowCompletion(false)}
        onRestartAll={handleResetProgress}
        getGlobeSnapshot={getGlobeSnapshot}
      />
    </div>
  );
}
