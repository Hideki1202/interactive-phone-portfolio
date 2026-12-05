import { useEffect, useState } from 'react';

/** Tempos: o prompt aparece, o comando é digitado, uma pausa, e a tela sobe. */
const BOOT_MS = 700;
const TYPE_MS = 160;
const PAUSE_MS = 1000;
const LIFT_MS = 900;

/** Prompt de um cmd do Windows com o usuário matheus-hideki, e o comando que sobe o site. */
const PROMPT = 'C:\\Users\\matheus-hideki>';
const COMMAND = 'npm start';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A intro roda só uma vez por carregamento da página, mesmo se o visitante voltar à home. */
let shownThisLoad = false;

/**
 * Tela preta de cmd: aparece o prompt, digita "npm start" e sobe para revelar o site.
 * Com movimento reduzido não aparece.
 */
export function Intro() {
  const [show, setShow] = useState(() => !shownThisLoad && !prefersReducedMotion());
  const [ready, setReady] = useState(false);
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
    } else if (!ready) {
      id = window.setTimeout(() => setReady(true), BOOT_MS);
    } else if (chars < COMMAND.length) {
      id = window.setTimeout(() => setChars((c) => c + 1), TYPE_MS);
    } else {
      id = window.setTimeout(() => setLifting(true), PAUSE_MS);
    }
    return () => window.clearTimeout(id);
  }, [show, ready, chars, lifting]);

  if (!show) return null;
  return (
    <div className={lifting ? 'intro intro--lift' : 'intro'} aria-hidden="true">
      {ready && (
        <p>
          <span className="intro__prompt">{PROMPT}</span>
          {COMMAND.slice(0, chars)}
          <span className="intro__cursor" />
        </p>
      )}
    </div>
  );
}
