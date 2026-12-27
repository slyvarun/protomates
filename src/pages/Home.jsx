import React from 'react';
import Hero from '../components/Hero';

const CORE_SERVICES = [
  {
    code: '01',
    title: 'Hardware Prototyping Services',
    desc: 'Paid turnkey prototyping services for startups, labs, and innovators. We build working physical hardware, custom multi-layer PCBs, embedded firmware (ESP32, STM32, Arduino, Raspberry Pi), IoT systems, and 3D CAD enclosures ready for live demos.',
    href: '/hardware-prototyping-services/',
    pageId: 'hardware-prototyping-services',
    cta: 'Explore Prototyping Services'
  },
  {
    code: '02',
    title: 'Project Building (Mini & Major Projects)',
    desc: 'End-to-end project building for B.Tech, BE, M.Tech, and Diploma students. Every mini project and final-year major project includes working hardware, clean source code, circuit schematics, formatted reports, PPT slides, and 1-on-1 viva defense prep.',
    href: '/mini-major-projects/',
    pageId: 'mini-major-projects',
    cta: 'View Project Packages'
  },
  {
    code: '03',
    title: 'Research Paper Writing & Publication',
    desc: 'Original research paper writing tailored for IEEE, Springer, Elsevier, Scopus, and SCI journals. Our researchers handle literature synthesis, MATLAB/Python simulations, experimental testbeds, camera-ready LaTeX formatting, and reviewer rebuttals.',
    href: '/research-paper-thesis-writing/',
    pageId: 'research-paper-thesis-writing',
    cta: 'See Research Support'
  },
  {
    code: '04',
    title: 'Thesis Writing & Dissertation Docs',
    desc: 'Structured Master’s and PhD thesis writing assistance with clear methodology, verified results, vector diagrams, and university-compliant formatting. Delivered with plagiarism below 10% and full technical walkthroughs.',
    href: '/research-paper-thesis-writing/',
    pageId: 'research-paper-thesis-writing',
    cta: 'Explore Thesis Writing'
  }
];

const HOME_FAQS = [
  {
    q: 'What prototyping services does FSK provide?',
    a: 'FSK delivers turnkey hardware prototyping services including custom PCB design and fabrication, embedded firmware, IoT telemetry, edge AI integration, 3D CAD casing, and working physical hardware demos.'
  },
  {
    q: 'Do you offer paid mini project and major project building?',
    a: 'Yes. We provide paid project building services for engineering students covering mini projects and final-year major projects with working hardware kits, source code, schematics, 80–120 page reports, PPT decks, and viva defense coaching.'
  },
  {
    q: 'Can you help with research paper writing and thesis writing?',
    a: 'Yes. Our postgraduate engineers assist with original research paper writing, PhD and Master’s thesis writing, IEEE/Springer/Elsevier LaTeX formatting, simulations, and Scopus/SCI submission support with plagiarism below 10%.'
  },
  {
    q: 'How fast can I get a feasibility review and quote?',
    a: 'Submit your project topic, base paper, thesis scope, or hardware MVP brief through our intake form or email consultant.fsk@gmail.com to receive an engineering feasibility review and fixed BOM quote in under 2 hours.'
  }
];

export default function Home({ onNavigate }) {
  const handleLink = (e, pageId) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(pageId);
    }
  };

  return (
    <div className="protomates-home-page" style={{ position: 'relative', overflow: 'hidden', background: 'transparent' }}>
      <Hero onNavigate={onNavigate} />

      {/* Core Services Overview — scannable SEO & GEO section */}
      <section
        aria-labelledby="core-services-heading"
        style={{
          padding: '80px 48px',
          background: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div className="section-label">What We Build &amp; Author</div>
          <h2 id="core-services-heading" className="section-title" style={{ marginBottom: '14px' }}>
            PROTOTYPING, PROJECT BUILDING &amp; <span style={{ color: '#012A2D' }}>RESEARCH SERVICES</span>
          </h2>
          <p style={{ color: '#435355', fontSize: '1.02rem', lineHeight: 1.7, maxWidth: '760px', marginBottom: '40px' }}>
            FSK Prototyping Services is an engineering lab offering paid hardware prototyping services, academic project building, research paper writing, and thesis writing. Every deliverable is built from scratch, tested on real hardware, and documented for review.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '20px'
            }}
          >
            {CORE_SERVICES.map((svc) => {
              const targetPage = svc.pageId || 'services';
              return (
                <article
                  key={svc.code}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 2px 10px rgba(15, 23, 42, 0.03)'
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '1.5px',
                        color: '#435355',
                        marginBottom: '10px'
                      }}
                    >
                      {svc.code} // SERVICE TRACK
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.3rem',
                        fontWeight: 800,
                        color: '#012A2D',
                        margin: '0 0 12px',
                        lineHeight: 1.25
                      }}
                    >
                      {svc.title}
                    </h3>
                    <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, margin: '0 0 20px' }}>
                      {svc.desc}
                    </p>
                  </div>
                  <a
                    href={svc.href}
                    onClick={(e) => handleLink(e, targetPage)}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#012A2D',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <span>{svc.cta}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions — matches FAQPage structured data */}
      <section aria-labelledby="home-faq-heading" style={{ padding: '72px 48px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div className="section-label">Quick Answers</div>
          <h2 id="home-faq-heading" className="section-title" style={{ marginBottom: '32px' }}>
            FREQUENTLY ASKED <span style={{ color: '#012A2D' }}>QUESTIONS</span>
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
              gap: '20px'
            }}
          >
            {HOME_FAQS.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '24px'
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    fontWeight: 700,
                    color: '#012A2D',
                    margin: '0 0 10px'
                  }}
                >
                  {item.q}
                </h3>
                <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, margin: 0 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
