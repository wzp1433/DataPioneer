import { useState, useEffect, useCallback } from 'react';
import { calcScale } from '../utils/screenAdapter';

export function useScreenFit(designW = 1920, designH = 1080) {
  const [size, setSize] = useState({ scale: 1, left: 0, top: 0 });

  const update = useCallback(() => {
    const { innerWidth: w, innerHeight: h } = window;
    setSize(calcScale(w, h, designW, designH));
  }, [designW, designH]);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  return size;
}
