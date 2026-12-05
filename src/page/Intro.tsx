import { useEffect, useState } from 'react';

/** Tempo total da intro: 2 s com o nome na tela, depois o fade (ver .intro em page.css). */
const INTRO_MS = 2600;

/** A intro roda só uma vez por carregamento da página, mesmo se o visitante voltar à home. */
let shownThisLoad = false;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Tela cheia com o nome por 2 segundos, depois some. Com movimento reduzido, não aparece. */
export function Intro() {
  const [show, setShow] = useState(() => !shownThisLoad && !prefersReducedMotion());

  useEffect(() => {
    if (!show) return;
    shownThisLoad = true;
    const id = window.setTimeout(() => setShow(false), INTRO_MS);
    return () => window.clearTimeout(id);
  }, [show]);

  if (!show) return null;
  return (
    <div className="intro" aria-hidden="true">
      <p className="intro__name">Matheus Hideki</p>
    </div>
  );
}
