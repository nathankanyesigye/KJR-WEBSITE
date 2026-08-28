'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileCheck2,
  Globe2,
  Handshake,
  Menu,
  MessageCircle,
  MoveRight,
  PackageCheck,
  Phone,
  Plane,
  Ship,
  ShieldCheck,
  Truck,
  X,
  XIcon,
  Warehouse,
} from 'lucide-react'

function supabaseMediaUrl(bucket: string, file: string, fallback: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  return supabaseUrl
    ? `${supabaseUrl}/storage/v1/object/public/${bucket}/${encodeURIComponent(file)}`
    : fallback
}

const content = {
  company: {
    name: 'KJR Investments Ltd',
    tagline: 'Moving business forward.',
    description:
      'Reliable logistics and supply solutions for businesses moving goods across Uganda and East Africa.',
    phone: '0789154131',
    whatsapp: '0789154131',
    email: 'jacksonruby448@gmail.com',
    address: 'Uganda · East Africa',
    hours: 'Available for enquiries',
    registration: 'KJR Investments Ltd',
    licensing: 'Licensed operations',
    formspree: '/api/quotes',
  },
  stats: [
    ['9', 'Years in operation'],
    ['500+', 'Shipments handled'],
    ['100+', 'Clients served'],
    ['Yes', 'Licensed status'],
  ],
  director: {
    name: 'Mr Kyokora Jackson',
    role: 'Director',
    bio: 'Mr Kyokora Jackson leads KJR Investments Ltd with more than 10 years of experience, bringing practical knowledge, accountability, and a customer-focused approach to supply and logistics operations.',
    quote: '“Our commitment is simple: to move every consignment with care, clarity, and dependable service.”',
  },
  clientLogos: ['[CLIENT LOGO – OWNER APPROVAL REQUIRED]', '[CLIENT LOGO – OWNER APPROVAL REQUIRED]', '[CLIENT LOGO – OWNER APPROVAL REQUIRED]', '[CLIENT LOGO – OWNER APPROVAL REQUIRED]'],
  media: [
    { category: 'Transport', title: 'Heavy equipment in transit', image: supabaseMediaUrl('images', 'cargo-grader-1.jpeg', '/images/cargo-grader-1.jpeg') },
    { category: 'Cargo Handling', title: 'Loader arriving at the yard', image: supabaseMediaUrl('images', 'cargo-loader-2.jpeg', '/images/cargo-loader-2.jpeg') },
    { category: 'Transport', title: 'Grader secured for delivery', image: supabaseMediaUrl('images', 'cargo-loader-3.jpeg', '/images/cargo-loader-3.jpeg') },
    { category: 'Supply', title: 'Vehicle container loading', image: supabaseMediaUrl('images', 'vehicle-container.jpeg', '/images/vehicle-container.jpeg') },
    { category: 'Cargo Handling', title: 'Equipment ready for dispatch', image: supabaseMediaUrl('images', 'cargo-loader-4.jpeg', '/images/cargo-loader-4.jpeg') },
  ],
  videos: [
    { title: 'Heavy equipment loading', src: supabaseMediaUrl('videos', 'cargo-operation.mp4', '/videos/cargo-operation.mp4') },
    { title: 'Cargo yard operations', src: supabaseMediaUrl('videos', 'loading-1.mp4', '/videos/loading-1.mp4') },
    { title: 'Equipment dispatch', src: supabaseMediaUrl('videos', 'loading-2.mp4', '/videos/loading-2.mp4') },
    { title: 'Transport in motion', src: supabaseMediaUrl('videos', 'loading-3.mp4', '/videos/loading-3.mp4') },
    { title: 'Final loading check', src: supabaseMediaUrl('videos', 'loading-4.mp4', '/videos/loading-4.mp4') },
    { title: 'Cargo detail inspection', src: supabaseMediaUrl('videos', 'loading-5.mp4', '/videos/loading-5.mp4') },
    { title: 'Dispatch preparation', src: supabaseMediaUrl('videos', 'loading-6.mp4', '/videos/loading-6.mp4') },
  ],
}

const services = [
  { title: 'Supply', icon: PackageCheck, text: 'Sourcing and supply of goods, materials, equipment, and business requirements.' },
  { title: 'Transport', icon: Truck, text: 'Reliable road transport and cargo movement for local and regional deliveries.' },
  { title: 'Clearing', icon: FileCheck2, text: 'Customs documentation, clearance procedures, URA liaison, and import/export support.' },
  { title: 'Forwarding', icon: Globe2, text: 'Freight forwarding solutions across road, air, and sea channels.' },
]

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div>
}

