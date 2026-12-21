import { useMemo, useRef, useState } from 'react';
import { FOOD_REGIONS } from '../foodData.js';
import {
  buildFoodEdges, getChildren, getFamilies, getParent, getSiblings, resolveSlugs,
} from '../foodGraph.js';
import { FoodIllustration } from './JourneyFood.jsx';
import { navigateTo } from '../nav.js';

const foodHref = slug => `/eat/${slug}`;
const regionLabel = id => FOOD_REGIONS.find(region => region.id === id)?.label || id;
const nodeWidth = node => Math.min(188, Math.max(94, node.name.length * 6.4 + 26));

// Chip node used on dish pages. Clicking navigates.
function GraphNode({ x, y, node, selected = false, dimmed = false, onHover }) {
  const width = nodeWidth(node);
  const height = node.kind === 'variant' ? 26 : 32;
  return (
    <a
      href={foodHref(node.slug)}
      className={`food-node${selected ? ' food-node--selected' : ''}${node.kind === 'variant' ? ' food-node--variant' : ''}`}
      opacity={dimmed ? 0.3 : 1}
      onClick={event => { event.preventDefault(); navigateTo(foodHref(node.slug)); }}
      onMouseEnter={onHover ? () => onHover(node.slug) : undefined}
      onMouseLeave={onHover ? () => onHover(null) : undefined}
      onFocus={onHover ? () => onHover(node.slug) : undefined}
      onBlur={onHover ? () => onHover(null) : undefined}
    >
      <rect x={x - width / 2} y={y - height / 2} width={width} height={height} rx={height / 2} />
      <text x={x} y={y + 4} textAnchor="middle">{node.name}</text>
    </a>
  );
}

