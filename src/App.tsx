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
import { focusPhone } from './page/focusPhone';
import { Hero } from './page/Hero';
import { PhoneSection } from './page/PhoneSection';
import { Summary } from './page/Summary';
import { SiteNav } from './page/SiteNav';

function Shell() {
  const { state } = useAppStore();
  const nav = useNavigation();

  return (
    <PhoneShell>
      {state.activeApp ? <AppHost /> : <HomeScreen onOpenApp={nav.openApp} />}
    </PhoneShell>
  );
}

export function App() {
  return (
    <AppStoreProvider>
      <div className="page">
        <a className="skip-link" href="#phone" onClick={focusPhone}>
          Skip to the phone
        </a>
        <SiteNav />
        <Hero />
        <main>
          <PhoneSection>
            <Shell />
          </PhoneSection>
          <Summary />
        </main>
      </div>
    </AppStoreProvider>
  );
}
