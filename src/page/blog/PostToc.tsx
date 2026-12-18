import { useEffect, useRef, useState, type MouseEvent } from 'react';
import type { PostHeading } from '../../content/blog';
import { postHash } from '../route';

/** Distância do topo que conta como "a seção atual": logo abaixo da navbar fixa. */
const ACTIVE_OFFSET = 120;

/**
 * Subtítulo que está no topo da tela agora. Depois de um clique no sumário, o subtítulo escolhido
 * fica destacado até o visitante rolar por conta própria (no fim de um post curto ele nem chega ao topo).
 */
function useActiveHeading(headings: PostHeading[]): [string | null, (id: string) => void] {
  const [active, setActive] = useState<string | null>(null);
  const pinned = useRef<string | null>(null);

  useEffect(() => {
    if (headings.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (pinned.current) {
        setActive(pinned.current);
        return;
      }
      // No fim da página os últimos subtítulos não chegam ao topo: vale o último que está na tela.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const limit = atEnd ? window.innerHeight : ACTIVE_OFFSET;
      let current: string | null = null;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= limit) current = h.id;
      }
      setActive(current ?? headings[0].id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Rolagem feita pelo visitante (roda, toque, teclado) solta o subtítulo fixado pelo clique.
    const unpin = () => {
      if (!pinned.current) return;
      pinned.current = null;
      onScroll();
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('wheel', unpin, { passive: true });
    window.addEventListener('touchstart', unpin, { passive: true });
    window.addEventListener('keydown', unpin);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', unpin);
      window.removeEventListener('touchstart', unpin);
      window.removeEventListener('keydown', unpin);
      cancelAnimationFrame(frame);
    };
  }, [headings]);

  const pin = (id: string) => {
    pinned.current = id;
    setActive(id);
  };

  return [active, pin];
}

/**
 * Sumário do post. Os links não usam `#id`, que mudaria a rota por hash: eles rolam até o
 * subtítulo e levam o foco para ele. Sem JavaScript, apenas recarregam o próprio post.
 */
export function PostToc({ slug, headings }: { slug: string; headings: PostHeading[] }) {
  const [active, pin] = useActiveHeading(headings);
  if (headings.length < 2) return null;

  function go(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    pin(id);
    el.setAttribute('tabindex', '-1');
    el.scrollIntoView({ block: 'start' });
    el.focus({ preventScroll: true });
  }

  return (
    <nav className="post-toc" aria-labelledby="post-toc-title">
      <p id="post-toc-title" className="t-caption post-toc__title">
        On this page
      </p>
      <ol>
        {headings.map((h) => (
          <li key={h.id} className={h.depth === 3 ? 'post-toc__sub' : undefined}>
            <a
              href={postHash(slug)}
              onClick={(e) => go(e, h.id)}
              aria-current={active === h.id ? 'location' : undefined}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
