import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  HeartPulse,
  Mail,
  Menu,
  Monitor,
  Workflow,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const serviceIcons = [Bot, Workflow, Monitor, HeartPulse]
const serviceColors = ['service-teal', 'service-sage', 'service-ivory', 'service-navy']

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="font-serif">{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  )
}

function Navigation() {
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="wordmark" href="#home" aria-label="Bella Idemudia, home">
          <span className="wordmark-mark">B<span>.</span></span>
          <span className="wordmark-name">Bella Idemudia</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">Let&apos;s connect <ArrowUpRight aria-hidden="true" size={15} /></a>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><Menu size={21} aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation">
            <a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
          </nav>
        </details>
      </div>
    </header>
  )
}

function Portrait() {
  return (
    <div className="portrait-frame">
      <div className="portrait-art">
        <Image src="/images/bella-portrait.jpg.jpeg" alt="Bella Idemudia, physiotherapy graduate" fill sizes="(max-width: 640px) 100vw, 430px" className="portrait-image" priority />
        <div className="portrait-index font-mono">B / 01</div>
      </div>
      <div className="portrait-note"><span className="status-dot" /> Curious by nature, grounded in care.</div>
    </div>
  )
}

function Hero({ intro, role }: { intro: string; role: string }) {
  return (
    <section className="hero" id="home">
      <div className="hero-inner page-width">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="kicker-line" /> {role}</p>
          <h1 className="font-serif">Where care meets <span>curiosity.</span></h1>
          <p className="hero-description">{intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a className="button button-outline" href="#contact">Get in touch <ArrowDownRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="hero-footnote"><span>01</span><span>HEALTHCARE, REIMAGINED</span><span className="footnote-rule" /></div>
        </div>
        <Portrait />
      </div>
      <div className="hero-bottom page-width"><span>BASED IN NIGERIA</span><span>OPEN TO COLLABORATION <ArrowDownRight size={13} aria-hidden="true" /></span></div>
    </section>
  )
}

function About({ copy }: { copy: string }) {
  return (
    <section className="about section-pad" id="about">
      <div className="page-width about-grid">
        <div className="about-aside"><p className="eyebrow">A LITTLE ABOUT ME</p><div className="about-photo"><Image src="/images/bella-portrait.jpg.jpeg" alt="Bella Idemudia in her physiotherapy coat" fill sizes="(max-width: 640px) 230px, 250px" className="about-image" /></div><p className="about-aside-note">A human-centred perspective, shaped by health and a growing curiosity for technology.</p></div>
        <div className="about-main">
          <h2 className="font-serif">Different disciplines.<br /><span>One human focus.</span></h2>
          <p>{copy}</p>
          <a className="text-link" href="#contact">A little more about my journey <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

function WhatIDo({ items }: { items: { title: string; description: string; icon: string }[] }) {
  return (
    <section className="services section-pad" id="services">
      <div className="page-width">
        <SectionHeading eyebrow="AREAS I’M EXPLORING" title="Making useful things, thoughtfully." intro="A growing set of capabilities at the intersection of people, care, and digital tools." />
        <div className="service-grid">
          {items.map((item, index) => {
            const Icon = serviceIcons[index % serviceIcons.length]
            return <article className={`service-card ${serviceColors[index % serviceColors.length]}`} key={item.title}>
              <div className="service-card-top"><span className="service-icon"><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></span><span className="service-arrow"><ArrowUpRight size={17} aria-hidden="true" /></span></div>
              <h3>{item.title}</h3><p>{item.description}</p>
            </article>
          })}
        </div>
      </div>
    </section>
  )
}

function Skills({ groups }: { groups: { label: string; skills: string[] }[] }) {
  return (
    <section className="skills section-pad" id="skills">
      <div className="page-width skills-layout">
        <SectionHeading eyebrow="TOOLS & PRACTICE" title="Learning by making." intro="A snapshot of tools and subject areas I’m working with and learning." />
        <div className="skill-groups">{groups.map((group) => <div className="skill-group" key={group.label}><h3>{group.label}</h3><div className="tag-list">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div></div>)}</div>
      </div>
    </section>
  )
}

function ProjectVisual({ index, image, alt, concept = false }: { index: number; image?: string; alt?: string; concept?: boolean }) {
  return <div className={`project-visual project-visual-${index % 3}${image ? ' has-project-image' : ''}`} role="img" aria-label={alt ?? 'Project screenshot placeholder'}>
    {image ? <Image src={image} alt={alt ?? ''} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw" className="project-image" /> : <>
      <div className="mock-window"><div className="mock-top"><span /><span /><span /><i>PROJECT PREVIEW</i></div><div className="mock-content"><div className="mock-sidebar"><b /><b /><b /></div><div className="mock-main"><div className="mock-title" /><div className="mock-row"><span /><span /></div><div className="mock-row short"><span /><span /></div><div className="mock-block" /></div></div></div>
      <span className="visual-placeholder-label">SCREENSHOT PLACEHOLDER</span>
    </>}
    {concept && <span className="visual-placeholder-label concept-label">CONCEPT</span>}
  </div>
}

function Projects({ projects }: { projects: { slug: string; title: string; description: string; status: string; tags: string[] }[] }) {
  return (
    <section className="projects section-pad" id="projects">
      <div className="page-width">
        <div className="projects-heading"><SectionHeading eyebrow="SELECTED WORK" title="Ideas in progress." intro="Early work and explorations. Project details and visuals will be added as each piece takes shape." /><a className="text-link projects-link" href="#contact">Discuss a project <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.slug}>
          <ProjectVisual
            index={index}
            image={project.slug === 'naija-kitchen-chatbot' ? '/images/naija-kitchen.png.png' : project.slug === 'apartment-booking' ? '/images/apartment-booking.png.png' : project.slug === 'physiocount' ? '/images/physiocount.png.png' : undefined}
            alt={project.slug === 'naija-kitchen-chatbot' ? 'Naija Kitchen website with the chatbot open' : project.slug === 'apartment-booking' ? 'ShortStay apartment booking website concept' : project.slug === 'physiocount' ? 'PhysioCount clinic dashboard concept' : undefined}
            concept={project.slug === 'physiocount'}
          />
          <div className="project-info"><div className="project-title-row"><h3>{project.title}</h3><span className="project-status">{project.status}</span></div><p>{project.description}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        </article>)}</div>
      </div>
    </section>
  )
}

