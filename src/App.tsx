import { useEffect, useState } from 'react';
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
import { FOLLOW_QUERY, useMediaQuery, usePhoneFollow } from './page/phoneFollow';
import { NoticesProvider } from './shell/notices';
import { ProjectPage } from './page/ProjectPage';
import { projectIdFromHash } from './page/route';
import { useRevealOnScroll } from './page/reveal';
import { SiteNav } from './page/SiteNav';
import { Summary } from './page/Summary';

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
 * nas outras, ele vem antes do resumo, como antes.
 */
function Home() {
  const follows = useMediaQuery(FOLLOW_QUERY);
  usePhoneFollow(follows);

  return (
    <>
      <Intro />
      <Hero />
      <main className="home-main">
        <PhoneSection follows={follows}>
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
  const projectId = projectIdFromHash(hash);
  const project = projectId ? PROJECTS.find((p) => p.id === projectId) : undefined;
  useRevealOnScroll(projectId ?? 'home');

  // Muda de visão: a página de projeto começa no topo; uma âncora leva à seção certa.
  useEffect(() => {
    if (projectId) {
      window.scrollTo(0, 0);
      return;
    }
    const target = decodeURIComponent(hash.slice(1));
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [hash, projectId]);

  return (
    <AppStoreProvider>
      <NoticesProvider>
        <div className="page">
          <a className="skip-link" href="#phone" onClick={focusPhone}>
            Skip to the phone
          </a>
          <SiteNav enabled={!projectId} />
          {projectId ? (
            <main>
              <ProjectPage project={project} />
            </main>
          ) : (
            <Home />
          )}
        </div>
      </NoticesProvider>
    </AppStoreProvider>
  );
}
