import { useEffect, useState, type FormEvent, type ReactNode } from "react";

type IconName = "arrow" | "code" | "layers" | "spark" | "send" | "copy" | "check" | "menu" | "close" | "external";

// One primary contact route for the 15-minute call: email (no booking
// tool exists yet, so no booking URL is invented).
const CALL_LINK =
  "mailto:haseeb@aureliaridge.site?subject=15-minute%20call%20%E2%80%94%203D%20website%20pilot&body=Hi%20Haseeb%2C%0A%0AI%27d%20like%20to%20book%20a%2015-minute%20call%20about%20a%203D%20website%20for%20our%20development.%0A%0AMy%20project%3A%20%0AMy%20timezone%3A%20";

type Project = {
  number: string;
  title: string;
  type: string;
  year: string;
  description: string;
  tags: string[];
  visual: "tidecrest" | "kinetic" | "vertex" | "comply" | "house" | "dubai";
  url?: string;
  caseStudyUrl?: string;
};

const PROJECTS: Project[] = [
  {
    number: "01",
    title: "Tidecrest",
    type: "Real estate / 3D web experience",
    year: "2026",
    description:
      "A real-time 3D property experience: a walkable coastal residence and a 20-storey oceanfront tower, generated live in the browser so buyers can explore unbuilt property before it exists.",
    tags: ["Next.js", "Three.js", "React Three Fiber"],
    visual: "tidecrest",
    url: "https://www.aureliaridge.site/",
    caseStudyUrl: "/work/tidecrest/",
  },
  {
    number: "02",
    title: "ComplyLens AI",
    type: "SaaS / compliance software",
    year: "2026",
    description:
      "SOC 2 and ISO 27001 readiness for small SaaS teams: evidence review, readiness scores, PDF reports and a reusable questionnaire library — with a live demo that needs no sign-in.",
    tags: ["React", "TypeScript", "Supabase"],
    visual: "comply",
    url: "https://complense.vercel.app/",
  },
  {
    number: "03",
    title: "Kinetic Commerce",
    type: "E-commerce / conversion",
    year: "2024",
    description:
      "A fast storefront system for a modern goods brand, with reusable components that let the team launch new collections in hours.",
    tags: ["Next.js", "Shopify", "Motion"],
    visual: "kinetic",
    caseStudyUrl: "/work/kinetic-commerce/",
  },
  {
    number: "04",
    title: "Vertex OS",
    type: "SaaS / product design",
    year: "2024",
    description:
      "A sharp product marketing site that makes a technical platform feel clear, useful, and ready for its next stage of growth.",
    tags: ["TypeScript", "WebGL", "Design system"],
    visual: "vertex",
    caseStudyUrl: "/work/vertex-os/",
  },
  {
    number: "05",
    title: "Aurelia House",
    type: "Real estate / 3D concept",
    year: "Concept",
    description:
      "A cinematic single-page concept for a fictional private waterfront residence, with an interactive 3D model of the house and a short enquiry form.",
    tags: ["JavaScript", "Three.js", "WebGL"],
    visual: "house",
    url: "https://vbi-rust.vercel.app/",
  },
  {
    number: "06",
    title: "VÉLORA Dubai",
    type: "Real estate / brand + 3D concept",
    year: "Concept",
    description:
      "A premium visual identity and asset package for an ultra-luxury Dubai real-estate brand, built for an interactive React / Three.js WebGL experience.",
    tags: ["JavaScript", "Three.js", "WebGL"],
    visual: "dubai",
    url: "https://btdk.vercel.app/",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Web development",
    copy: "Responsive, accessible websites that are as solid under the hood as they are striking on screen.",
    icon: "code" as IconName,
    url: "/services/3d-website-development/",
  },
  {
    number: "02",
    title: "3D & WebGL experiences",
    copy: "Immersive WebGL scenes, 3D interactions, and thoughtful motion used with purpose — never just for decoration.",
    icon: "spark" as IconName,
    url: "/services/webgl-development/",
  },
  {
    number: "03",
    title: "Digital systems",
    copy: "Flexible components and clean foundations that make your next launch faster than your last.",
    icon: "layers" as IconName,
    url: "/services/threejs-development/",
  },
];

