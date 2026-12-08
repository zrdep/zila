import { useEffect } from 'react';

/** Bloqueia copiar/recortar/arrastar/selecionar fora de campos de texto (comportamento do site original). */
export function useProtecao() {
  useEffect(() => {
    const tipos = ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'];
    const bloquear = (e: Event) => {
      if (!(e.target as Element | null)?.closest?.('input, textarea')) e.preventDefault();
    };
    tipos.forEach((t) => document.addEventListener(t, bloquear));
    return () => tipos.forEach((t) => document.removeEventListener(t, bloquear));
  }, []);
}
