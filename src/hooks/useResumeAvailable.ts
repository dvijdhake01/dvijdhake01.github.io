// Hook to check if the resume PDF exists (base-aware for GitHub Pages / Vercel).
// The Download CV button is hidden until a real PDF is present at the path.

import { useEffect, useState } from 'react';
import { assetUrl } from '../utils/asset';

const RESUME_PATH = assetUrl('resume/Dvij-Dhake-Resume.pdf');

export function useResumeAvailable() {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(RESUME_PATH, { method: 'HEAD', cache: 'no-store' })
      .then((res) => {
        if (!cancelled) setAvailable(res.ok);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return available;
}
