'use client';

import { useEffect, useState } from 'react';

/** Auto-hide header on scroll down and reveal on scroll up, keeping it visible near top. */
export function useHeaderVisibility(threshold = 56, delta = 8) {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 12);

      if (currentY <= threshold) {
        setVisible(true);
      } else if (currentY > lastY + delta) {
        setVisible(false);
      } else if (currentY < lastY - delta) {
        setVisible(true);
      }

      lastY = Math.max(0, currentY);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold, delta]);

  return { visible, scrolled };
}

