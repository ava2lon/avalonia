"use client";

import { useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Bot,
  Check, Code2, Command, Github, Layers3, Menu, Workflow, X,
} from "lucide-react";

const projects = [
  {
    number: "01", name: "MediaRouter", category: "AI & MEDIA INFRASTRUCTURE",
    description: "A unified control plane for media workflows, integrations and content operations.",
    detail: "MediaRouter brings disconnected media tools into one operational workspace. The product direction focuses on reusable integrations, job orchestration, API-key management and a dependable foundation for AI-assisted media workflows.",
    outcome: "A clearer path from scattered tools to a managed, observable workflow.",
    stack: ["Next.js", "Supabase", "AI", "Automation"], mark: "MR", theme: "media",
    status: "IN DEVELOPMENT", href: "https://mediarouter.vercel.app",
  },
  {
    number: "02", name: "ConversationHub", category: "CUSTOMER COMMUNICATIONS",
    description: "A multi-tenant workspace for WhatsApp business conversations and operations.",
    detail: "ConversationHub explores a shared inbox and operational layer for businesses managing customer conversations. The architecture is designed around tenant isolation, connected business accounts and the official WhatsApp Cloud API.",
    outcome: "A foundation for bringing customer messaging and business workflows together.",
    stack: ["WhatsApp Cloud API", "Supabase", "SaaS"], mark: "CH", theme: "chat",
    status: "IN DEVELOPMENT", href: "https://conversationhub.vercel.app",
  },
  {
    number: "03", name: "Ruphl", category: "DIGITAL COMMERCE",
    description: "A commerce experience shaped around a clean storefront and practical operations.",
    detail: "Ruphl is a digital commerce initiative focused on making product discovery and online selling feel straightforward, with room to grow into inventory and operational tooling.",
    outcome: "A simple customer-facing storefront with a practical business mindset.",
    stack: ["WordPress", "Commerce", "Product"], mark: "R", theme: "ruphl",
    status: "CONCEPT", href: "https://ruphl.wordpress.com",
  },
];

const services = [
  { icon: Code2, n: "01", title: "Product engineering", text: "Web applications, APIs and software foundations built for real use." },
  { icon: Bot, n: "02", title: "Applied AI", text: "AI integrations, assistants and agent workflows with controlled execution." },
  { icon: Workflow, n: "03", title: "Workflow automation", text: "Connected systems that reduce repetitive work and improve operations." },
  { icon: Layers3, n: "04", title: "Platform architecture", text: "Data, integrations and infrastructure designed to evolve cleanly." },
];

const principles = [
  ["Clarity before complexity", "Start with the actual problem. Keep the solution understandable."],
  ["Useful beats impressive", "Technology earns its place by making something meaningfully better."],
  ["Reliability is a feature", "Treat edge cases, observability and maintainability as part of the product."],
];

