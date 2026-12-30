import { Link, useLocation } from 'react-router-dom';
import { getCachedBlogPosts } from '@/components/Blog/feedService';
import { getPostSlug } from '@/components/Blog/postRouting';
import './TerminalBreadcrumb.css';

const MAX_SEGMENTS = 4;

const getSegments = (pathname: string) =>
  pathname.split('/').filter(Boolean).slice(0, MAX_SEGMENTS);

const ARTICLE_LABELS: Record<string, string> = {
  'A Practical Guide to Building Efficient Websites': 'Efficient Websites',
  "I Got my Bachelor's Degree!": 'Graduation',
  'Your Environment Changes EVERYTHING': 'Environment',
};

const capitalizeFirstLetter = (value: string) =>
  value.length > 0 ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : value;

const getSegmentLabel = (segment: string, index: number, segments: string[]) => {
  if (segments[0] === 'writing' && index > 0) {
    const post = getCachedBlogPosts().find((item) => getPostSlug(item) === segment);
    if (!post) return segment;
    return ARTICLE_LABELS[post.title] ?? post.title;
  }

  return capitalizeFirstLetter(segment);
};

export default function TerminalBreadcrumb() {
  const { pathname } = useLocation();
  const segments = getSegments(pathname);

  const scrollToTop = (behavior: ScrollBehavior = 'smooth') => {
    const targets = [document.scrollingElement, document.documentElement, document.body] as const;
    targets.forEach((target) => target?.scrollTo({ top: 0, behavior }));
    window.scrollTo({ top: 0, behavior });
  };

  const clearUrlHash = () => {
    if (typeof window === 'undefined') return;
    const { pathname: currentPath, search: currentSearch, hash: currentHash } = window.location;
    if (!currentHash) return;
    window.history.replaceState(null, '', `${currentPath}${currentSearch}`);
  };

  const handleHomeClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (pathname === '/') {
      event.preventDefault();
      scrollToTop('smooth');
      clearUrlHash();
    }
  };

  return (
    <nav className="terminal-breadcrumb" aria-label="Breadcrumbs">
      <ul className="terminal-breadcrumb__list">
        <li className="terminal-breadcrumb__item text-base">
          <Link
            className="terminal-breadcrumb__link terminal-breadcrumb__link--home"
            to="/"
            onClick={handleHomeClick}
          >
            ~<span className="terminal-breadcrumb__slash">/</span>
          </Link>
        </li>
        {segments.map((segment, index) => {
          const isLast = index === segments.length - 1;
          const href = `/${segments.slice(0, index + 1).join('/')}`;
          return (
            <li
              className={`terminal-breadcrumb__item${isLast ? ' terminal-breadcrumb__item--current' : ''}`}
              key={`${segment}-${index}`}
            >
              <Link
                className={`terminal-breadcrumb__link${isLast ? ' terminal-breadcrumb__current' : ''}`}
                to={href}
                aria-current={isLast ? 'page' : undefined}
                onClick={(event) => {
                  if (isLast && pathname === href) {
                    event.preventDefault();
                    scrollToTop('smooth');
                    clearUrlHash();
                  }
                }}
              >
                {getSegmentLabel(segment, index, segments)}
                {!isLast && <span className="terminal-breadcrumb__slash">/</span>}
              </Link>
            </li>
          );
        })}
        <li className="terminal-breadcrumb__item" aria-hidden="true">
          <span className="terminal-breadcrumb__cursor" />
        </li>
      </ul>
    </nav>
  );
}
