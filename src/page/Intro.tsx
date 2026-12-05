import { useEffect, useState } from 'react';

/** Velocidade de digitação, pausa entre as linhas e tempo do "subir" da tela. */
const TYPE_MS = 70;
const PAUSE_MS = 450;
const LIFT_MS = 900;

/** Sequência digitada: o nome, o cargo e um comando de terminal que faz a tela subir. */
const LINES = [
  { text: 'Matheus Hideki', className: 'intro__name', prompt: '' },
  { text: 'Software Developer', className: 'intro__role', prompt: '' },
  { text: 'npm start', className: 'intro__cmd', prompt: '$ ' },
];

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A intro roda só uma vez por carregamento da página, mesmo se o visitante voltar à home. */
let shownThisLoad = false;

/**
 * Digita cada linha, uma por vez, e no fim sobe a tela para revelar o site.
 * Com movimento reduzido não aparece.
 */
export function Intro() {
  const [show, setShow] = useState(() => !shownThisLoad && !prefersReducedMotion());
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    if (show) shownThisLoad = true;
  }, [show]);

  useEffect(() => {
    if (!show) return;
    let id: number;
    if (lifting) {
      id = window.setTimeout(() => setShow(false), LIFT_MS);
    } else if (line >= LINES.length) {
      id = window.setTimeout(() => setLifting(true), PAUSE_MS);
    } else if (chars < LINES[line].text.length) {
      id = window.setTimeout(() => setChars((c) => c + 1), TYPE_MS);
    } else {
      id = window.setTimeout(() => {
        setLine((l) => l + 1);
        setChars(0);
      }, PAUSE_MS);
    }
    return () => window.clearTimeout(id);
  }, [show, line, chars, lifting]);

  if (!show) return null;

  const current = LINES[line];
  return (
    <div className={lifting ? 'intro intro--lift' : 'intro'} aria-hidden="true">
      {current && (
        <p className={current.className}>
          {current.prompt && <span className="intro__prompt">{current.prompt}</span>}
          {current.text.slice(0, chars)}
          <span className="intro__cursor" />
        </p>
      )}
    </div>
  );
}
