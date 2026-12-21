import { lazy, Suspense, useEffect, useState } from 'react';
import { AppHost } from './shell/AppHost';
import { HomeScreen } from './shell/HomeScreen';
import { PhoneShell } from './shell/PhoneShell';
import { AppStoreProvider, useAppStore } from './state/appStore';
import { useNavigation } from './state/navigation';
import './shell/shell.css';
import './apps/apps.css';
import './apps/social.css';
import './apps/extras.css';
import './page/page.css';
import { PROJECTS } from './content/projects';
import { focusPhone } from './page/focusPhone';
import { Hero } from './page/Hero';
import { Intro } from './page/Intro';
import { PhoneSection } from './page/PhoneSection';
import { usePhonePinned } from './page/phonePin';
import { FOLLOW_QUERY, useMediaQuery, usePhoneFollow } from './page/phoneFollow';
import { NoticesProvider } from './shell/notices';
import { ProjectPage } from './page/ProjectPage';
import { viewFromHash, viewKey } from './page/route';
import { useRevealOnScroll } from './page/reveal';
import { SiteNav } from './page/SiteNav';
import { Summary } from './page/Summary';

// O blog fica em chunks próprios: quem só vê o portfólio não baixa o código dele.
const BlogList = lazy(() => import('./page/blog/BlogList'));
const BlogPost = lazy(() => import('./page/blog/BlogPost'));

function Shell() {
  const { state } = useAppStore();
  const nav = useNavigation();

  return (
    <PhoneShell>
      {state.activeApp ? <AppHost /> : <HomeScreen onOpenApp={nav.openApp} />}
    </PhoneShell>
  );
}

/**
 * Página inicial. Em telas largas o celular fica fixo ao lado do resumo e acompanha a rolagem;
 * um botão acima dele solta o celular, que então fica no topo e rola com a página.
 * Nas outras telas, ele vem antes do resumo, como antes.
 */
function Home() {
  const follows = useMediaQuery(FOLLOW_QUERY);
  const [pinned, togglePinned] = usePhonePinned();
  // Solto, o celular sai da tela ao rolar: trocar de app pela rolagem perde o sentido.
  usePhoneFollow(follows && pinned);

  return (
    <>
      <Intro />
      <Hero />
      <main className="home-main" data-pinned={pinned ? 'true' : 'false'}>
        <PhoneSection follows={follows} pin={follows ? { pinned, toggle: togglePinned } : undefined}>
          <Shell />
        </PhoneSection>
        <Summary />
      </main>
    </>
  );
}

function useHash(): string {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export function App() {
  const hash = useHash();
  const view = viewFromHash(hash);
  const key = viewKey(view);
  const project = view.kind === 'project' ? PROJECTS.find((p) => p.id === view.id) : undefined;
  // Na home, o hash é uma âncora de seção; nas outras visões, mudar o hash (a tag do blog) não rola a página.
  const anchor = view.kind === 'home' ? hash : '';
  useRevealOnScroll(key);

  // Muda de visão: páginas de projeto e do blog começam no topo; uma âncora leva à seção certa.
  // Trocar só a tag do blog não volta ao topo, porque a chave da visão é a mesma.
  useEffect(() => {
    if (key !== 'home') {
      // Página nova começa no topo de imediato, sem a rolagem suave do html.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    const target = decodeURIComponent(anchor.slice(1));
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [key, anchor]);

  return (
    <AppStoreProvider>
      <NoticesProvider>
        <div className="page">
          <a className="skip-link" href="#phone" onClick={focusPhone}>
            Skip to the phone
          </a>
          <SiteNav view={view} />
          {view.kind === 'home' ? (
            <Home />
          ) : (
            <main>
              {view.kind === 'project' ? (
                <ProjectPage project={project} />
              ) : (
                <Suspense fallback={<div className="blog-loading" aria-busy="true" />}>
                  {view.kind === 'blog-list' ? <BlogList tag={view.tag} /> : <BlogPost slug={view.slug} />}
                </Suspense>
              )}
            </main>
          )}
        </div>
      </NoticesProvider>
    </AppStoreProvider>
  );
}
