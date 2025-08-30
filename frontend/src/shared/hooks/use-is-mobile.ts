'use client';

import { useState, useEffect, useCallback } from 'react';

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  const checkIfMobile = useCallback(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initial check
    checkIfMobile();

    // Add event listener for window resize
    let timeoutId: NodeJS.Timeout;
    const throttledResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkIfMobile, 150);
    };

    window.addEventListener('resize', throttledResize, { passive: true });

    // Clean up
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', throttledResize);
    };
  }, [checkIfMobile]);

  return isMobile;
}
