import { useState, useEffect, useRef } from 'react';
import './App.css';

// ─── SVG Logo ─────────────────────────────────────────────────────────────────
const Logo = ({ size = 34, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" className={className}>
    <path d="M30 7L53 50H41L30 25L19 50H7Z" stroke="#29abe2" strokeWidth="4.5" strokeLinejoin="round" fill="none"/>
    <path d="M19 50H41" stroke="#29abe2" strokeWidth="4.5" strokeLinecap="round"/>
  </svg>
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
    <div className="relative overflow-hidden rounded-3xl px-8 md:px-14 py-14 text-center bg-gradient-to-br from-[#0d1b2a] to-[#1e3250]">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 25% 50%,rgba(41,171,226,.18),transparent 60%),radial-gradient(ellipse at 75% 50%,rgba(22,163,74,.09),transparent 60%)' }} />
      <h2 className="relative text-white text-3xl md:text-4xl font-black mb-4 font-manrope">{title} <span className="text-sky-400">{titleHighlight}</span></h2>
      <p className="relative text-white/60 text-base max-w-lg mx-auto mb-7 leading-relaxed">{desc}</p>
      <div className="relative flex gap-3 justify-center flex-wrap">
        {btn1 && <button onClick={onBtn1} className="btn-wh">{btn1}</button>}
        {btn2 && <button onClick={onBtn2} className="btn-wo">{btn2}</button>}
      </div>
    </div>
  </Animate>
);

// ─── Page Hero ────────────────────────────────────────────────────────────────
const PageHero = ({ breadcrumb, eyebrow, title, titleHighlight, desc, actions }) => (
  <section className="relative overflow-hidden py-14 md:py-16 border-b border-border bg-gradient-to-br from-sky-50 via-white to-slate-50">
    <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle,rgba(41,171,226,.11) 1px,transparent 1px)', backgroundSize: '22px 22px' }} />
    <div className="wrap relative">
      {breadcrumb && <div className="breadcrumb mb-3">{breadcrumb}</div>}
      <div className="eyebrow eyebrow-blue mb-3">{eyebrow}</div>
      <Animate dir="up"><h1 className="h1 mb-4">{title} <span className="text-sky-500">{titleHighlight}</span></h1></Animate>
      <Animate dir="up" delay={80}><p className="lead mb-5">{desc}</p></Animate>
      {actions && <Animate dir="up" delay={160}><div className="flex gap-3 flex-wrap">{actions}</div></Animate>}
    </div>
  </section>
);

// ─── Mini Footer ──────────────────────────────────────────────────────────────
const MiniFooter = () => (
  <footer className="bg-navy">
    <div className="wrap py-5 flex justify-between items-center flex-wrap gap-3">
      <p className="text-white/25 text-xs">© 2024 AIT369 Private Limited. All rights reserved.</p>
      <div className="flex gap-4">
        {['Privacy Policy', 'Terms & Conditions', 'Data Protection'].map(l => (
          <span key={l} className="text-white/25 text-xs hover:text-sky-400 cursor-pointer transition-colors">{l}</span>
        ))}
      </div>
    </div>
  </footer>
);

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: 'Home', page: 'home' },
  { label: 'Platform', children: [
    { label: 'Platform Overview', page: 'platform', desc: 'Architecture & capabilities', icon: '🏗️' },
    { label: 'Products & Modules', page: 'products', desc: 'All 12 operational modules', icon: '📦' },
    { label: 'Integrations', page: 'integrations', desc: 'Insurers, TPAs, payments & more', icon: '🔌' },
  ]},
  { label: 'Solutions', children: [
    { label: 'Insurance Brokers', page: 'solutions', tab: 0, desc: 'Unified broker operations', icon: '🏢' },
    { label: 'Corporate Agents', page: 'solutions', tab: 1, desc: 'Agency management suite', icon: '👔' },
    { label: 'POSP Networks', page: 'solutions', tab: 2, desc: 'Agent onboarding & earnings', icon: '🤝' },
    { label: 'Insurance Enterprises', page: 'solutions', tab: 3, desc: 'Enterprise-grade infrastructure', icon: '🏛️' },
  ]},
  { label: 'Resources', page: 'resources' },
  { label: 'Company', children: [
    { label: 'About Us', page: 'about', desc: 'Our story, vision & mission', icon: '💼' },
    { label: 'Contact Us', page: 'contact', desc: 'Get in touch with our team', icon: '📞' },
  ]},
];

