import Link from 'next/link';
import Image from 'next/image';
import { otherWork, projects } from './projects';
import Reveal from './components/Reveal';

const whatsappUrl = 'https://wa.me/212706235893?text=Hello%20Ahmed%2C%20I%27d%20like%20to%20talk%20about%20a%20project.';

function ProjectCard({ project }) {
  return (
    <article className={`project-card project-${project.theme}`}>
      <a className="project-art" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live project`}>
        <Image className="project-image" src={project.image} alt={project.imageAlt} fill priority={project.number === '01'} sizes="(max-width: 620px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        <span className="art-number">{project.number}</span>
        <span className="art-caption">Visit live project &#8599;</span>
      </a>

      <div className="project-card-body">
        <div className="project-card-heading">
          <div>
            <p className="project-meta">{project.number} / {project.type} / {project.status}</p>
            <h3>{project.title}</h3>
          </div>
          <a className="project-arrow" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live project`}>&#8599;</a>
        </div>
        <p className="project-summary">{project.summary}</p>

        <dl className="project-facts">
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>Scope</dt><dd>{project.scope}</dd></div>
          <div><dt>For</dt><dd>{project.audience}</dd></div>
        </dl>

        <details className="case-study">
          <summary>Project highlights <span aria-hidden="true">&#8595;</span></summary>
          <div className="case-study-grid">
            {project.highlights.map((highlight) => <div key={highlight.label}><h4>{highlight.label}</h4><p>{highlight.text}</p></div>)}
          </div>
        </details>

        <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visit live project <span aria-hidden="true">&#8599;</span></a>
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Ahmed Achtatar home"><span className="wordmark-mark" aria-hidden="true">A</span><span>Ahmed Achtatar</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#other-work">More work</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-right"><span className="availability"><i aria-hidden="true"></i> Open to software and AI opportunities</span><a className="whatsapp-header-link" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a><Link className="resume-link" href="/resume">Resume</Link></div>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Software, AI &amp; data professional - Casablanca, Morocco</p>
            <h1 id="hero-title">Software built<br /><em>to be useful.</em></h1>
            <p className="hero-intro">I build web applications, AI-enabled tools, and data-driven systems that turn complex requirements into practical products.</p>
            <div className="hero-actions"><a className="button button-dark" href="#work">See selected work <span aria-hidden="true">&#8595;</span></a><a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">Contact me on WhatsApp <span aria-hidden="true">&#8599;</span></a><Link className="button button-outline" href="/resume">View resume <span aria-hidden="true">&#8599;</span></Link><a className="quiet-link" href="mailto:ahmedacht2017@gmail.com">Let&apos;s chat about your project <span aria-hidden="true">&#8599;</span></a></div>
          </div>
          <aside className="snapshot" aria-label="Professional snapshot">
            <p className="snapshot-label">At a glance</p>
            <dl>
              <div><dt>Focus</dt><dd>Web apps, AI workflows, data systems</dd></div>
              <div><dt>For</dt><dd>Teams building practical digital products</dd></div>
              <div><dt>Tools</dt><dd>React / Angular / Node.js / Python</dd></div>
              <div><dt>Based</dt><dd>Casablanca, Morocco</dd></div>
              <div><dt>Languages</dt><dd>English / French / Arabic</dd></div>
            </dl>
            <p className="snapshot-note">The short version: I connect software, AI, and data to solve real workflow problems.</p>
          </aside>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="section-kicker">Selected projects</p><h2 id="work-title">Selected projects built for real use.</h2></div>
            <p className="section-note">{projects.length} selected projects<br />from a wider body of work.</p>
          </div>
          <div className="project-grid">{projects.map((project, index) => <Reveal key={project.slug} delay={index * 90}><ProjectCard project={project} /></Reveal>)}</div>
        </section>

        <section className="other-work-section" id="other-work" aria-labelledby="other-work-title">
          <div className="section-heading"><div><p className="section-kicker">Beyond selected work</p><h2 id="other-work-title">More things I build.</h2></div><p className="section-note">Games, APIs,<br />and experiments.</p></div>
          <div className="other-work-list">
            {otherWork.map((item) => <div className="other-work-item" key={item.title}><span className="other-work-title">{item.title}</span><span className="other-work-description">{item.description}</span><span className="other-work-links"><a className="other-work-link" href={item.url} target="_blank" rel="noreferrer">{item.statsUrl ? 'Open API' : 'Open link'} &#8599;</a>{item.statsUrl && <a className="other-work-link" href={item.statsUrl} target="_blank" rel="noreferrer">View stats &#8599;</a>}</span></div>)}
          </div>
        </section>

        <section className="capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-heading"><div><p className="section-kicker">Capabilities</p><h2 id="capabilities-title">From data problem<br />to working product.</h2></div><p className="section-note">The technical areas<br />I work across.</p></div>
          <div className="capability-grid">
            <article><span>01</span><h3>AI &amp; data</h3><p>LLM and RAG workflows, machine learning, data processing, and practical AI features.</p></article>
            <article><span>02</span><h3>Web &amp; APIs</h3><p>Angular, React, Node.js, PHP, REST APIs, WordPress, and responsive application interfaces.</p></article>
            <article><span>03</span><h3>Systems &amp; delivery</h3><p>PostgreSQL, MySQL, MongoDB, Redis, Git, Docker, Linux, and data-aware product delivery.</p></article>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div><p className="section-kicker">About Ahmed</p><h2 id="about-title">Software,<br /><em>with purpose.</em></h2></div>
          <div className="about-copy"><p>I&apos;m Ahmed Achtatar, a software, AI, and data professional based in Casablanca, Morocco. I have a Master&apos;s degree in Artificial Intelligence and Big Data and hands-on experience building web, software, and AI-enabled solutions.</p><p>I&apos;m most useful when a project needs someone who can move between product requirements, application code, data, and practical delivery.</p><a className="quiet-link" href="mailto:ahmedacht2017@gmail.com">Let&apos;s chat about your project <span aria-hidden="true">&#8599;</span></a></div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title"><p className="section-kicker">Contact</p><h2 id="contact-title">Have a software,<br /><em>AI, or web project?</em></h2><p>Tell me what you&apos;re building, what needs to work better, and where you need help.</p><div className="contact-actions"><a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">Contact me on WhatsApp <span aria-hidden="true">&#8599;</span></a><a className="button button-contact-email" href="mailto:ahmedacht2017@gmail.com">Send an email <span aria-hidden="true">&#8599;</span></a></div></section>
      </main>

      <footer className="site-footer"><span>&copy; 2026 Ahmed Achtatar</span><span>Software &middot; AI &middot; Data</span><span><a href="https://www.linkedin.com/in/ahmed-achtatar" target="_blank" rel="noreferrer">LinkedIn &#8599;</a> &middot; <a href="https://github.com/Ahmed-Achtatar" target="_blank" rel="noreferrer">GitHub &#8599;</a></span></footer>
    </>
  );
}
