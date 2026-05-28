import { useState, useEffect } from 'react';

export type ScrollDirection = 'up' | 'down' | null;

export const useScrollDirection = (threshold = 10) => {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);

      const difference = currentScrollY - lastScrollY;

      if (Math.abs(difference) < threshold) {
        return;
      }

      setScrollDirection(difference > 0 ? 'down' : 'up');
      lastScrollY = currentScrollY > 0 ? currentScrollY : 0;
    };

    window.addEventListener('scroll', updateScrollDirection);

    return () => {
      window.removeEventListener('scroll', updateScrollDirection);
    };
  }, [threshold]);

  return { scrollDirection, scrollY };
};