function Nav({ currentPage, navigate, setSolTab }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const goto = (page, tab) => {
    if (tab !== undefined) setSolTab(tab);
    navigate(page);
    setMobOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 h-nav bg-white/95 backdrop-blur-xl border-b transition-all duration-300 ${scrolled ? 'border-border shadow-sm' : 'border-transparent'}`}>
        <div className="nav-inner">
          <div className="nav-brand" onClick={() => navigate('home')}>
            <Logo size={32} /> AIT369
          </div>
          <div className="nav-menu hidden md:flex">
            {NAV_ITEMS.map(item => (
              <div key={item.label} className="nav-item group">
                {item.children ? (
                  <>
                    <span className="nav-link">
                      {item.label} <span className="text-[.6rem] opacity-60 group-hover:rotate-180 transition-transform duration-200 inline-block">▾</span>
                    </span>
                    <div className="nav-drop">
                      {item.children.map(c => (
                        <div key={c.label} className="nd-item" onClick={() => goto(c.page, c.tab)}>
                          <div className="nd-ic">{c.icon}</div>
                          <div><h5 className="nd-h5">{c.label}</h5><p className="nd-p">{c.desc}</p></div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <span className={`nav-link ${currentPage === item.page ? 'text-sky-500 bg-sky-50' : ''}`} onClick={() => goto(item.page)}>{item.label}</span>
                )}
              </div>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="btn btn-s btn-sm hidden sm:flex" onClick={() => navigate('contact')}>Contact Us</button>
            <button className="btn btn-p btn-sm" onClick={() => navigate('demo')}>Book a Demo</button>
            <button className="md:hidden flex flex-col gap-1 p-1 cursor-pointer" onClick={() => setMobOpen(o => !o)}>
              <span className="w-5 h-0.5 bg-navy rounded block"></span>
              <span className="w-5 h-0.5 bg-navy rounded block"></span>
              <span className="w-5 h-0.5 bg-navy rounded block"></span>
            </button>
          </div>
        </div>
      </nav>
      {/* Mobile Tray */}
      {mobOpen && (
        <div className="fixed top-nav left-0 right-0 bottom-0 bg-white z-40 overflow-y-auto p-5 border-t border-border">
          {NAV_ITEMS.flatMap(item => item.children
            ? item.children.map(c => <div key={c.label} className="mob-link" onClick={() => goto(c.page, c.tab)}>{c.label}</div>)
            : [<div key={item.label} className="mob-link" onClick={() => goto(item.page)}>{item.label}</div>]
          )}
          <div className="flex flex-col gap-3 mt-5">
            <button className="btn btn-s justify-center" onClick={() => goto('contact')}>Contact Us</button>
            <button className="btn btn-p justify-center" onClick={() => goto('demo')}>Book a Demo</button>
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
  { n: '01', icon: '🏢', title: 'Insurance Backoffice ERP', desc: 'Centralised operational platform managing insurance distribution activities, teams, workflows and administrative processes.' },
  { n: '02', icon: '👥', title: 'CRM & Lead Management', desc: 'End-to-end lead management from creation and assignment to pipeline tracking, conversion and team-level visibility.' },
  { n: '03', icon: '📋', title: 'Policy Lifecycle Management', desc: 'Policy registration, premium tracking, endorsements, installments and full lifecycle coverage across all lines.' },
  { n: '04', icon: '🔄', title: 'Renewal Management', desc: 'Automated renewal identification, expiry tracking, reminder workflows, follow-ups and renewal conversion analytics.' },
  { n: '05', icon: '🩺', title: 'Claims Management', desc: 'Claim registration, document management, TPA coordination, insurer communication and settlement tracking.' },
  { n: '06', icon: '💰', title: 'Accounts & Commission', desc: 'Commission structures, pay-in/pay-out management, brokerage calculations, GST, TDS and financial records.' },
  { n: '07', icon: '⚖️', title: 'Brokerage Reconciliation', desc: 'Insurer statement uploads, policy-level brokerage matching, missing commission identification and discrepancy tracking.' },
  { n: '08', icon: '🤝', title: 'POSP Management', desc: 'POSP registration, KYC workflows, hierarchy tracking, training, certification, earnings dashboards and commission visibility.' },
  { n: '09', icon: '👤', title: 'Customer Management', desc: 'Customer profiles, policy portfolios, communication history, claims history and customer servicing tools.' },
  { n: '10', icon: '📊', title: 'Reports & Analytics', desc: 'Business performance, premium reports, renewal analytics, claims reports, commission reports and POSP analytics.' },
  { n: '11', icon: '🤖', title: 'AI & Automation', desc: 'Intelligent document extraction, automated data processing, workflow automation and renewal intelligence.', badge: { label: 'Roadmap', color: 'blue' } },
  { n: '12', icon: '🔌', title: 'Insurer Integration Hub', desc: 'API-first connectivity layer enabling seamless integration with insurers, TPAs, payment gateways and third-party tools.', badge: { label: 'API-Ready', color: 'green' } },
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
      <button className="w-full flex justify-between items-center px-5 py-4 text-left font-semibold text-sm text-navy gap-3" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <span className={`text-sky-500 text-xs flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>▼</span>
      </button>
      <div className={`overflow-hidden transition-all duration-350 ${open ? 'max-h-48' : 'max-h-0'}`}>
        <p className="px-5 pb-4 text-sm text-text2 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

function HomePage({ navigate, setSolTab }) {
  const [wfIdx, setWfIdx] = useState(0);
  const [solTab, setLocalSolTab] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWfIdx(i => (i + 1) % WF_DATA.length), 3500);
    return () => clearInterval(t);
  }, []);

  const handleSolTab = (i) => { setLocalSolTab(i); setSolTab(i); };
  const sol = SOL_DATA[solTab];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden pt-20 pb-16 bg-gradient-to-br from-sky-50 via-white to-slate-50">
        <div className="absolute inset-0 pointer-events-none">
          <div className="hero-dots" />
          <div className="hero-orb1" />
          <div className="hero-orb2" />
        </div>
        <div className="wrap relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Animate dir="up">
              <div className="hero-pill mb-5"><span className="hero-pulse" />InsurTech &bull; Enterprise SaaS Platform</div>
              <h1 className="hero-h mb-4">The Technology Infrastructure Behind <span className="text-sky-500">Modern Insurance</span> Businesses.</h1>
              <p className="text-base text-text2 leading-relaxed max-w-lg mb-7">Manage your insurance operations, distribution networks, policies, claims and financial workflows through one integrated technology ecosystem designed to simplify complexity and enable growth.</p>
              <div className="flex gap-3 flex-wrap mb-8">
                <button className="btn btn-p btn-lg" onClick={() => navigate('demo')}>Book a Product Demo</button>
                <button className="btn btn-s btn-lg" onClick={() => navigate('platform')}>Explore Our Platform</button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex">
                  {['IB','CA','PN','IE'].map((l, i) => (
                    <div key={l} className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white text-xs font-bold" style={{ marginRight: i < 3 ? '-8px' : 0, zIndex: 4 - i }}>{l}</div>
                  ))}
                </div>
                <p className="text-xs text-text3">Trusted by <strong className="text-text font-semibold">insurance distribution businesses</strong> across all segments</p>
              </div>
            </Animate>
            <Animate dir="right">
              <div className="relative">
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
                      <div className="text-[.65rem] text-text3 font-medium mb-2">Premium Collection — Last 6 Months</div>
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
                <div className="absolute -bottom-3 -left-4 bg-white border border-border rounded-2xl px-3 py-2 shadow-lg animate-float-slow">
                  <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg bg-green-100 flex items-center justify-center text-sm">✓</div><div><strong className="text-xs font-bold text-navy block">23 Renewals Automated</strong><span className="text-[.65rem] text-text3">Today across all branches</span></div></div>
                </div>
                <div className="absolute -top-3 -right-3 bg-white border border-border rounded-2xl px-3 py-2 shadow-lg animate-float-mid">
                  <div className="text-sky-500 font-black text-xl font-manrope">98.4%</div>
                  <div className="text-[.65rem] text-text3">Platform Uptime SLA</div>
                </div>
              </div>
            </Animate>
          </div>
        </div>
      </section>

      {/* LOGOS MARQUEE */}
      <div className="logos-strip">
        <div className="logos-track">
          {[...Array(2)].flatMap(() => ['🏢 Insurance Brokers','👔 Corporate Agents','🤝 POSP Networks','🏛️ Insurance Enterprises','🏥 Health Insurance','🚗 Motor Insurance','🏠 General Insurance','💼 Life Insurance'].map(l => (
            <div key={l + Math.random()} className="logo-pill">{l}</div>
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
              { icon: '🔗', title: 'Unified Operations', desc: 'Eliminate fragmented tools and bring all insurance workflows into a single centralised operational environment, from lead capture to policy renewal.' },
              { icon: '👁️', title: 'Complete Visibility', desc: 'Real-time dashboards give you complete visibility into policies, claims, renewals, commissions, agent performance and business analytics at all times.' },
              { icon: '⚡', title: 'Intelligent Automation', desc: 'Automate renewals, follow-ups, commission calculations, reconciliation workflows and notifications to cut manual effort significantly.' },
              { icon: '📈', title: 'Scalable Infrastructure', desc: 'Grow from a small team to a large multi-branch network without changing your technology stack. AIT369 scales with your business at every stage.' },
            ].map((c, i) => (
              <Animate key={c.title} dir="up" delay={i * 60}>
                <div className="vp-card h-full">
                  <div className="card-icon">{c.icon}</div>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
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
                      <div><h4 className="prob-h4">{item.h}</h4><p className="prob-p">{item.p}</p></div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="border border-white/10 rounded-2xl overflow-hidden">
                    <div className="grid grid-cols-2 px-4 py-3 bg-sky-500/10 border-b border-white/8">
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
                      <div key={ch} className="grid grid-cols-2 px-4 py-2.5 border-b border-white/5 last:border-none hover:bg-white/3 transition-colors">
                        <span className="text-[.82rem] text-white/4">{ch}</span>
                        <span className="text-[.82rem] font-semibold text-sky-400">{sv}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-center mt-4">
                    <button className="btn btn-wo" onClick={() => navigate('demo')}>See the Solution in Action</button>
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
            <h2 className="h2 mt-2">One Ecosystem. <span className="text-sky-500">Multiple Possibilities.</span></h2>
            <p className="lead mx-auto mt-3">12 integrated modules covering every aspect of insurance operations. Use what you need, expand as you grow.</p>
          </Animate>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-12">
            {MODULES.slice(0, 6).map((m, i) => (
              <Animate key={m.n} dir="up" delay={i * 50}>
                <div className="mod-card group h-full" onClick={() => navigate('products')}>
                  <div className="mod-num">MODULE {m.n}</div>
                  <div className="mod-icon">{m.icon}</div>
                  <h3 className="h4 mb-1.5">{m.title}</h3>
                  <p className="text-sm text-text2 leading-relaxed">{m.desc}</p>
                  <span className="mod-arrow">Explore Module →</span>
                </div>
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
            <h2 className="h2 mt-2">From Lead to Policy to Renewal — <span className="text-sky-500">All in One Place.</span></h2>
            <p className="lead mx-auto mt-3">Every stage of your insurance business workflow, connected, automated and visible in one platform.</p>
          </Animate>
          <Animate dir="up" delay={100}>
            <div className="mt-12">
              <div className="relative overflow-x-auto pb-1">
                <div className="absolute top-[21px] left-0 right-0 h-0.5 bg-gradient-to-r from-sky-400 to-sky-200 z-0" />
                <div className="flex relative z-10">
                  {WF_DATA.map((step, i) => (
                    <button key={i} className={`flex-1 min-w-[90px] text-center px-1 cursor-pointer pb-0 border-none bg-transparent ${wfIdx === i ? 'active-wf-step' : ''}`} onClick={() => setWfIdx(i)}>
                      <div className={`w-10 h-10 rounded-full border-2 inline-flex items-center justify-center text-xs font-bold mb-2 mx-auto transition-all duration-300 ${wfIdx === i ? 'bg-sky-500 border-sky-500 text-white shadow-[0_0_0_5px_#e0f4fc]' : 'bg-white border-slate-300 text-slate-400'}`}>{String(i + 1).padStart(2, '0')}</div>
                      <div className={`text-[.68rem] font-semibold leading-tight px-0.5 transition-colors ${wfIdx === i ? 'text-sky-500' : 'text-slate-400'}`}>{step.t}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 bg-slate-50 border border-border rounded-2xl p-6 animate-panel-in">
                <h4 className="font-manrope font-bold text-base mb-2">{WF_DATA[wfIdx].t}</h4>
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
            <div className="flex gap-1.5 flex-wrap mb-7">
              {SOL_DATA.map((s, i) => (
                <button key={s.label} className={`sol-tn ${solTab === i ? 'on' : ''}`} onClick={() => handleSolTab(i)}>{s.label}</button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-manrope font-bold text-sm mb-4 text-red-600">Common Pain Points</h4>
                {sol.pains.map(p => <div key={p} className="flex gap-2.5 py-2 border-b border-border last:border-none text-sm text-text2"><span className="text-red-500 font-bold text-xs mt-0.5 flex-shrink-0">✗</span><span>{p}</span></div>)}
              </div>
              <div>
                <h4 className="font-manrope font-bold text-sm mb-4 text-green-600">AIT369 Capabilities</h4>
                {sol.caps.map(c => <div key={c} className="flex gap-2.5 py-2 border-b border-border last:border-none text-sm font-medium"><span className="text-green-600 font-bold text-xs mt-0.5 flex-shrink-0">✓</span><span>{c}</span></div>)}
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
              { icon: '🏛️', t: 'Domain-Driven Development', d: 'Built specifically for insurance distribution with workflows and logic designed by people who understand the industry.' },
              { icon: '🎨', t: 'Modern Intuitive UX', d: 'Clean, modern interface that reduces onboarding time and improves daily team productivity significantly.' },
              { icon: '🧩', t: 'Modular Architecture', d: 'Start with the modules you need and expand as your business grows. No rigid packages, no unused features.' },
              { icon: '🤖', t: 'Automation-First', d: 'Automation built into the core of every module eliminates manual errors and frees your team to focus on growth.' },
              { icon: '📊', t: 'Complete Data Visibility', d: 'Real-time dashboards give complete visibility into every aspect of your operations, from individual policies to business-wide metrics.' },
              { icon: '🔌', t: 'Connected Workflows', d: 'Every module connects to the others, eliminating data silos, manual hand-offs and duplicate data entry.' },
              { icon: '🚀', t: 'Scalable Foundation', d: 'Technology designed to grow from a 5-person team to a 500-person network without replacing your platform.' },
              { icon: '🔄', t: 'Continuous Evolution', d: 'Regular product updates and new features driven directly by customer feedback and emerging industry requirements.' },
            ].map((c, i) => (
              <Animate key={c.t} dir="up" delay={i * 50}>
                <div className="card card-hover-blue h-full text-center">
                  <div className="text-3xl mb-3">{c.icon}</div>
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
            <h2 className="h2 text-white mt-2">Building the Next Generation of <span className="text-sky-400">Insurance Technology.</span></h2>
            <p className="lead text-white/60 mx-auto mt-3">Our technology pillars ensure AIT369 delivers enterprise-grade reliability, performance and intelligence at every scale.</p>
          </Animate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-12">
            {[
              { n: '01', t: 'Intelligent Document Processing', d: 'Automated extraction and processing of insurance documents, reducing manual data entry and eliminating errors across policy, claims and customer workflows.' },
              { n: '02', t: 'AI-Powered Workflows', d: 'Machine learning models automate repetitive tasks, predict renewals, surface operational anomalies and generate insights that drive better business decisions.' },
              { n: '03', t: 'Advanced Business Analytics', d: 'Real-time dashboards and reports give complete visibility into business performance, premium trends, renewal rates, commission insights and team productivity.' },
              { n: '04', t: 'API-First Integration Architecture', d: 'Open API architecture enabling seamless connectivity with insurers, TPAs, payment gateways, communication platforms and third-party business tools.' },
            ].map((c, i) => (
              <Animate key={c.n} dir="up" delay={i * 60}>
                <div className="tech-card h-full">
                  <div className="tech-num">{c.n}</div>
                  <h4>{c.t}</h4>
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

      {/* FOOTER */}
      <footer className="bg-navy text-white/55">
        <div className="wrap pt-16 pb-12 border-b border-white/7">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 font-manrope font-black text-xl text-white mb-3 cursor-pointer" onClick={() => navigate('home')}><Logo size={28} /> AIT369</div>
              <p className="text-sm text-white/40 leading-relaxed mb-4 max-w-xs">AIT369 Private Limited is an insurance technology company developing modern digital infrastructure for insurance distribution businesses across India.</p>
              <p className="text-xs font-bold tracking-wide text-sky-400/75">Powering Insurance. Simplifying Operations.</p>
              <div className="flex gap-2 mt-4">
                {['in','tw','yt'].map(s => <div key={s} className="w-8 h-8 rounded-lg border border-white/12 flex items-center justify-center text-xs cursor-pointer hover:bg-sky-500/20 hover:border-sky-400/40 transition-all">{s}</div>)}
              </div>
              <div className="mt-4">
                <p className="text-xs text-white/40 mb-2">Get insurance tech insights in your inbox</p>
                <div className="flex gap-2">
                  <input className="flex-1 px-3 py-2 rounded-lg border border-white/12 bg-white/6 text-white text-sm placeholder-white/30 outline-none focus:border-sky-400/50" placeholder="name@company.com" />
                  <button className="px-3 py-2 bg-sky-500 hover:bg-sky-600 rounded-lg text-white text-sm font-semibold transition-colors">Go</button>
                </div>
              </div>
            </div>
            {[
              { head: 'Platform', links: [['Platform Overview','platform'],['Products & Modules','products'],['Integrations','integrations'],['Architecture','platform'],['Enterprise Capabilities','platform']] },
              { head: 'Solutions', links: [['Insurance Brokers','solutions'],['Corporate Agents','solutions'],['POSP Networks','solutions'],['Insurance Enterprises','solutions']] },
              { head: 'Company', links: [['About Us','about'],['Our Vision','about'],['Resources & Insights','resources'],['Contact Us','contact'],['Book a Demo','demo']] },
            ].map(col => (
              <div key={col.head}>
                <h4 className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-3">{col.head}</h4>
                <div className="flex flex-col gap-2">
                  {col.links.map(([label, page]) => (
                    <span key={label} className="text-sm text-white/40 cursor-pointer hover:text-sky-400 transition-colors" onClick={() => navigate(page)}>{label}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="wrap py-5 flex justify-between items-center flex-wrap gap-3">
          <p className="text-xs text-white/25">© 2024 AIT369 Private Limited. All rights reserved. | Registered in India</p>
          <div className="flex gap-4">{['Privacy Policy','Terms & Conditions','Data Protection','Cookie Policy'].map(l => <span key={l} className="text-xs text-white/25 cursor-pointer hover:text-sky-400 transition-colors">{l}</span>)}</div>
        </div>
      </footer>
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
      <PageHero breadcrumb={<><span className="cursor-pointer hover:text-sky-500" onClick={() => navigate('home')}>Home</span><span className="text-sky-400 mx-1">/</span>Platform Overview</>} eyebrow="Platform Overview" title="One Integrated Platform to" titleHighlight="Run Your Insurance Business." desc="AIT369 brings together insurance operations, customer management, policy servicing, financial reconciliation and distribution workflows into one connected technology ecosystem." actions={<><button className="btn btn-p" onClick={() => navigate('demo')}>Book a Platform Walkthrough</button><button className="btn btn-s" onClick={() => navigate('products')}>Explore Modules</button></>} />
      <section className="sec">
        <div className="wrap">
          <Animate dir="up" className="text-center"><div className="eyebrow eyebrow-blue mx-auto">Platform Architecture</div><h2 className="h2 mt-2">Four Layers of <span className="text-sky-500">Integrated Intelligence.</span></h2><p className="lead mx-auto mt-3">AIT369's layered architecture ensures every part of your insurance operation is connected, from customer-facing activities to backend financial management.</p></Animate>
          <div className="flex flex-col gap-3 mt-12">
            {archLayers.map((l, i) => (
              <Animate key={l.title} dir="up" delay={i * 60}>
                <div className="bg-white border border-border rounded-2xl p-5 hover:border-sky-200 hover:shadow-sm transition-all">
                  <div className="flex items-center gap-3 mb-3"><span className={`px-3 py-1 rounded-md text-xs font-bold tracking-wide uppercase ${l.color}`}>{l.label}</span><h3 className="h4">{l.title}</h3></div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {[
              { icon: '👥', t: 'Multi-User Management', d: 'Unlimited users with role-based permissions and complete audit trails across teams, branches and hierarchy levels.' },
              { icon: '🏢', t: 'Branch-Level Operations', d: 'Manage multiple branches independently while maintaining centralised visibility, control and consolidated reporting.' },
              { icon: '⚙️', t: 'Configurable Workflows', d: 'Customise fields, approval chains and business workflows to match your operational requirements precisely.' },
              { icon: '📂', t: 'Document Management', d: 'Centralised document storage, retrieval and management across policies, claims, customers and agents.' },
              { icon: '🔐', t: 'Audit Trails & Security', d: 'Complete audit history of every action taken within the platform for compliance, governance and accountability.' },
              { icon: '🔌', t: 'API Connectivity', d: 'Open API architecture enabling integration with insurers, TPAs, payment systems and third-party tools.' },
            ].map((c, i) => (
              <Animate key={c.t} dir="up" delay={i * 50}>
                <div className="bg-white border border-border rounded-2xl p-5 hover:shadow-md hover:border-sky-200 hover:-translate-y-1 transition-all h-full">
                  <div className="card-icon-sm mb-3">{c.icon}</div>
                  <h3 className="h4 mb-1.5">{c.t}</h3>
                  <p className="text-sm text-text2 leading-relaxed">{c.d}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="See the Platform" titleHighlight="in Action." desc="Request a personalised walkthrough and see how AIT369 can transform your insurance operations." btn1="Book a Platform Walkthrough" onBtn1={() => navigate('demo')} /></div></section>
      <MiniFooter />
    </div>
  );
}

// ─── SOLUTIONS PAGE ───────────────────────────────────────────────────────────
function SolutionsPage({ navigate, activeTab, setActiveTab }) {
  const sol = SOL_DATA[activeTab];
  return (
    <div>
      <PageHero breadcrumb={<><span className="cursor-pointer hover:text-sky-500" onClick={() => navigate('home')}>Home</span><span className="text-sky-400 mx-1">/</span>Solutions</>} eyebrow="Solutions" title="Technology That Understands" titleHighlight="Every Layer of Insurance Distribution." desc="Different insurance businesses operate differently. AIT369 provides configurable technology designed around your specific workflows and operational requirements." />
      <section className="sec">
        <div className="wrap">
          <div className="flex gap-1.5 flex-wrap mb-7">
            {SOL_DATA.map((s, i) => <button key={s.label} className={`sol-tn ${activeTab === i ? 'on' : ''}`} onClick={() => setActiveTab(i)}>{s.label}</button>)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div><h4 className="font-manrope font-bold text-sm mb-4 text-red-600">Pain Points</h4>{sol.pains.map(p => <div key={p} className="flex gap-2.5 py-2.5 border-b border-border last:border-none text-sm text-text2"><span className="text-red-500 font-bold text-xs mt-0.5 flex-shrink-0">✗</span>{p}</div>)}</div>
            <div><h4 className="font-manrope font-bold text-sm mb-4 text-green-600">AIT369 Capabilities</h4>{sol.caps.map(c => <div key={c} className="flex gap-2.5 py-2.5 border-b border-border last:border-none text-sm font-medium"><span className="text-green-600 font-bold text-xs mt-0.5 flex-shrink-0">✓</span>{c}</div>)}<button className="btn btn-p mt-4" onClick={() => navigate('demo')}>Get a Demo</button></div>
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="Tell Us About Your" titleHighlight="Insurance Business." desc="Share your specific requirements and our team will show you exactly how AIT369 can support your operations." btn1="Book a Demo" btn2="Contact Us" onBtn1={() => navigate('demo')} onBtn2={() => navigate('contact')} /></div></section>
      <MiniFooter />
    </div>
  );
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────
function ProductsPage({ navigate }) {
  return (
    <div>
      <PageHero breadcrumb={<><span className="cursor-pointer hover:text-sky-500" onClick={() => navigate('home')}>Home</span><span className="text-sky-400 mx-1">/</span>Products &amp; Modules</>} eyebrow="Products & Modules" title="Every Module Your" titleHighlight="Insurance Business Needs." desc="12 integrated modules, each designed around specific insurance operational workflows. Start with what you need and add modules as you grow." />
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {MODULES.map((m, i) => (
              <Animate key={m.n} dir="up" delay={i * 40}>
                <div className="bg-white border border-border rounded-2xl p-5 hover:shadow-lg hover:-translate-y-0.5 hover:border-sky-300 transition-all h-full">
                  <div className="text-xs font-bold text-sky-500 tracking-widest uppercase mb-2">MODULE {m.n}</div>
                  <div className="text-2xl mb-2">{m.icon}</div>
                  <h3 className="h4 mb-1.5">{m.title}</h3>
                  <p className="text-sm text-text2 leading-relaxed mb-3">{m.desc}</p>
                  {m.badge && <span className={`badge ${m.badge.color === 'blue' ? 'badge-blue' : 'badge-green'}`}>{m.badge.label}</span>}
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="Explore the Modules" titleHighlight="Built for Your Business." desc="Book a personalised product walkthrough and see each module in action with real insurance scenarios." btn1="Book a Product Demo" onBtn1={() => navigate('demo')} /></div></section>
      <MiniFooter />
    </div>
  );
}

// ─── INTEGRATIONS PAGE ────────────────────────────────────────────────────────
function IntegrationsPage({ navigate }) {
  const ints = [
    { icon: '🏢', t: 'Insurance Company Integrations', d: 'Support for insurer-related workflows, policy data exchange and communication, subject to available APIs and authorised access.', badge: 'Integration-Ready', bColor: 'badge-dark' },
    { icon: '🏥', t: 'TPA Integrations', d: 'Claims-related communication and data exchange with Third Party Administrators for health and motor insurance operations.', badge: 'Integration-Ready', bColor: 'badge-dark' },
    { icon: '💳', t: 'Payment Gateways', d: 'Payment collection, premium processing and transaction workflows integrated with leading payment providers in India.', badge: 'Available', bColor: 'badge-green' },
    { icon: '💬', t: 'Communication Platforms', d: 'Email, SMS and WhatsApp notification infrastructure for customer communication, renewal alerts and agent updates.', badge: 'Available', bColor: 'badge-green' },
    { icon: '🪪', t: 'KYC & Verification', d: 'Third-party identity verification and KYC workflow services for POSP agent onboarding and customer validation.', badge: 'Integration-Ready', bColor: 'badge-dark' },
    { icon: '📒', t: 'Accounting Systems', d: 'Financial data exchange with accounting platforms for GST, TDS, audit-ready reconciliation and financial reporting.', badge: 'Planned', bColor: 'badge-amber' },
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
      <PageHero breadcrumb={<><span className="cursor-pointer hover:text-sky-500" onClick={() => navigate('home')}>Home</span><span className="text-sky-400 mx-1">/</span>Integrations</>} eyebrow="Integrations" title="Connected Technology for a" titleHighlight="Connected Insurance Ecosystem." desc="AIT369 is built as a connected platform that integrates with the tools, systems and services your insurance business relies on, so your data flows seamlessly across every touchpoint." />
      <section className="sec">
        <div className="wrap">
          <Animate dir="up" className="text-center"><div className="eyebrow eyebrow-blue mx-auto">Integration Categories</div><h2 className="h2 mt-2">Your Insurance Ecosystem, <span className="text-sky-500">Connected.</span></h2></Animate>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {ints.map((c, i) => (
              <Animate key={c.t} dir="up" delay={i * 50}>
                <div className="bg-white border border-border rounded-2xl p-5 hover:shadow-md hover:border-sky-200 hover:-translate-y-0.5 transition-all h-full">
                  <div className="card-icon-sm mb-3">{c.icon}</div>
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
                  <h4 className="text-xs font-bold text-navy mb-1">{s.t}</h4>
                  <p className="text-xs text-text3 leading-relaxed">{s.d}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="Discuss an" titleHighlight="Integration Requirement." desc="Have a specific integration requirement? Our technical team is happy to discuss your connectivity needs." btn1="Discuss an Integration" onBtn1={() => navigate('contact')} /></div></section>
      <MiniFooter />
    </div>
  );
}

// ─── RESOURCES PAGE ───────────────────────────────────────────────────────────
const ARTICLES = [
  { icon: '🏢', cat: 'Insurance Technology', featured: true, time: '8 min', date: 'May 14, 2025', title: 'What Is Insurance Backoffice Software?', excerpt: 'A comprehensive guide to how modern insurance backoffice platforms unify policy administration, commission reconciliation, POSP onboarding and claims workflows.' },
  { icon: '📊', cat: 'Insurance Operations', time: '6 min', date: 'May 10, 2025', title: 'Why Insurance Brokers Need a Centralised Management Platform', excerpt: 'How fragmented tools cost brokers revenue, time and customers, and what changes when you move to a unified platform.' },
  { icon: '⚖️', cat: 'Commission Reconciliation', time: '5 min', date: 'May 7, 2025', title: 'Understanding Commission Reconciliation in Insurance Distribution', excerpt: 'A practical guide to how brokerage reconciliation works, what causes discrepancies and how to fix them systematically.' },
  { icon: '🤝', cat: 'POSP Management', time: '7 min', date: 'May 3, 2025', title: 'Building a Scalable POSP Network: Technology and Operations', excerpt: 'How technology can simplify agent onboarding, training, hierarchy management and commission visibility for growing POSP networks.' },
  { icon: '🔄', cat: 'Digital Transformation', time: '9 min', date: 'Apr 28, 2025', title: 'Digital Transformation in Insurance Distribution: Where to Start', excerpt: 'Why insurance distribution businesses that invest in digital infrastructure outperform those that rely on legacy processes and manual workflows.' },
  { icon: '🤖', cat: 'AI in Insurance', time: '6 min', date: 'Apr 22, 2025', title: 'AI and Automation in Insurance Operations: Practical Applications', excerpt: 'Real-world applications of AI in insurance operations including document processing, renewal intelligence and claims anomaly detection.' },
];

function ResourcesPage() {
  const [filter, setFilter] = useState('All Topics');
  const filters = ['All Topics', 'Insurance Technology', 'Insurance Operations', 'Insurance Brokerage', 'POSP Management', 'AI in Insurance', 'Digital Transformation'];
  return (
    <div>
      <PageHero breadcrumb={null} eyebrow="Resources & Insights" title="Insights That Move Insurance" titleHighlight="Technology Forward." desc="Practical guides, deep-dives and operational insights for insurance distribution leaders, brokers, agents and technology decision-makers." />
      <section className="sec">
        <div className="wrap">
          <div className="flex gap-2 flex-wrap mb-7">
            {filters.map(f => <button key={f} className={`rf ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ARTICLES.map((a, i) => (
              <Animate key={a.title} dir="up" delay={i * 50}>
                <div className="bg-white border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer h-full flex flex-col">
                  <div className="h-36 bg-gradient-to-br from-slate-100 to-blue-100 flex items-center justify-center text-5xl relative">
                    {a.icon}
                    <span className="absolute top-3 left-3 px-2 py-1 bg-sky-500 text-white rounded text-xs font-bold">{a.cat}</span>
                    {a.featured && <span className="absolute top-3 right-3 px-2 py-1 bg-navy text-white rounded text-xs font-bold">Featured</span>}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex gap-3 text-xs text-text3 mb-2"><span>{a.time} read</span><span>{a.date}</span></div>
                    <h3 className="font-manrope font-bold text-sm text-navy leading-tight mb-2">{a.title}</h3>
                    <p className="text-xs text-text2 leading-relaxed mb-3 flex-1 line-clamp-2">{a.excerpt}</p>
                    <span className="text-xs font-bold text-sky-500 flex items-center gap-1">Read Article →</span>
                  </div>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <MiniFooter />
    </div>
  );
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage({ navigate }) {
  return (
    <div>
      <PageHero breadcrumb={<><span className="cursor-pointer hover:text-sky-500" onClick={() => navigate('home')}>Home</span><span className="text-sky-400 mx-1">/</span>About Us</>} eyebrow="About AIT369" title="Building Better Technology for" titleHighlight="the Insurance Industry." desc="" />
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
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
              <div className="bg-navy rounded-3xl p-8 mb-4">
                <div className="text-xs font-bold tracking-widest uppercase text-sky-400/80 mb-3">Our Vision</div>
                <h3 className="font-manrope font-bold text-xl text-white leading-relaxed mb-4">To empower the insurance industry with connected, intelligent and scalable technology that simplifies operations and enables sustainable business growth.</h3>
                <p className="text-sm text-white/55 leading-relaxed">We believe insurance distribution businesses deserve the same quality of modern technology available to other industries, and we are building it.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[{icon:'📐',t:'Domain Expertise',d:'Insurance-domain-driven product development at the core.'},{icon:'💻',t:'Modern Technology',d:'Scalable, secure architecture built for insurance operations.'},{icon:'🔬',t:'Continuous Innovation',d:'Regular product evolution driven by customer and market needs.'},{icon:'🎯',t:'Insurance Focus',d:'Insurance-only focus means every feature serves your business.'}].map(c => (
                  <div key={c.t} className="bg-white border border-border rounded-2xl p-4 hover:shadow-sm hover:border-sky-200 transition-all">
                    <div className="text-xl mb-2">{c.icon}</div>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            {[
              { icon: '🏛️', t: 'Insurance-Domain-Driven', d: 'Every product decision starts with a deep understanding of how insurance distribution businesses actually operate, structured around real workflows and terminology.' },
              { icon: '⚙️', t: 'Modular and Configurable', d: 'Our architecture allows businesses to configure the platform around their specific workflows, fields, approval chains and operational requirements.' },
              { icon: '🔄', t: 'Automation-First Product Design', d: 'We build automation into the core of every module so that manual work is eliminated by default rather than requiring users to set up automation themselves.' },
            ].map((c, i) => (
              <Animate key={c.t} dir="up" delay={i * 60}>
                <div className="bg-white border border-border rounded-2xl p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all h-full">
                  <div className="text-3xl mb-3">{c.icon}</div>
                  <h3 className="h4 mb-2">{c.t}</h3>
                  <p className="text-sm text-text2 leading-relaxed">{c.d}</p>
                </div>
              </Animate>
            ))}
          </div>
        </div>
      </section>
      <section className="sec-sm"><div className="wrap"><CTABox title="Let's Build the Future of Insurance" titleHighlight="Technology Together." desc="Partner with AIT369 to build the technology infrastructure your insurance business deserves." btn1="Book a Demo" btn2="Contact Us" onBtn1={() => navigate('demo')} onBtn2={() => navigate('contact')} /></div></section>
      <MiniFooter />
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage({ navigate }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div>
      <PageHero breadcrumb={<><span className="cursor-pointer hover:text-sky-500" onClick={() => navigate('home')}>Home</span><span className="text-sky-400 mx-1">/</span>Contact Us</>} eyebrow="Contact AIT369" title="Let's Talk About Your Insurance" titleHighlight="Technology Requirements." desc="Whether you're looking to modernise your insurance operations, streamline distribution workflows or explore a customised technology solution, our team is happy to help." />
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <Animate dir="left" className="lg:col-span-2">
              <h3 className="font-manrope font-bold text-lg text-navy mb-2">Connect With Our Team</h3>
              <p className="text-sm text-text2 mb-5 leading-relaxed">Reach out through any of our official channels. Our insurance technology specialists typically respond within 1 business day.</p>
              <div className="flex flex-col gap-3">
                {[
                  { icon: '📍', t: 'Registered Office', d: '[Registered Office Address Placeholder, Floor / Suite, Building, Street, City, State, PIN Code]' },
                  { icon: '📧', t: 'Business Email', d: 'business@ait369.com', link: true },
                  { icon: '📞', t: 'Contact Number', d: '+91 98XX XXXX XX' },
                  { icon: '🗺️', t: 'Office Location', d: '[Google Maps Link Placeholder]', link: true },
                  { icon: '💼', t: 'LinkedIn', d: 'linkedin.com/company/ait369', link: true },
                ].map(c => (
                  <div key={c.t} className="flex gap-3 p-3.5 bg-white border border-border rounded-xl hover:border-sky-200 hover:shadow-sm transition-all">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 flex items-center justify-center text-base flex-shrink-0">{c.icon}</div>
                    <div><h4 className="text-sm font-semibold text-navy mb-0.5">{c.t}</h4><p className={`text-xs ${c.link ? 'text-sky-500' : 'text-text2'}`}>{c.d}</p></div>
                  </div>
                ))}
              </div>
            </Animate>
            <Animate dir="right" className="lg:col-span-3">
              <div className="bg-white border border-border rounded-3xl p-8 shadow-lg">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="text-5xl mb-4">✅</div>
                    <h3 className="font-manrope font-bold text-xl text-navy mb-3">Thank You!</h3>
                    <p className="text-sm text-text2 leading-relaxed">Your enquiry has been received. Our insurance technology specialists will review your requirements and respond within 1 business day.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="font-manrope font-bold text-xl text-navy mb-1">Tell Us About Your Business</h3>
                    <p className="text-sm text-text2 mb-6 leading-relaxed">Share your operational requirements and our specialists will respond promptly.</p>
                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Full Name <span className="text-sky-500">*</span></label><input className="form-ctrl" placeholder="Your full name" required /></div>
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Company Name <span className="text-sky-500">*</span></label><input className="form-ctrl" placeholder="Your organisation" required /></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Official Email <span className="text-sky-500">*</span></label><input className="form-ctrl" type="email" placeholder="name@company.com" required /></div>
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Contact Number <span className="text-sky-500">*</span></label><input className="form-ctrl" placeholder="+91 98XXX XXXXX" required /></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Designation <span className="text-sky-500">*</span></label><select className="form-ctrl"><option value="">Select</option>{['Director / MD / CEO','Operations Manager','IT Manager','Compliance Officer','Other'].map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Business Type <span className="text-sky-500">*</span></label><select className="form-ctrl"><option value="">Select</option>{['Insurance Broker','Corporate Agent','POSP Network','Insurance Enterprise'].map(o => <option key={o}>{o}</option>)}</select></div>
                      </div>
                      <div className="mb-3"><label className="block text-xs font-semibold text-navy mb-1.5">Team Size <span className="text-sky-500">*</span></label><select className="form-ctrl"><option value="">Select</option>{['1-10','11-50','51-200','200+'].map(o => <option key={o}>{o}</option>)}</select></div>
                      <div className="mb-3">
                        <label className="block text-xs font-semibold text-navy mb-2">Area of Interest</label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {['Insurance Backoffice ERP','CRM & Lead Management','Policy Management','Claims Management','Renewal Management','Accounts & Reconciliation','POSP Management','AI & Integrations'].map(c => (
                            <label key={c} className="flex items-center gap-2 text-xs text-text2 cursor-pointer"><input type="checkbox" className="accent-sky-500" />{c}</label>
                          ))}
                        </div>
                      </div>
                      <div className="mb-4"><label className="block text-xs font-semibold text-navy mb-1.5">Requirements (Optional)</label><textarea className="form-ctrl resize-y" rows={3} placeholder="Describe your specific requirements..." /></div>
                      <button type="submit" className="btn btn-p w-full justify-center">Submit Enquiry</button>
                    </form>
                  </>
                )}
              </div>
            </Animate>
          </div>
        </div>
      </section>
      <MiniFooter />
    </div>
  );
}

// ─── DEMO PAGE ────────────────────────────────────────────────────────────────
function DemoPage({ navigate }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div>
      <PageHero breadcrumb={<><span className="cursor-pointer hover:text-sky-500" onClick={() => navigate('home')}>Home</span><span className="text-sky-400 mx-1">/</span>Book a Demo</>} eyebrow="Book a Demo" title="See How AIT369 Can Transform Your" titleHighlight="Insurance Operations." desc="Book a personalised product demonstration and see exactly how AIT369 can support your organisation's specific operational requirements and business goals." />
      <section className="sec">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Animate dir="left">
              <h3 className="font-manrope font-bold text-xl text-navy mb-3">Discover What AIT369 Can Do for Your Business.</h3>
              <p className="text-sm text-text2 leading-relaxed mb-6">In your personalised demo, our team will walk you through the platform, explain the modules most relevant to your business type, and answer questions about implementation, integrations and pricing.</p>
              <div className="flex flex-col gap-2.5 mb-6">
                {[
                  { t: 'Live Platform Walkthrough', d: 'See the actual platform in action with real insurance scenarios relevant to your business.' },
                  { t: 'Module Deep-Dive', d: 'We focus on the modules most relevant to your operations and business challenges.' },
                  { t: 'Integration Discussion', d: 'Understand how AIT369 connects with insurers, TPAs, payment gateways and your existing tools.' },
                  { t: 'Q&A and Requirements Mapping', d: 'A focused conversation about your specific business needs, timelines and implementation approach.' },
                ].map(b => (
                  <div key={b.t} className="flex gap-3 p-3.5 bg-slate-50 border border-border rounded-xl hover:border-sky-200 hover:bg-sky-50/40 transition-all">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold text-green-600 flex-shrink-0 mt-0.5">✓</div>
                    <div><h4 className="text-sm font-semibold text-navy mb-0.5">{b.t}</h4><p className="text-xs text-text2">{b.d}</p></div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[{v:'12+',l:'Platform Modules'},{v:'360°',l:'Ops Coverage'},{v:'4',l:'Business Segments'}].map(s => (
                  <div key={s.v} className="bg-navy rounded-xl p-4 text-center"><div className="font-manrope font-black text-xl text-sky-400 mb-1">{s.v}</div><div className="text-xs text-white/45">{s.l}</div></div>
                ))}
              </div>
            </Animate>
            <Animate dir="right">
              <div className="bg-white border border-border rounded-3xl p-8 shadow-lg">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="text-5xl mb-4">🎉</div>
                    <h3 className="font-manrope font-bold text-xl text-navy mb-3">Demo Request Received!</h3>
                    <p className="text-sm text-text2 leading-relaxed">Our team will reach out within 1 business day to confirm your demo schedule and prepare a walkthrough tailored to your business.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="font-manrope font-bold text-xl text-navy mb-1">Request Your Personalised Demo</h3>
                    <p className="text-sm text-text2 mb-6 leading-relaxed">Share your business details and our team will arrange a demo tailored to your operations.</p>
                    <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Full Name <span className="text-sky-500">*</span></label><input className="form-ctrl" placeholder="Your full name" required /></div>
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Company Name <span className="text-sky-500">*</span></label><input className="form-ctrl" placeholder="Your organisation" required /></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Official Email <span className="text-sky-500">*</span></label><input className="form-ctrl" type="email" placeholder="name@company.com" required /></div>
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Contact Number <span className="text-sky-500">*</span></label><input className="form-ctrl" placeholder="+91 98XXX XXXXX" required /></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Business Type <span className="text-sky-500">*</span></label><select className="form-ctrl"><option value="">Select</option>{['Insurance Broker','Corporate Agent','POSP Network','Insurance Enterprise'].map(o => <option key={o}>{o}</option>)}</select></div>
                        <div><label className="block text-xs font-semibold text-navy mb-1.5">Team Size</label><select className="form-ctrl"><option value="">Select</option>{['1-10','11-50','51-200','200+'].map(o => <option key={o}>{o}</option>)}</select></div>
                      </div>
                      <div className="mb-3">
                        <label className="block text-xs font-semibold text-navy mb-2">Primary Modules of Interest</label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {['Backoffice ERP','CRM & Leads','Policy Management','Claims Management','POSP Management','Reconciliation','Analytics','Integrations'].map(c => (
                            <label key={c} className="flex items-center gap-2 text-xs text-text2 cursor-pointer"><input type="checkbox" className="accent-sky-500" />{c}</label>
                          ))}
                        </div>
                      </div>
                      <div className="mb-3"><label className="block text-xs font-semibold text-navy mb-1.5">Current Software Used (Optional)</label><input className="form-ctrl" placeholder="What tools do you currently use?" /></div>
                      <div className="mb-4"><label className="block text-xs font-semibold text-navy mb-1.5">Preferred Demo Format</label><select className="form-ctrl"><option>Online Video Call</option><option>In-Person Meeting</option><option>Phone Call</option></select></div>
                      <button type="submit" className="btn btn-p w-full justify-center">Request Demo</button>
                    </form>
                  </>
                )}
              </div>
            </Animate>
          </div>
        </div>
      </section>
      <MiniFooter />
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('home');
  const [solTab, setSolTab] = useState(0);

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Nav currentPage={page} navigate={navigate} setSolTab={setSolTab} />
      <div style={{ paddingTop: '68px' }}>
        {page === 'home' && <HomePage navigate={navigate} setSolTab={setSolTab} />}
        {page === 'platform' && <PlatformPage navigate={navigate} />}
        {page === 'solutions' && <SolutionsPage navigate={navigate} activeTab={solTab} setActiveTab={setSolTab} />}
        {page === 'products' && <ProductsPage navigate={navigate} />}
        {page === 'integrations' && <IntegrationsPage navigate={navigate} />}
        {page === 'resources' && <ResourcesPage />}
        {page === 'about' && <AboutPage navigate={navigate} />}
        {page === 'contact' && <ContactPage navigate={navigate} />}
        {page === 'demo' && <DemoPage navigate={navigate} />}
      </div>
    </>
  );
}