function Learning({ items, product }: { items: { title: string; provider: string; date: string }[]; product: { title: string; description: string; status: string } }) {
  return <section className="learning section-pad" id="learning"><div className="page-width learning-grid">
    <div className="cert-panel"><SectionHeading eyebrow="LEARNING IN PUBLIC" title="Curiosity, with structure." /><div className="cert-list">{items.map((item) => <article className="cert-item" key={item.title}><span className="cert-icon"><BrainCircuit size={18} aria-hidden="true" /></span><div><h3>{item.title}</h3><p>{item.provider} <span>·</span> {item.date}</p></div><ArrowUpRight size={16} aria-hidden="true" /></article>)}</div><p className="placeholder-note">Certificate details and dates are placeholders until confirmed.</p></div>
    <article className="product-panel"><div className="product-cover"><Image src="/images/child-health-ebook.png.jpeg" alt="When Movement Comes Late: A Parent’s Guide to Cerebral Palsy, Hope, and Physiotherapy Progress" fill sizes="(max-width: 640px) 42vw, (max-width: 900px) 240px, 180px" className="product-image" /></div><div className="product-copy"><p className="eyebrow">DIGITAL PRODUCT</p><h2>Care knowledge,<br />made approachable.</h2><p>{product.description}</p><span className="product-status">{product.status}</span></div></article>
  </div></section>
}

function Contact({ email, socials }: { email?: string; socials: { linkedin?: string; instagram?: string } }) {
  return <section className="contact section-pad" id="contact"><div className="page-width contact-grid">
    <div className="contact-copy"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s make something <span>meaningful.</span></h2><p>Open to thoughtful conversations, ideas, and opportunities across healthcare and technology.</p><div className="social-links">{socials.linkedin ? <a href={socials.linkedin} aria-label="LinkedIn profile"><span aria-hidden="true">in</span></a> : <span className="social-placeholder" aria-label="LinkedIn profile link to be added">in</span>}{socials.instagram ? <a href={socials.instagram} aria-label="Instagram profile"><span aria-hidden="true">ig</span></a> : <span className="social-placeholder" aria-label="Instagram profile link to be added">ig</span>}</div></div>
    <div className="contact-form-wrap"><div className="form-heading"><Mail size={18} aria-hidden="true" /><span>START A CONVERSATION</span></div><form className="contact-form"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" placeholder="Name placeholder" disabled /><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" placeholder="Email placeholder" disabled /><label htmlFor="contact-message">What’s on your mind?</label><textarea id="contact-message" name="message" placeholder="Message placeholder" rows={3} disabled /><button className="button button-primary" type="button" disabled>Contact setup coming next <ArrowRight size={16} aria-hidden="true" /></button><p className="form-note">The form is a visual placeholder. Add a confirmed email address and delivery method in the content phase.</p>{email && <a className="email-fallback" href={`mailto:${email}`}>Or email me directly <ArrowUpRight size={14} aria-hidden="true" /></a>}</form></div>
  </div></section>
}

function Footer({ socials }: { socials: { linkedin?: string; instagram?: string } }) {
  return <footer className="site-footer"><div className="page-width footer-main"><Link className="footer-wordmark" href="#home">Bella Idemudia<span>.</span></Link><p>Physiotherapy graduate exploring healthcare, AI & digital technology.</p><div className="footer-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a>{socials.linkedin ? <a href={socials.linkedin}>LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a> : <span className="footer-placeholder">LinkedIn profile to add</span>}{socials.instagram ? <a href={socials.instagram}>Instagram <ArrowUpRight size={13} aria-hidden="true" /></a> : <span className="footer-placeholder">Instagram profile to add</span>}</div></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Bella Idemudia</span><span>MADE WITH CARE & CURIOSITY</span><a href="#home">BACK TO TOP ↑</a></div></footer>
}

type HomeData = {
  name: string; role: string; heroIntro: string; about: string;
  services: { title: string; description: string; icon: string }[];
  skillGroups: { label: string; skills: string[] }[];
  certifications: { title: string; provider: string; date: string }[];
  product: { title: string; description: string; status: string };
  email?: string; linkedin?: string; instagram?: string;
}

export default function PortfolioSite({ home, projects }: { home: HomeData; projects: { slug: string; title: string; description: string; status: string; tags: string[] }[] }) {
  return <><Navigation /><main><Hero intro={home.heroIntro} role={home.role} /><About copy={home.about} /><WhatIDo items={home.services} /><Skills groups={home.skillGroups} /><Projects projects={projects} /><Learning items={home.certifications} product={home.product} /><Contact email={home.email} socials={{ linkedin: home.linkedin, instagram: home.instagram }} /></main><Footer socials={{ linkedin: home.linkedin, instagram: home.instagram }} /></>
}
