import { AppHost } from './shell/AppHost';
import { HomeScreen } from './shell/HomeScreen';
import { PhoneShell } from './shell/PhoneShell';
import { AppStoreProvider, useAppStore } from './state/appStore';
import './shell/shell.css';
import './apps/apps.css';

function Shell() {
  const { state, dispatch } = useAppStore();

  return (
    <PhoneShell>
      {state.activeApp ? (
        <AppHost />
      ) : (
        <HomeScreen onOpenApp={(id) => dispatch({ type: 'open', id })} />
      )}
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
