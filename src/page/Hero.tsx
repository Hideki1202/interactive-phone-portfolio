import { HeroBackground } from './HeroBackground';

export function Hero() {
  return (
    <header id="top" className="hero">
      <HeroBackground />
      <div className="hero__inner">
        <p className="hero__eyebrow">
          <span className="hero__wave" aria-hidden="true" />
          Hi, I'm
        </p>
        <h1 className="hero__name">
          <span className="hero__first">Matheus</span>{' '}
          <span className="hero__last">Hideki</span>
        </h1>
        <p className="hero__subtitle">Software Developer</p>
        <p className="hero__line">
          I build <strong className="hero__hl">mobile</strong> and <strong className="hero__hl">web</strong> products.
          Explore my work the way you explore a <em className="hero__hl hero__hl--italic">phone.</em>
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            View projects
          </a>
          <a className="btn btn--secondary" href="#contact">
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