// The whole food map: every dish in six regional columns, grouped by
// family, with serving and kinship links. Interactive layer on top of the
// static map: drag to pan, zoom buttons, link-type toggles, and hovering a
// dish lights up its neighbourhood with an illustrated preview card.
export function RegionGraph() {
  const [zoom, setZoom] = useState(1);
  const [hoverSlug, setHoverSlug] = useState(null);
  const [showPairs, setShowPairs] = useState(true);
  const [showRelated, setShowRelated] = useState(true);
  const [dragging, setDragging] = useState(false);
  const scrollRef = useRef(null);
  const dragRef = useRef(null);
  const movedRef = useRef(false);

  const { positions, bands, edges, neighbours, width, height } = useMemo(() => {
    const placed = new Map();
    const familyBands = [];
    const columnWidth = 252;
    let maxY = 0;
    FOOD_REGIONS.forEach((region, regionIndex) => {
      const x = regionIndex * columnWidth + 18;
      let y = 58;
      for (const family of getFamilies(region.id)) {
        const dishes = family.nodes.filter(node => node.kind === 'dish');
        if (!dishes.length) continue;
        const bandTop = y - 16;
        y += 20;
        for (const dish of dishes) {
          placed.set(dish.slug, { x: x + 8, y, node: dish });
          y += 25;
        }
        familyBands.push({ x, labelY: bandTop + 16, top: bandTop, bottom: y - 2, label: family.label, region: region.id });
        y += 14;
      }
      maxY = Math.max(maxY, y);
    });

    const shown = new Set(placed.keys());
    const pairMap = new Map();
    const adjacency = new Map();
    const link = (a, b) => {
      if (!adjacency.has(a)) adjacency.set(a, new Set());
      adjacency.get(a).add(b);
    };
    for (const edge of buildFoodEdges()) {
      if (edge.type === 'variant' || !shown.has(edge.from) || !shown.has(edge.to)) continue;
      const key = [edge.from, edge.to].sort().join('|');
      if (!pairMap.has(key)) pairMap.set(key, edge);
      link(edge.from, edge.to);
      link(edge.to, edge.from);
    }
    return {
      positions: placed, bands: familyBands, edges: [...pairMap.values()],
      neighbours: adjacency, width: FOOD_REGIONS.length * columnWidth + 24, height: maxY + 24,
    };
  }, []);

  const active = hoverSlug ? positions.get(hoverSlug)?.node : null;
  const activeNeighbours = active ? neighbours.get(active.slug) || new Set() : null;
  const visibleEdges = edges.filter(edge => (edge.type === 'pairs' ? showPairs : showRelated));

  const onPointerDown = event => {
    if (event.button !== 0 || !scrollRef.current) return;
    movedRef.current = false;
    dragRef.current = { x: event.clientX, y: event.clientY, left: scrollRef.current.scrollLeft, top: scrollRef.current.scrollTop };
    setDragging(true);
    scrollRef.current.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = event => {
    if (!dragRef.current || !scrollRef.current) return;
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) movedRef.current = true;
    scrollRef.current.scrollLeft = dragRef.current.left - dx;
    scrollRef.current.scrollTop = dragRef.current.top - dy;
  };
  const endDrag = () => {
    dragRef.current = null;
    setDragging(false);
    setTimeout(() => { movedRef.current = false; }, 60);
  };
  const openNode = (event, slug) => {
    event.preventDefault();
    if (movedRef.current) return;
    navigateTo(foodHref(slug));
  };
  const setZoomClamped = next => setZoom(Math.min(3, Math.max(1, Math.round(next * 100) / 100)));

  return (
    <div className="food-map-wrap">
      <div className="food-map-toolbar">
        <div className="food-map-zoom" aria-label="Map zoom">
          <button type="button" onClick={() => setZoomClamped(zoom - 0.25)} disabled={zoom <= 1} aria-label="Zoom out">−</button>
          <span>{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => setZoomClamped(zoom + 0.25)} disabled={zoom >= 3} aria-label="Zoom in">+</button>
          <button type="button" onClick={() => { setZoom(1); scrollRef.current?.scrollTo({ left: 0, top: 0 }); }}>Reset view</button>
        </div>
        <label><input type="checkbox" checked={showPairs} onChange={event => setShowPairs(event.target.checked)} /> Served with</label>
        <label><input type="checkbox" checked={showRelated} onChange={event => setShowRelated(event.target.checked)} /> Related</label>
        <span className="food-map-hint">Drag to pan · hover a dish to light up its links · click to open it</span>
      </div>

      <div
        ref={scrollRef}
        className={`food-graph-scroll food-map-scroll${dragging ? ' is-dragging' : ''}`}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}
      >
        <svg className="food-graph food-map-svg" style={{ width: `${zoom * 100}%` }} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Map of Indian food families by region, with links between dishes that are served together or related">
          {bands.map(band => (
            <rect key={`band-${band.region}-${band.label}`} className="food-graph-band" x={band.x - 8} y={band.top} width="240" height={band.bottom - band.top} rx="6" />
          ))}
          {FOOD_REGIONS.map((region, i) => (
            <text key={region.id} className="food-graph-region" x={i * 252 + 18} y="30">{region.label}</text>
          ))}
          {visibleEdges.map(edge => {
            const a = positions.get(edge.from);
            const b = positions.get(edge.to);
            const lit = !active || edge.from === active.slug || edge.to === active.slug;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2 - Math.min(46, Math.abs(b.x - a.x) / 4 + 8);
            return <path key={`${edge.from}-${edge.to}`} className={`food-graph-edge food-graph-edge--${edge.type}`} opacity={lit ? undefined : 0.12} d={`M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`} />;
          })}
          {bands.map(band => (
            <text key={`${band.region}-${band.label}`} className="food-graph-family" x={band.x} y={band.labelY}>{band.label}</text>
          ))}
          {[...positions.values()].map(({ x, y, node }) => {
            const degree = (neighbours.get(node.slug) || new Set()).size;
            const dim = active && node.slug !== active.slug && !activeNeighbours.has(node.slug);
            return (
              <a key={node.slug} href={foodHref(node.slug)} opacity={dim ? 0.3 : 1}
                onClick={event => openNode(event, node.slug)}
                onMouseEnter={() => setHoverSlug(node.slug)} onMouseLeave={() => setHoverSlug(null)}
                onFocus={() => setHoverSlug(node.slug)} onBlur={() => setHoverSlug(null)}>
                <circle className={`food-graph-dot${active?.slug === node.slug ? ' food-graph-dot--active' : ''}`} cx={x} cy={y - 4} r={4 + Math.min(3.5, degree * 0.32)} />
                <text className="food-graph-label" x={x + 11} y={y}>{node.name}</text>
              </a>
            );
          })}
        </svg>
      </div>

      {active && (
        <aside className="food-map-tip" aria-live="polite">
          <FoodIllustration illustration={active.illustration} label={`${active.name}, drawn`} />
          <div>
            <strong>{active.name}</strong>
            <span>{regionLabel(active.region)} · {active.familyLabel} · {activeNeighbours.size} link{activeNeighbours.size === 1 ? '' : 's'}{getChildren(active.slug).length ? ` · ${getChildren(active.slug).length} kinds` : ''}</span>
            <span className="food-map-tip-hint">Click to open its page</span>
          </div>
        </aside>
      )}
    </div>
  );
}

