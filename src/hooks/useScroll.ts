import { useEffect, useRef, useState } from 'react';

// Custom hook to detect scroll position and active section

export function useScrollPosition() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
}

export function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState(sectionIds[0] ?? '');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Guard: observer target may not exist yet (route just switched)
    let raf = 0;
    const setup = () => {
      observerRef.current?.disconnect();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActive(entry.target.id);
            }
          }
        },
        { rootMargin: '-10% 0% -60% 0%', threshold: 0 },
      );
      observerRef.current = observer;
      let seen = false;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
          seen = true;
        }
      }
      if (!seen) {
        // Sections mount after route switch; retry once next frame
        raf = requestAnimationFrame(setup);
      }
    };
    setup();
    return () => {
      cancelAnimationFrame(raf);
      observerRef.current?.disconnect();
    };
    // Re-run when the section list identity changes (stable in practice)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionIds.join(',')]);

  return active;
}
