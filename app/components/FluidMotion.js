'use client';

import { useEffect, useRef } from 'react';

export default function FluidMotion({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;

    const updatePointer = (event) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const render = () => {
      currentX += (pointerX - currentX) * (reducedMotion ? 1 : 0.08);
      currentY += (pointerY - currentY) * (reducedMotion ? 1 : 0.08);
      root.style.setProperty('--pointer-x', `${currentX * 22}px`);
      root.style.setProperty('--pointer-y', `${currentY * 18}px`);
      root.style.setProperty('--pointer-rotate', `${currentX * 2.5}deg`);
      if (!reducedMotion) frame = window.requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', updatePointer, { passive: true });
    render();

    return () => {
      window.removeEventListener('pointermove', updatePointer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="fluid-root">
      <div className="fluid-surface" aria-hidden="true">
        <div className="fluid-shape fluid-shape-a" />
        <div className="fluid-shape fluid-shape-b" />
        <div className="fluid-shape fluid-shape-c" />
        <svg className="fluid-surface-lines" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none">
          <path d="M-80 670C190 440 280 796 528 601c219-172 210-398 493-312 196 59 233-104 500-180" />
          <path d="M-80 738C206 516 303 864 559 666c203-157 254-349 463-295 193 50 259-143 505-198" />
        </svg>
        <div className="fluid-grain" />
      </div>
      {children}
    </div>
  );
}
