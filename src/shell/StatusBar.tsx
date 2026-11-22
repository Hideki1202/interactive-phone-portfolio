export function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-bar__time">9:41</span>
      <span className="status-bar__icons">
        <span className="status-bar__signal" />
        <span className="status-bar__battery" />
      </span>
    </div>
  );
}
