import { useEffect, useRef, useState } from 'react';

export function useWakeLock() {
  const wakeLockRef = useRef(null);
  const [isActive, setIsActive] = useState(false);

  const request = async () => {
    if ('wakeLock' in navigator) {
      try {
        wakeLockRef.current = await navigator.wakeLock.request('screen');
        setIsActive(true);
        wakeLockRef.current.addEventListener('release', () => {
          setIsActive(false);
        });
      } catch (err) {
        console.warn('Wake Lock request failed:', err);
      }
    }
  };

  const release = async () => {
    if (wakeLockRef.current) {
      await wakeLockRef.current.release();
      wakeLockRef.current = null;
      setIsActive(false);
    }
  };

  useEffect(() => {
    return () => {
      release();
    };
  }, []);

  return { request, release, isActive };
}
