import { useAppStore } from '../state/appStore';
import type { AppId } from '../state/apps';

/** Placeholder de app para validar abertura, retorno e preservação de estado. */
export function PlaceholderApp({ id, label }: { id: AppId; label: string }) {
  const { state, dispatch } = useAppStore();
  const counter = state.appState[id].counter;

  return (
    <section className="placeholder-app" aria-label={label}>
      <h2>{label}</h2>
      <p>Preserved counter: {counter}</p>
      <button type="button" onClick={() => dispatch({ type: 'increment', id })}>
        Add 1
      </button>
    </section>
  );
}