export default function Page() {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState('All')
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const categories = ['All', ...Array.from(new Set(content.media.map((item) => item.category)))]
  const filteredMedia = useMemo(() => category === 'All' ? content.media : content.media.filter((item) => item.category === category), [category])

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % 5), 5500)
    return () => window.clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>('.quote-form')
    if (!form) return

    const submit = async (event: Event) => {
      event.preventDefault()
      setSubmitting(true)
      setSubmitError('')
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const result = await response.json().catch(() => ({}))
      setSubmitting(false)
      if (!response.ok) {
        setSubmitError(result.error || 'Could not send your request. Please try again.')
        return
      }
      setSent(true)
      form.reset()
    }

    form.addEventListener('submit', submit, true)
    return () => form.removeEventListener('submit', submit, true)
  }, [])

  const whatsappNumber = content.company.whatsapp.replace(/\D/g, '')
  const whatsappHref = content.company.whatsapp.startsWith('[') ? '#contact' : `https://wa.me/${whatsappNumber.startsWith('0') ? `256${whatsappNumber.slice(1)}` : whatsappNumber}`

  return (
    <main>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="KJR Investments Ltd home"><span className="brand-mark"><img src="/images/kjr-logo.png" alt="KJR Investments Ltd logo" /></span><span><strong>KJR Investments</strong><small>Supply · Transport · Clearing · Forwarding</small></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><Menu /></button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">{['About', 'Services', 'Gallery', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}<a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Get a Quote <ArrowRight size={16} /></a></nav>
      </header>

      <section id="top" className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {content.media.slice(0, 5).map((item, index) => <div key={item.title} className="hero-slide" style={{ backgroundImage: `linear-gradient(90deg, rgba(4,25,38,.96) 0%, rgba(4,25,38,.78) 43%, rgba(4,25,38,.18) 100%), url(${item.image})`, opacity: slide === index ? 1 : 0 }} aria-hidden={slide !== index} />)}
        <div className="hero-content"><div className="hero-kicker"><span className="signal-dot" /> Uganda · East Africa</div><h1>Supply.<br /><em>Transport.</em><br />Clearing.<br /><em>Forwarding.</em></h1><p>{content.company.description}</p><div className="hero-actions"><a href="#contact" className="button button-amber">Get a Quote <ArrowRight size={18} /></a><a href="#gallery" className="button button-ghost">See Our Work <MoveRight size={18} /></a></div></div>
        <div className="hero-controls"><button onClick={() => setSlide((slide + 4) % 5)} aria-label="Previous slide"><ChevronLeft /></button><div className="slide-dots">{content.media.slice(0, 5).map((_, index) => <button key={index} className={slide === index ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Go to slide ${index + 1}`} />)}</div><button onClick={() => setSlide((slide + 1) % 5)} aria-label="Next slide"><ChevronRight /></button><button className="pause" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button></div>
        <div className="hero-caption"><span>Real KJR operations</span><span>Equipment movement across East Africa</span></div>
      </section>

      <section className="stats-bar" aria-label="Company statistics">{content.stats.map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</section>

      <section id="services" className="section services-section"><div className="section-layout"><SectionHeading eyebrow="What we do" title="The route from requirement to delivery." copy="KJR supports businesses with practical, coordinated logistics across every critical stage of cargo movement." /><a href="#contact" className="text-link">Discuss your requirement <ArrowRight size={16} /></a></div><div className="service-grid">{services.map(({ title, icon: Icon, text }, index) => <article className="service-card" key={title}><span className="service-index">0{index + 1}</span><Icon size={30} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p><a href="#contact">Learn more <ArrowRight size={15} /></a></article>)}</div></section>

      <section id="gallery" className="section gallery-section"><div className="section-layout"><SectionHeading eyebrow="Our work in action" title="Movement is our business." copy="A working library of KJR cargo, equipment, vehicles, and field operations." /><div className="gallery-rule" /></div><div className="filter-row" role="tablist" aria-label="Filter gallery">{categories.map((item) => <button key={item} className={category === item ? 'filter active' : 'filter'} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="gallery-grid">{filteredMedia.map((item, index) => <button className={`gallery-item gallery-${index % 4}`} key={item.title} onClick={() => setLightbox(content.media.indexOf(item))}><img src={item.image} alt={item.title} loading="lazy" /><span><small>{item.category}</small><strong>{item.title}</strong></span></button>)}</div></section>

      <section className="video-section section-inner" aria-labelledby="video-title"><div className="section-layout"><SectionHeading eyebrow="On the ground" title="See KJR in motion." copy="Authentic footage from equipment loading, cargo yards, and dispatch operations." /><div className="gallery-rule" /></div><div className="video-grid">{content.videos.map((video) => <article className="video-card" key={video.src}><video autoPlay muted loop playsInline preload="metadata"><source src={video.src} type="video/mp4" />Your browser does not support video playback.</video><strong>{video.title}</strong></article>)}</div></section>

      <section id="about" className="section about-section"><div className="about-image"><img src={supabaseMediaUrl('images', 'cargo-loader-3.jpeg', '/images/cargo-loader-3.jpeg')} alt="KJR heavy equipment prepared for transport" /></div><div className="about-copy"><SectionHeading eyebrow="About KJR" title="A practical partner for complex movement." copy="KJR Investments Ltd supports businesses moving goods into, out of, and across Uganda and the East African region. Our operating model is built around responsiveness, clear documentation, and dependable coordination." /><div className="value-list"><div><ShieldCheck /><span><strong>Compliance-minded</strong>Documentation and customs processes handled carefully.</span></div><div><Handshake /><span><strong>Direct accountability</strong>Clear communication from enquiry through delivery.</span></div><div><Globe2 /><span><strong>Regional perspective</strong>Solutions shaped around relevant East African routes.</span></div></div></div></section>

      <section className="section director-section"><div className="director-copy"><SectionHeading eyebrow="Leadership" title="Accountability starts at the top." /><p>{content.director.bio}</p><p className="director-quote">{content.director.quote}</p><strong className="director-name">{content.director.name}</strong><span className="director-role">{content.director.role}</span></div><div className="director-photo"><img src={supabaseMediaUrl('images', 'director-kyokora-jackson.png', '/images/director-kyokora-jackson.png')} alt="Mr Kyokora Jackson, Director of KJR Investments Ltd" /></div></section>

      <section className="client-section"><div className="section-inner"><SectionHeading eyebrow="Companies we’ve worked with" title="Trusted relationships, shown responsibly." copy="Only display client marks KJR is authorized to use. These placeholders are ready for owner-approved logos." /><div className="client-grid">{content.clientLogos.map((logo, index) => <div className="client-logo" key={index}><span>{logo}</span></div>)}</div></div></section>

      <section className="section process-section"><SectionHeading eyebrow="How it works" title="One coordinated operation." copy="From the first brief to the final handover, we keep the next step clear." /><div className="process-grid">{[{ n: '01', title: 'Request', text: 'Tell us what you need moved, supplied, cleared, or forwarded.', icon: MessageCircle }, { n: '02', title: 'Documentation & Clearance', text: 'We coordinate requirements, documentation, and relevant procedures.', icon: FileCheck2 }, { n: '03', title: 'Transport', text: 'Cargo is moved through the appropriate transport channel.', icon: Truck }, { n: '04', title: 'Delivery', text: 'Cargo reaches the agreed destination with communication throughout.', icon: Check }].map(({ n, title, text, icon: Icon }) => <div className="process-step" key={n}><span>{n}</span><Icon /><h3>{title}</h3><p>{text}</p></div>)}</div></section>

      <section id="contact" className="contact-section"><div className="contact-intro"><SectionHeading eyebrow="Start a conversation" title="Need a reliable logistics partner?" copy="Tell us what needs to move. We’ll help clarify the route, requirements, and next steps." /><div className="contact-details"><a href={`tel:${content.company.phone}`}><Phone size={18} />{content.company.phone}</a><a href={whatsappHref}><MessageCircle size={18} />WhatsApp: {content.company.whatsapp}</a><a href={`mailto:${content.company.email}`}><Globe2 size={18} />{content.company.email}</a></div></div><form className="quote-form" action={content.company.formspree} method="POST" onSubmit={(event) => { if (content.company.formspree.includes('FORM_ID_CONFIRM')) { event.preventDefault(); setSent(true) } }}><div className="form-heading"><span>Quote request</span><small>We respond with the information available after your enquiry is reviewed.</small></div>{sent && <div className="success-message"><Check size={17} /> Demo submission received. Connect Formspree before launch.</div>}<div className="form-grid"><label>Full name<input name="name" required placeholder="Your full name" /></label><label>Company<input name="company" placeholder="Company name" /></label><label>Phone / WhatsApp<input name="phone" required placeholder="+256 ..." /></label><label>Email<input name="email" type="email" required placeholder="you@company.com" /></label><label>Service required<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label><label>Preferred transport mode<select name="mode" defaultValue=""><option value="" disabled>Select a mode</option><option>Road</option><option>Air</option><option>Sea</option><option>Not sure yet</option></select></label><label className="full">Cargo / goods description<textarea name="description" rows={3} placeholder="What needs to move or be supplied?" /></label><label>Origin<input name="origin" placeholder="Origin location" /></label><label>Destination<input name="destination" placeholder="Destination location" /></label><label className="full">Additional details<textarea name="details" rows={3} placeholder="Dates, quantities, documentation, or other context" /></label></div><button className="button button-amber form-submit" type="submit">Request a quotation <ArrowRight size={17} /></button></form></section>
        <section id="contact" className="contact-section"><div className="contact-intro"><SectionHeading eyebrow="Start a conversation" title="Need a reliable logistics partner?" copy="Tell us what needs to move. We’ll help clarify the route, requirements, and next steps." /><div className="contact-details"><a href={`tel:${content.company.phone}`}><Phone size={18} />{content.company.phone}</a><a href={whatsappHref}><MessageCircle size={18} />WhatsApp: {content.company.whatsapp}</a><a href={`mailto:${content.company.email}`}><Globe2 size={18} />{content.company.email}</a></div></div><form className="quote-form" action={content.company.formspree} method="POST"><div className="form-heading"><span>Quote request</span><small>We respond with the information available after your enquiry is reviewed.</small></div>{sent && <div className="success-message"><Check size={17} /> Your quote request has been received.</div>}{submitError && <div className="success-message">{submitError}</div>}<div className="form-grid"><label>Full name<input name="name" required placeholder="Your full name" /></label><label>Company<input name="company" placeholder="Company name" /></label><label>Phone / WhatsApp<input name="phone" required placeholder="+256 ..." /></label><label>Email<input name="email" type="email" required placeholder="you@company.com" /></label><label>Service required<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}</select></label><label>Preferred transport mode<select name="mode" defaultValue="" required><option value="" disabled>Select a mode</option><option>Road</option><option>Air</option><option>Sea</option><option>Not sure yet</option></select></label><label className="full">Cargo / goods description<textarea name="description" rows={3} placeholder="What needs to move or be supplied?" /></label><label>Origin<input name="origin" placeholder="Origin location" /></label><label>Destination<input name="destination" placeholder="Destination location" /></label><label className="full">Additional details<textarea name="details" rows={3} placeholder="Dates, quantities, documentation, or other context" /></label></div><button className="button button-amber form-submit" type="submit" disabled={submitting}>{submitting ? 'Sending...' : 'Request a quotation'} {!submitting && <ArrowRight size={17} />}</button></form></section>

      <footer className="site-footer"><div><a href="#top" className="brand footer-brand"><span className="brand-mark"><img src="/images/kjr-logo.png" alt="KJR Investments Ltd logo" /></span><span><strong>KJR Investments</strong><small>{content.company.tagline}</small></span></a><p>{content.company.description}</p></div><div><h4>Explore</h4><a href="#about">About us</a><a href="#services">Services</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></div><div><h4>Services</h4>{services.map((service) => <a href="#services" key={service.title}>{service.title}</a>)}</div><div><h4>Contact</h4><span>{content.company.phone}</span><span>{content.company.email}</span><span>{content.company.address}</span><span>{content.company.hours}</span></div><div className="footer-bottom"><span>© 2026 {content.company.name}. All Rights Reserved.</span><span>{content.company.registration} · {content.company.licensing}</span></div></footer>

      <a className="floating-whatsapp" href={whatsappHref} aria-label="WhatsApp KJR Investments"><MessageCircle size={21} /><span>WhatsApp us</span></a>
      {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={() => setLightbox(null)}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image viewer"><XIcon /></button><img src={content.media[lightbox].image} alt={content.media[lightbox].title} onClick={(event) => event.stopPropagation()} /><div className="lightbox-caption"><span>{content.media[lightbox].category}</span><strong>{content.media[lightbox].title}</strong></div></div>}
    </main>
  )
}
