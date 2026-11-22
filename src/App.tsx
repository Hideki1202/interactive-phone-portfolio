import { AppHost } from './shell/AppHost';
import { HomeScreen } from './shell/HomeScreen';
import { PhoneShell } from './shell/PhoneShell';
import { AppStoreProvider, useAppStore } from './state/appStore';
import { useNavigation } from './state/navigation';
import './shell/shell.css';
import './apps/apps.css';
import './apps/social.css';
import './apps/extras.css';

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
      <Shell />
    </AppStoreProvider>
  );
}
