import { useEffect, useState } from 'react';
import { focusAreas, projects, resume, roles, techStack } from './data.js';

const Icons = {
  home: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  about: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  projects: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  resume: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  download: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  expand: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  ),
  github: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  ),
  mail: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  leetcode: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  ),
};

const socials = [
  { name: 'GitHub', href: 'https://github.com/gkrvkoushik', icon: Icons.github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/kodanda-rama-venkata-koushik-ganjam/', icon: Icons.linkedin },
  { name: 'Email', href: 'mailto:gkrvkoushik@gmail.com', icon: Icons.mail },
  { name: 'LeetCode', href: 'https://leetcode.com/gkrvkoushik', icon: Icons.leetcode },
];

function Typed() {
  const [s, set] = useState({ i: 0, n: 0, back: false });
  useEffect(() => {
    const word = roles[s.i];
    const t = setTimeout(() => set(
      !s.back && s.n === word.length ? { ...s, back: true }
      : s.back && s.n === 0 ? { i: (s.i + 1) % roles.length, n: 0, back: false }
      : { ...s, n: s.n + (s.back ? -1 : 1) }
    ), !s.back && s.n === word.length ? 1400 : s.back ? 35 : 80);
    return () => clearTimeout(t);
  }, [s]);
  return <span className="typed">{roles[s.i].slice(0, s.n)}</span>;
}

function Card({ p, onPreview }) {
  const [step, setStep] = useState(0);
  const [hover, setHover] = useState(false);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (hover || picked || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setStep(v => (v + 1) % p.steps.length), 2200);
    return () => clearInterval(t);
  }, [hover, picked, p]);

  const tilt = e => {
    if (e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 4}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 4}deg)`;
  };

  return (
    <article
      className="card"
      onPointerEnter={() => setHover(true)}
      onPointerMove={tilt}
      onPointerLeave={e => { setHover(false); e.currentTarget.style.transform = ''; }}
    >
      {p.image && (
        <button
          type="button"
          className="shot-wrap"
          onClick={() => onPreview(p)}
          aria-label={`Preview ${p.name} screenshot`}
        >
          <img className="shot" src={p.image} alt={`${p.name} preview`} loading="lazy" />
          <span className="shot-badge">{Icons.expand} Inspect</span>
        </button>
      )}
      <div className="screen">
        <div className="nodes">
          {p.steps.map(([label], i) => (
            <button
              type="button"
              key={label}
              aria-pressed={i === step}
              onClick={() => { setStep(i); setPicked(true); }}
            >
              {label}
            </button>
          ))}
        </div>
        <p>{p.steps[step][1]}</p>
      </div>
      <div className="card-head">
        <h3>{p.name}</h3>
        {p.status && <span className="status">{p.status}</span>}
      </div>
      <p className="hook">{p.hook}</p>
      <p className="card-desc">{p.text}</p>
      <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
      <div className="card-actions">
        {p.demo && <a className="btn solid" href={p.demo} target="_blank" rel="noreferrer">Try the demo</a>}
        {p.code && <a className="btn" href={p.code} target="_blank" rel="noreferrer">View code</a>}
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!project) return;
    setStep(0);
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.name}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close preview">✕</button>
        <img className="modal-img" src={project.image} alt={`${project.name} full preview`} />
        <div className="modal-body">
          <div className="card-head">
            <h3>{project.name}</h3>
            {project.status && <span className="status">{project.status}</span>}
          </div>
          <p className="hook">{project.hook}</p>
          <p>{project.text}</p>
          <div className="screen modal-screen">
            <div className="nodes">
              {project.steps.map(([label], i) => (
                <button type="button" key={label} aria-pressed={i === step} onClick={() => setStep(i)}>
                  {label}
                </button>
              ))}
            </div>
            <p>{project.steps[step][1]}</p>
          </div>
          <div className="card-actions">
            {project.demo && <a className="btn solid" href={project.demo} target="_blank" rel="noreferrer">Try the demo</a>}
            {project.code && <a className="btn" href={project.code} target="_blank" rel="noreferrer">View code</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [activeTech, setActiveTech] = useState(techStack[0]);
  const [activeFocus, setActiveFocus] = useState(0);

  const closeMenu = () => setMenuOpen(false);
  const matchedProject = projects.find(p => p.name === activeTech.project);

  return (
    <div className="app-shell">
      <nav className="navbar">
        <div className="nav-inner">
          <a className="brand" href="#home" onClick={closeMenu}>
            Kodanda Rama Venkata Koushik Ganjam
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen(v => !v)}
          >
            <span />
            <span />
            <span />
          </button>
          <div className={`nav-links${menuOpen ? ' open' : ''}`}>
            <a href="#home" onClick={closeMenu}>{Icons.home}<span>Home</span></a>
            <a href="#about" onClick={closeMenu}>{Icons.about}<span>About</span></a>
            <a href="#projects" onClick={closeMenu}>{Icons.projects}<span>Projects</span></a>
            <a href={resume.url} download={resume.filename} onClick={closeMenu}>
              {Icons.resume}<span>Resume</span>
            </a>
          </div>
        </div>
      </nav>

      <main className="container">
        <header id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">LET ME INTRODUCE MYSELF</p>
            <h1>
              Hey, I’m Koushik! 👋<br />
              <span className="hero-role"><Typed /></span>
            </h1>
            <p className="lead">
              Building Software Engineering systems, AI-powered Applications, and Full-Stack solutions — while exploring Forward Deployed Engineering (FDE).
            </p>
            <div className="hero-actions">
              <a className="btn solid" href="#projects">See what I’ve built</a>
              <a className="btn icon-btn" href={resume.url} download={resume.filename}>
                {Icons.download}<span>Download Resume</span>
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/hero-section.png" alt="Koushik coding with Java, Python, AI, and React" />
          </div>
        </header>

        <section id="about" className="about-section">
          <p className="section-kicker">LET ME INTRODUCE MYSELF</p>
          <h2>A bit about me</h2>

          <div className="about-grid">
            <div className="about-copy">
              <p>
                I’m a Software Developer passionate about turning ideas into practical applications and solving real-world problems through technology.
              </p>
              <p>
                I primarily work with Java and Python, building backend systems, intelligent applications, and end-to-end software solutions. I also enjoy exploring frontend technologies to create intuitive and engaging user experiences.
              </p>
              <p>
                My key areas of interest include developing AI-powered Applications, Full-Stack Systems, and intelligent solutions that combine modern AI capabilities with reliable software engineering.
              </p>
              <p>
                Currently, I’m exploring the world of Forward Deployed Engineering (FDE) — learning how to bridge the gap between engineering and real-world business problems by building, deploying, and adapting technology to solve practical challenges.
              </p>

              <div className="focus-explorer" aria-label="Areas of interest">
                <span className="sub-label">HOVER TO EXPLORE</span>
                <div className="focus-pills">
                  {focusAreas.map((area, i) => (
                    <button
                      type="button"
                      key={area.title}
                      className={`focus-pill${activeFocus === i ? ' active' : ''}`}
                      onMouseEnter={() => setActiveFocus(i)}
                      onFocus={() => setActiveFocus(i)}
                      onClick={() => setActiveFocus(i)}
                    >
                      {area.title}
                    </button>
                  ))}
                </div>
                <p className="focus-detail">{focusAreas[activeFocus].summary}</p>
              </div>
            </div>

            <aside className="about-panel">
              <div className="stack-box">
                <span className="sub-label">MY TECH STACK</span>
                <p className="stack-hint">Click a technology to see where I applied it</p>
                <div className="stack-pills">
                  {techStack.map(item => (
                    <button
                      type="button"
                      key={item.name}
                      aria-pressed={activeTech.name === item.name}
                      onClick={() => setActiveTech(item)}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
                <div className="stack-reveal">
                  <div className="stack-reveal-head">
                    <strong>{activeTech.project}</strong>
                    {matchedProject && (
                      <button
                        type="button"
                        className="inline-link"
                        onClick={() => setPreview(matchedProject)}
                      >
                        Inspect project →
                      </button>
                    )}
                  </div>
                  <p>{activeTech.detail}</p>
                </div>
              </div>

              <div className="exploring-box">
                <span className="sub-label">CURRENTLY EXPLORING</span>
                <div className="fde-indicator">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span>Forward Deployed Engineering (FDE)</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="projects" className="projects-section">
          <h2>Things I’ve built</h2>
          <p className="section-sub">
            Click any screenshot to inspect it in detail, or pick an architecture step on a card to pause on that stage.
          </p>
          <div className="grid">
            {projects.map(p => <Card key={p.name} p={p} onPreview={setPreview} />)}
          </div>
        </section>

        <section id="contact" className="find-me">
          <h2>Find Me On</h2>
          <p>Feel free to <span className="accent">connect</span> with me</p>
          <div className="social-row">
            {socials.map(s => (
              <a
                key={s.name}
                className="social-circle"
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={s.name}
                title={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-credit">Designed and Developed by Kodanda Rama Venkata Koushik Ganjam</p>
          <p className="footer-copy">Copyright © 2026 KG</p>
          <div className="footer-socials">
            {socials.map(s => (
              <a
                key={s.name}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={s.name}
                title={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {preview && <ProjectModal project={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}
