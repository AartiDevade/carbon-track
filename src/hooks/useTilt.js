import { useRef, useCallback } from 'react';

/**
 * Returns ref and event handlers for a CSS 3D tilt effect.
 * Usage: const { ref, onMouseMove, onMouseLeave } = useTilt();
 */
const useTilt = (maxDeg = 12) => {
  const ref = useRef(null);

  const onMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * maxDeg}deg) rotateX(${-y * maxDeg}deg) scale(1.02)`;
  }, [maxDeg]);

  const onMouseLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale(1)';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
};

export default useTilt;
