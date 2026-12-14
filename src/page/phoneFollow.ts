import { useEffect, useRef, useState } from 'react';
import { useNotices } from '../shell/notices';
import { INSTALLED_APPS, type AppId } from '../state/apps';
import { useNavigation } from '../state/navigation';

/** Layout em que o celular fica fixo ao lado do resumo (ver .home-main em page.css). */
export const FOLLOW_QUERY = '(min-width: 1100px) and (pointer: fine)';

/** Se o visitante mexeu no celular há pouco, a rolagem só avisa e não troca o app. */
const IDLE_MS = 8000;

/** Seção do resumo, app que o celular abre ao chegar nela e o texto da notificação. */
const STEPS: { section: string; app: AppId; text: string }[] = [
  { section: 'about', app: 'instame', text: 'My journey: school, work, events and the places I love.' },
  { section: 'experience', app: 'files', text: 'My resume is here, in resume.pdf.' },
  { section: 'projects', app: 'projtok', text: 'My projects, with the story behind each one in the comments.' },
  { section: 'skills', app: 'techzap', text: 'Each skill is a conversation about how I use it.' },
  { section: 'contact', app: 'contacts', text: 'My email, LinkedIn and GitHub, one tap away.' },
];

/**
 * Seção atual: a última cujo topo já passou do meio da tela. No fim da página, a última seção
 * visível vence, porque as seções curtas do fim (como Contact) nunca chegam ao meio.
 */
function currentStep(): (typeof STEPS)[number] | null {
  const tops = STEPS.map((s) => document.getElementById(s.section)?.getBoundingClientRect().top ?? Infinity);
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  const line = atBottom ? window.innerHeight : window.innerHeight / 2;
  let found: (typeof STEPS)[number] | null = null;
  tops.forEach((top, i) => {
    if (top <= line) found = STEPS[i];
  });
  return found;
}

/** Diz se a media query bate agora e acompanha as mudanças (por exemplo, ao redimensionar). */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

/**
 * O celular acompanha a rolagem: quando uma seção chega ao meio da tela, ele abre o app dela
 * e mostra uma notificação. Se o visitante está usando o celular, só a notificação aparece.
 */
export function usePhoneFollow(enabled: boolean) {
  const nav = useNavigation();
  const { show } = useNotices();
  const lastTouch = useRef(0);

  // Toque, tecla ou rolagem dentro do aparelho contam como uso do celular.
  useEffect(() => {
    const mark = (e: Event) => {
      if (e.target instanceof Element && e.target.closest('.phone')) lastTouch.current = Date.now();
    };
    const events = ['pointerdown', 'keydown', 'wheel'] as const;
    events.forEach((t) => document.addEventListener(t, mark, { passive: true }));
    return () => events.forEach((t) => document.removeEventListener(t, mark));
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let current: (typeof STEPS)[number] | null = null;
    let frame = 0;

    const update = () => {
      frame = 0;
      const step = currentStep();
      if (step === current) return;
      const left = current;
      current = step;
      const idle = Date.now() - lastTouch.current > IDLE_MS;
      // Voltando para o topo, acima do resumo, o celular volta para a tela inicial.
      if (!step) {
        if (left && idle) nav.goHome();
        return;
      }
      if (idle) nav.switchApp(step.app);
      const label = INSTALLED_APPS.find((a) => a.id === step.app)?.label ?? step.app;
      show({ app: step.app, title: label, text: step.text });
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [enabled, nav, show]);
}