// Neighbourhood graph for one food: parent above, variants below, siblings
// to the left, foods it is served with and cousins to the right. Hovering a
// neighbour keeps only its line lit.
export function EgoGraph({ node }) {
  const [hoverSlug, setHoverSlug] = useState(null);
  const parent = getParent(node);
  const children = getChildren(node.slug);
  const siblings = getSiblings(node).slice(0, 8);
  const pairs = resolveSlugs(node.pairsWith).slice(0, 6);
  const related = resolveSlugs(node.related).slice(0, 6);
  const rightCount = pairs.length + related.length;
  const height = Math.max(430, Math.max(siblings.length, rightCount) * 46 + 170, children.length ? 460 : 430);
  const cx = 320;
  const cy = Math.round(height / 2) - 30;
  const placed = [];
  const place = (item, x, y, group) => placed.push({ item, x, y, group });

  if (parent) place(parent, cx, 42, 'variant');
  siblings.forEach((item, i) => place(item, 104, cy + (i - (siblings.length - 1) / 2) * 46, 'sibling'));
  pairs.forEach((item, i) => place(item, 540, cy - ((rightCount - 1) / 2) * 46 + i * 46, 'pairs'));
  related.forEach((item, i) => place(item, 540, cy - ((rightCount - 1) / 2) * 46 + (pairs.length + i) * 46, 'related'));
  children.forEach((item, i) => {
    const spread = Math.min(540, children.length * 100);
    place(item, cx - spread / 2 + (children.length === 1 ? spread / 2 : (i * spread) / (children.length - 1)), height - 52, 'variant');
  });

  return (
    <div className="food-graph-scroll">
      <svg className="food-graph food-graph--ego" viewBox={`0 0 648 ${height}`} role="img" aria-label={`Connections of ${node.name}: family, variants, foods served with it, and related dishes`}>
        {placed.map(({ item, x, y, group }) => (
          <path key={`edge-${item.slug}`} className={`food-graph-edge food-graph-edge--${group === 'sibling' ? 'related' : group}`}
            opacity={hoverSlug && hoverSlug !== item.slug ? 0.14 : undefined}
            d={`M${cx} ${cy} Q${(cx + x) / 2} ${(cy + y) / 2 - 14} ${x} ${y}`} />
        ))}
        {placed.map(({ item, x, y }) => (
          <GraphNode key={item.slug} x={x} y={y} node={item} dimmed={Boolean(hoverSlug && hoverSlug !== item.slug)} onHover={setHoverSlug} />
        ))}
        <GraphNode x={cx} y={cy} node={node} selected />
        {parent && <text className="food-graph-group" x={cx} y="18" textAnchor="middle">a kind of</text>}
        {siblings.length > 0 && <text className="food-graph-group" x="104" y="18" textAnchor="middle">siblings</text>}
        {rightCount > 0 && <text className="food-graph-group" x="540" y="18" textAnchor="middle">goes with · related</text>}
        {children.length > 0 && <text className="food-graph-group" x={cx} y={height - 80} textAnchor="middle">variants</text>}
      </svg>
    </div>
  );
}
