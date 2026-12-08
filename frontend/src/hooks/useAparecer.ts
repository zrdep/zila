import { useEffect, useRef, useState } from 'react';

/** Marca o elemento como "animar" na primeira vez que ele aparece na tela. */
export function useAparecer<T extends Element>() {
  const ref = useRef<T>(null);
  const [animar, setAnimar] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          setAnimar(true);
          obs.unobserve(e.target);
        }),
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return [ref, animar] as const;
}
