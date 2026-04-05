import { useState, useEffect, useRef } from 'react';

export const useCountUp = (target, duration = 1200, start = 0) => {
  const [count, setCount] = useState(start);
  const prevTarget = useRef(start);

  useEffect(() => {
    if (target === prevTarget.current) return;
    const startVal = prevTarget.current;
    prevTarget.current = target;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(startVal + (target - startVal) * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [target, duration]);

  return count;
};
