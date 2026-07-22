'use client';

import { useEffect, useRef, useState } from 'react';

export default function Reveal({ children, delay = 0 }) {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    setReady(true);

    if (!ref.current) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return <div ref={ref} className={`reveal ${ready ? 'reveal-ready' : ''} ${visible ? 'is-visible' : ''}`} style={{ '--reveal-delay': `${delay}ms` }}>{children}</div>;
}
