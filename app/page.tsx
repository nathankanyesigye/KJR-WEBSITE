'use client'

import { FormEvent, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  FileCheck2,
  Globe2,
  Menu,
  MessageCircle,
  MoveRight,
  PackageCheck,
  Phone,
  Route,
  ShieldCheck,
  Ship,
  X,
} from 'lucide-react'

const services = [
  { icon: FileCheck2, label: 'Customs clearance', text: 'Accurate documentation, classification, and URA liaison to keep your cargo moving.' },
  { icon: Ship, label: 'Freight forwarding', text: 'Sea, air, and road freight coordinated from origin to final destination.' },
  { icon: Route, label: 'Transit & cross-border', text: 'Reliable movement across the Mombasa corridor and East Africa.' },
  { icon: PackageCheck, label: 'Warehousing & delivery', text: 'Secure short-term storage and last-mile delivery when you need it.' },
]

const steps = [
  ['01', 'Share your documents', 'Send us your invoice, packing list, and shipment details.'],
  ['02', 'We clear the way', 'Our team handles assessment, customs, and compliance checks.'],
  ['03', 'Move with confidence', 'Your cargo is coordinated through to a confirmed delivery.'],
]

const heroSlides = [
  { src: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&h=900&q=85', alt: 'Cargo containers at a port' },
  { src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&h=900&q=85', alt: 'Shipping containers ready for transport' },
  { src: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1600&h=900&q=85', alt: 'Cargo ship traveling across the water' },
  { src: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d8?auto=format&fit=crop&w=1600&h=900&q=85', alt: 'Truck carrying freight on a highway' },
  { src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&h=900&q=85', alt: 'Warehouse aisle with organized freight' },
]

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&h=600&q=85', alt: 'Containers stacked at a busy port' },
  { src: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d8?auto=format&fit=crop&w=800&h=600&q=85', alt: 'Freight truck on a transport route' },
  { src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&h=600&q=85', alt: 'Organized warehouse storage aisles' },
  { src: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=800&h=600&q=85', alt: 'Cargo vessel leaving the harbor' },
  { src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&h=600&q=85', alt: 'Shipping containers prepared for delivery' },
  { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&h=600&q=85', alt: 'Logistics team collaborating in an office' },
]

const clients = ['Maersk', 'DHL', 'CMA CGM', 'DP World', 'Kuehne+Nagel', 'Bolloré', 'MSC', 'Jumia']

const directors = [
  { name: 'Sarah Kato', title: 'Managing Director', bio: 'Leads KJR with a clear focus on dependable service, regional growth, and long-term client partnerships.', src: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&h=800&q=85' },
  { name: 'Daniel Okello', title: 'Operations Director', bio: 'Brings deep corridor expertise and keeps every clearance, handoff, and delivery moving with precision.', src: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&h=800&q=85' },
  { name: 'Amina Nansubuga', title: 'Client Services Director', bio: 'Builds responsive, transparent relationships that give clients confidence at every stage of the journey.', src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&h=800&q=85' },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [isPaused])

  function navigateCarousel(nextSlide: number) {
    setActiveSlide((nextSlide + heroSlides.length) % heroSlides.length)
    setIsPaused(true)
    window.setTimeout(() => setIsPaused(false), 6500)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="KJR Investments home">
            <span className="brand-mark">KJR</span>
            <span className="brand-copy"><strong>INVESTMENTS</strong><small>Clearing & Forwarding</small></span>
          </a>
          <button className="menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
            {['About', 'Services', 'Process', 'Industries', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Get a quote <ArrowUpRight size={16} /></a>
          </nav>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-carousel" aria-label="KJR logistics highlights">
          {heroSlides.map((slide, index) => <img key={slide.src} className={`hero-slide ${index === activeSlide ? 'active' : ''}`} src={slide.src} alt={slide.alt} />)}
          <div className="hero-overlay" />
          <div className="carousel-controls">
            <button type="button" className="carousel-arrow" aria-label="Previous hero image" onClick={() => navigateCarousel(activeSlide - 1)}><ChevronLeft size={20} /></button>
            <button type="button" className="carousel-arrow" aria-label="Next hero image" onClick={() => navigateCarousel(activeSlide + 1)}><ChevronRight size={20} /></button>
          </div>
          <div className="carousel-dots" aria-label="Choose hero image">
            {heroSlides.map((slide, index) => <button type="button" key={slide.alt} className={`carousel-dot ${index === activeSlide ? 'active' : ''}`} aria-label={`Go to hero image ${index + 1}`} aria-current={index === activeSlide ? 'true' : undefined} onClick={() => navigateCarousel(index)} />)}
          </div>
        </div>
        <div className="container hero-content">
          <p className="eyebrow light"><span /> East Africa logistics partner</p>
          <h1>Moving what<br /><em>matters.</em></h1>
          <p className="hero-lead">Reliable clearing and forwarding for businesses that cannot afford delays.</p>
          <div className="hero-actions"><a className="button button-amber" href="#contact">Get a quote <ArrowUpRight size={17} /></a><a className="text-link light" href="#services">Explore our services <MoveRight size={17} /></a></div>
          <div className="hero-proof"><div><strong>12+</strong><span>Years of experience</span></div><div><strong>24/7</strong><span>Shipment support</span></div><div><strong>4</strong><span>Key corridors served</span></div></div>
        </div>
        <div className="scroll-cue"><span>Scroll to explore</span><ChevronDown size={17} /></div>
      </section>

      <section id="about" className="section about-section"><div className="container about-grid"><div><p className="eyebrow"><span /> About KJR</p><h2>The dependable link between your cargo and its destination.</h2></div><div className="about-copy"><p className="lead">At KJR Investments, we simplify the complex. From the first document to the final delivery, our team brings local knowledge, careful coordination, and clear communication to every shipment.</p><p>Based in Uganda, we support importers, exporters, and growing businesses across East Africa with practical logistics solutions that keep their operations on schedule.</p><a className="text-link dark" href="#contact">Talk to our team <MoveRight size={17} /></a></div></div></section>

      <section id="services" className="section services-section"><div className="container"><div className="section-heading"><div><p className="eyebrow"><span /> What we do</p><h2>Everything cleared.<br />Every mile considered.</h2></div><p>One accountable partner for the details that keep your supply chain moving.</p></div><div className="service-grid">{services.map(({ icon: Icon, label, text }) => <article className="service-card" key={label}><div className="icon-box"><Icon size={22} strokeWidth={1.7} /></div><h3>{label}</h3><p>{text}</p><a href="#contact" aria-label={`Learn more about ${label}`}><ArrowUpRight size={18} /></a></article>)}</div></div></section>

      <section id="work" className="section work-section"><div className="container"><div className="section-heading"><div><p className="eyebrow"><span /> In motion</p><h2>Our Work</h2></div><p>A closer look at the people, places, and cargo that keep the region connected.</p></div><div className="gallery-grid">{galleryImages.map((image) => <button type="button" className="gallery-item" key={image.src} onClick={() => setLightboxImage(image)}><img src={image.src} alt={image.alt} /><span>View image <ArrowUpRight size={16} /></span></button>)}</div></div></section>

      <section id="clients" className="section clients-section"><div className="container"><div className="section-heading"><div><p className="eyebrow"><span /> Our network</p><h2>Trusted By</h2></div><p>Built on reliable partnerships with teams moving goods across borders.</p></div><div className="client-grid">{clients.map((client) => <div className="client-logo" key={client}>{client}</div>)}</div></div></section>

      <section id="leadership" className="section leadership-section"><div className="container"><div className="section-heading"><div><p className="eyebrow"><span /> The people behind the route</p><h2>Meet Our Directors</h2></div><p>Practical leadership, local knowledge, and a shared commitment to doing the work properly.</p></div><div className="director-grid">{directors.map((director) => <article className="director-card" key={director.name}><img src={director.src} alt={director.name} /><div className="director-copy"><p className="director-title">{director.title}</p><h3>{director.name}</h3><p>{director.bio}</p></div></article>)}</div></div></section>

      <section id="process" className="section process-section"><div className="container"><div className="process-intro"><p className="eyebrow light"><span /> How it works</p><h2>A clearer route<br />from here to there.</h2><p>We take care of the moving parts, so you can focus on your business.</p></div><div className="steps">{steps.map(([number, title, text]) => <div className="step" key={number}><span className="step-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>

      <section id="industries" className="section industries-section"><div className="container industries-grid"><div><p className="eyebrow"><span /> Built for your business</p><h2>Logistics with a point of view.</h2><p className="lead">Different goods carry different pressures. We understand the pace, paperwork, and precision each industry demands.</p><a className="text-link dark" href="#contact">Find your route <MoveRight size={17} /></a></div><div className="industry-list">{['Manufacturing & production', 'Retail & import trade', 'Construction & infrastructure', 'Agriculture & commodities', 'Humanitarian & NGO cargo'].map((item) => <div key={item}><CircleCheck size={18} /><span>{item}</span></div>)}</div></div></section>

      <section className="trust-strip"><div className="container trust-inner"><ShieldCheck size={25} /><p><strong>Confidence at every border.</strong> URA-licensed clearing agent support, documented processes, and a team that keeps you informed.</p><a href="#contact">Partner with KJR <ArrowUpRight size={16} /></a></div></section>

      <section id="contact" className="section contact-section"><div className="container contact-grid"><div><p className="eyebrow"><span /> Start a conversation</p><h2>Let&apos;s move<br /><em>forward.</em></h2><p className="contact-lead">Tell us what you are moving and where it needs to go. We&apos;ll help you find the clearest route.</p><div className="contact-details"><a href="tel:+256700000000"><Phone size={18} /> +256 700 000 000</a><a href="mailto:hello@kjrinvestments.com"><MessageCircle size={18} /> hello@kjrinvestments.com</a><p><Globe2 size={18} /> Kampala, Uganda</p></div></div><div className="form-card">{submitted ? <div className="success-state"><Check size={30} /><h3>Thanks for reaching out.</h3><p>Our team will be in touch shortly to discuss your shipment.</p></div> : <form onSubmit={handleSubmit}><div className="form-row"><label>Name<input required name="name" placeholder="Your name" /></label><label>Company<input name="company" placeholder="Company name" /></label></div><label>Email address<input required type="email" name="email" placeholder="you@company.com" /></label><label>How can we help?<textarea required name="message" rows={4} placeholder="Tell us about your shipment..." /></label><button className="button button-navy" type="submit">Send enquiry <ArrowUpRight size={17} /></button><small>We&apos;ll only use your details to respond to this enquiry.</small></form>}</div></div></section>

      {lightboxImage ? <div className="lightbox" role="dialog" aria-modal="true" aria-label="Expanded gallery image" onClick={() => setLightboxImage(null)}><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><button type="button" className="lightbox-close" aria-label="Close image" onClick={() => setLightboxImage(null)}><X size={21} /></button><img src={lightboxImage.src} alt={lightboxImage.alt} /></div></div> : null}

      <footer className="footer"><div className="container footer-top"><a className="brand brand-footer" href="#home"><span className="brand-mark">KJR</span><span className="brand-copy"><strong>INVESTMENTS</strong><small>Clearing & Forwarding</small></span></a><div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a></div><div className="socials"><a href="#contact" aria-label="LinkedIn"><Globe2 size={17} /></a><a href="#contact" aria-label="Company website"><Globe2 size={17} /></a></div></div><div className="container footer-bottom"><span>© 2026 KJR Investments Ltd. All rights reserved.</span><span>Reliable routes. Responsible movement.</span></div></footer>
      <a className="whatsapp" href="https://wa.me/256700000000" aria-label="Chat with KJR on WhatsApp"><MessageCircle size={24} /></a>
    </main>
  )
}
