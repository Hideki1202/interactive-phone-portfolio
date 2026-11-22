import { focusPhone } from './focusPhone';
import { RESUME_URL } from '../content/summary';
import { mediaUrl } from '../content/media';

export function Hero() {
  return (
    <header className="hero" style={{ backgroundImage: `url(${mediaUrl('hero-bg.webp')})` }}>
      <div className="hero__inner">
        <h1 className="t-display">Matheus Hideki</h1>
        <p className="t-headline hero__subtitle">Interactive Phone Portfolio</p>
        <p className="hero__line">
          I build mobile and web products. Explore my work the way you explore a phone.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#phone" onClick={focusPhone}>
            Open the phone
          </a>
          <a className="btn btn--secondary" href={RESUME_URL} download="resume.pdf">
            Download resume
          </a>
        </div>
      </div>
    </header>
  );
}