const STACK = ["React", "TypeScript", "Next.js", "Three.js", "GSAP", "Node.js", "Figma", "Webflow"];

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "arrow") {
    return <svg {...common}><path d="M5 12h13M13 6l6 6-6 6" /></svg>;
  }
  if (name === "external") {
    return <svg {...common}><path d="M14 5h5v5M19 5l-9 9" /><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>;
  }
  if (name === "code") {
    return <svg {...common}><path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" /></svg>;
  }
  if (name === "layers") {
    return <svg {...common}><path d="m12 3 8 4-8 4-8-4 8-4Z" /><path d="m4 12 8 4 8-4M4 17l8 4 8-4" /></svg>;
  }
  if (name === "spark") {
    return <svg {...common}><path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3ZM19 16l.6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z" /></svg>;
  }
  if (name === "send") {
    return <svg {...common}><path d="m21 3-7.4 18-3.8-8.8L1 8.4 21 3Z" /><path d="M10 12.2 21 3" /></svg>;
  }
  if (name === "copy") {
    return <svg {...common}><rect x="8" y="8" width="11" height="11" rx="1.5" /><path d="M16 8V6a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h2" /></svg>;
  }
  if (name === "check") {
    return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
  }
  if (name === "close") {
    return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  }
  return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function ProjectVisual({ visual }: { visual: Project["visual"] }) {
  if (visual === "tidecrest") {
    return (
      <div className="project-visual visual-tidecrest">
        <div className="visual-noise" />
        <div className="tidecrest-sun" />
        <div className="tidecrest-horizon" />
        <div className="tidecrest-copy"><span>LIVE / 25</span><strong>Find your<br /><em>north.</em></strong></div>
        <div className="visual-corner">TIDECREST<br /><small>37° 46' 30" N</small></div>
      </div>
    );
  }
  if (visual === "kinetic") {
    return (
      <div className="project-visual visual-kinetic">
        <div className="kinetic-orb orb-one" /><div className="kinetic-orb orb-two" />
        <div className="kinetic-grid" />
        <div className="kinetic-copy"><small>OBJECT / 002</small><strong>FORM<br /><span>FOLLOWS</span><br />FEELING</strong></div>
        <div className="kinetic-product" />
      </div>
    );
  }
  if (visual === "house") {
    return (
      <div className="project-visual visual-house">
        <div className="visual-noise" />
        <div className="tidecrest-sun" />
        <div className="tidecrest-horizon" />
        <div className="tidecrest-copy"><span>PRIVATE RESIDENCE / 01</span><strong>Walk the<br /><em>house.</em></strong></div>
        <div className="visual-corner">AURELIA HOUSE<br /><small>WATERFRONT</small></div>
      </div>
    );
  }
  if (visual === "dubai") {
    return (
      <div className="project-visual visual-dubai">
        <div className="dubai-skyline" aria-hidden="true" />
        <div className="dubai-copy"><span>BRAND + 3D / DUBAI</span><strong>VÉLORA</strong></div>
        <div className="visual-corner">ULTRA-LUXURY<br /><small>DUBAI REAL ESTATE</small></div>
      </div>
    );
  }
  if (visual === "comply") {
    return (
      <div className="project-visual visual-comply">
        <div className="comply-glow" />
        <div className="comply-top"><span>COMPLYLENS / AI</span><span>DEMO: LIVE</span></div>
        <div className="comply-score"><small>SOC 2 READINESS</small><strong>77%</strong><span>ISO 27001 · 61%</span></div>
        <div className="comply-rows"><span><i>✓</i> Evidence mapped</span><span><i>✓</i> Report ready</span><span><i>✓</i> 25 questions</span></div>
        <div className="comply-foot">Readiness,<br /><em>measured.</em></div>
      </div>
    );
  }
  return (
    <div className="project-visual visual-vertex">
      <div className="vertex-glow" />
      <div className="vertex-top"><span>VERTEX / OS</span><span>STATUS: ONLINE</span></div>
      <div className="vertex-graph"><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="vertex-card"><small>ACTIVE USERS</small><strong>24,891</strong><span>+18.4% <b>↗</b></span></div>
      <div className="vertex-foot">Build better<br /><em>together.</em></div>
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <article className={`project-card project-${project.visual}`}>
      <ProjectVisual visual={project.visual} />
      <div className="project-card-content">
        <div className="project-meta"><span>{project.number} / {project.type}</span><span>{project.year}</span></div>
        <div className="project-title-row"><h3>{project.title}</h3><button className="round-link" onClick={() => onOpen(project)} aria-label={`Open ${project.title} case study`}><Icon name="arrow" size={17} /></button></div>
        <p>{project.description}</p>
        <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.url && <a className="project-live-link" href={project.url} target="_blank" rel="noreferrer">Live website preview <Icon name="external" size={14} /></a>}
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    revealElements.forEach((element) => observer.observe(element));
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject || menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeProject, menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("haseeb@aureliaridge.site");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`New Aurelia Ridge project enquiry from ${form.get("name") || "a new client"}`);
    const body = encodeURIComponent([
      `Name: ${form.get("name") || ""}`,
      `Company: ${form.get("company") || ""}`,
      `Email: ${form.get("email") || ""}`,
      `Project type: ${form.get("projectType") || ""}`,
      `Budget: ${form.get("budget") || ""}`,
      `Timeline: ${form.get("timeline") || ""}`,
      "",
      `Project brief: ${form.get("message") || ""}`,
    ].join("\\n"));
    window.location.href = `mailto:haseeb@aureliaridge.site?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <aside className="side-rail" aria-hidden="true"><span>INDEPENDENT DIGITAL DEVELOPER</span><b>© 2026 AURELIA RIDGE / 01</b></aside>

      <header className={`site-header ${scrolled ? "header-scrolled" : ""}`}>
        <a href="#top" className="brand" onClick={closeMenu} aria-label="Aurelia Ridge home"><span className="brand-mark">A/</span><span>AURELIA RIDGE</span></a>
        <nav className={menuOpen ? "nav-open" : ""}>
          <a href="#work" onClick={closeMenu}><span>01</span>Work</a>
          <a href="#pilot" onClick={closeMenu}><span>02</span>Pilot</a>
          <a href="#services" onClick={closeMenu}><span>03</span>Capabilities</a>
          <a href="#about" onClick={closeMenu}><span>04</span>About</a>
          <a href="#why-aurelia-ridge" onClick={closeMenu}><span>05</span>Why Aurelia Ridge</a>
          <a href="#message" onClick={closeMenu}><span>06</span>CEO message</a>
          <a href="#contact" onClick={closeMenu}><span>07</span>Contact</a>
        </nav>
        <a className="header-availability" href="#contact"><i /> Available for work <Icon name="arrow" size={15} /></a>
        <button className={`menu-toggle ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}><Icon name={menuOpen ? "close" : "menu"} size={21} /></button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-background" aria-hidden="true"><div className="hero-glow" /><div className="hero-grid" /><div className="hero-cross cross-one">+</div><div className="hero-cross cross-two">+</div></div>
          <div className="hero-content">
            <div className="hero-kicker"><span className="eyebrow-line" /> <span>Interactive 3D websites for real estate — walkable towers &amp; residences</span><span className="hero-year">( 2026 )</span></div>
            <div className="hero-heading-wrap">
              <h1><span>WALKABLE 3D</span><span>WEBSITES FOR</span><span className="hero-accent">PROPERTY</span><span>DEVELOPERS<span className="hero-period">.</span></span></h1>
              <div className="hero-side-note"><span>(scroll to explore)</span><strong>Scroll<br />down <Icon name="arrow" size={16} /></strong></div>
            </div>
            <div className="hero-actions"><a className="hero-action hero-action-primary" href="https://www.aureliaridge.site/" target="_blank" rel="noreferrer">Enter the tower — live demo <Icon name="external" size={16} /></a><a className="hero-action hero-action-secondary" href={CALL_LINK}>Book a 15-minute call <Icon name="arrow" size={16} /></a></div>
            <div className="hero-pills"><span>Available for new pilots</span><span>Remote — Dubai · Riyadh · London · Worldwide</span></div>
            <div className="hero-bottom">
              <p>Buyers explore your tower in the browser before it is built. Pilot: one walkable unit in 7 days, $1,500.</p>
              <a className="hero-poster" href="https://www.aureliaridge.site/" target="_blank" rel="noreferrer" aria-label="Enter the Tidecrest tower — live demo">
                <span className="hero-poster-visual"><span className="tidecrest-sun" /><span className="tidecrest-horizon" /><span className="hero-poster-copy"><span>TIDECREST / 20 FLOORS</span><strong>Walk the tower</strong></span></span>
                <span className="hero-poster-cta">Enter the tower <Icon name="external" size={14} /></span>
              </a>
              <div className="hero-steps"><span>Walk it in 60 seconds</span><ol><li><b>1</b> Click a floor</li><li><b>2</b> Ride the lift</li><li><b>3</b> Open the apartment</li></ol></div>
            </div>
          </div>
        </section>

        <div className="marquee" aria-label="Services"><div className="marquee-track"><span>FRONTEND DEVELOPMENT</span><b>✳</b><span>INTERACTION DESIGN</span><b>✳</b><span>WEBGL / 3D</span><b>✳</b><span>DIGITAL SYSTEMS</span><b>✳</b><span>FRONTEND DEVELOPMENT</span><b>✳</b><span>INTERACTION DESIGN</span><b>✳</b><span>WEBGL / 3D</span><b>✳</b></div></div>

        <section className="intro section-pad" id="about">
          <div className="section-label"><span>01</span><i /> A little about me</div>
          <div className="intro-layout">
            <Reveal className="intro-statement"><h2>I build the <em>digital layer</em> between good ideas and the people they’re for.</h2></Reveal>
            <Reveal className="intro-copy"><p>I’m a developer with a designer’s eye and a healthy obsession with the details. I partner with product brands, premium real-estate teams, and digital-first companies across the United States and worldwide to turn rough ideas into clear, expressive, high-performing 3D websites and WebGL experiences.</p><p className="copy-muted">From the first line of code to the last pixel, every choice should make the product feel more like itself.</p><a className="text-link" href="#contact">Let’s work together <Icon name="arrow" size={16} /></a><a className="text-link" href="/services/usa-3d-website-development/">For US-based teams <Icon name="arrow" size={16} /></a></Reveal>
          </div>
          <div className="stat-row"><div><strong>06<span>+</span></strong><span>Years building<br />for the web</span></div><div><strong>24<span>+</span></strong><span>Projects shipped<br />with good people</span></div><div><strong>∞</strong><span>Curiosity left<br />in the tank</span></div></div>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-head"><div className="section-label"><span>02</span><i /> Selected work</div><p>A few things I’ve helped bring to life.<br />The full archive is below.</p></div>
          <div className="projects-grid">{PROJECTS.map((project, index) => <Reveal key={project.title} className={index === 1 ? "reveal-delay" : index === 2 ? "reveal-delay-2" : ""}><ProjectCard project={project} onOpen={setActiveProject} /></Reveal>)}</div>
          <div className="work-footer"><span>06 featured — the full archive holds all 26 projects</span><a href="/work/" className="outline-link">View the full archive <Icon name="arrow" size={16} /></a></div>
        </section>


        <section className="pilot section-pad" id="pilot">
          <div className="section-label"><span>03</span><i /> The pilot</div>
          <div className="pilot-heading"><Reveal><h2>One walkable unit.<br />Seven days. <em>$1,500.</em></h2></Reveal><p>A pilot that proves the idea on one unit before you commit to a full tower. Buyers walk it in the browser; you see exactly what you are buying.</p></div>
          <div className="pilot-grid">
            <Reveal><div className="pilot-card"><span>01 / WHAT YOU GET</span><h3>One walkable 3D unit</h3><p>Floor picker, lift journey, corridor and an openable apartment — built from your floor plans, in your brand.</p></div></Reveal>
            <Reveal className="reveal-delay"><div className="pilot-card"><span>02 / WHAT I NEED</span><h3>Your plans and brand</h3><p>Floor plans, renders or reference images, and your brand assets. One short call to agree the unit and the look.</p></div></Reveal>
            <Reveal className="reveal-delay-2"><div className="pilot-card"><span>03 / WHAT IT COSTS</span><h3>$1,500 — $750 to start</h3><p>Seven days from plans to a live unit. Revisions are agreed before the build starts; a full tower is quoted per project.</p></div></Reveal>
          </div>
          <div className="pilot-steps">
            <span>HOW IT WORKS</span>
            <ol>
              <li><b>Day 0</b><strong>Send your plans</strong><span>Floor plans, renders, brand — and one short call.</span></li>
              <li><b>Days 1–6</b><strong>One unit, built</strong><span>Walkable in the browser, with a preview mid-week.</span></li>
              <li><b>Day 7</b><strong>Review and go live</strong><span>Review it, agree the revisions, and launch.</span></li>
            </ol>
          </div>
          <div className="pilot-cta">
            <a className="hero-action hero-action-primary" href={CALL_LINK}>Book a 15-minute call <Icon name="arrow" size={16} /></a>
            <a className="hero-action hero-action-secondary" href="/services/">See the pilot, in full <Icon name="arrow" size={16} /></a>
            <span>By email — tell me a time that suits you.</span>
          </div>
          <div className="faq">
            <h3>Questions, answered.</h3>
            <div className="faq-list">
         <details><summary>How much does a 3D website cost?</summary><p>A walkable 3D unit pilot costs $1,500 ($750 to start) and takes 7 days. As a market reference, third-party 2026 guides put a typical interactive 3D feature at $8,000–$30,000 and a studio hero scene at $20,000–$50,000+. A full tower is quoted per project.</p></details>
         <details><summary>How long does a walkable 3D unit take to build?</summary><p>7 days for the pilot: one walkable unit with a floor picker, lift journey, corridor and an openable apartment. A full tower is quoted per project.</p></details>
         <details><summary>What do you need from us to start?</summary><p>Floor plans, renders or reference images, and your brand assets. One short call to agree the unit and the look, then the build starts.</p></details>
         <details><summary>Will it work on a phone?</summary><p>Yes. The site opens with a static poster and real text; the 3D scene loads only when you tap “Enter the tower”, and it is built to run on a phone as well as a desktop.</p></details>
         <details><summary>Who owns the 3D model?</summary><p>Ownership is agreed in writing before the build starts. The pilot is built for your development, and the model and site are handed over to you.</p></details>
         <details><summary>What is the difference between a virtual tour and a real-time 3D walkthrough?</summary><p>A virtual tour is a set of 360° photos. A real-time 3D walkthrough is a live 3D model: you walk, stop anywhere, tap a surface to inspect its material, and look around 360°.</p></details>
            </div>
          </div>
        </section>
        <section className="services section-pad" id="services">
          <div className="section-label"><span>04</span><i /> What I do</div>
          <div className="services-heading"><Reveal><h2>Clear thinking.<br /><em>Careful craft.</em></h2></Reveal><p>Aurelia Ridge is a 3D website and WebGL development studio. I use React, Three.js, and TypeScript to create fast, accessible experiences that make ambitious brands easier to understand and remember.</p></div>
          <div className="service-list">{SERVICES.map((service) => <Reveal key={service.number}><div className="service-row"><span className="service-number">{service.number}</span><div className="service-icon"><Icon name={service.icon} size={21} /></div><h3><a href={service.url}>{service.title}</a></h3><p>{service.copy}</p><Icon name="arrow" size={20} /></div></Reveal>)}</div>
          <div className="stack-row"><span className="stack-label">TOOLS I LIKE</span><div>{STACK.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
          <div className="performance-panel"><div className="performance-heading"><span>PERFORMANCE / 01</span><strong>Immersion without the wait.</strong></div><div className="performance-grid"><div><span>01 / ADAPTIVE RENDERING</span><p>Real-time visuals are layered onto a useful HTML experience, with a static path when a device cannot support WebGL.</p></div><div><span>02 / ACCESSIBLE MOTION</span><p>Motion responds to reduced-motion preferences, keyboard navigation, and the content hierarchy.</p></div><div><span>03 / QA BEFORE LAUNCH</span><p>Mobile testing, Lighthouse checks, and a measured handoff keep the experience beautiful after it ships.</p></div></div><p className="performance-budget">Performance budget (targets, measured on a mid-range phone): LCP ≤ 2.5 s · CLS ≤ 0.1 · 3D loads on click · under 100 draw calls on mobile.</p></div>
        </section>

        <section className="why-aurelia-ridge section-pad" id="why-aurelia-ridge">
          <div className="section-label"><span>05</span><i /> Why Aurelia Ridge</div>
          <div className="why-heading"><Reveal><h2>Premium output.<br /><em>Direct collaboration.</em></h2></Reveal><p>You get the craft of a creative studio with a shorter line between the idea, the code, and the person making the call.</p></div>
          <div className="why-grid"><Reveal><div><span>01 / DIRECT COMMUNICATION</span><h3>One senior partner from first sketch to launch.</h3><p>No account-manager relay. Clear decisions, fast feedback, and a developer who understands the reason behind the brief.</p></div></Reveal><Reveal className="reveal-delay"><div><span>02 / DESIGN + DEVELOPMENT</span><h3>The visual idea and the technical reality stay together.</h3><p>Direction, interaction, and implementation are shaped as one system instead of being handed between teams.</p></div></Reveal><Reveal className="reveal-delay-2"><div><span>03 / PERFORMANCE MINDED</span><h3>WebGL that still respects the person on a phone.</h3><p>Every immersive layer has a useful fallback, a mobile plan, and a reason to exist.</p></div></Reveal><Reveal><div><span>04 / CLEAR NEXT STEPS</span><h3>A process you can explain to your team.</h3><p>Scope, milestones, review points, and launch support are visible before the work gets complicated.</p></div></Reveal></div>
        </section>

        <section className="ceo-message section-pad" id="message">
          <div className="section-label"><span>06</span><i /> A note from the CEO</div>
          <div className="ceo-layout">
            <Reveal className="ceo-portrait-wrap"><div className="ceo-portrait"><img className="ceo-photo" src="/ceo-photo.jpeg" alt="Haseeb Riasat, CEO and Lead Developer at Aurelia Ridge" onLoad={(event) => event.currentTarget.parentElement?.classList.add("has-photo")} onError={(event) => { event.currentTarget.style.display = "none"; }} /><div className="ceo-orbit orbit-a" /><div className="ceo-orbit orbit-b" /><span className="ceo-initials">HR<span>.</span></span><span className="ceo-portrait-label">AURELIA RIDGE / FOUNDER<br />CREATING WITH INTENT</span><span className="ceo-portrait-index">04 — 26</span></div></Reveal>
            <Reveal className="ceo-copy reveal-delay"><p className="ceo-kicker">From the desk of the CEO</p><h2>Build with purpose.<br /><em>Ship with care.</em></h2><p className="ceo-body">Every project starts with a question: how can this feel more human? At Aurelia Ridge, we believe the best digital work is not built to impress for a moment. It is built to make the right thing easier to understand, use, and remember.</p><p className="ceo-body">My role is to keep the vision clear, the process honest, and the details moving in the same direction. The result should feel unmistakably yours — and work beautifully for the people you want to reach.</p><div className="ceo-signoff"><span>— Haseeb Riasat</span><small>CEO &amp; Lead Developer</small></div></Reveal>
          </div>
        </section>

        <section className="manifesto section-pad"><div className="manifesto-glow" /><div className="section-label"><span>07</span><i /> The approach</div><Reveal><h2>Less noise.<br /><span>More signal<span className="accent-dot">.</span></span></h2></Reveal><div className="manifesto-foot"><p>Good digital work should feel obvious in hindsight. I bring structure to the messy middle and make sure the end result is as useful as it is memorable.</p><span>— Aurelia Ridge / studio notes</span></div></section>

        <section className="contact section-pad" id="contact">
          <div className="section-label"><span>08</span><i /> Start a conversation</div>
          <div className="contact-grid"><Reveal><h2>Have something<br /><em>worth building?</em></h2><p className="contact-lede">Tell me a little about it. I’ll get back to you within two working days.</p><div className="contact-details"><a href="mailto:haseeb@aureliaridge.site">haseeb@aureliaridge.site <Icon name="arrow" size={16} /></a><a href={CALL_LINK}>Book a 15-minute call <Icon name="arrow" size={16} /></a><span>Remote studio · Dubai, Riyadh, London &amp; worldwide</span></div></Reveal><Reveal className="reveal-delay"><div className="contact-form-wrap">{sent ? <div className="success-message"><span className="success-icon"><Icon name="check" size={22} /></span><h3>Your brief is ready.</h3><p>Your email app should open with the project details. If it doesn’t, send a note directly to haseeb@aureliaridge.site.</p><button className="text-link" onClick={() => setSent(false)}>Send another <Icon name="arrow" size={16} /></button></div> : <form onSubmit={handleSubmit}><div className="form-two-up"><label><span>Your name</span><input type="text" name="name" placeholder="Jane Smith" required /></label><label><span>Company</span><input type="text" name="company" placeholder="Company name" /></label></div><label><span>Email address</span><input type="email" name="email" placeholder="jane@company.com" required /></label><div className="form-two-up"><label><span>Project type</span><select name="projectType" defaultValue=""><option value="" disabled>Select one</option><option>3D website</option><option>WebGL experience</option><option>Product configurator</option><option>Other digital project</option></select></label><label><span>Timeline</span><select name="timeline" defaultValue=""><option value="" disabled>When do you want to launch?</option><option>As soon as possible</option><option>1–3 months</option><option>3–6 months</option><option>Just exploring</option></select></label></div><label><span>Budget range</span><select name="budget" defaultValue=""><option value="" disabled>Choose a range</option><option>Under $3,000</option><option>$3,000–$8,000</option><option>$8,000–$20,000</option><option>$20,000+</option><option>Not sure yet</option></select></label><label><span>Tell me about the project</span><textarea name="message" placeholder="A few words about what you’re working on..." rows={3} required /></label><button className="submit-button" type="submit">Open project enquiry <Icon name="send" size={17} /></button></form>}</div></Reveal></div>
          <div className="contact-bottom"><span>Prefer email?</span><button onClick={handleCopy} className="email-copy">{copied ? <Icon name="check" size={15} /> : <Icon name="copy" size={15} />} {copied ? "Copied to clipboard" : "Copy haseeb@aureliaridge.site"}</button><span className="contact-mark">A/</span></div>
        </section>
      </main>

      <footer className="site-footer"><a href="#top" className="brand"><span className="brand-mark">A/</span><span>AURELIA RIDGE</span></a><span>© 2026 Aurelia Ridge · Interactive 3D websites for property developers in Dubai, Riyadh, London &amp; worldwide</span><div><a href={CALL_LINK}>Book a call <Icon name="arrow" size={13} /></a><a href="https://github.com/Haseebriasat7767" target="_blank" rel="noreferrer">GitHub <Icon name="external" size={13} /></a><a href="mailto:haseeb@aureliaridge.site">Email <Icon name="arrow" size={13} /></a></div></footer>

      {activeProject && <div className="modal-backdrop" role="presentation" onClick={() => setActiveProject(null)}><div className="project-modal" role="dialog" aria-modal="true" aria-label={`${activeProject.title} case study`} onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close case study"><Icon name="close" size={20} /></button><ProjectVisual visual={activeProject.visual} /><div className="modal-content"><div className="project-meta"><span>{activeProject.number} / {activeProject.type}</span><span>{activeProject.year}</span></div><h2>{activeProject.title}</h2><p>{activeProject.description}</p><div className="tag-list">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{activeProject.caseStudyUrl && <a className="text-link" href={activeProject.caseStudyUrl}>Read full case study <Icon name="arrow" size={15} /></a>}{activeProject.url && <a className="text-link" href={activeProject.url} target="_blank" rel="noreferrer">View live project <Icon name="external" size={15} /></a>}</div></div></div>}
    </div>
  );
}
