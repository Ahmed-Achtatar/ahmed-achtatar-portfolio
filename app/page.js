import Link from 'next/link';
import Image from 'next/image';
import { otherWork, projects } from './projects';
import Reveal from './components/Reveal';
import FluidMotion from './components/FluidMotion';

const whatsappUrl = 'https://wa.me/212706235893?text=Hello%20Ahmed%2C%20I%27d%20like%20to%20talk%20about%20a%20project.';

function ArrowMark() {
  return <span className="arrow-mark" aria-hidden="true">↗</span>;
}

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card project-${project.theme}`} style={{ '--card-index': index }}>
      <a className="project-art" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live project`}>
        <div className="project-art-frame">
          <Image className="project-image" src={project.image} alt={project.imageAlt} fill priority={project.number === '01'} sizes="(max-width: 720px) 92vw, (max-width: 1100px) 72vw, 62vw" />
          <div className="project-image-wash" aria-hidden="true" />
          <svg className="project-art-line" viewBox="0 0 720 405" fill="none" aria-hidden="true">
            <path d="M-12 325C102 264 105 102 238 117c116 13 91 165 225 153 89-8 133-92 274-42" />
          </svg>
          <span className="art-number">{project.number}</span>
          <span className="art-caption">Open project <ArrowMark /></span>
        </div>
      </a>

      <div className="project-card-body">
        <div className="project-card-heading">
          <div>
            <p className="project-meta"><span>{project.number}</span><span>{project.type}</span><span>{project.status}</span></p>
            <h3>{project.title}</h3>
          </div>
          <a className="project-arrow" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live project`}><ArrowMark /></a>
        </div>
        <p className="project-summary">{project.summary}</p>

        <dl className="project-facts">
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>Scope</dt><dd>{project.scope}</dd></div>
          <div><dt>For</dt><dd>{project.audience}</dd></div>
        </dl>

        <details className="case-study">
          <summary>Project highlights <span aria-hidden="true">↓</span></summary>
          <div className="case-study-grid">
            {project.highlights.map((highlight) => <div key={highlight.label}><h4>{highlight.label}</h4><p>{highlight.text}</p></div>)}
          </div>
        </details>

        <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visit live project <ArrowMark /></a>
      </div>
    </article>
  );
}

function FlowSignature() {
  return (
    <svg className="flow-signature" viewBox="0 0 640 360" fill="none" aria-hidden="true">
      <path className="flow-path flow-path-one" d="M-20 249C84 151 112 50 219 71c89 17 81 129 173 131 104 2 120-131 269-135" />
      <path className="flow-path flow-path-two" d="M-15 306C107 269 146 183 226 184c97 1 75 106 175 109 104 3 149-84 253-84" />
      <path className="flow-path flow-path-three" d="M103 15c36 78 112 48 153 109 57 84-28 147 70 205" />
      <circle cx="219" cy="71" r="5" />
      <circle cx="392" cy="202" r="5" />
      <circle cx="550" cy="67" r="5" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <FluidMotion>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Ahmed Achtatar home"><span className="wordmark-mark">AA</span><span>Ahmed Achtatar</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-right"><span className="header-index">Portfolio / 2026</span><Link className="resume-link" href="/resume">Resume <ArrowMark /></Link></div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-topline"><p className="eyebrow">Software / AI / Data</p><span className="hero-index">01 — 06</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">Digital products from Casablanca</p>
              <h1 id="hero-title"><span>Useful</span><em>systems.</em></h1>
              <p className="hero-intro">I build web applications, AI-enabled tools, and data-driven systems that turn complex requirements into products people can actually use.</p>
              <div className="hero-actions"><a className="button button-dark" href="#work">Explore selected work <span aria-hidden="true">↓</span></a><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Start a conversation <ArrowMark /></a></div>
            </div>
            <div className="hero-visual" aria-label="Interactive visual identity">
              <div className="visual-panel visual-panel-back"><span>web / ai / data</span></div>
              <div className="visual-panel visual-panel-main"><span className="visual-monogram">A<span>·</span></span><span className="visual-caption">Make the complex<br />feel simple.</span><span className="visual-coordinate">33.5731° N / 7.5898° W</span></div>
              <div className="visual-panel visual-panel-front"><span>scroll to shape</span><ArrowMark /></div>
              <FlowSignature />
            </div>
          </div>
          <div className="hero-bottomline"><span>Scroll to move through the work</span><span className="hero-line" aria-hidden="true" /><span>Available for selected projects</span></div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading"><div><p className="section-kicker">Selected work / 03</p><h2 id="work-title">Built to move.</h2></div><p className="section-note">A few products where<br />software meets intention.</p></div>
          <div className="project-stack">{projects.map((project, index) => <Reveal key={project.slug} delay={index * 90}><ProjectCard project={project} index={index} /></Reveal>)}</div>
        </section>

        <section className="other-work-section" id="other-work" aria-labelledby="other-work-title">
          <div className="section-heading"><div><p className="section-kicker">Other work / 05</p><h2 id="other-work-title">More things<br />in motion.</h2></div><p className="section-note">APIs, games,<br />and experiments.</p></div>
          <div className="other-work-list">{otherWork.map((item, index) => <div className="other-work-item" key={item.title}><span className="other-work-index">0{index + 1}</span><span className="other-work-title">{item.title}</span><span className="other-work-description">{item.description}</span><span className="other-work-links"><a className="other-work-link" href={item.url} target="_blank" rel="noreferrer">{item.statsUrl ? 'Open API' : 'Open link'} <ArrowMark /></a>{item.statsUrl && <a className="other-work-link" href={item.statsUrl} target="_blank" rel="noreferrer">View stats <ArrowMark /></a>}</span></div>)}</div>
        </section>

        <section className="capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-heading"><div><p className="section-kicker">Capabilities / 03</p><h2 id="capabilities-title">A wider<br />field of view.</h2></div><p className="section-note">The technical areas<br />I work across.</p></div>
          <div className="capability-grid">
            <article><span>01</span><h3>AI &amp; data</h3><p>LLM and RAG workflows, machine learning, data processing, and practical AI features.</p><div className="capability-line" aria-hidden="true" /></article>
            <article><span>02</span><h3>Web &amp; APIs</h3><p>Angular, React, Node.js, PHP, REST APIs, WordPress, and responsive application interfaces.</p><div className="capability-line" aria-hidden="true" /></article>
            <article><span>03</span><h3>Systems &amp; delivery</h3><p>PostgreSQL, MySQL, MongoDB, Redis, Git, Docker, Linux, and data-aware product delivery.</p><div className="capability-line" aria-hidden="true" /></article>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div><p className="section-kicker">About Ahmed</p><h2 id="about-title">Software,<br /><em>with purpose.</em></h2></div>
          <div className="about-copy"><p>I&apos;m Ahmed Achtatar, a software, AI, and data professional based in Casablanca, Morocco. I have a Master&apos;s degree in Artificial Intelligence and Big Data and hands-on experience building web, software, and AI-enabled solutions.</p><p>I&apos;m most useful when a project needs someone who can move between product requirements, application code, data, and practical delivery.</p><a className="text-link" href="mailto:ahmedacht2017@gmail.com">Let&apos;s talk about your project <ArrowMark /></a></div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="contact-orbit" aria-hidden="true"><span /><span /><span /></div><p className="section-kicker">Contact / 06</p><h2 id="contact-title">Have something<br /><em>worth building?</em></h2><p>Tell me what you&apos;re building, what needs to work better, and where you need help.</p><div className="contact-actions"><a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">Contact me on WhatsApp <ArrowMark /></a><a className="button button-contact-email" href="mailto:ahmedacht2017@gmail.com">Send an email <ArrowMark /></a></div></section>
      </main>

      <footer className="site-footer"><span>© 2026 Ahmed Achtatar</span><span>Software · AI · Data</span><span><a href="https://www.linkedin.com/in/ahmed-achtatar" target="_blank" rel="noreferrer">LinkedIn <ArrowMark /></a> · <a href="https://github.com/Ahmed-Achtatar" target="_blank" rel="noreferrer">GitHub <ArrowMark /></a></span></footer>
    </FluidMotion>
  );
}
