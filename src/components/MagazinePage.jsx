import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import '../Magazine.css';
import '../handdrawn.css';
import { getMagazine } from '../data.js';
import { navigateTo } from '../nav.js';

const MagazineMapModal = lazy(() => import('./MagazineMapModal.jsx'));

export default function MagazinePage({ topic = 'forts', monumentId }) {
  const magazine = getMagazine(topic);
  const entries = magazine.entries;

  // Find initial index from monumentId or default to 0
  const findInitialIndex = () => {
    if (!monumentId) return 0;
    const idx = entries.findIndex(e => e.id === monumentId || e.slug === monumentId);
    return idx >= 0 ? idx : 0;
  };

  const [currentIndex, setCurrentIndex] = useState(findInitialIndex);
  const currentIndexRef = useRef(currentIndex);

  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const [outgoingIndex, setOutgoingIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);

  const lastPropMonumentIdRef = useRef(monumentId);
  const transitionTimerRef = useRef(null);

  // Animated Follower Cursor Engine
  const cursorRef = useRef(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorDown, setCursorDown] = useState(false);
  const [cursorState, setCursorState] = useState('default'); // 'default' | 'prev' | 'next' | 'read-more' | 'progress' | 'back-home'

  useEffect(() => {
    // Only active on fine-pointer devices (desktop mouse/trackpad)
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let animId;
    const lerp = () => {
      const target = mousePos.current;
      const cur = currentPos.current;

      cur.x += (target.x - cur.x) * 0.16;
      cur.y += (target.y - cur.y) * 0.16;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
      }

      animId = requestAnimationFrame(lerp);
    };

    animId = requestAnimationFrame(lerp);

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!cursorVisible && !mapOpen) setCursorVisible(true);
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
      setCursorState('default');
    };

    const handleMouseDown = () => setCursorDown(true);
    const handleMouseUp = () => setCursorDown(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorVisible, mapOpen]);

  // Clean up the pending transition timer on unmount
  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const currentEntry = entries[currentIndex] || entries[0];
  const outgoingEntry = outgoingIndex !== null ? entries[outgoingIndex] : null;

  // Wet-paint dry-in transition:
  // - The outgoing painting softens and dissolves underneath
  // - The incoming painting arrives washed and out of focus, then dries sharp
  // - Interruptible: a new navigation simply replaces the pending settle timer
  const goTo = useCallback((targetIndex) => {
    const cur = currentIndexRef.current;
    if (targetIndex < 0 || targetIndex >= entries.length) return;
    if (targetIndex === cur) return;

    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }

    const previousIndex = cur;
    const targetEntry = entries[targetIndex];
    currentIndexRef.current = targetIndex;
    lastPropMonumentIdRef.current = targetEntry.slug || targetEntry.id;

    // Sync browser URL cleanly without page reload
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `/${topic}/${targetEntry.slug}`);
    }

    setOutgoingIndex(previousIndex);
    setCurrentIndex(targetIndex);
    setIsTransitioning(true);

    transitionTimerRef.current = setTimeout(() => {
      setIsTransitioning(false);
      setOutgoingIndex(null);
      transitionTimerRef.current = null;
    }, 720);
  }, [entries, topic]);

  // Sync index if monumentId prop changes externally from parent
  useEffect(() => {
    if (monumentId && monumentId !== lastPropMonumentIdRef.current) {
      lastPropMonumentIdRef.current = monumentId;
      const idx = entries.findIndex(e => e.id === monumentId || e.slug === monumentId);
      if (idx >= 0 && idx !== currentIndexRef.current) {
        goTo(idx);
      }
    }
  }, [monumentId, entries, goTo]);

  const goNext = useCallback(() => {
    const cur = currentIndexRef.current;
    if (cur < entries.length - 1) {
      goTo(cur + 1, 1);
    }
  }, [entries.length, goTo]);

  const goPrev = useCallback(() => {
    const cur = currentIndexRef.current;
    if (cur > 0) {
      goTo(cur - 1, -1);
    }
  }, [goTo]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]);

  // Damped horizontal wheel scroll
  useEffect(() => {
    let wheelAccum = 0;
    let wheelTimeout;

    const handleWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        wheelAccum += e.deltaX;
        clearTimeout(wheelTimeout);
        wheelTimeout = setTimeout(() => {
          if (wheelAccum > 45) {
            goNext();
            wheelAccum = 0;
          } else if (wheelAccum < -45) {
            goPrev();
            wheelAccum = 0;
          }
        }, 60);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      clearTimeout(wheelTimeout);
    };
  }, [goNext, goPrev]);

  // Fetch the plate on screen and the next one only. The visible <img> loads
  // the current painting; this warms the following plate so a swipe does not
  // start a new download of the whole archive.
  const nextArtworkUrl = entries[currentIndex + 1]?.artwork;
  useEffect(() => {
    if (!nextArtworkUrl) return undefined;
    const img = new Image();
    img.decoding = 'async';
    img.fetchPriority = 'low';
    img.src = nextArtworkUrl;
  }, [nextArtworkUrl]);

  // Update document title for active monument
  useEffect(() => {
    if (typeof document !== 'undefined' && currentEntry) {
      const magTitle = magazine?.title || 'Monographs of India';
      const topicTitle =
        topic === 'forts'
          ? 'Forts of India'
          : topic === 'palaces'
          ? 'Palaces of India'
          : topic === 'tombs' || topic === 'mausoleums'
          ? 'Tombs & Mausoleums of India'
          : magTitle;
      document.title = `${currentEntry.name} · ${topicTitle} | SuperTrips`;
    }
  }, [currentEntry, magazine, topic]);

  const themeClass = `magazine-theme-${currentEntry.theme || 'warm-stone'}`;

  return (
    <article className={`magazine-page ${themeClass}`} aria-labelledby="magazine-monument-title">
      {/* Invisible Back to Home Hit Zone (Top Strip) */}
      <div
        className="magazine-back-home-zone"
        onClick={(e) => {
          e.stopPropagation();
          navigateTo('/');
        }}
        onMouseEnter={() => setCursorState('back-home')}
        onMouseLeave={() => setCursorState('default')}
        aria-label="Back to home"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigateTo('/');
          }
        }}
      />

      {/* Full-bleed illustration stage */}
      <div className="magazine-stage" aria-hidden="true">
        {/* Outgoing Painting: softens and dissolves underneath */}
        {outgoingEntry && (
          <div key={`plate-outgoing-${outgoingEntry.id}`} className="magazine-plate magazine-plate--outgoing">
            {outgoingEntry.artwork ? (
              <img
                src={outgoingEntry.artwork}
                alt=""
                className="magazine-painting-img"
              />
            ) : (
              <div className="magazine-painting-dummy" aria-hidden="true" />
            )}
          </div>
        )}

        {/* Incoming / Active Painting: arrives wet and washed, then dries sharp */}
        <div
          key={`plate-incoming-${currentEntry.id}`}
          className={`magazine-plate magazine-plate--incoming ${
            isTransitioning ? 'magazine-plate--drying' : 'magazine-plate--settled'
          }`}
        >
          {currentEntry.artwork ? (
            <img
              src={currentEntry.artwork}
              alt={`${currentEntry.name} in ${currentEntry.location}`}
              className="magazine-painting-img"
              loading="eager"
              decoding="async"
            />
          ) : (
            <div className="magazine-painting-dummy" aria-hidden="true">
              <div className="magazine-dummy-content">
                <span className="magazine-dummy-monument">{currentEntry.name}</span>
                <span className="magazine-dummy-location">{currentEntry.location}</span>
                <span className="magazine-dummy-note">Architectural Monograph Plate • In Preparation</span>
              </div>
            </div>
          )}
        </div>

        {/* Cold-press cotton rag paper tooth ground overlay */}
        <div className="magazine-paper-tooth" />
      </div>

      {/* Editorial Content: Title, Location & 2-3 Line Description */}
      {/* Outgoing Text Block: smoothly dissolves in place without blinking */}
      {isTransitioning && outgoingEntry && (
        <section
          key={`text-outgoing-${outgoingEntry.id}`}
          className={`magazine-quadrant-text magazine-theme-${outgoingEntry.theme || 'warm-stone'} magazine-text--outgoing`}
          aria-hidden="true"
        >
          <h1 className="magazine-title">{outgoingEntry.name}</h1>
          <p className="magazine-location">{outgoingEntry.location}</p>
          <p className="magazine-paragraph">{outgoingEntry.summary}</p>
        </section>
      )}

      {/* Active / Incoming Text Block: one consistent caption plate, same place on every spread */}
      <section
        key={`text-active-${currentEntry.id}`}
        className={`magazine-quadrant-text ${
          isTransitioning ? 'magazine-text--incoming' : 'magazine-text--settled'
        }`}
      >
        <h1 id="magazine-monument-title" className="magazine-title">
          {currentEntry.name}
        </h1>

        <p className="magazine-location">
          {currentEntry.location}
        </p>

        {/* Description part: hovering prompts 'Read more' cursor and clicking opens the modal */}
        <div
          className="magazine-paragraph-link"
          onClick={() => setMapOpen(true)}
          onMouseEnter={() => setCursorState('read-more')}
          onMouseLeave={() => setCursorState('default')}
          aria-label={`Read more about ${currentEntry.name}`}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setMapOpen(true);
            }
          }}
        >
          <p className="magazine-paragraph">
            {currentEntry.summary}
          </p>
        </div>
      </section>

      {/* Center Stage Zone: always 'Read more', clicking opens the modal */}
      <div
        className="magazine-center-stage"
        onClick={() => setMapOpen(true)}
        onMouseEnter={() => setCursorState('read-more')}
        onMouseLeave={() => setCursorState('default')}
        aria-label={`Read more about ${currentEntry.name}`}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setMapOpen(true);
          }
        }}
      />

      {/* Deckle-Edge Navigation Zones (Click left or right zone to navigate) */}
      <div
        className="magazine-edge-touch magazine-edge-touch--left"
        onClick={goPrev}
        onMouseEnter={() => {
          if (currentIndex > 0) setCursorState('prev');
        }}
        onMouseLeave={() => setCursorState('default')}
        aria-label="Previous spread"
        role="button"
        tabIndex={-1}
      />
      <div
        className="magazine-edge-touch magazine-edge-touch--right"
        onClick={goNext}
        onMouseEnter={() => {
          if (currentIndex < entries.length - 1) setCursorState('next');
        }}
        onMouseLeave={() => setCursorState('default')}
        aria-label="Next spread"
        role="button"
        tabIndex={-1}
      />

      {/* Minimal Monograph Progress Bar at the Bottom */}
      <div
        className="magazine-progress-bar"
        role="progressbar"
        aria-valuenow={currentIndex + 1}
        aria-valuemin={1}
        aria-valuemax={entries.length}
        aria-label={`Spread ${currentIndex + 1} of ${entries.length}`}
        onMouseEnter={() => setCursorState('progress')}
        onMouseLeave={() => setCursorState('default')}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const ratio = Math.max(0, Math.min(1, clickX / rect.width));
          const targetIndex = Math.min(entries.length - 1, Math.floor(ratio * entries.length));
          if (targetIndex !== currentIndex) {
            goTo(targetIndex, targetIndex > currentIndex ? 1 : -1);
          }
        }}
      >
        <div
          className="magazine-progress-fill"
          style={{ width: `${((currentIndex + 1) / entries.length) * 100}%` }}
        />
      </div>

      {/* Animated Follower Cursor - hidden when modal is open */}
      {!mapOpen && (
        <div
          ref={cursorRef}
          className={`magazine-custom-cursor magazine-cursor--${cursorState} ${
            cursorVisible ? 'magazine-cursor--visible' : ''
          } ${cursorDown ? 'magazine-cursor--down' : ''}`}
          aria-hidden="true"
        >
          <div className="magazine-cursor-inner">
            {cursorState === 'prev' && (
              <svg
                className="magazine-cursor-arrow-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            )}

            {cursorState === 'next' && (
              <svg
                className="magazine-cursor-arrow-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}

            {cursorState === 'back-home' && (
              <span className="magazine-cursor-circle-text">
                Back
                <br />
                to home
              </span>
            )}

            {cursorState === 'read-more' && (
              <span className="magazine-cursor-circle-text">
                Read
                <br />
                more
              </span>
            )}

            {cursorState === 'default' && (
              <span className="magazine-cursor-dot" />
            )}
          </div>
        </div>
      )}

      {/* Centered Interactive Map Modal */}
      {mapOpen && (
        <Suspense fallback={null}>
          <MagazineMapModal
            topic={topic}
            entries={entries}
            entry={currentEntry}
            currentIndex={currentIndex}
            totalEntries={entries.length}
            onPrev={goPrev}
            onNext={goNext}
            onSelect={(idx) => {
              if (idx !== currentIndex) {
                goTo(idx, idx > currentIndex ? 1 : -1);
              }
            }}
            onClose={() => setMapOpen(false)}
          />
        </Suspense>
      )}
    </article>
  );
}
