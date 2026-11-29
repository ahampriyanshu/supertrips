import './HomeMagazineSections.css';
import MagazineListSection from './MagazineListSection.jsx';
import {
  MAGAZINES,
  TEMPLE_CIRCUITS,
  ADDITIONAL_MONOGRAPHS,
} from '../magazineData.js';

function toCards(volSlug, entries) {
  return entries.map((entry) => ({
    key: `${volSlug}-${entry.id}`,
    href: `/${volSlug}/${entry.slug}`,
    artworkUrl: entry.artworkUrl,
    monument: entry.monument,
    location: entry.location,
  }));
}

function HomeSection({ id, title, children }) {
  const titleId = `${id}-title`;
  return (
    <section id={id} className="app-home-section" aria-labelledby={titleId}>
      <div className="app-home-section-head">
        <h2 id={titleId} className="app-home-section-title">{title}</h2>
      </div>
      {children}
    </section>
  );
}

const FIRST_SECTION_LISTS = [
  { slug: 'forts', title: 'Forts of India' },
  { slug: 'palaces', title: 'Palaces of India' },
  { slug: 'tombs', title: 'Tombs & Mausoleums' },
  { slug: 'caves', title: MAGAZINES['caves'].title },
];

export default function HomeMagazineSections() {
  return (
    <>
      <HomeSection id="forts-palaces-tombs-caves" title="Forts, Palaces, Tombs & Caves">
        {FIRST_SECTION_LISTS.map(({ slug, title }) => (
          <MagazineListSection
            key={slug}
            id={slug}
            headingLevel="h3"
            title={title}
            description={MAGAZINES[slug].description}
            viewAllHref={`/${slug}`}
            entries={toCards(slug, MAGAZINES[slug].entries)}
          />
        ))}
      </HomeSection>

      <HomeSection id="temple-tour" title="Temple Tour">
        {TEMPLE_CIRCUITS.map((circuit) => (
          <MagazineListSection
            key={circuit.id}
            id={`circuit-${circuit.id}`}
            headingLevel="h3"
            title={circuit.title}
            description={circuit.description}
            viewAllHref={`/temples/${circuit.entries[0].slug}`}
            entries={toCards('temples', circuit.entries)}
          />
        ))}
      </HomeSection>

      <HomeSection id="monographs" title="The Complete Indian Heritage Archive">
        {ADDITIONAL_MONOGRAPHS.filter((vol) => vol.slug !== 'caves').map((vol) => (
          <MagazineListSection
            key={vol.slug}
            id={vol.slug}
            headingLevel="h3"
            title={vol.title}
            description={vol.description}
            viewAllHref={`/${vol.slug}`}
            entries={toCards(vol.slug, vol.entries)}
          />
        ))}
      </HomeSection>
    </>
  );
}
