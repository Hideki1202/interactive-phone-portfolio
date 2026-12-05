import { Arrow, Box, Cylinder, Diagram, Group } from './primitives';

/** Constroo: a landing page estática do repositório e as partes citadas no README sem código aqui. */
export function ConstrooDiagrams() {
  return (
    <>
      <h3 className="t-headline diagram-group__title">What is in the repository</h3>
      <Diagram
        id="constroo-landing"
        height={240}
        title="Constroo landing page: static files in the repository, backend named in the README without code here"
        caption={
          <>
            <strong>Static first.</strong> The landing page is plain HTML and CSS: the browser opens the pages
            directly and there is no build step. The dashed boxes are the Java servlet and PostgreSQL that the README
            names. The repository has no code for them, so the diagram cannot show how they are wired. Blue boxes are the pages I built.
          </>
        }
      >
        <Box x={30} y={70} w={200} h={90} title="Visitor's browser" sub={['HTML + CSS, no build step']} />
        <Box x={300} y={60} w={290} h={110} title="Static landing pages" sub={['baixar.html · sla.html', 'baixar.css · sla.css · imagens/']} mine />
        <Box x={660} y={30} w={270} h={76} title="Java servlet" sub={['named in the README', 'no code in this repository']} external />
        <Cylinder x={660} y={130} w={270} h={90} title="PostgreSQL" sub={['named in the README', 'no code in this repository']} external />
        <Arrow id="constroo-landing" d="M230,115 L300,115" lx={265} ly={106} anchor="middle" label={['GET']} />
        <Arrow id="constroo-landing" d="M590,95 L660,68" dashed lx={598} ly={50} label={['integration (README)']} />
        <Arrow id="constroo-landing" d="M795,106 L795,130" dashed lx={805} ly={122} label={['database (README)']} />
      </Diagram>
    </>
  );
}

/** Portfólio: a própria arquitetura do site, do conteúdo único até a página. */
export function PortfolioDiagrams() {
  return (
    <>
      <h3 className="t-headline diagram-group__title">How the site is built</h3>
      <Diagram
        id="portfolio-arch"
        height={340}
        title="Portfolio architecture: one content layer feeds the phone apps and the summary page"
        caption={
          <>
            <strong>One source of truth.</strong> Everything shown on the site lives in <code>src/content</code>. The
            phone apps and the summary page both read those modules, so an edit in one place updates both. Inside the
            phone, a single reducer keeps which app is open and the state of each app, which is why an app keeps its
            place when you come back to it. The site is built with Vite, and a GitHub Actions workflow is set up to
            publish it to GitHub Pages.
          </>
        }
      >
        <Box x={30} y={120} w={230} h={110} title="src/content" sub={['career · projects · instagram', 'music · summary · skills']} mine />
        <Group x={320} y={20} w={300} h={280} label="Phone · the interactive part" />
        <Box x={345} y={56} w={250} h={60} title="appStore" sub={['active app and state per app']} mine />
        <Box x={345} y={140} w={250} h={60} title="PhoneShell · AppHost" sub={['home screen, status bar, gestures']} mine />
        <Box x={345} y={224} w={250} h={60} title="Phone apps" sub={['ProjTok · TechZap · InstaMe · Music']} mine />
        <Arrow id="portfolio-arch" d="M470,116 L470,140" lx={480} ly={132} label={[]} />
        <Arrow id="portfolio-arch" d="M470,200 L470,224" lx={480} ly={216} label={[]} />
        <Arrow id="portfolio-arch" d="M260,175 L320,175" lx={290} ly={165} anchor="middle" label={['data']} />
        <Box x={680} y={120} w={250} h={110} title="Summary page" sub={['About · Experience · Projects', 'Skills · Contact']} mine />
        <Arrow id="portfolio-arch" d="M145,230 L145,310 L805,310 L805,230" lx={475} ly={328} anchor="middle" label={['the same content, as a page']} />
      </Diagram>
    </>
  );
}
