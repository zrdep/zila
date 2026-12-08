import { spriteSymbols } from '../sprite';

/** Símbolos SVG reutilizados em todo o site via <use href="#...">. */
export default function Sprite() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: spriteSymbols }}
    />
  );
}
