import { useEffect, useMemo, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export type HashRoute = 'home' | 'projects' | 'not-found';

/**
 * Minimal hash routing (dependency-free):
 *  - '' or '#/' or '#home'  -> home
 *  - '#/projects'            -> projects page
 *  - known section anchors   -> home (scroll target, handled by section nav)
 *  - anything else '#/xyz'   -> not-found
 * Plain anchors like '#about' are home sections, not routes.
 */
function parseRoute(hash: string): HashRoute {
  const value = hash.replace(/^#/, '');
  if (value === '' || value === '/') return 'home';
  if (value === '/projects') return 'projects';
  if (value.startsWith('/')) return 'not-found';
  // Section anchors (#about, #skills, ...) belong to the home view
  return 'home';
}

export function useHashRoute(): HashRoute {
  const [route, setRoute] = useState<HashRoute>(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  // Scroll to top when switching views (but not for in-page section anchors)
  useEffect(() => {
    const { hash } = window.location;
    const isSectionAnchor = hash && !hash.replace(/^#/, '').startsWith('/');
    if (!isSectionAnchor) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route]);

  return route;
}

/** Navigate to a view, preserving the current scroll offset for sections. */
export function navigateTo(route: HashRoute) {
  if (route === 'home') {
    window.location.hash = '/';
  } else if (route === 'projects') {
    window.location.hash = '/projects';
  }
}

export function usePrefersReducedMotionSafe() {
  return usePrefersReducedMotion();
}

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const reduced = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);
  const [ref, setRef] = useState<T | null>(null);

  const memoizedRef = useMemo(
    () => (node: T | null) => setRef(node),
    [],
  );

  useEffect(() => {
    if (reduced) {
      setInView(true);
      return;
    }
    if (!ref) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, threshold, reduced]);

  return { ref: memoizedRef, inView };
}
