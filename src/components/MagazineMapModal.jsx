import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import MapTileLayer from './MapTileLayer.jsx';
import { getMagazine, MAGAZINES, ADDITIONAL_MONOGRAPHS } from '../magazineData.js';
import { POP_CULTURE } from '../popCulture.js';
import { navigateTo } from '../nav.js';

const CANONICAL_SERIES = ['forts', 'palaces', 'tombs', 'temples'];

function buildAllPoints() {
  const series = [
    ...CANONICAL_SERIES.map((slug) => ({ slug, entries: MAGAZINES[slug]?.entries || [] })),
    ...ADDITIONAL_MONOGRAPHS.map((vol) => ({ slug: vol.slug, entries: vol.entries || [] })),
  ];
  const points = [];
  series.forEach(({ slug, entries }) => {
    entries.forEach((item) => {
      if (item.lat && item.lng) points.push({ seriesSlug: slug, item });
    });
  });
  return points;
}

function AtlasFocus({ entry }) {
  const map = useMap();

  useEffect(() => {
    if (!entry?.lat || !entry?.lng) return;
    const fit = () => {
      map.invalidateSize({ pan: false });
      map.setView([entry.lat, entry.lng], 6.5, { animate: false });
    };
    const container = map.getContainer();
    const observer = new ResizeObserver(fit);
    observer.observe(container);
    fit();
    return () => observer.disconnect();
  }, [entry, map]);

  return null;
}

export default function MagazineMapModal({
  topic = 'forts',
  entries = [],
  entry,
  currentIndex = 0,
  totalEntries = 0,
  onPrev,
  onNext,
  onSelect,
  onClose,
}) {
  const currentFort = entry || entries[currentIndex] || {};
  const mag = getMagazine(topic);
  const topicTitle =
    topic === 'forts'
      ? 'Forts of India'
      : topic === 'palaces'
      ? 'Palaces of India'
      : topic === 'tombs' || topic === 'mausoleums'
      ? 'Tombs & Mausoleums of India'
      : mag?.title || 'Monographs of India';

  const wikiHref =
    currentFort.wikipediaUrl ||
    `https://en.wikipedia.org/wiki/${encodeURIComponent((currentFort.monument || '').replace(/ /g, '_'))}`;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onPrev();
      } else if (e.key === 'ArrowRight' && currentIndex < totalEntries - 1) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext, currentIndex, totalEntries]);

  const dotIcon = useMemo(
    () =>
      L.divIcon({
        className: 'magazine-atlas-marker',
        html: '<span class="magazine-atlas-dot"></span>',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      }),
    []
  );

  const activeIcon = useMemo(
    () =>
      L.divIcon({
        className: 'magazine-atlas-marker magazine-atlas-marker--active',
        html: '<span class="magazine-atlas-dot magazine-atlas-dot--active"></span>',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      }),
    []
  );

  const allPoints = useMemo(() => buildAllPoints(), []);
  const currentIds = useMemo(
    () => new Set(entries.map((item) => item.id || item.slug)),
    [entries]
  );

  return (
    <div
      className="magazine-map-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`${topicTitle} Map`}
    >
      <div className="magazine-map-dialog">
        <div className="magazine-map-body">
          <MapContainer
            center={currentFort.lat && currentFort.lng ? [currentFort.lat, currentFort.lng] : [22.8, 79.2]}
            zoom={6.5}
            minZoom={3}
            maxZoom={12}
            zoomSnap={0.25}
            zoomDelta={0.5}
            scrollWheelZoom={true}
            className="magazine-map-leaflet-container"
          >
            <MapTileLayer />
            <AtlasFocus entry={currentFort} />

            {allPoints.map(({ seriesSlug, item }) => {
              const isCurrentEntry =
                (item.id || item.slug) === (currentFort.id || currentFort.slug);
              const inCurrentSeries = currentIds.has(item.id || item.slug);
              const seriesIndex = inCurrentSeries
                ? entries.findIndex((e) => (e.id || e.slug) === (item.id || item.slug))
                : -1;

              return (
                <Marker
                  key={`${seriesSlug}-${item.id || item.slug}`}
                  position={[item.lat, item.lng]}
                  icon={isCurrentEntry ? activeIcon : dotIcon}
                  zIndexOffset={isCurrentEntry ? 1000 : 1}
                  eventHandlers={{
                    click: () => {
                      if (inCurrentSeries && seriesIndex >= 0) {
                        if (onSelect && seriesIndex !== currentIndex) onSelect(seriesIndex);
                      } else {
                        onClose();
                        navigateTo(`/${seriesSlug}/${item.slug}`);
                      }
                    },
                  }}
                >
                  <Tooltip
                    direction="top"
                    offset={[0, -10]}
                    opacity={0.96}
                    className="magazine-map-tooltip"
                  >
                    <div className="magazine-map-tooltip-inner">
                      <div className="magazine-map-tooltip-text">
                        <strong>{item.monument}</strong>
                        <small>{item.location}</small>
                      </div>
                    </div>
                  </Tooltip>
                </Marker>
              );
            })}
          </MapContainer>
        </div>

        <aside className="magazine-map-side">
          <button
            className="magazine-map-close-btn"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <h2 className="magazine-map-side-title">{currentFort.monument}</h2>
          <p className="magazine-map-side-location">{currentFort.location}</p>
          <p className="magazine-map-side-desc">{currentFort.paragraph}</p>

          {(POP_CULTURE[currentFort.slug] || []).length > 0 && (
            <div className="magazine-map-popculture">
              <h3 className="magazine-map-popculture-title">In Popular Culture</h3>
              <ul className="magazine-map-popculture-list">
                {POP_CULTURE[currentFort.slug].map((ref) => (
                  <li key={ref}>{ref}</li>
                ))}
              </ul>
            </div>
          )}

          <a
            className="magazine-map-wiki-link"
            href={wikiHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read on Wikipedia
          </a>

          <div className="magazine-map-side-footer">
            <button
              className="magazine-map-nav-btn"
              onClick={onPrev}
              disabled={currentIndex === 0}
              aria-label="Previous monument"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="magazine-map-side-count">
              {currentIndex + 1} of {totalEntries}
            </span>
            <button
              className="magazine-map-nav-btn"
              onClick={onNext}
              disabled={currentIndex === totalEntries - 1}
              aria-label="Next monument"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
