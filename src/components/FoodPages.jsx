import { FOOD_REGIONS } from '../foodData.js';
import {
  FOOD_BY_SLUG, findOnRoutes, getChildren, getFamilies, getParent, getSiblings, resolveSlugs,
} from '../foodGraph.js';
import { FoodIllustration } from './JourneyFood.jsx';
import { EgoGraph, RegionGraph } from './FoodMap.jsx';
import { navigateTo } from '../nav.js';
import '../Food.css';

function FoodLink({ href, className, children }) {
  return (
    <a href={href} className={className} onClick={event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigateTo(href);
    }}>{children}</a>
  );
}

const foodHref = slug => `/eat/${slug}`;
const regionLabel = id => FOOD_REGIONS.find(region => region.id === id)?.label || id;
const firstSentence = text => `${text.split('. ')[0].replace(/\.$/, '')}.`;

function DishRow({ node }) {
  const children = getChildren(node.slug);
  return (
    <li className="food-dish-row">
      <FoodLink href={foodHref(node.slug)} className="food-dish-thumb">
        <FoodIllustration illustration={node.illustration} label={`${node.name}, drawn`} />
      </FoodLink>
      <div>
        <h4><FoodLink href={foodHref(node.slug)}>{node.name}</FoodLink></h4>
        <p>{firstSentence(node.blurb)}</p>
        {children.length > 0 && (
          <p className="food-dish-variants">
            Kinds: {children.map((child, i) => (
              <span key={child.slug}>{i > 0 && ', '}<FoodLink href={foodHref(child.slug)}>{child.name}</FoodLink></span>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

export function FoodHome() {
  return (
    <main>
      <div className="app-page-title">
        <p className="app-eyebrow">On the 16 routes</p>
        <h1>Food</h1>
        <p>Indian food arranged the way it is eaten: families first, then the kinds inside them, and the things served alongside.</p>
      </div>

      <figure className="food-map-figure">
        <RegionGraph />
        <figcaption>Every dish on one map, grouped by family inside its region. Lines join foods served together and relatives across regions; variants open on the dish page.</figcaption>
      </figure>

      {FOOD_REGIONS.map(region => (
        <section key={region.id} className="food-region" aria-labelledby={`food-region-${region.id}`}>
          <h2 id={`food-region-${region.id}`}>{region.label}</h2>
          {getFamilies(region.id).map(family => (
            <div key={family.id} className="food-family">
              <h3>{family.label}</h3>
              <ul className="food-dish-list">
                {family.nodes.filter(node => node.kind === 'dish').map(node => <DishRow key={node.slug} node={node} />)}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}

function LinkList({ title, nodes }) {
  if (!nodes.length) return null;
  return (
    <section className="food-links" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {nodes.map(item => (
          <li key={item.slug}>
            <FoodLink href={foodHref(item.slug)}>{item.name}</FoodLink>
            <span>{firstSentence(item.blurb)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FoodItem({ slug }) {
  const node = FOOD_BY_SLUG[slug];
  if (!node) return null;
  const parent = getParent(node);
  const children = getChildren(node.slug);
  const siblings = getSiblings(node);
  const onRoutes = findOnRoutes(node);

  return (
    <main className="food-item">
      <nav className="food-crumb" aria-label="Breadcrumb">
        <FoodLink href="/eat">Food</FoodLink>
        <span aria-hidden="true">/</span><span>{regionLabel(node.region)}</span>
        <span aria-hidden="true">/</span><span>{node.familyLabel}</span>
        <span aria-hidden="true">/</span><span aria-current="page">{node.name}</span>
      </nav>

      <header className="food-item-head">
        <div className="food-item-art">
          <FoodIllustration illustration={node.illustration} label={`${node.name}, drawn`} />
        </div>
        <div>
          <h1>{node.name}</h1>
          {node.aliases?.length > 0 && <p className="food-aliases">Also called {node.aliases.join(', ')}.</p>}
          <p className="food-blurb">{node.blurb}</p>
          <dl className="food-facts">
            <div><dt>Made of</dt><dd>{node.base}</dd></div>
            <div><dt>Served</dt><dd>{node.served}</dd></div>
            <div><dt>Eaten</dt><dd>{node.eaten}</dd></div>
            {parent && <div><dt>A kind of</dt><dd><FoodLink href={foodHref(parent.slug)}>{parent.name}</FoodLink></dd></div>}
          </dl>
        </div>
      </header>

      <figure className="food-map-figure">
        <EgoGraph node={node} />
        <figcaption>How {node.name} sits among its family, its variants, and the foods around it.</figcaption>
      </figure>

      <LinkList title={`Kinds of ${node.name}`} nodes={children} />
      <LinkList title="Siblings — same family" nodes={siblings} />
      <LinkList title="Goes with" nodes={resolveSlugs(node.pairsWith)} />
      <LinkList title="Related elsewhere" nodes={resolveSlugs(node.related)} />

      {onRoutes.length > 0 && (
        <section className="food-links" aria-label="On the routes">
          <h2>On the routes</h2>
          <p className="food-routes-intro">Recorded in the city notes for these stops:</p>
          <ul>
            {onRoutes.map(stop => (
              <li key={stop.code}>
                <FoodLink href={`/cities/${stop.code}`}>{stop.city}</FoodLink>
                <span>“{stop.note}”{stop.trips.length > 0 && <> — {stop.trips.map((trip, i) => <span key={trip.href}>{i > 0 && ', '}<FoodLink href={trip.href}>{trip.name}</FoodLink></span>)}</>}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
