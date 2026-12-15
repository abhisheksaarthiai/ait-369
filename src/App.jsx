import { useState, useEffect, useRef } from 'react';
import './App.css';
import { Icon } from './Icons';

// ─── Brand Logo ───────────────────────────────────────────────────────────────
const Logo = ({ size = 34, className = '' }) => (
  <img
    src="/logo.jpg"
    alt="AIT369 Logo"
    width={size}
    height={size}
    style={{ width: size, height: size }}
    className={`object-cover flex-shrink-0 ${size <= 24 ? 'rounded-md' : 'rounded-lg'} ${className}`}
  />
);

// ─── Scroll Animation Hook ─────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ─── Animate Wrapper ──────────────────────────────────────────────────────────
const Animate = ({ children, dir = 'up', delay = 0, className = '' }) => {
  const [ref, visible] = useScrollReveal();
  const base = 'transition-all duration-700 ease-out';
  const hidden = { up: 'opacity-0 translate-y-8', left: 'opacity-0 -translate-x-8', right: 'opacity-0 translate-x-8', scale: 'opacity-0 scale-95' }[dir];
  const show = 'opacity-100 translate-y-0 translate-x-0 scale-100';
  return (
    <div ref={ref} className={`${base} ${visible ? show : hidden} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

// ─── CTA Box ──────────────────────────────────────────────────────────────────
const CTABox = ({ title, titleHighlight, desc, btn1, btn2, onBtn1, onBtn2 }) => (
  <Animate dir="scale">
    <div className="relative overflow-hidden rounded-3xl px-5 py-10 sm:px-8 sm:py-14 md:px-14 text-center bg-gradient-to-br from-[#0d1b2a] to-[#1e3250]">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 25% 50%,rgba(41,171,226,.18),transparent 60%),radial-gradient(ellipse at 75% 50%,rgba(22,163,74,.09),transparent 60%)' }} />
      <h2 className="relative text-white text-2xl sm:text-3xl md:text-4xl font-black mb-4 font-manrope">{title} <span className="text-sky-400">{titleHighlight}</span></h2>
      <p className="relative text-white/60 text-base max-w-lg mx-auto mb-7 leading-relaxed">{desc}</p>
      <div className="relative flex flex-col sm:flex-row gap-3 justify-center sm:flex-wrap">
        {btn1 && <button onClick={onBtn1} className="btn btn-wh w-full sm:w-auto">{btn1}</button>}
        {btn2 && <button onClick={onBtn2} className="btn btn-wo w-full sm:w-auto">{btn2}</button>}
      </div>
    </div>
  </Animate>
);

// ─── Page Hero ────────────────────────────────────────────────────────────────
const PageHero = ({ breadcrumb, eyebrow, title, titleHighlight, desc, actions }) => (
  <section className="relative overflow-hidden py-10 sm:py-14 md:py-16 border-b border-border bg-gradient-to-br from-sky-50 via-white to-slate-50">
    <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle,rgba(41,171,226,.11) 1px,transparent 1px)', backgroundSize: '22px 22px' }} />
    <div className="wrap relative">
      {breadcrumb && <div className="breadcrumb mb-3">{breadcrumb}</div>}
      <div className="eyebrow eyebrow-blue mb-3">{eyebrow}</div>
      <h1 className="h1 mb-4">{title} <span className="text-sky-500">{titleHighlight}</span></h1>
      {desc && <p className="lead mb-5">{desc}</p>}
      {actions && <div className="page-hero-actions flex flex-col sm:flex-row gap-3 sm:flex-wrap">{actions}</div>}
    </div>
  </section>
);

// ─── Legal Info Modal ─────────────────────────────────────────────────────────
const LEGAL_CONTENT = {
  'Privacy Policy': 'AIT369 Private Limited collects only the contact and business details you voluntarily submit through our enquiry and demo forms to respond to your requests and deliver requested services. We do not sell your personal data to third parties.',
  'Terms & Conditions': 'By accessing this website, you agree to use the information provided for lawful business evaluation purposes. Platform features, integrations, and SLAs are governed by separate enterprise service agreements.',
  'Data Protection': 'AIT369 follows industry-standard encryption in transit and at rest, role-based access controls, and audit logging designed for Indian insurance distribution compliance.',
  'Cookie Policy': 'This website uses essential browser storage required for core navigation and interface responsiveness. No invasive third-party advertising trackers are used.',
};

function LegalModal({ topic, onClose }) {
  useEffect(() => {
    if (!topic) return;
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [topic, onClose]);

  if (!topic) return null;
  return (
    <div className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={topic}>
      <div className="bg-white border border-border rounded-2xl max-w-md w-full p-6 shadow-2xl animate-panel-in" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 className="font-manrope font-bold text-lg text-navy">{topic}</h3>
          <button type="button" onClick={onClose} aria-label="Close modal" className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy flex items-center justify-center"><Icon name="x" size={16} /></button>
        </div>
        <p className="text-sm text-text2 leading-relaxed mb-5">{LEGAL_CONTENT[topic]}</p>
        <button type="button" onClick={onClose} className="btn btn-p btn-sm w-full justify-center">Close</button>
      </div>
    </div>
  );
}

// ─── Shared Footer ────────────────────────────────────────────────────────────
const Footer = ({ navigate, setSolTab }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [legalTopic, setLegalTopic] = useState(null);

  return (
    <>
      <footer className="relative bg-navy text-slate-300 overflow-hidden">
        <div className="h-[3px] w-full bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-600" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(41,171,226,.09) 0%, transparent 70%)' }} />

        <div className="wrap relative pt-14 sm:pt-16 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
            {/* Brand & Social */}
            <div className="sm:col-span-2 lg:col-span-3 lg:pr-2">
              <a href="/" className="flex items-center gap-2.5 font-manrope font-black text-xl text-white mb-3.5 cursor-pointer w-fit" onClick={e => { e.preventDefault(); navigate('home'); }}>
                <Logo size={32} />
                <span>AIT369</span>
                <span className="text-[.62rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-400 border border-sky-400/20">InsurTech</span>
              </a>
              <p className="text-sm text-slate-400 leading-relaxed mb-3.5 max-w-sm">
                AIT369 Private Limited builds modern digital infrastructure for insurance distribution businesses across India.
              </p>
              <p className="text-xs font-bold tracking-wide text-sky-400 mb-5">Powering Insurance. Simplifying Operations.</p>

              {/* Social Links */}
              <div className="flex items-center gap-2.5">
                <a href="https://www.linkedin.com/company/ait369" target="_blank" rel="noopener noreferrer" aria-label="AIT369 on LinkedIn" className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:bg-sky-500/20 hover:border-sky-400/50 transition-all">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                </a>
                <button type="button" onClick={() => navigate('resources')} aria-label="AIT369 Resources" className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:bg-sky-500/20 hover:border-sky-400/50 transition-all">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </button>
                <button type="button" onClick={() => navigate('demo')} aria-label="Watch AIT369 Demo" className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:bg-sky-500/20 hover:border-sky-400/50 transition-all">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </button>
              </div>
            </div>

            {/* Link Columns */}
            <div className="lg:col-span-2">
              <h2 className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-4">Platform</h2>
              <div className="flex flex-col gap-2.5">
                {[['Platform Overview','platform'],['Products & Modules','products'],['Integrations','integrations'],['Architecture','platform'],['Enterprise Capabilities','platform']].map(([label, page]) => (
                  <button type="button" key={label} className="text-left text-sm text-slate-400 hover:text-sky-400 hover:translate-x-0.5 transition-all" onClick={() => navigate(page)}>{label}</button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-4">Solutions</h2>
              <div className="flex flex-col gap-2.5">
                {[['Insurance Brokers',0],['Corporate Agents',1],['POSP Networks',2],['Insurance Enterprises',3]].map(([label, tab]) => (
                  <button type="button" key={label} className="text-left text-sm text-slate-400 hover:text-sky-400 hover:translate-x-0.5 transition-all" onClick={() => { setSolTab(tab); navigate('solutions'); }}>{label}</button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-4">Company</h2>
              <div className="flex flex-col gap-2.5">
                {[['About Us','about'],['Our Vision','about'],['Resources & Insights','resources'],['Contact Us','contact'],['Book a Demo','demo']].map(([label, page]) => (
                  <button type="button" key={label} className="text-left text-sm text-slate-400 hover:text-sky-400 hover:translate-x-0.5 transition-all" onClick={() => navigate(page)}>{label}</button>
                ))}
              </div>
            </div>

            {/* Newsletter & Connect */}
            <div className="sm:col-span-2 lg:col-span-3">
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 mb-4">
                <h2 className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-1.5">Stay Updated</h2>
                <p className="text-xs text-slate-400 mb-3">Get insurance tech insights in your inbox.</p>
                {newsletterDone ? (
                  <p className="text-xs text-sky-400 font-semibold py-2 inline-flex items-center gap-1.5"><Icon name="check" size={14} /> Subscribed! Thank you.</p>
                ) : (
                  <form className="flex gap-2" onSubmit={e => { e.preventDefault(); if (newsletterEmail.trim()) setNewsletterDone(true); }}>
                    <input
                      type="email"
                      required
                      aria-label="Email address for newsletter"
                      value={newsletterEmail}
                      onChange={e => setNewsletterEmail(e.target.value)}
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-white/15 bg-navy2 text-white text-base sm:text-sm placeholder-slate-400 outline-none focus:border-sky-400 transition-colors"
                      placeholder="name@company.com"
                    />
                    <button type="submit" className="px-4 py-2 bg-sky-600 hover:bg-sky-500 rounded-xl text-white text-xs sm:text-sm font-bold transition-colors flex-shrink-0">Go</button>
                  </form>
                )}
              </div>
              <div className="flex flex-col gap-1.5 text-sm text-slate-400 px-1">
                <a href="mailto:business@ait369.com" className="hover:text-sky-400 transition-colors break-all">business@ait369.com</a>
                <span>+91 98XX XXXX XX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="wrap relative">
          <div className="border-t border-white/[0.08] py-5 flex justify-center sm:justify-between items-center flex-wrap gap-3 text-center sm:text-left">
            <p className="text-xs text-slate-400">© 2026 AIT369 Private Limited. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {['Privacy Policy','Terms & Conditions','Data Protection','Cookie Policy'].map(l => (
                <button type="button" key={l} onClick={() => setLegalTopic(l)} className="text-xs text-slate-400 cursor-pointer hover:text-sky-400 transition-colors">{l}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </>
  );
};

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: 'Home', page: 'home' },
  { label: 'Platform', children: [
    { label: 'Platform Overview', page: 'platform', desc: 'Architecture & capabilities', icon: 'layers' },
    { label: 'Products & Modules', page: 'products', desc: 'All 12 operational modules', icon: 'box' },
    { label: 'Integrations', page: 'integrations', desc: 'Insurers, TPAs, payments & more', icon: 'plug' },
  ]},
  { label: 'Solutions', children: [
    { label: 'Insurance Brokers', page: 'solutions', tab: 0, desc: 'Unified broker operations', icon: 'building' },
    { label: 'Corporate Agents', page: 'solutions', tab: 1, desc: 'Agency management suite', icon: 'briefcase' },
    { label: 'POSP Networks', page: 'solutions', tab: 2, desc: 'Agent onboarding & earnings', icon: 'users' },
    { label: 'Insurance Enterprises', page: 'solutions', tab: 3, desc: 'Enterprise-grade infrastructure', icon: 'landmark' },
  ]},
  { label: 'Resources', page: 'resources' },
  { label: 'Company', children: [
    { label: 'About Us', page: 'about', desc: 'Our story, vision & mission', icon: 'briefcase' },
    { label: 'Contact Us', page: 'contact', desc: 'Get in touch with our team', icon: 'phone' },
  ]},
];

function Nav({ currentPage, navigate, setSolTab }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState(null);
  const closeTimer = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setOpenDrop(null); };
    const onOutside = e => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDrop(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onOutside);
    };
  }, []);

  // Lock body scroll while the mobile tray is open; close it on desktop widths
  useEffect(() => {
    document.body.style.overflow = mobOpen ? 'hidden' : '';
    const mq = window.matchMedia('(min-width: 1024px)');
    const fn = e => { if (e.matches) setMobOpen(false); };
    mq.addEventListener?.('change', fn);
    return () => {
      document.body.style.overflow = '';
      mq.removeEventListener?.('change', fn);
    };
  }, [mobOpen]);

  const handleEnter = (label) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenDrop(label);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDrop(null), 160);
  };

  const goto = (page, tab) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (tab !== undefined) setSolTab(tab);
    navigate(page);
    setMobOpen(false);
    setOpenDrop(null);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  return (
    <>
      <nav ref={navRef} aria-label="Main navigation" className={`fixed top-0 left-0 right-0 z-50 h-nav bg-white/95 backdrop-blur-xl border-b transition-all duration-300 ${scrolled ? 'border-border shadow-sm' : 'border-border/50'}`}>
        <div className="nav-inner">
          <div className="lg:flex-1 flex items-center">
            <a href="/" className="nav-brand" onClick={e => { e.preventDefault(); goto('home'); }}>
              <Logo size={32} />
              <span>AIT369</span>
            </a>
          </div>
          <div className="nav-menu">
            {NAV_ITEMS.map(item => {
              const isParentActive = item.children
                ? item.children.some(c => c.page === currentPage)
                : currentPage === item.page;
              const isOpen = openDrop === item.label;
              return (
                <div
                  key={item.label}
                  className={`nav-item ${isOpen ? 'open' : ''}`}
                  onMouseEnter={() => item.children ? handleEnter(item.label) : setOpenDrop(null)}
                  onMouseLeave={() => item.children && handleLeave()}
                  onFocus={() => item.children ? handleEnter(item.label) : setOpenDrop(null)}
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        onClick={() => setOpenDrop(o => o === item.label ? null : item.label)}
                        className={`nav-link ${isParentActive ? 'nav-link-active' : ''}`}
                      >
                        {item.label} <span className={`text-[.62rem] opacity-65 transition-transform duration-200 inline-block ${isOpen ? 'rotate-180' : ''}`}>▾</span>
                      </button>
                      <div className="nav-drop">
                        {item.children.map(c => (
                          <button type="button" key={c.label} className="nd-item w-full text-left" onClick={() => goto(c.page, c.tab)}>
                            <div className="nd-ic text-sky-600"><Icon name={c.icon} size={17} /></div>
                            <div><span className="nd-h5 block">{c.label}</span><p className="nd-p">{c.desc}</p></div>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <button type="button" className={`nav-link ${isParentActive ? 'nav-link-active' : ''}`} onClick={() => goto(item.page)}>{item.label}</button>
                  )}
                </div>
              );
            })}
          </div>
          <div className="lg:flex-1 ml-auto flex items-center justify-end gap-2.5">
            <button type="button" className="btn btn-s btn-sm !hidden sm:!inline-flex" onClick={() => goto('contact')}>Contact Us</button>
            <button type="button" className="btn btn-p btn-sm" onClick={() => goto('demo')}>Book a Demo</button>
            <button type="button" aria-label={mobOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobOpen} className="nav-hamburger flex-col items-center justify-center gap-1.5 w-11 h-11 -mr-1 cursor-pointer" onClick={() => setMobOpen(o => !o)}>
              <span className={`w-5 h-0.5 bg-navy rounded block transition-all duration-300 ${mobOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-5 h-0.5 bg-navy rounded block transition-all duration-300 ${mobOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-5 h-0.5 bg-navy rounded block transition-all duration-300 ${mobOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>
        </div>
      </nav>
      {/* Mobile Tray */}
      {mobOpen && (
        <div className="mob-tray fixed top-nav left-0 right-0 bottom-0 bg-white z-40 flex flex-col border-t border-border lg:hidden animate-panel-in">
          <div className="flex-1 overflow-y-auto px-5 py-2">
            {NAV_ITEMS.map(item => item.children ? (
              <div key={item.label}>
                <p className="text-[.68rem] font-bold uppercase tracking-widest text-text3 pt-4 pb-1">{item.label}</p>
                {item.children.map(c => (
                  <div key={c.label} className="mob-sub-link" onClick={() => goto(c.page, c.tab)}>
                    <span className="nd-ic text-sky-600"><Icon name={c.icon} size={17} /></span>
                    <span>
                      <span className="block">{c.label}</span>
                      <span className="block text-xs font-normal text-text3 mt-0.5">{c.desc}</span>
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div key={item.label} className={`mob-link ${currentPage === item.page ? 'text-sky-500' : ''}`} onClick={() => goto(item.page)}>{item.label}</div>
            ))}
          </div>
          <div className="border-t border-border p-4 flex gap-3 bg-white">
            <button className="btn btn-s flex-1 justify-center" onClick={() => goto('contact')}>Contact Us</button>
            <button className="btn btn-p flex-1 justify-center" onClick={() => goto('demo')}>Book a Demo</button>
          </div>
        </div>
      )}
    </>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
const WF_DATA = [
  { t: 'Lead Generation', d: 'Capture and assign leads from multiple sources. Track lead status, source and conversion in real time. Automate follow-up reminders so no opportunity is missed across your team.', fs: ['Multi-source capture', 'Auto-assignment', 'Pipeline view', 'Follow-up reminders', 'Conversion tracking'] },
  { t: 'Customer Management', d: 'Build complete customer profiles with policy portfolios, communication history and renewal records. Manage the full customer relationship lifecycle from one centralised system.', fs: ['360 customer profiles', 'Policy portfolio', 'Communication history', 'Claims history', 'Document management'] },
  { t: 'RFQ & Quotation', d: 'Create and track requests for quotation, compare insurer options and generate quotes for customers. Maintain a complete quotation history for every prospect and customer.', fs: ['Quote generation', 'Insurer comparison', 'Quotation history', 'Product classification'] },
  { t: 'Policy Issuance', d: 'Issue policies, attach documents, record premium details and assign to the right team members. All policy data flows automatically into renewal, claims and accounts modules.', fs: ['Policy registration', 'Document attachment', 'Premium recording', 'Multi-insurer support'] },
  { t: 'Policy Management', d: 'Manage the complete policy lifecycle including endorsements, installment tracking, premium schedules and policy documents from a centralised policy register.', fs: ['Endorsement tracking', 'Installment management', 'Premium schedule', 'Policy lifecycle'] },
  { t: 'Claims & Servicing', d: 'Register claims, coordinate with TPAs and insurers, track claim status at every stage and manage customer communication throughout the entire claims process.', fs: ['Claim registration', 'TPA coordination', 'Status tracking', 'Escalation management', 'Settlement tracking'] },
  { t: 'Renewals', d: 'Automatically identify upcoming renewals, generate renewal reminders, track follow-ups and monitor renewal conversion rates across your entire policy portfolio.', fs: ['Expiry tracking', 'Auto-reminders', 'Follow-up workflow', 'Renewal conversion'] },
  { t: 'Reconciliation', d: 'Upload insurer statements, match brokerage at policy level, identify discrepancies and underpayments, and generate reconciliation reports for every insurer partner.', fs: ['Statement upload', 'Policy matching', 'Discrepancy tracking', 'Missing commission ID', 'Reconciliation reports'] },
  { t: 'Analytics', d: 'Access business performance dashboards, premium reports, renewal analytics, commission insights, employee performance metrics and POSP analytics, all in one place.', fs: ['Business dashboards', 'Premium reports', 'Commission analytics', 'POSP analytics', 'Team performance'] },
];

const SOL_DATA = [
  {
    label: 'Insurance Brokers',
    pains: ['Fragmented policy records across spreadsheets and inboxes', 'Manual renewal tracking causing missed renewals and revenue loss', 'Complex commission reconciliation with multiple insurers', 'No real-time visibility into team performance and pipeline', 'Time-consuming claims coordination with TPAs and insurers'],
    caps: ['Unified Customer CRM and lead management', 'Automated policy management and renewal workflows', 'Claims management with TPA and insurer coordination', 'Commission and brokerage reconciliation module', 'Business analytics and performance reporting dashboards'],
  },
  {
    label: 'Corporate Agents',
    pains: ['No centralised platform for end-to-end business management', 'Manual lead tracking and missed follow-up opportunities', 'Poor visibility across branches, teams and employees', 'Inadequate financial reporting and commission management'],
    caps: ['Centralised business and lead management suite', 'Policy operations and customer management', 'Multi-branch and employee management tools', 'Financial reporting and commission visibility'],
  },
  {
    label: 'POSP Networks',
    pains: ['Time-consuming POSP onboarding and KYC documentation workflows', 'No visibility into agent hierarchy, performance or commission earnings', 'Complex commission distribution across multiple agent tiers', 'Tracking training, certification and compliance manually'],
    caps: ['Digital POSP onboarding and KYC workflows', 'Agent hierarchy and performance management', 'Commission management and earnings dashboards', 'Training, certification and compliance tracking'],
  },
  {
    label: 'Insurance Enterprises',
    pains: ['Multi-branch operations without centralised operational visibility', 'Insufficient integration capabilities with insurers, TPAs and partners', 'Inadequate enterprise-grade reporting and financial visibility tools', 'Rigid systems that cannot adapt to growing and changing needs'],
    caps: ['Enterprise-grade operations with multi-branch management', 'Configurable workflow and integration infrastructure', 'Enterprise financial visibility and analytics reporting', 'Role-based access, audit trails and compliance tools'],
  },
];

const MODULES = [
  { n: '01', icon: 'building', title: 'Insurance Backoffice ERP', desc: 'Centralised operational platform managing insurance distribution activities, teams, workflows and administrative processes.', features: ['Centralised branch & team operations', 'Role-based access & approval workflows', 'Audit logs & activity tracking', 'Configurable business rules'] },
  { n: '02', icon: 'users', title: 'CRM & Lead Management', desc: 'End-to-end lead management from creation and assignment to pipeline tracking, conversion and team-level visibility.', features: ['Multi-source lead capture & auto-assignment', 'Visual sales pipeline & stage tracking', 'Automated follow-up reminders', 'Team conversion analytics'] },
  { n: '03', icon: 'fileText', title: 'Policy Lifecycle Management', desc: 'Policy registration, premium tracking, endorsements, installments and full lifecycle coverage across all lines.', features: ['All insurance lines & multi-insurer support', 'Endorsement & installment schedules', 'Centralised policy document vault', 'RFQ & quotation history'] },
  { n: '04', icon: 'refresh', title: 'Renewal Management', desc: 'Automated renewal identification, expiry tracking, reminder workflows, follow-ups and renewal conversion analytics.', features: ['Automated upcoming expiry alerts', 'Multi-channel renewal reminders', 'Follow-up assignment & tracking', 'Renewal conversion rate reports'] },
  { n: '05', icon: 'heartPulse', title: 'Claims Management', desc: 'Claim registration, document management, TPA coordination, insurer communication and settlement tracking.', features: ['End-to-end claim registration & docs', 'TPA & insurer coordination logs', 'Stage-wise status & SLA tracking', 'Escalation & settlement history'] },
  { n: '06', icon: 'wallet', title: 'Accounts & Commission', desc: 'Commission structures, pay-in/pay-out management, brokerage calculations, GST, TDS and financial records.', features: ['Flexible pay-in / pay-out slabs', 'Automated brokerage calculations', 'GST, TDS & ledger management', 'Agent & branch payout statements'] },
  { n: '07', icon: 'scale', title: 'Brokerage Reconciliation', desc: 'Insurer statement uploads, policy-level brokerage matching, missing commission identification and discrepancy tracking.', features: ['Bulk insurer statement upload', 'Policy-level commission matching', 'Underpayment & missing payout flags', 'Insurer-wise reconciliation reports'] },
  { n: '08', icon: 'userCheck', title: 'POSP Management', desc: 'POSP registration, KYC workflows, hierarchy tracking, training, certification, earnings dashboards and commission visibility.', features: ['Digital onboarding & KYC verification', 'Multi-tier agent hierarchy management', 'Training & certification tracking', 'Live agent earnings dashboard'] },
  { n: '09', icon: 'user', title: 'Customer Management', desc: 'Customer profiles, policy portfolios, communication history, claims history and customer servicing tools.', features: ['360-degree customer portfolio view', 'Policy, claims & endorsement history', 'Communication & service logs', 'Family & corporate group mapping'] },
  { n: '10', icon: 'barChart', title: 'Reports & Analytics', desc: 'Business performance, premium reports, renewal analytics, claims reports, commission reports and POSP analytics.', features: ['Executive & branch performance dashboards', 'Premium, renewal & claims analytics', 'Commission & payout insights', 'Customisable exportable reports'] },
  { n: '11', icon: 'cpu', title: 'AI & Automation', desc: 'Intelligent document extraction, automated data processing, workflow automation and renewal intelligence.', badge: { label: 'Roadmap', color: 'blue' }, features: ['Automated policy PDF data extraction', 'Smart renewal propensity alerts', 'Anomaly detection in commissions', 'Automated routine notifications'] },
  { n: '12', icon: 'plug', title: 'Insurer Integration Hub', desc: 'API-first connectivity layer enabling direct integration with insurers, TPAs, payment gateways and third-party tools.', badge: { label: 'API-Ready', color: 'green' }, features: ['Insurer & TPA API connectors', 'Payment gateway & KYC integrations', 'Email, SMS & WhatsApp triggers', 'Webhook & accounting sync support'] },
];

const FAQ_DATA = [
  { q: 'What is AIT369 and what does the platform do?', a: 'AIT369 Private Limited is an insurance technology company that develops modern digital infrastructure for insurance distribution businesses. The platform unifies policy management, CRM, claims processing, commission reconciliation, POSP management, financial workflows and analytics into a single, integrated technology ecosystem.' },
  { q: 'Who is AIT369 built for?', a: 'AIT369 is purpose-built for insurance distribution businesses including Insurance Brokers, Corporate Agents, POSP Networks, Insurance Distributors and Insurance Enterprises. The platform is designed around the specific operational workflows and regulatory requirements of insurance distribution organisations in India.' },
  { q: 'What is insurance backoffice software?', a: 'Insurance backoffice software is a centralised platform that manages the operational, administrative and financial activities of an insurance distribution business. It covers policy issuance, renewal management, claims processing, commission management, brokerage reconciliation, POSP management, customer management and analytics reporting.' },
  { q: 'Does AIT369 support POSP management?', a: 'Yes. AIT369 includes a dedicated POSP Management module covering digital agent onboarding, KYC workflows, agent hierarchy management, training and certification tracking, earnings dashboards and commission visibility.' },
  { q: 'How does AIT369 handle commission reconciliation?', a: 'The Brokerage Reconciliation module supports insurer statement uploads, brokerage matching at the policy level, missing commission identification, discrepancy tracking and reconciliation reporting.' },
  { q: 'Can AIT369 support multiple branches and large teams?', a: 'Yes. AIT369 is designed for growing organisations with multi-user management, branch-level operations, role-based permissions, customisable fields and configurable business workflows.' },
  { q: 'What integrations does AIT369 support?', a: 'AIT369 supports integrations with Insurance Companies (subject to available APIs), TPAs for claims-related workflows, Payment Gateways, Communication Platforms (Email, SMS, WhatsApp), KYC and verification providers, and Accounting Systems.' },
  { q: 'How can I schedule a product demonstration?', a: 'Click the "Book a Demo" button at the top of the page. Our team will reach out to understand your business requirements and schedule a walkthrough tailored to your operations and the modules most relevant to you.' },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`bg-white border rounded-xl overflow-hidden transition-colors duration-200 ${open ? 'border-sky-300' : 'border-border'}`}>
      <button type="button" aria-expanded={open} className="w-full flex justify-between items-center px-5 py-4 text-left font-semibold text-sm text-navy gap-3" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <span className={`text-sky-600 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}><Icon name="chevronDown" size={16} /></span>
      </button>
      <div className={`overflow-hidden transition-all duration-350 ${open ? 'max-h-96 md:max-h-48' : 'max-h-0'}`}>
        <p className="px-5 pb-4 text-sm text-text2 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

function HomePage({ navigate, setSolTab }) {
  const [wfIdx, setWfIdx] = useState(0);
  const [wfPaused, setWfPaused] = useState(false);
  const [solTab, setLocalSolTab] = useState(0);
  const wfScrollRef = useRef(null);

  useEffect(() => {
    if (wfPaused) return;
    const t = setInterval(() => setWfIdx(i => (i + 1) % WF_DATA.length), 3500);
    return () => clearInterval(t);
  }, [wfPaused]);

  // Keep the active step visible when the stepper overflows (mobile/tablet)
  useEffect(() => {
    const c = wfScrollRef.current;
    if (!c || c.scrollWidth <= c.clientWidth) return;
    const btn = c.querySelectorAll('button')[wfIdx];
    if (!btn) return;
    const cr = c.getBoundingClientRect(), br = btn.getBoundingClientRect();
    c.scrollBy({ left: br.left - cr.left - (c.clientWidth - br.width) / 2, behavior: 'smooth' });
  }, [wfIdx]);

  const handleSolTab = (i) => { setLocalSolTab(i); setSolTab(i); };
  const sol = SOL_DATA[solTab];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden pt-10 sm:pt-20 pb-12 sm:pb-16 bg-gradient-to-br from-sky-50 via-white to-slate-50">
        <div className="absolute inset-0 pointer-events-none">
          <div className="hero-dots" />
          <div className="hero-orb1" />
          <div className="hero-orb2" />
        </div>
        <div className="wrap relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="hero-pill mb-5"><span className="hero-pulse" />InsurTech &bull; Enterprise SaaS Platform</div>
              <h1 className="hero-h mb-4">The Technology Infrastructure Behind <span className="text-sky-500">Modern Insurance</span> Businesses.</h1>
              <p className="text-base text-text2 leading-relaxed max-w-lg mb-7">Manage your insurance operations, distribution networks, policies, claims and financial workflows through one integrated technology ecosystem designed to simplify complexity and enable growth.</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:flex-wrap mb-8">
                <button className="btn btn-p btn-lg w-full sm:w-auto" onClick={() => navigate('demo')}>Book a Product Demo</button>
                <button className="btn btn-s btn-lg w-full sm:w-auto" onClick={() => navigate('platform')}>Explore Our Platform</button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex">
                  {['IB','CA','PN','IE'].map((l, i) => (
                    <div key={l} className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white text-xs font-bold" style={{ marginRight: i < 3 ? '-8px' : 0, zIndex: 4 - i }}>{l}</div>
                  ))}
                </div>
                <p className="text-xs text-text3">Trusted by <strong className="text-text font-semibold">insurance distribution businesses</strong> across all segments</p>
              </div>
            </div>
            <div>
              <div className="relative w-full max-w-md mx-auto lg:max-w-none">
                <div className="bg-white border border-border rounded-3xl shadow-xl overflow-hidden animate-float">
                  <div className="bg-navy px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white font-bold text-sm font-manrope"><Logo size={20} /> AIT369 Operations</div>
                    <div className="flex gap-1">
                      {['#ef4444','#f59e0b','#22c55e'].map(c => <div key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />)}
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {[
                        { label: 'Active Policies', val: '2,847', cls: 'text-sky-500', delta: '+12.3% this month', up: true },
                        { label: 'Renewal Rate', val: '87.4%', cls: 'text-green-600', delta: '+3.1% vs last', up: true },
                        { label: 'Pending Claims', val: '34', cls: 'text-amber-500', delta: 'Avg. 2.4 days', up: false },
                        { label: 'Commission Due', val: 'Rs.4.2L', cls: 'text-sky-500', delta: '+8.7% vs last', up: true },
                      ].map(m => (
                        <div key={m.label} className="bg-slate-50 border border-border rounded-xl p-2.5">
                          <div className="text-[.65rem] text-text3 font-medium mb-1">{m.label}</div>
                          <div className={`font-black text-xl font-manrope ${m.cls}`}>{m.val}</div>
                          <div className={`text-[.6rem] mt-0.5 ${m.up ? 'text-green-600' : 'text-text3'}`}>{m.delta}</div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-slate-50 border border-border rounded-xl p-2.5 mb-2">
                      <div className="text-[.65rem] text-text3 font-medium mb-2">Premium Collection (Last 6 Months)</div>
                      <div className="flex items-end gap-1 h-10">
                        {[52,68,58,78,70,95].map((h, i) => (
                          <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i === 5 ? '#29abe2' : `rgba(41,171,226,${0.2 + i * 0.05})` }} />
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {['CRM','Policy Mgmt','Claims','Accounts','POSP','Analytics'].map(t => (
                        <span key={t} className="text-[.62rem] font-semibold px-2 py-0.5 rounded bg-sky-50 text-sky-700">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-3 left-2 sm:-left-4 bg-white border border-border rounded-2xl px-3 py-2 shadow-lg animate-float-slow max-w-[195px] sm:max-w-none">
                  <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0"><Icon name="check" size={14} /></div><div><strong className="text-xs font-bold text-navy block">23 Renewals Automated</strong><span className="text-[.65rem] text-text3">Today across all branches</span></div></div>
                </div>
                <div className="absolute -top-3 right-2 sm:-right-3 bg-white border border-border rounded-2xl px-3 py-2 shadow-lg animate-float-mid">
                  <div className="text-sky-500 font-black text-xl font-manrope">98.4%</div>
                  <div className="text-[.65rem] text-text3">Platform Uptime SLA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOGOS MARQUEE */}
      <div className="logos-strip">
        <div className="logos-track">
          {[0, 1].flatMap(dup => [
            { icon: 'building', label: 'Insurance Brokers' },
            { icon: 'briefcase', label: 'Corporate Agents' },
            { icon: 'users', label: 'POSP Networks' },
            { icon: 'landmark', label: 'Insurance Enterprises' },
            { icon: 'heartPulse', label: 'Health Insurance' },
            { icon: 'car', label: 'Motor Insurance' },
            { icon: 'shield', label: 'General Insurance' },
            { icon: 'fileText', label: 'Life Insurance' },
          ].map(item => (
            <div key={`${dup}-${item.label}`} className="logo-pill"><Icon name={item.icon} size={14} className="text-sky-500" />{item.label}</div>
          )))}
        </div>
      </div>

      {/* VALUE PROPS */}
      <section className="sec bg-slate-50">
        <div className="wrap">
          <Animate dir="up" className="text-center">
            <div className="eyebrow eyebrow-blue mx-auto">Why AIT369</div>
            <h2 className="h2 mt-2">Everything Your Insurance Business Needs.<br /><span className="text-sky-500">Connected in One Platform.</span></h2>
            <p className="lead mx-auto mt-3">AIT369 consolidates every operational function of an insurance distribution business into a single, intelligent and scalable technology ecosystem.</p>
          </Animate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {[
              { icon: 'link', title: 'Unified Operations', desc: 'Replace fragmented tools and bring all insurance workflows into a single centralised system, from lead capture to policy renewal.' },
              { icon: 'eye', title: 'Complete Visibility', desc: 'Live dashboards give you clear visibility into policies, claims, renewals, commissions, agent performance and business analytics.' },
              { icon: 'zap', title: 'Workflow Automation', desc: 'Automate renewals, follow-ups, commission calculations, reconciliation and notifications to reduce manual effort.' },
              { icon: 'trendingUp', title: 'Scalable Foundation', desc: 'Grow from a small team to a multi-branch network without changing your technology stack at each stage.' },
            ].map((c, i) => (
              <Animate key={c.title} dir="up" delay={i * 60}>
                <div className="vp-card h-full">
                  <div className="card-icon text-sky-600"><Icon name={c.icon} size={22} /></div>
                  <h3 className="h4 mb-2">{c.title}</h3>
                  <p className="text-sm text-text2 leading-relaxed">{c.desc}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* STATS ROW */}
      <section className="py-10 bg-white">
        <div className="wrap">
          <Animate dir="up">
            <div className="stat-row">
              {[
                { num: '12+', label: 'Integrated Platform Modules' },
                { num: '360°', label: 'Insurance Operations Coverage' },
                { num: '4', label: 'Business Segments Supported' },
                { num: '1', label: 'Unified Platform, Zero Silos' },
              ].map(s => (
                <div key={s.num} className="stat-cell">
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </Animate>
        </div>
      </section>

      {/* PROBLEMS DARK */}
      <section className="sec">
        <div className="wrap">
          <Animate dir="scale">
            <div className="prob-dark">
              <div className="eyebrow eyebrow-white">The Problem We Solve</div>
              <h2 className="h2 text-white mt-2 mb-3">Insurance Operations <span className="text-sky-400">Shouldn't Be This Complicated.</span></h2>
              <p className="text-white/55 text-base leading-relaxed mb-0 max-w-2xl">Insurance distribution businesses lose revenue, time and customers every day because of fragmented systems and manual processes. AIT369 solves every one of these challenges.</p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                <div className="flex flex-col gap-2.5">
                  {[
                    { h: 'Fragmented Operational Systems', p: 'Teams work across spreadsheets, email chains and 4-5 disconnected tools, losing data and productivity every day.' },
                    { h: 'Manual Renewal Tracking', p: 'Missed renewals cost brokers lakhs in lost commission and damage long-term customer relationships.' },
                    { h: 'Complex Commission Reconciliation', p: 'Matching brokerage across 20+ insurers manually leads to errors, underpayments and financial leakage.' },
                    { h: 'Disconnected POSP Agent Networks', p: 'Agents operate in silos without real-time performance tracking, training visibility or commission clarity.' },
                    { h: 'No Single Source of Truth', p: 'Management decisions are made without reliable data because reports are built manually from multiple sources.' },
                  ].map(item => (
                      <div key={item.h} className="prob-item group">
                      <div className="prob-x">x</div>
                      <div><h3 className="prob-h4">{item.h}</h3><p className="prob-p">{item.p}</p></div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="border border-white/10 rounded-2xl overflow-hidden">
                    <div className="grid grid-cols-2 px-4 py-3 bg-sky-500/10 border-b border-white/10">
                      <span className="text-[.7rem] font-bold uppercase tracking-widest text-white/45">Business Challenge</span>
                      <span className="text-[.7rem] font-bold uppercase tracking-widest text-white/45">AIT369 Approach</span>
                    </div>
                    {[
                      ['Fragmented systems', 'Unified management platform'],
                      ['Spreadsheet workflows', 'Structured digital workflows'],
                      ['Manual renewal tracking', 'Automated renewal management'],
                      ['Complex commissions', 'Centralised commission management'],
                      ['Difficult reconciliation', 'Structured reconciliation workflows'],
                      ['Limited visibility', 'Management dashboards and analytics'],
                      ['Disconnected agents', 'Integrated POSP management'],
                      ['Manual servicing', 'Workflow automation and comms'],
                    ].map(([ch, sv]) => (
                      <div key={ch} className="grid grid-cols-2 px-4 py-2.5 border-b border-white/5 last:border-none hover:bg-white/5 transition-colors">
                        <span className="text-[.82rem] text-slate-300">{ch}</span>
                        <span className="text-[.82rem] font-semibold text-sky-400">{sv}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center mt-4">
                    <button className="btn btn-wo w-full sm:w-auto" onClick={() => navigate('demo')}>See the Solution in Action</button>
                  </div>
                </div>
              </div>
            </div>
          </Animate>
        </div>
      </section>

      {/* MODULES */}
      <section className="sec bg-slate-50">
        <div className="wrap">
          <Animate dir="up" className="text-center">
            <div className="eyebrow eyebrow-blue mx-auto">Platform Modules</div>
            <h2 className="h2 mt-2">Twelve Modules. <span className="text-sky-500">One Core Platform.</span></h2>
            <p className="lead mx-auto mt-3">12 integrated modules covering every aspect of insurance operations. Start with what you need and expand as you grow.</p>
          </Animate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-12">
            {MODULES.slice(0, 6).map((m, i) => (
              <Animate key={m.n} dir="up" delay={i * 50}>
                <button type="button" className="mod-card group h-full w-full text-left" onClick={() => navigate('products')}>
                  <div className="mod-num">MODULE {m.n}</div>
                  <div className="card-icon-sm text-sky-600 mb-3"><Icon name={m.icon} size={19} /></div>
                  <h3 className="h4 mb-1.5">{m.title}</h3>
                  <p className="text-sm text-text2 leading-relaxed">{m.desc}</p>
                  <span className="mod-arrow">Explore Module →</span>
                </button>
              </Animate>
            ))}
          </div>
          <div className="text-center mt-6">
            <button className="btn btn-s" onClick={() => navigate('products')}>View All 12 Modules</button>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="sec">
        <div className="wrap">
          <Animate dir="up" className="text-center">
            <div className="eyebrow eyebrow-dark mx-auto">How AIT369 Works</div>
            <h2 className="h2 mt-2">From Lead to Policy to Renewal, <span className="text-sky-500">All in One Place.</span></h2>
            <p className="lead mx-auto mt-3">Every stage of your insurance business workflow, connected, automated and visible in one platform.</p>
          </Animate>
          <Animate dir="up" delay={100}>
            <div className="mt-12">
              <div ref={wfScrollRef} className="relative overflow-x-auto pb-2 no-scrollbar scroll-smooth">
                <div className="absolute top-[21px] left-0 right-0 h-0.5 bg-gradient-to-r from-sky-400 to-sky-200 z-0" />
                <div className="flex relative z-10">
                  {WF_DATA.map((step, i) => (
                    <button type="button" key={i} className={`flex-1 min-w-[72px] sm:min-w-[90px] text-center px-1 cursor-pointer pb-0 border-none bg-transparent ${wfIdx === i ? 'active-wf-step' : ''}`} onClick={() => { setWfIdx(i); setWfPaused(true); }}>
                      <div className={`w-10 h-10 rounded-full border-2 inline-flex items-center justify-center text-xs font-bold mb-2 mx-auto transition-all duration-300 ${wfIdx === i ? 'bg-sky-500 border-sky-500 text-white shadow-[0_0_0_5px_#e0f4fc]' : 'bg-white border-slate-300 text-slate-400'}`}>{String(i + 1).padStart(2, '0')}</div>
                      <div className={`text-[.68rem] font-semibold leading-tight px-0.5 transition-colors ${wfIdx === i ? 'text-sky-500' : 'text-slate-400'}`}>{step.t}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 bg-slate-50 border border-border rounded-2xl p-4 sm:p-6 animate-panel-in">
                <h3 className="font-manrope font-bold text-base mb-2">{WF_DATA[wfIdx].t}</h3>
                <p className="text-sm text-text2 leading-relaxed">{WF_DATA[wfIdx].d}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {WF_DATA[wfIdx].fs.map(f => <span key={f} className="px-3 py-1 bg-white border border-border2 rounded text-xs font-medium text-text2">{f}</span>)}
                </div>
              </div>
            </div>
          </Animate>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="sec bg-slate-50">
        <div className="wrap">
          <Animate dir="up">
            <div className="eyebrow eyebrow-blue">Solutions</div>
            <h2 className="h2 mt-2 mb-3">Technology Built for <span className="text-sky-500">Your Type of Insurance Business.</span></h2>
            <p className="lead mb-7">Different insurance businesses have different operational challenges. AIT369 provides configurable technology designed around your specific workflows.</p>
            <div role="tablist" aria-label="Business Segments" className="flex gap-1.5 flex-wrap mb-7">
              {SOL_DATA.map((s, i) => (
                <button type="button" role="tab" aria-selected={solTab === i} key={s.label} className={`sol-tn ${solTab === i ? 'on' : ''}`} onClick={() => handleSolTab(i)}>{s.label}</button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-manrope font-bold text-sm mb-4 text-red-700">Common Pain Points</h3>
                {sol.pains.map(p => <div key={p} className="flex gap-2.5 py-2 border-b border-border last:border-none text-sm text-text2"><Icon name="x" size={14} className="text-red-600 mt-1" /><span>{p}</span></div>)}
              </div>
              <div>
                <h3 className="font-manrope font-bold text-sm mb-4 text-green-700">AIT369 Capabilities</h3>
                {sol.caps.map(c => <div key={c} className="flex gap-2.5 py-2 border-b border-border last:border-none text-sm font-medium"><Icon name="check" size={14} className="text-green-700 mt-1" /><span>{c}</span></div>)}
                <button className="btn btn-p btn-sm mt-4" onClick={() => navigate('demo')}>Book a Demo</button>
              </div>
            </div>
          </Animate>
        </div>
      </section>

      {/* WHY AIT369 */}
      <section className="sec">
        <div className="wrap">
          <Animate dir="up" className="text-center">
            <div className="eyebrow eyebrow-dark mx-auto">Why AIT369</div>
            <h2 className="h2 mt-2">Built Around Insurance. <span className="text-sky-500">Powered by Technology.</span></h2>
            <p className="lead mx-auto mt-3">Every feature, workflow and module is shaped by deep insurance domain understanding.</p>
          </Animate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {[
              { icon: 'landmark', t: 'Domain-Driven Development', d: 'Built specifically for insurance distribution with workflows and logic designed by people who understand the industry.' },
              { icon: 'palette', t: 'Modern Intuitive UX', d: 'Clean, modern interface that reduces onboarding time and improves daily team productivity.' },
              { icon: 'puzzle', t: 'Modular Architecture', d: 'Start with the modules you need and expand as your business grows. No rigid packages or unused features.' },
              { icon: 'cpu', t: 'Automation-First', d: 'Automation built into the core of every module reduces manual errors and frees your team to focus on growth.' },
              { icon: 'barChart', t: 'Complete Data Visibility', d: 'Live dashboards give clear visibility into every part of your operations, from individual policies to business-wide metrics.' },
              { icon: 'plug', t: 'Connected Workflows', d: 'Every module connects to the others, eliminating data silos, manual hand-offs and duplicate data entry.' },
              { icon: 'rocket', t: 'Scalable Foundation', d: 'Technology designed to grow from a 5-person team to a 500-person network without replacing your platform.' },
              { icon: 'refresh', t: 'Continuous Evolution', d: 'Regular product updates and new features driven directly by customer feedback and regulatory changes.' },
            ].map((c, i) => (
              <Animate key={c.t} dir="up" delay={i * 50}>
                <div className="card card-hover-blue h-full text-center">
                  <div className="card-icon mx-auto text-sky-600"><Icon name={c.icon} size={22} /></div>
                  <h3 className="h4 mb-2">{c.t}</h3>
                  <p className="text-sm text-text2 leading-relaxed">{c.d}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* TECH */}
      <section className="sec bg-navy">
        <div className="wrap">
          <Animate dir="up" className="text-center">
            <div className="eyebrow eyebrow-blue mx-auto">Technology & Innovation</div>
            <h2 className="h2 text-white mt-2">Built for <span className="text-sky-400">Reliability, Speed &amp; Scale.</span></h2>
            <p className="lead text-white/60 mx-auto mt-3">Our engineering pillars ensure AIT369 delivers consistent performance, security and intelligence at any scale.</p>
          </Animate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-12">
            {[
              { n: '01', t: 'Intelligent Document Processing', d: 'Automated extraction and processing of insurance documents, reducing manual data entry and errors across policy, claims and customer workflows.' },
              { n: '02', t: 'AI-Powered Workflows', d: 'Automated models handle repetitive tasks, predict renewals, flag operational anomalies and surface insights for better decisions.' },
              { n: '03', t: 'Advanced Business Analytics', d: 'Live dashboards and reports give clear visibility into business performance, premium trends, renewal rates, commission insights and team output.' },
              { n: '04', t: 'API-First Integration Architecture', d: 'Open API architecture enabling direct connectivity with insurers, TPAs, payment gateways, communication tools and accounting platforms.' },
            ].map((c, i) => (
              <Animate key={c.n} dir="up" delay={i * 60}>
                <div className="tech-card h-full">
                  <div className="tech-num">{c.n}</div>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec">
        <div className="wrap">
          <CTABox title="Ready to Transform Your" titleHighlight="Insurance Operations?" desc="Discover how AIT369 can help your organisation simplify workflows, improve operational visibility and build a more connected, efficient insurance business." btn1="Schedule Your Personalised Demo" btn2="Discuss Your Requirements" onBtn1={() => navigate('demo')} onBtn2={() => navigate('contact')} />
        </div>
      </section>

      {/* FAQ */}
      <section className="sec bg-slate-50">
        <div className="wrap-sm">
          <Animate dir="up" className="text-center">
            <div className="eyebrow eyebrow-blue mx-auto">FAQs</div>
            <h2 className="h2 mt-2">Frequently Asked <span className="text-sky-500">Questions</span></h2>
            <p className="lead mx-auto mt-3">Everything you need to know about AIT369 and what the platform can do for your insurance business.</p>
          </Animate>
          <div className="flex flex-col gap-2 mt-8">
            {FAQ_DATA.map(f => <FAQItem key={f.q} {...f} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── PLATFORM PAGE ────────────────────────────────────────────────────────────
function PlatformPage({ navigate }) {
  const archLayers = [
    { label: 'Layer 1', color: 'bg-blue-100 text-blue-700', title: 'Business Management', items: ['CRM', 'Lead Management', 'Customer Management', 'Sales Management'] },
    { label: 'Layer 2', color: 'bg-sky-100 text-sky-700', title: 'Insurance Operations', items: ['Policy Management', 'Renewals', 'Claims', 'Endorsements', 'Installments'] },
    { label: 'Layer 3', color: 'bg-amber-100 text-amber-700', title: 'Financial & Distribution', items: ['Commission Management', 'Pay-in / Pay-out', 'Brokerage Reconciliation', 'POSP Management', 'Finance & Accounts'] },
    { label: 'Layer 4', color: 'bg-green-100 text-green-700', title: 'Intelligence & Connectivity', items: ['AI & Automation', 'Analytics & Reporting', 'API Integrations', 'Communication'] },
  ];
  return (
    <div>
      <PageHero breadcrumb={<><button type="button" className="cursor-pointer hover:text-sky-600 transition-colors" onClick={() => navigate('home')}>Home</button><span className="text-sky-400 mx-1">/</span>Platform Overview</>} eyebrow="Platform Overview" title="One Integrated Platform to" titleHighlight="Run Your Insurance Business." desc="AIT369 brings together insurance operations, customer management, policy servicing, financial reconciliation and distribution workflows into one connected technology ecosystem." actions={<><button className="btn btn-p" onClick={() => navigate('demo')}>Book a Platform Walkthrough</button><button className="btn btn-s" onClick={() => navigate('products')}>Explore Modules</button></>} />
      <section className="sec">
        <div className="wrap">
          <Animate dir="up" className="text-center"><div className="eyebrow eyebrow-blue mx-auto">Platform Architecture</div><h2 className="h2 mt-2">Four Layers of <span className="text-sky-500">Integrated Intelligence.</span></h2><p className="lead mx-auto mt-3">AIT369's layered architecture ensures every part of your insurance operation is connected, from customer-facing activities to backend financial management.</p></Animate>
          <div className="flex flex-col gap-3 mt-12">
            {archLayers.map((l, i) => (
              <Animate key={l.title} dir="up" delay={i * 60}>
                <div className="bg-white border border-border rounded-2xl p-5 hover:border-sky-200 hover:shadow-sm transition-all">
                  <div className="flex flex-wrap items-center gap-3 mb-3"><span className={`px-3 py-1 rounded-md text-xs font-bold tracking-wide uppercase ${l.color}`}>{l.label}</span><h3 className="h4">{l.title}</h3></div>
                  <div className="flex flex-wrap gap-1.5">{l.items.map(item => <span key={item} className="px-3 py-1 bg-slate-50 border border-border rounded-lg text-xs font-medium text-text2">{item}</span>)}</div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec bg-slate-50">
        <div className="wrap">
          <Animate dir="up" className="text-center"><div className="eyebrow eyebrow-dark mx-auto">Enterprise Capabilities</div><h2 className="h2 mt-2">Built for <span className="text-sky-500">Enterprise Scale.</span></h2></Animate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {[
              { icon: 'users', t: 'Multi-User Management', d: 'Unlimited users with role-based permissions and complete audit trails across teams, branches and hierarchy levels.' },
              { icon: 'building', t: 'Branch-Level Operations', d: 'Manage multiple branches independently while maintaining centralised visibility, control and consolidated reporting.' },
              { icon: 'sliders', t: 'Configurable Workflows', d: 'Customise fields, approval chains and business workflows to match your operational requirements precisely.' },
              { icon: 'folder', t: 'Document Management', d: 'Centralised document storage, retrieval and management across policies, claims, customers and agents.' },
              { icon: 'shield', t: 'Audit Trails & Security', d: 'Complete audit history of every action taken within the platform for compliance, governance and accountability.' },
              { icon: 'plug', t: 'API Connectivity', d: 'Open API architecture enabling integration with insurers, TPAs, payment systems and third-party tools.' },
            ].map((c, i) => (
              <Animate key={c.t} dir="up" delay={i * 50}>
                <div className="bg-white border border-border rounded-2xl p-5 hover:shadow-md hover:border-sky-200 hover:-translate-y-1 transition-all h-full">
                  <div className="card-icon-sm text-sky-600 mb-3"><Icon name={c.icon} size={18} /></div>
                  <h3 className="h4 mb-1.5">{c.t}</h3>
                  <p className="text-sm text-text2 leading-relaxed">{c.d}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="See the Platform" titleHighlight="in Action." desc="Request a personalised walkthrough and see how AIT369 can transform your insurance operations." btn1="Book a Platform Walkthrough" onBtn1={() => navigate('demo')} /></div></section>
    </div>
  );
}

// ─── SOLUTIONS PAGE ───────────────────────────────────────────────────────────
function SolutionsPage({ navigate, activeTab, setActiveTab }) {
  const sol = SOL_DATA[activeTab];
  return (
    <div>
      <PageHero breadcrumb={<><button type="button" className="cursor-pointer hover:text-sky-600 transition-colors" onClick={() => navigate('home')}>Home</button><span className="text-sky-400 mx-1">/</span>Solutions</>} eyebrow="Solutions" title="Technology That Understands" titleHighlight="Every Layer of Insurance Distribution." desc="Different insurance businesses operate differently. AIT369 provides configurable technology designed around your specific workflows and operational requirements." />
      <section className="sec">
        <div className="wrap">
          <div role="tablist" aria-label="Business Segments" className="flex gap-1.5 flex-wrap mb-7">
            {SOL_DATA.map((s, i) => <button type="button" role="tab" aria-selected={activeTab === i} key={s.label} className={`sol-tn ${activeTab === i ? 'on' : ''}`} onClick={() => setActiveTab(i)}>{s.label}</button>)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            <div><h2 className="font-manrope font-bold text-sm mb-4 text-red-700">Pain Points</h2>{sol.pains.map(p => <div key={p} className="flex gap-2.5 py-2.5 border-b border-border last:border-none text-sm text-text2"><Icon name="x" size={14} className="text-red-600 mt-1" /><span>{p}</span></div>)}</div>
            <div><h2 className="font-manrope font-bold text-sm mb-4 text-green-700">AIT369 Capabilities</h2>{sol.caps.map(c => <div key={c} className="flex gap-2.5 py-2.5 border-b border-border last:border-none text-sm font-medium"><Icon name="check" size={14} className="text-green-700 mt-1" /><span>{c}</span></div>)}<button className="btn btn-p mt-4" onClick={() => navigate('demo')}>Get a Demo</button></div>
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="Tell Us About Your" titleHighlight="Insurance Business." desc="Share your specific requirements and our team will show you exactly how AIT369 can support your operations." btn1="Book a Demo" btn2="Contact Us" onBtn1={() => navigate('demo')} onBtn2={() => navigate('contact')} /></div></section>
    </div>
  );
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────
function ProductsPage({ navigate }) {
  const [activeModule, setActiveModule] = useState(null);

  useEffect(() => {
    if (!activeModule) return;
    const onKey = e => { if (e.key === 'Escape') setActiveModule(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeModule]);

  return (
    <div>
      <PageHero breadcrumb={<><button type="button" className="cursor-pointer hover:text-sky-600 transition-colors" onClick={() => navigate('home')}>Home</button><span className="text-sky-400 mx-1">/</span>Products &amp; Modules</>} eyebrow="Products & Modules" title="Every Module Your" titleHighlight="Insurance Business Needs." desc="12 integrated modules, each designed around specific insurance operational workflows. Start with what you need and add modules as you grow." />
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {MODULES.map((m, i) => (
              <Animate key={m.n} dir="up" delay={i * 40}>
                <button type="button" onClick={() => setActiveModule(m)} className="mod-card group h-full w-full text-left flex flex-col">
                  <div className="mod-num">MODULE {m.n}</div>
                  <div className="card-icon-sm text-sky-600 mb-3"><Icon name={m.icon} size={19} /></div>
                  <h3 className="h4 mb-1.5">{m.title}</h3>
                  <p className="text-sm text-text2 leading-relaxed mb-3 flex-1">{m.desc}</p>
                  <div className="flex items-center justify-between gap-2 w-full mt-auto pt-1">
                    {m.badge ? <span className={`badge ${m.badge.color === 'blue' ? 'badge-blue' : 'badge-green'}`}>{m.badge.label}</span> : <span />}
                    <span className="text-xs font-semibold text-sky-600 group-hover:translate-x-0.5 transition-transform">View Details →</span>
                  </div>
                </button>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      {activeModule && (
        <div className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActiveModule(null)} role="dialog" aria-modal="true" aria-label={activeModule.title}>
          <div className="bg-white border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl animate-panel-in max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="card-icon-sm text-sky-600"><Icon name={activeModule.icon} size={19} /></div>
                <div>
                  <div className="text-[.68rem] font-bold text-sky-600 tracking-widest uppercase">MODULE {activeModule.n}</div>
                  <h3 className="font-manrope font-bold text-lg text-navy leading-tight">{activeModule.title}</h3>
                </div>
              </div>
              <button type="button" onClick={() => setActiveModule(null)} aria-label="Close module details" className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy flex items-center justify-center flex-shrink-0"><Icon name="x" size={16} /></button>
            </div>
            <p className="text-sm text-text2 leading-relaxed mb-4">{activeModule.desc}</p>
            {activeModule.features && (
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-wider text-text3 mb-2.5">Key Capabilities</p>
                <div className="flex flex-col gap-2">
                  {activeModule.features.map(f => (
                    <div key={f} className="flex items-center gap-2.5 text-sm text-navy bg-slate-50 border border-border rounded-xl px-3.5 py-2.5">
                      <Icon name="check" size={15} className="text-green-600" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button type="button" onClick={() => { setActiveModule(null); navigate('demo'); }} className="btn btn-p btn-sm flex-1 justify-center">Book a Demo for this Module</button>
              <button type="button" onClick={() => setActiveModule(null)} className="btn btn-s btn-sm">Close</button>
            </div>
          </div>
        </div>
      )}
      <section className="sec-sm"><div className="wrap"><CTABox title="Explore the Modules" titleHighlight="Built for Your Business." desc="Book a personalised product walkthrough and see each module in action with real insurance scenarios." btn1="Book a Product Demo" onBtn1={() => navigate('demo')} /></div></section>
    </div>
  );
}

// ─── INTEGRATIONS PAGE ────────────────────────────────────────────────────────
function IntegrationsPage({ navigate }) {
  const ints = [
    { icon: 'building', t: 'Insurance Company Integrations', d: 'Support for insurer-related workflows, policy data exchange and communication, subject to available APIs and authorised access.', badge: 'Integration-Ready', bColor: 'badge-dark' },
    { icon: 'hospital', t: 'TPA Integrations', d: 'Claims-related communication and data exchange with Third Party Administrators for health and motor insurance operations.', badge: 'Integration-Ready', bColor: 'badge-dark' },
    { icon: 'creditCard', t: 'Payment Gateways', d: 'Payment collection, premium processing and transaction workflows integrated with leading payment providers in India.', badge: 'Available', bColor: 'badge-green' },
    { icon: 'messageSquare', t: 'Communication Platforms', d: 'Email, SMS and WhatsApp notification infrastructure for customer communication, renewal alerts and agent updates.', badge: 'Available', bColor: 'badge-green' },
    { icon: 'idCard', t: 'KYC & Verification', d: 'Third-party identity verification and KYC workflow services for POSP agent onboarding and customer validation.', badge: 'Integration-Ready', bColor: 'badge-dark' },
    { icon: 'bookOpen', t: 'Accounting Systems', d: 'Financial data exchange with accounting platforms for GST, TDS, audit-ready reconciliation and financial reporting.', badge: 'Planned', bColor: 'badge-amber' },
  ];
  const steps = [
    { n: '01', t: 'Requirement Identification', d: 'We work with your team to identify specific integration requirements and data flows.' },
    { n: '02', t: 'API Review', d: 'Our technical team reviews the API documentation and connectivity specifications.' },
    { n: '03', t: 'Feasibility Assessment', d: 'We assess technical feasibility, data mapping and integration architecture.' },
    { n: '04', t: 'Development', d: 'Integration development with security and compliance built into every stage.' },
    { n: '05', t: 'Testing & Validation', d: 'Rigorous testing and validation before any production deployment.' },
    { n: '06', t: 'Go Live', d: 'Production deployment with ongoing monitoring and support.' },
  ];
  return (
    <div>
      <PageHero breadcrumb={<><button type="button" className="cursor-pointer hover:text-sky-600 transition-colors" onClick={() => navigate('home')}>Home</button><span className="text-sky-400 mx-1">/</span>Integrations</>} eyebrow="Integrations" title="Connected Technology for a" titleHighlight="Connected Insurance Ecosystem." desc="AIT369 integrates with the tools, systems and services your insurance business relies on, keeping data consistent across every touchpoint." />
      <section className="sec">
        <div className="wrap">
          <Animate dir="up" className="text-center"><div className="eyebrow eyebrow-blue mx-auto">Integration Categories</div><h2 className="h2 mt-2">Your Insurance Ecosystem, <span className="text-sky-500">Connected.</span></h2></Animate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {ints.map((c, i) => (
              <Animate key={c.t} dir="up" delay={i * 50}>
                <div className="bg-white border border-border rounded-2xl p-5 hover:shadow-md hover:border-sky-200 hover:-translate-y-0.5 transition-all h-full">
                  <div className="card-icon-sm text-sky-600 mb-3"><Icon name={c.icon} size={18} /></div>
                  <h3 className="h4 mb-1.5">{c.t}</h3>
                  <p className="text-sm text-text2 leading-relaxed mb-3">{c.d}</p>
                  <span className={`badge ${c.bColor}`}>{c.badge}</span>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec bg-slate-50">
        <div className="wrap">
          <Animate dir="up" className="text-center"><div className="eyebrow eyebrow-dark mx-auto">Integration Process</div><h2 className="h2 mt-2">How We <span className="text-sky-500">Build Integrations.</span></h2><p className="lead mx-auto mt-3">A structured, transparent process to ensure every integration is reliable, secure and fit for production use.</p></Animate>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12 relative">
            {steps.map((s, i) => (
              <Animate key={s.n} dir="up" delay={i * 50}>
                <div className="text-center">
                  <div className="w-11 h-11 rounded-full border-2 border-sky-500 flex items-center justify-center text-sm font-bold text-sky-500 mx-auto mb-3 bg-white">{s.n}</div>
                  <h3 className="text-xs font-bold text-navy mb-1">{s.t}</h3>
                  <p className="text-xs text-text3 leading-relaxed">{s.d}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="Discuss an" titleHighlight="Integration Requirement." desc="Have a specific integration requirement? Our technical team is happy to discuss your connectivity needs." btn1="Discuss an Integration" onBtn1={() => navigate('contact')} /></div></section>
    </div>
  );
}

// ─── RESOURCES PAGE ───────────────────────────────────────────────────────────
const ARTICLES = [
  { icon: 'building', cat: 'Insurance Technology', featured: true, time: '8 min', date: 'May 14, 2025', title: 'What Is Insurance Backoffice Software?', excerpt: 'A comprehensive guide to how modern insurance backoffice platforms unify policy administration, commission reconciliation, POSP onboarding and claims workflows.' },
  { icon: 'barChart', cat: 'Insurance Operations', time: '6 min', date: 'May 10, 2025', title: 'Why Insurance Brokers Need a Centralised Management Platform', excerpt: 'How fragmented tools cost brokers revenue, time and customers, and what changes when you move to a unified platform.' },
  { icon: 'scale', cat: 'Commission Reconciliation', time: '5 min', date: 'May 7, 2025', title: 'Understanding Commission Reconciliation in Insurance Distribution', excerpt: 'A practical guide to how brokerage reconciliation works, what causes discrepancies and how to fix them systematically.' },
  { icon: 'users', cat: 'POSP Management', time: '7 min', date: 'May 3, 2025', title: 'Building a Scalable POSP Network: Technology and Operations', excerpt: 'How technology can simplify agent onboarding, training, hierarchy management and commission visibility for growing POSP networks.' },
  { icon: 'refresh', cat: 'Digital Transformation', time: '9 min', date: 'Apr 28, 2025', title: 'Digital Transformation in Insurance Distribution: Where to Start', excerpt: 'Why insurance distribution businesses that invest in digital infrastructure outperform those that rely on legacy processes and manual workflows.' },
  { icon: 'cpu', cat: 'AI in Insurance', time: '6 min', date: 'Apr 22, 2025', title: 'AI and Automation in Insurance Operations: Practical Applications', excerpt: 'Real-world applications of AI in insurance operations including document processing, renewal intelligence and claims anomaly detection.' },
];

function ResourcesPage({ navigate }) {
  const [filter, setFilter] = useState('All Topics');
  const [activeArticle, setActiveArticle] = useState(null);
  const filters = ['All Topics', 'Insurance Technology', 'Insurance Operations', 'Commission Reconciliation', 'POSP Management', 'Digital Transformation', 'AI in Insurance'];
  const visibleArticles = filter === 'All Topics' ? ARTICLES : ARTICLES.filter(a => a.cat === filter);

  useEffect(() => {
    if (!activeArticle) return;
    const onKey = e => { if (e.key === 'Escape') setActiveArticle(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeArticle]);

  return (
    <div>
      <PageHero breadcrumb={<><button type="button" className="cursor-pointer hover:text-sky-600 transition-colors" onClick={() => navigate('home')}>Home</button><span className="text-sky-400 mx-1">/</span>Resources &amp; Insights</>} eyebrow="Resources & Insights" title="Insights That Move Insurance" titleHighlight="Technology Forward." desc="Practical guides and operational playbooks for insurance distribution leaders, brokers, agents and technology decision-makers." />
      <section className="sec">
        <div className="wrap">
          <div className="flex gap-2 flex-wrap mb-7">
            {filters.map(f => <button type="button" aria-pressed={filter === f} key={f} className={`rf ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleArticles.map((a, i) => (
              <Animate key={a.title} dir="up" delay={i * 50}>
                <button type="button" onClick={() => setActiveArticle(a)} className="bg-white border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer h-full w-full text-left flex flex-col">
                  <div className="h-36 bg-gradient-to-br from-slate-100 to-blue-100 flex items-center justify-center relative text-sky-600">
                    <div className="w-14 h-14 rounded-2xl bg-white/80 border border-sky-200/80 shadow-sm flex items-center justify-center">
                      <Icon name={a.icon} size={28} />
                    </div>
                    <span className="absolute top-3 left-3 px-2 py-1 bg-sky-600 text-white rounded text-xs font-bold">{a.cat}</span>
                    {a.featured && <span className="absolute top-3 right-3 px-2 py-1 bg-navy text-white rounded text-xs font-bold">Featured</span>}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex gap-3 text-xs text-text3 mb-2"><span>{a.time} read</span><span>{a.date}</span></div>
                    <h3 className="font-manrope font-bold text-sm text-navy leading-tight mb-2">{a.title}</h3>
                    <p className="text-xs text-text2 leading-relaxed mb-3 flex-1 line-clamp-2">{a.excerpt}</p>
                    <span className="text-xs font-bold text-sky-500 flex items-center gap-1">Read Article →</span>
                  </div>
                </button>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActiveArticle(null)} role="dialog" aria-modal="true" aria-label={activeArticle.title}>
          <div className="bg-white border border-border rounded-2xl max-w-lg w-full p-6 shadow-2xl animate-panel-in max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 bg-sky-600 text-white rounded text-xs font-bold">{activeArticle.cat}</span>
                <span className="text-xs text-text3">{activeArticle.time} read &bull; {activeArticle.date}</span>
              </div>
              <button type="button" onClick={() => setActiveArticle(null)} aria-label="Close article" className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-navy flex items-center justify-center flex-shrink-0"><Icon name="x" size={16} /></button>
            </div>
            <div className="card-icon-sm text-sky-600 mb-3"><Icon name={activeArticle.icon} size={20} /></div>
            <h3 className="font-manrope font-bold text-xl text-navy mb-3 leading-snug">{activeArticle.title}</h3>
            <p className="text-sm text-text2 leading-relaxed mb-4">{activeArticle.excerpt}</p>
            <p className="text-sm text-text2 leading-relaxed mb-6">Modern insurance distribution teams rely on connected workflows across policy administration, renewal automation, claims coordination, and commission reconciliation to scale without operational bottlenecks.</p>
            <button type="button" onClick={() => setActiveArticle(null)} className="btn btn-p btn-sm w-full justify-center">Close Article</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage({ navigate }) {
  return (
    <div>
      <PageHero breadcrumb={<><button type="button" className="cursor-pointer hover:text-sky-600 transition-colors" onClick={() => navigate('home')}>Home</button><span className="text-sky-400 mx-1">/</span>About Us</>} eyebrow="About AIT369" title="Building Better Technology for" titleHighlight="the Insurance Industry." desc="" />
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <Animate dir="left">
              <div className="eyebrow eyebrow-dark mb-4">Who We Are</div>
              <h2 className="h2 mb-4">An InsurTech Company <span className="text-sky-500">Built for the Industry.</span></h2>
              <p className="text-base text-text2 leading-relaxed mb-4">AIT369 Private Limited is an insurance technology company focused on developing digital infrastructure that helps insurance distribution businesses manage complex operational workflows through modern software and intelligent automation.</p>
              <p className="text-base text-text2 leading-relaxed mb-6">We combine deep insurance domain understanding with modern technology development to build products that are both deeply functional and genuinely easy to use.</p>
              <div className="eyebrow eyebrow-dark mb-4">Our Mission</div>
              <div className="flex flex-col">
                {['Simplify complex insurance workflows for distribution businesses.','Enable complete operational transparency and visibility.','Improve business efficiency through technology-led automation.','Connect fragmented insurance processes into unified workflows.','Build scalable digital infrastructure for the insurance industry.','Drive technology-led innovation in insurance distribution.'].map(m => (
                  <div key={m} className="flex gap-3 items-start py-2.5 border-b border-border last:border-none"><div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 flex-shrink-0" /><p className="text-sm text-text2">{m}</p></div>
                ))}
              </div>
            </Animate>
            <Animate dir="right">
              <div className="bg-navy rounded-3xl p-6 sm:p-8 mb-4">
                <div className="text-xs font-bold tracking-widest uppercase text-sky-400/80 mb-3">Our Vision</div>
                <h3 className="font-manrope font-bold text-xl text-white leading-relaxed mb-4">To equip insurance distribution businesses with connected, reliable and scalable technology that simplifies daily operations and supports sustainable growth.</h3>
                <p className="text-sm text-white/55 leading-relaxed">We believe insurance distribution businesses deserve the same quality of modern technology available to other industries, and we are building it.</p>
              </div>
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-3">
                {[{icon:'compass',t:'Domain Expertise',d:'Insurance-domain-driven product development at the core.'},{icon:'code',t:'Modern Technology',d:'Scalable, secure architecture built for insurance operations.'},{icon:'refresh',t:'Continuous Innovation',d:'Regular product evolution driven by customer and market needs.'},{icon:'target',t:'Insurance Focus',d:'Insurance-only focus means every feature serves your business.'}].map(c => (
                  <div key={c.t} className="bg-white border border-border rounded-2xl p-4 hover:shadow-sm hover:border-sky-200 transition-all">
                    <div className="card-icon-sm text-sky-600 mb-2.5"><Icon name={c.icon} size={18} /></div>
                    <h4 className="text-sm font-bold text-navy mb-1">{c.t}</h4>
                    <p className="text-xs text-text2 leading-relaxed">{c.d}</p>
                  </div>
                ))}
              </div>
            </Animate>
          </div>
        </div>
      </section>
      <section className="sec bg-slate-50">
        <div className="wrap">
          <Animate dir="up" className="text-center"><div className="eyebrow eyebrow-blue mx-auto">Our Approach</div><h2 className="h2 mt-2">Domain Expertise + Technology + <span className="text-sky-500">Innovation.</span></h2><p className="lead mx-auto mt-3">Our approach combines three things that rarely exist together in insurance software: deep domain knowledge, modern engineering, and genuine product innovation.</p></Animate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {[
              { icon: 'landmark', t: 'Insurance-Domain-Driven', d: 'Every product decision starts with a deep understanding of how insurance distribution businesses actually operate, structured around real workflows and terminology.' },
              { icon: 'sliders', t: 'Modular and Configurable', d: 'Our architecture allows businesses to configure the platform around their specific workflows, fields, approval chains and operational requirements.' },
              { icon: 'refresh', t: 'Automation-First Product Design', d: 'We build automation into the core of every module so that manual work is reduced by default rather than requiring users to set up automation themselves.' },
            ].map((c, i) => (
              <Animate key={c.t} dir="up" delay={i * 60}>
                <div className="bg-white border border-border rounded-2xl p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all h-full">
                  <div className="card-icon mx-auto text-sky-600"><Icon name={c.icon} size={22} /></div>
                  <h3 className="h4 mb-2">{c.t}</h3>
                  <p className="text-sm text-text2 leading-relaxed">{c.d}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="Let's Build the Future of Insurance" titleHighlight="Technology Together." desc="Partner with AIT369 to build the technology infrastructure your insurance business deserves." btn1="Book a Demo" btn2="Contact Us" onBtn1={() => navigate('demo')} onBtn2={() => navigate('contact')} /></div></section>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage({ navigate }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div>
      <PageHero breadcrumb={<><button type="button" className="cursor-pointer hover:text-sky-600 transition-colors" onClick={() => navigate('home')}>Home</button><span className="text-sky-400 mx-1">/</span>Contact Us</>} eyebrow="Contact AIT369" title="Let's Talk About Your Insurance" titleHighlight="Technology Requirements." desc="Whether you're looking to modernise your insurance operations, streamline distribution workflows or explore a customised technology solution, our team is happy to help." />
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            <Animate dir="left" className="lg:col-span-2">
              <h2 className="font-manrope font-bold text-lg text-navy mb-2">Connect With Our Team</h2>
              <p className="text-sm text-text2 mb-5 leading-relaxed">Reach out through any of our official channels. Our insurance technology specialists typically respond within 1 business day.</p>
              <div className="flex flex-col gap-3">
                {[
                  { icon: 'mapPin', t: 'Registered Office', d: 'Registered in India (Full address shared upon appointment)' },
                  { icon: 'mail', t: 'Business Email', d: 'business@ait369.com', link: true },
                  { icon: 'phone', t: 'Contact Number', d: '+91 98XX XXXX XX' },
                  { icon: 'map', t: 'Office Location', d: 'Location shared upon scheduling', link: true },
                  { icon: 'briefcase', t: 'LinkedIn', d: 'linkedin.com/company/ait369', link: true },
                ].map(c => (
                  <div key={c.t} className="flex gap-3 p-3.5 bg-white border border-border rounded-xl hover:border-sky-200 hover:shadow-sm transition-all">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0"><Icon name={c.icon} size={17} /></div>
                    <div><h3 className="text-sm font-semibold text-navy mb-0.5">{c.t}</h3><p className={`break-words text-xs ${c.link ? 'text-sky-600' : 'text-text2'}`}>{c.d}</p></div>
                  </div>
                ))}
              </div>
            </Animate>
            <Animate dir="right" className="lg:col-span-3">
              <div className="bg-white border border-border rounded-3xl p-5 sm:p-8 shadow-lg">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-4"><Icon name="checkCircle" size={30} /></div>
                    <h2 className="font-manrope font-bold text-xl text-navy mb-3">Thank You!</h2>
                    <p className="text-sm text-text2 leading-relaxed mb-5">Your enquiry has been received. Our insurance technology specialists will review your requirements and respond within 1 business day.</p>
                    <button type="button" onClick={() => setSubmitted(false)} className="btn btn-s btn-sm">Submit Another Enquiry</button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-manrope font-bold text-xl text-navy mb-1">Tell Us About Your Business</h2>
                    <p className="text-sm text-text2 mb-6 leading-relaxed">Share your operational requirements and our specialists will respond promptly.</p>
                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label htmlFor="contact-name" className="block text-xs font-semibold text-navy mb-1.5">Full Name <span className="text-sky-600">*</span></label><input id="contact-name" className="form-ctrl" placeholder="Your full name" required /></div>
                        <div><label htmlFor="contact-company" className="block text-xs font-semibold text-navy mb-1.5">Company Name <span className="text-sky-600">*</span></label><input id="contact-company" className="form-ctrl" placeholder="Your organisation" required /></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label htmlFor="contact-email" className="block text-xs font-semibold text-navy mb-1.5">Official Email <span className="text-sky-600">*</span></label><input id="contact-email" className="form-ctrl" type="email" placeholder="name@company.com" required /></div>
                        <div><label htmlFor="contact-phone" className="block text-xs font-semibold text-navy mb-1.5">Contact Number <span className="text-sky-600">*</span></label><input id="contact-phone" className="form-ctrl" type="tel" inputMode="tel" minLength={10} placeholder="+91 98XXX XXXXX" required /></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label htmlFor="contact-desig" className="block text-xs font-semibold text-navy mb-1.5">Designation <span className="text-sky-600">*</span></label><select id="contact-desig" className="form-ctrl" required><option value="">Select</option>{['Director / MD / CEO','Operations Manager','IT Manager','Compliance Officer','Other'].map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label htmlFor="contact-type" className="block text-xs font-semibold text-navy mb-1.5">Business Type <span className="text-sky-600">*</span></label><select id="contact-type" className="form-ctrl" required><option value="">Select</option>{['Insurance Broker','Corporate Agent','POSP Network','Insurance Enterprise'].map(o => <option key={o}>{o}</option>)}</select></div>
                      </div>
                      <div className="mb-3"><label htmlFor="contact-size" className="block text-xs font-semibold text-navy mb-1.5">Team Size <span className="text-sky-600">*</span></label><select id="contact-size" className="form-ctrl" required><option value="">Select</option>{['1-10','11-50','51-200','200+'].map(o => <option key={o}>{o}</option>)}</select></div>
                      <div className="mb-3">
                        <span className="block text-xs font-semibold text-navy mb-2">Area of Interest</span>
                        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-2 min-[480px]:gap-1.5">
                          {['Insurance Backoffice ERP','CRM & Lead Management','Policy Management','Claims Management','Renewal Management','Accounts & Reconciliation','POSP Management','AI & Integrations'].map(c => (
                            <label key={c} className="flex items-center gap-2 text-xs text-text2 cursor-pointer py-1"><input type="checkbox" className="accent-sky-600" />{c}</label>
                          ))}
                        </div>
                      </div>
                      <div className="mb-4"><label htmlFor="contact-req" className="block text-xs font-semibold text-navy mb-1.5">Requirements (Optional)</label><textarea id="contact-req" className="form-ctrl resize-y" rows={3} placeholder="Describe your specific requirements..." /></div>
                      <button type="submit" className="btn btn-p w-full justify-center">Submit Enquiry</button>
                    </form>
                  </>
                )}
              </div>
            </Animate>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── DEMO PAGE ────────────────────────────────────────────────────────────────
function DemoPage({ navigate }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div>
      <PageHero breadcrumb={<><button type="button" className="cursor-pointer hover:text-sky-600 transition-colors" onClick={() => navigate('home')}>Home</button><span className="text-sky-400 mx-1">/</span>Book a Demo</>} eyebrow="Book a Demo" title="See How AIT369 Can Transform Your" titleHighlight="Insurance Operations." desc="Book a personalised product demonstration and see exactly how AIT369 can support your organisation's specific operational requirements and business goals." />
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <Animate dir="left">
              <h2 className="font-manrope font-bold text-xl text-navy mb-3">Discover What AIT369 Can Do for Your Business.</h2>
              <p className="text-sm text-text2 leading-relaxed mb-6">In your personalised demo, our team will walk you through the platform, explain the modules most relevant to your business type, and answer questions about implementation, integrations and pricing.</p>
              <div className="flex flex-col gap-2.5 mb-6">
                {[
                  { t: 'Live Platform Walkthrough', d: 'See the actual platform in action with real insurance scenarios relevant to your business.' },
                  { t: 'Module Deep-Dive', d: 'We focus on the modules most relevant to your operations and business challenges.' },
                  { t: 'Integration Discussion', d: 'Understand how AIT369 connects with insurers, TPAs, payment gateways and your existing tools.' },
                  { t: 'Q&A and Requirements Mapping', d: 'A focused conversation about your specific business needs, timelines and implementation approach.' },
                ].map(b => (
                  <div key={b.t} className="flex gap-3 p-3.5 bg-slate-50 border border-border rounded-xl hover:border-sky-200 hover:bg-sky-50/40 transition-all">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-700 flex-shrink-0 mt-0.5"><Icon name="check" size={13} /></div>
                    <div><h3 className="text-sm font-semibold text-navy mb-0.5">{b.t}</h3><p className="text-xs text-text2">{b.d}</p></div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2.5 sm:gap-3">
                {[{v:'12+',l:'Platform Modules'},{v:'360°',l:'Ops Coverage'},{v:'4',l:'Business Segments'}].map(s => (
                  <div key={s.v} className="bg-navy rounded-xl p-3 sm:p-4 text-center"><div className="font-manrope font-black text-lg sm:text-xl text-sky-400 mb-1">{s.v}</div><div className="text-xs text-slate-300">{s.l}</div></div>
                ))}
              </div>
            </Animate>
            <Animate dir="right">
              <div className="bg-white border border-border rounded-3xl p-5 sm:p-8 shadow-lg">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto mb-4"><Icon name="checkCircle" size={30} /></div>
                    <h2 className="font-manrope font-bold text-xl text-navy mb-3">Demo Request Received!</h2>
                    <p className="text-sm text-text2 leading-relaxed mb-5">Our team will reach out within 1 business day to confirm your demo schedule and prepare a walkthrough tailored to your business.</p>
                    <button type="button" onClick={() => setSubmitted(false)} className="btn btn-s btn-sm">Request Another Demo</button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-manrope font-bold text-xl text-navy mb-1">Request Your Personalised Demo</h2>
                    <p className="text-sm text-text2 mb-6 leading-relaxed">Share your business details and our team will arrange a demo tailored to your operations.</p>
                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label htmlFor="demo-name" className="block text-xs font-semibold text-navy mb-1.5">Full Name <span className="text-sky-600">*</span></label><input id="demo-name" className="form-ctrl" placeholder="Your full name" required /></div>
                        <div><label htmlFor="demo-company" className="block text-xs font-semibold text-navy mb-1.5">Company Name <span className="text-sky-600">*</span></label><input id="demo-company" className="form-ctrl" placeholder="Your organisation" required /></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label htmlFor="demo-email" className="block text-xs font-semibold text-navy mb-1.5">Official Email <span className="text-sky-600">*</span></label><input id="demo-email" className="form-ctrl" type="email" placeholder="name@company.com" required /></div>
                        <div><label htmlFor="demo-phone" className="block text-xs font-semibold text-navy mb-1.5">Contact Number <span className="text-sky-600">*</span></label><input id="demo-phone" className="form-ctrl" type="tel" inputMode="tel" minLength={10} placeholder="+91 98XXX XXXXX" required /></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label htmlFor="demo-type" className="block text-xs font-semibold text-navy mb-1.5">Business Type <span className="text-sky-600">*</span></label><select id="demo-type" className="form-ctrl" required><option value="">Select</option>{['Insurance Broker','Corporate Agent','POSP Network','Insurance Enterprise'].map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label htmlFor="demo-size" className="block text-xs font-semibold text-navy mb-1.5">Team Size</label><select id="demo-size" className="form-ctrl"><option value="">Select</option>{['1-10','11-50','51-200','200+'].map(o => <option key={o}>{o}</option>)}</select></div>
                      </div>
                      <div className="mb-3">
                        <span className="block text-xs font-semibold text-navy mb-2">Primary Modules of Interest</span>
                        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-2 min-[480px]:gap-1.5">
                          {['Backoffice ERP','CRM & Leads','Policy Management','Claims Management','POSP Management','Reconciliation','Analytics','Integrations'].map(c => (
                            <label key={c} className="flex items-center gap-2 text-xs text-text2 cursor-pointer py-1"><input type="checkbox" className="accent-sky-600" />{c}</label>
                          ))}
                        </div>
                      </div>
                      <div className="mb-3"><label htmlFor="demo-software" className="block text-xs font-semibold text-navy mb-1.5">Current Software Used (Optional)</label><input id="demo-software" className="form-ctrl" placeholder="What tools do you currently use?" /></div>
                      <div className="mb-4"><label htmlFor="demo-format" className="block text-xs font-semibold text-navy mb-1.5">Preferred Demo Format</label><select id="demo-format" className="form-ctrl"><option>Online Video Call</option><option>In-Person Meeting</option><option>Phone Call</option></select></div>
                      <button type="submit" className="btn btn-p w-full justify-center">Request Demo</button>
                    </form>
                  </>
                )}
              </div>
            </Animate>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── URL ROUTING ──────────────────────────────────────────────────────────────
const PAGE_TO_PATH = {
  home: '/',
  platform: '/platform',
  solutions: '/solutions',
  products: '/products',
  integrations: '/integrations',
  resources: '/resources',
  about: '/about',
  contact: '/contact',
  demo: '/demo',
};

const PAGE_TITLES = {
  home: 'AIT369 | Insurance Technology Platform for Brokers, Agents & POSP Networks',
  platform: 'Platform Overview | AIT369',
  solutions: 'Solutions | AIT369',
  products: 'Products & Modules | AIT369',
  integrations: 'Integrations | AIT369',
  resources: 'Resources & Insights | AIT369',
  about: 'About Us | AIT369',
  contact: 'Contact Us | AIT369',
  demo: 'Book a Demo | AIT369',
};

const PATH_TO_PAGE = Object.fromEntries(
  Object.entries(PAGE_TO_PATH).map(([page, path]) => [path, page])
);

function getPageFromPath(pathname) {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return PATH_TO_PAGE[normalized] || 'home';
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState(() => getPageFromPath(window.location.pathname));
  const [solTab, setSolTab] = useState(0);

  useEffect(() => {
    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
  }, [page]);

  useEffect(() => {
    const onPopState = () => {
      setPage(getPageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (p) => {
    const targetPath = PAGE_TO_PATH[p] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page: p }, '', targetPath);
    }
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-navy focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold">
        Skip to main content
      </a>
      <Nav currentPage={page} navigate={navigate} setSolTab={setSolTab} />
      <main id="main-content" style={{ paddingTop: '68px' }}>
        {page === 'home' && <HomePage navigate={navigate} setSolTab={setSolTab} />}
        {page === 'platform' && <PlatformPage navigate={navigate} />}
        {page === 'solutions' && <SolutionsPage navigate={navigate} activeTab={solTab} setActiveTab={setSolTab} />}
        {page === 'products' && <ProductsPage navigate={navigate} />}
        {page === 'integrations' && <IntegrationsPage navigate={navigate} />}
        {page === 'resources' && <ResourcesPage navigate={navigate} />}
        {page === 'about' && <AboutPage navigate={navigate} />}
        {page === 'contact' && <ContactPage navigate={navigate} />}
        {page === 'demo' && <DemoPage navigate={navigate} />}
      </main>
      <Footer navigate={navigate} setSolTab={setSolTab} />
    </>
  );
}
