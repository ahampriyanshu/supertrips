import './MagazineListSection.css';
import { navigateTo } from '../nav.js';

function ListLink({ href, className, children, ...props }) {
  return (
    <a
      {...props}
      href={href}
      className={className}
      onClick={(e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }
        e.preventDefault();
        navigateTo(href);
      }}
    >
      {children}
    </a>
  );
}

const HOME_ROW_LIMIT = 8;

export default function MagazineListSection({ id, title, description, viewAllHref, entries, headingLevel = 'h2' }) {
  const HeadingTag = headingLevel;
  const titleId = `${id}-section-title`;
  const shown = entries.slice(0, HOME_ROW_LIMIT);
  const viewAllLabel = entries.length > shown.length ? `View all ${entries.length}` : 'View All';
  return (
    <section id={id} className="app-maglist-section" aria-labelledby={titleId}>
      <div className="app-maglist-heading">
        <div className="app-maglist-heading-main">
          <HeadingTag id={titleId} className="app-maglist-title">{title}</HeadingTag>
          {description && <p className="app-maglist-desc">{description}</p>}
        </div>
        <ListLink href={viewAllHref} className="app-maglist-view-all">
          {viewAllLabel}
        </ListLink>
      </div>

      <div className="app-maglist-row-wrap">
        <div className="app-maglist-row" role="region" aria-label={`${title} list`}>
          {shown.map((entry) => (
            <div key={entry.key} className="app-maglist-postcard">
              <ListLink href={entry.href} className="app-maglist-postcard-link">
                <div className="app-maglist-postcard-art" aria-hidden="true">
                  {entry.artwork ? (
                    <img
                      src={entry.artwork}
                      alt=""
                      className="app-maglist-postcard-img"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="app-maglist-postcard-dummy">
                      <span className="app-maglist-dummy-badge">Plate In Prep</span>
                    </div>
                  )}
                </div>
                <span className="app-maglist-postcard-name">{entry.name}</span>
                {entry.location && (
                  <span className="app-maglist-postcard-location">{entry.location}</span>
                )}
              </ListLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