const stack = ["TypeScript", "Next.js", "React", "Node.js", "Python", "Supabase", "PostgreSQL", "n8n", "REST APIs", "AI / LLMs", "Vercel", "GitHub"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const closeMenu = () => setMenuOpen(false);
  async function copyHandle() {
    try {
      await navigator.clipboard.writeText("ava2lon");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "https://github.com/ava2lon";
    }
  }

  return (
    <main id="top">
      <div className="topline"><span className="status-dot" /> INDEPENDENT SOFTWARE STUDIO <span className="topline-sep">/</span> ENGINEERING WHAT'S NEXT</div>
      <header className="site-header">
        <nav className="nav shell" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Avalonia home"><span className="brand-symbol">a<span>.</span></span><span>avalonia</span></a>
          <div className={menuOpen ? "nav-links nav-links-open" : "nav-links"}>
            <a href="#work" onClick={closeMenu}>Work</a><a href="#studio" onClick={closeMenu}>Studio</a><a href="#capabilities" onClick={closeMenu}>Capabilities</a><a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="mobile-link" href="#contact" onClick={closeMenu}>Start a conversation <ArrowUpRight size={15} /></a>
          </div>
          <a className="nav-action" href="#contact">Start a project <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </nav>
      </header>

      <section className="hero shell">
        <div className="hero-content">
          <div className="eyebrow"><span /> SOFTWARE <b>·</b> AI <b>·</b> AUTOMATION</div>
          <h1>Make the<br />complex feel<br /><em>possible.</em></h1>
          <p className="hero-intro">We are Avalonia — an independent software studio building digital products, intelligent systems and automation for the real world.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore selected work <ArrowUpRight size={16} /></a><a className="text-link" href="#studio">Discover the studio <ArrowDownRight size={16} /></a></div>
          <div className="hero-foot"><span><i /> AVAILABLE FOR SELECT PROJECTS</span><span>INDEPENDENT · REMOTE-FIRST</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract Avalonia orbital brand artwork">
          <div className="art-grid" /><div className="art-glow" />
          <div className="ring ring-one" /><div className="ring ring-two" /><div className="ring ring-three" />
          <div className="art-core"><span>a<span>.</span></span></div>
          <span className="art-label art-label-top">✳ &nbsp; SYSTEMS IN MOTION</span><span className="art-label art-label-bottom"><i /> DESIGN / BUILD / ITERATE</span><span className="art-index">AV—001</span>
          <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
        </div>
        <a className="scroll-cue" href="#work">SCROLL TO EXPLORE <ArrowDown size={13} /><span>01 — 04</span></a>
      </section>

      <div className="ticker" aria-label="Studio disciplines"><div className="ticker-track">{[0, 1].map((item) => <div className="ticker-group" key={item}><span>SOFTWARE ENGINEERING</span><Asterisk /><span>APPLIED AI</span><Asterisk /><span>INTELLIGENT AUTOMATION</span><Asterisk /><span>DIGITAL PRODUCTS</span><Asterisk /><span>PLATFORM SYSTEMS</span><Asterisk /></div>)}</div></div>

      <section className="section shell" id="work">
        <div className="section-heading"><div><div className="eyebrow"><span /> SELECTED WORK</div><h2>Built with intent.<br /><em>Made to matter.</em></h2></div><p>A selection of products and experiments addressing practical problems through software and systems thinking.</p></div>
        <div className="project-list">
          {projects.map((project) => <article className="project-row" key={project.number}>
            <a className={"project-visual " + project.theme} href={project.href} target="_blank" rel="noreferrer" aria-label={"Open " + project.name}><span className="visual-grid" /><strong>{project.mark}</strong><small>AVALONIA / {project.number}</small><span className="visual-arrow"><ArrowUpRight size={17} /></span></a>
            <div className="project-info"><div className="project-kicker"><span>{project.number} / {project.category}</span><span className="project-status">{project.status}</span></div><h3><a href={project.href} target="_blank" rel="noreferrer">{project.name}</a><ArrowUpRight size={17} /></h3><p>{project.description}</p><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}
              </div><button className="case-toggle" onClick={() => setExpanded(expanded === project.number ? null : project.number)} aria-expanded={expanded === project.number}>{expanded === project.number ? "Close overview" : "Explore project"} <ArrowDownRight size={14} /></button>
              {expanded === project.number && <div className="case-detail"><p>{project.detail}</p><div><b>PRODUCT DIRECTION</b><span>{project.outcome}</span></div><a href={project.href} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={14} /></a></div>}
            </div>
          </article>)}
        </div>
        <div className="section-note"><Asterisk size={14} /> MORE IN THE WORKS. ALWAYS BUILDING.</div>
      </section>

      <section className="studio-section" id="studio"><div className="shell studio-layout">
        <div className="studio-heading"><div className="eyebrow"><span /> THE STUDIO</div><h2>Small by design.<br /><em>Serious about</em><br />the details.</h2><div className="studio-seal"><Command size={19} /><small>INDEPENDENT<br />BY NATURE</small></div></div>
        <div className="studio-body"><div className="studio-lead">Good technology should make difficult things feel simple.</div><p>Avalonia is a developer-led studio exploring the intersection of software engineering, applied AI and automation. We approach every build with curiosity, clear thinking and a bias toward things that work beyond the demo.</p><p>From an early product idea to a connected business system, the objective stays consistent: build with intent, keep the experience clear and make the underlying technology dependable.</p><div className="studio-signature"><b>a.</b><span>INDEPENDENT THINKING. INTENTIONAL BUILDING.</span></div></div>
      </div></section>

      <section className="section shell" id="capabilities"><div className="section-heading"><div><div className="eyebrow"><span /> WHAT WE DO</div><h2>Engineering for<br /><em>what's next.</em></h2></div><p>The right combination of product thinking and technical execution to take an idea from possibility to practical use.</p></div>
        <div className="service-grid">{services.map(({icon: Icon, n, title, text}) => <article className="service-card" key={n}><div className="service-top"><span>{n}</span><Icon size={21} /></div><h3>{title}</h3><p>{text}</p><i /></article>)}</div>
      </section>

      <section className="principles-section"><div className="shell principles-layout"><div><div className="eyebrow"><span /> HOW WE THINK</div><h2>Principles over<br /><em>shortcuts.</em></h2></div><div className="principles-list">{principles.map(([title, text], i) => <article key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={16} /></article>)}</div></div></section>

      <section className="stack-section"><div className="shell stack-layout"><div><div className="eyebrow"><span /> THE TOOLKIT</div><h2>Tools serve<br /><em>the thinking.</em></h2></div><div><p>We choose technology for reliability, maintainability and the job at hand — not for novelty.</p><div className="stack-tags">{stack.map((item) => <span key={item}>{item}</span>)}</div></div></div></section>

      <section className="contact-section shell" id="contact"><div className="contact-mark">a<span>.</span></div><div className="eyebrow"><span /> HAVE SOMETHING IN MIND?</div><h2>Let's build<br /><em>what matters.</em></h2><p>Have a product to shape, a process to improve or an idea worth exploring? Start a conversation with the studio.</p><div className="contact-actions"><a className="button button-primary" href="https://github.com/ava2lon" target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={16} /></a><button className="button button-outline" onClick={copyHandle}>{copied ? <Check size={16} /> : <Github size={16} />}{copied ? "Handle copied" : "Copy GitHub handle"}</button></div><span className="contact-note">For project enquiries, connect through GitHub.</span></section>

      <footer className="site-footer"><div className="shell footer-main"><a className="brand" href="#top"><span className="brand-symbol">a<span>.</span></span><span>avalonia</span></a><span className="footer-motto">ENGINEERED WITH INTENT.</span><div className="footer-links"><a href="#work">Work</a><a href="#studio">Studio</a><a href="#capabilities">Capabilities</a><a href="https://github.com/ava2lon" target="_blank" rel="noreferrer">GitHub ↗</a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} AVALONIA STUDIO</span><span>INDEPENDENT SOFTWARE STUDIO · BUILT TO BE USEFUL</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
