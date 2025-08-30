'use client';

import { useAuth } from '@/features/auth/context/auth-context';
import { useCallback, useEffect, useRef } from 'react';

export const useIdleTimeout = (timeout: number, onTimeout: () => void, onWarning?: () => void) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const warningTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());
  const { isAuthenticated } = useAuth();

  const resetTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (warningTimeoutRef.current) {
      clearTimeout(warningTimeoutRef.current);
    }
    timeoutRef.current = setTimeout(onTimeout, timeout);
    if (onWarning) {
      warningTimeoutRef.current = setTimeout(onWarning, timeout - 10 * 60 * 1000); // 10 minutes before timeout
    }
  }, [timeout, onTimeout, onWarning]);

  const handleActivity = useCallback(() => {
    const now = Date.now();

    if (now - lastActivityRef.current > 5000) {
      lastActivityRef.current = now;
      resetTimeout();
    }
  }, [resetTimeout]);

  useEffect(() => {
    if (!isAuthenticated) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (warningTimeoutRef.current) {
        clearTimeout(warningTimeoutRef.current);
      }
      return;
    }

    resetTimeout();

    const options = { passive: true };

    window.addEventListener('mousemove', handleActivity, options);
    window.addEventListener('keydown', handleActivity, options);
    window.addEventListener('click', handleActivity, options);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (warningTimeoutRef.current) {
        clearTimeout(warningTimeoutRef.current);
      }
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('click', handleActivity);
    };
  }, [isAuthenticated, handleActivity, resetTimeout]);
};
