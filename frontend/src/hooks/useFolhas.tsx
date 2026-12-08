import { useCallback, useState } from 'react';

export type Folhas = (x: number, y: number) => void;

export interface Folhinha {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
}

let proximoId = 0;
const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Folhinhas voando no clique. `soltar(x, y)` cria 9 folhas; `remover(id)` limpa ao fim da animação. */
export function useFolhas() {
  const [lista, setLista] = useState<Folhinha[]>([]);

  const soltar: Folhas = useCallback((x, y) => {
    if (calmo()) return;
    const novas: Folhinha[] = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const d = 45 + (i % 3) * 18;
      novas.push({
        id: proximoId++,
        x,
        y,
        dx: Math.cos(a) * d,
        dy: Math.sin(a) * d + 24,
        rot: (i - 4) * 50,
      });
    }
    setLista((l) => [...l, ...novas]);
  }, []);

  const remover = useCallback((id: number) => setLista((l) => l.filter((f) => f.id !== id)), []);

  return { lista, soltar, remover };
}
