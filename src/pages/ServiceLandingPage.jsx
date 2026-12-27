import React, { useEffect } from 'react';
import { LANDING_PAGES } from '../data/landingPagesData';

export default function ServiceLandingPage({ pageId, onNavigate }) {
  const page = LANDING_PAGES[pageId] || LANDING_PAGES['hardware-prototyping-services'];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pageId]);

  const handleLink = (e, targetPage, extra = {}) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(targetPage, extra);
    }
  };

  return (
    <div style={{ background: 'transparent', minHeight: '100vh', color: '#090d16' }}>
      {/* Hero Header */}
      <section style={{ padding: '124px 48px 64px', position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-60px',
            width: '560px',
            height: '560px',
            background: 'radial-gradient(circle, rgba(1, 42, 45, 0.05), transparent 70%)',
            filter: 'blur(90px)',
            pointerEvents: 'none'
          }}
        />
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <div className="section-label">{page.label}</div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              margin: '0 0 20px',
              maxWidth: '900px',
              color: 'var(--text-primary)'
            }}
          >
            <span>{page.h1Main} </span>
            <br />
            <span style={{ color: 'var(--accent)' }}>{page.h1Accent}</span>
          </h1>
          <p
            style={{
              fontSize: '1.08rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.72,
              maxWidth: '760px',
              margin: '0 0 32px'
            }}
          >
            {page.intro}
          </p>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href="/contact/"
              onClick={(e) => handleLink(e, 'contact', { audience: page.audienceId })}
              className="btn-primary"
              style={{
                cursor: 'pointer',
                textDecoration: 'none',
                padding: '14px 28px',
                fontSize: '0.92rem',
                fontWeight: 700
              }}
            >
              {page.primaryCta}
            </a>
            <a
              href="/services/"
              onClick={(e) => handleLink(e, 'services')}
              className="btn-ghost"
              style={{
                cursor: 'pointer',
                textDecoration: 'none',
                border: '1px solid rgba(67, 83, 85, 0.25)',
                color: '#012A2D',
                padding: '14px 24px',
                fontSize: '0.92rem',
                fontWeight: 600
              }}
            >
              {page.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* Deliverables / Capabilities Grid */}
      <section
        style={{
          padding: '76px 48px',
          background: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div className="section-label">Scope &amp; Deliverables</div>
          <h2 className="section-title" style={{ marginBottom: '36px' }}>
            {page.highlightsTitle} <span style={{ color: '#012A2D' }}>{page.highlightsAccent}</span>
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '20px'
            }}
          >
            {page.highlights.map((item) => (
              <article
                key={item.code}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '28px',
                  boxShadow: '0 2px 10px rgba(15, 23, 42, 0.03)'
                }}
              >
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
                  {item.code} // DELIVERABLE
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: '#012A2D',
                    margin: '0 0 10px',
                    lineHeight: 1.25
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.68, margin: 0 }}>
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '76px 48px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div className="section-label">Execution Pipeline</div>
          <h2 className="section-title" style={{ marginBottom: '36px' }}>
            {page.processTitle} <span style={{ color: '#012A2D' }}>{page.processAccent}</span>
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: '20px'
            }}
          >
            {page.process.map((step) => (
              <div
                key={step.step}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '24px'
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: '#012A2D',
                    letterSpacing: '1.5px',
                    marginBottom: '10px'
                  }}
                >
                  STEP {step.step}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    color: '#012A2D',
                    margin: '0 0 8px'
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section
        style={{
          padding: '76px 48px',
          background: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div className="section-label">Questions &amp; Answers</div>
          <h2 className="section-title" style={{ marginBottom: '32px' }}>
            FREQUENTLY ASKED <span style={{ color: '#012A2D' }}>QUESTIONS</span>
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
              gap: '20px'
            }}
          >
            {page.faqs.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  background: '#ffffff',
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
                  {faq.q}
                </h3>
                <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.65, margin: 0 }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA & Related Services */}
      <section style={{ padding: '72px 48px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div
            style={{
              background: '#012A2D',
              color: '#ffffff',
              borderRadius: '18px',
              padding: 'clamp(28px, 4vw, 48px)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '24px',
              marginBottom: '40px'
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '1.8px',
                  color: '#cbd5e1',
                  textTransform: 'uppercase',
                  marginBottom: '10px'
                }}
              >
                Average Engineering Review: Under 2 Hours
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  fontWeight: 800,
                  margin: '0 0 10px',
                  color: '#ffffff'
                }}
              >
                Ready to start your project with FSK Prototyping Services?
              </h2>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Send your topic, base paper, thesis scope, or hardware brief to receive a fixed BOM quote and timeline.
              </p>
            </div>
            <a
              href="/contact/"
              onClick={(e) => handleLink(e, 'contact', { audience: page.audienceId })}
              style={{
                background: '#ffffff',
                color: '#012A2D',
                padding: '14px 28px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '0.92rem',
                whiteSpace: 'nowrap'
              }}
            >
              {page.primaryCta} →
            </a>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#435355',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginRight: '4px'
              }}
            >
              Explore Related:
            </span>
            {page.relatedLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.pageId)}
                style={{
                  padding: '8px 16px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '999px',
                  color: '#012A2D',
                  textDecoration: 'none',
                  fontSize: '0.86rem',
                  fontWeight: 600
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
