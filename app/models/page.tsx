'use client';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Reveal from '../components/Reveal';
import { CARS } from '../data/cars';

export default function ModelsPage() {
  return (
    <>
      <SiteHeader />

      <main style={{ paddingTop: '68px', minHeight: '100vh', background: 'var(--bg)' }}>
        <section style={{ padding: '100px 8vw 60px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '-4vw', top: '20%', fontFamily: 'Syncopate', fontSize: 'clamp(80px,14vw,180px)', fontWeight: 700, color: 'rgba(232,98,26,0.04)', pointerEvents: 'none', userSelect: 'none' }}>MODELS</div>
          <Reveal>
            <div className="section-label">The Collection</div>
            <h1 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(40px,6vw,72px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '.03em', marginBottom: '20px' }}>
              CHOOSE YOUR<br /><span style={{ color: 'var(--accent)' }}>VETRON</span>
            </h1>
            <p style={{ fontFamily: 'Exo 2', fontSize: '15px', lineHeight: 1.8, color: 'rgba(242,237,232,0.45)', fontWeight: 200, maxWidth: '520px' }}>
              Select a model to explore its full specification, interactive 3D configurator, and engineering features.
            </p>
          </Reveal>
        </section>

        <section style={{ padding: '0 8vw 130px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2px', background: 'var(--border)' }}>
          {CARS.map((car, i) => (
            <Reveal key={car.slug} variant="scale" delay={i * 0.05}>
              <Link
                href={`/models/${car.slug}`}
                className="model-card"
                style={{
                  display: 'block',
                  textDecoration: 'none',
                  background: '#0a0a0a',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
                  <img
                    src={car.heroImage}
                    alt={car.name}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65) saturate(0.85)', transition: 'transform .6s cubic-bezier(.16,1,.3,1), filter .4s' }}
                    className="model-card-img"
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,0.95) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', top: '24px', left: '24px', fontFamily: 'Rajdhani', fontSize: '10px', fontWeight: 700, letterSpacing: '.3em', color: 'var(--accent)', textTransform: 'uppercase' }}>{car.units}</div>
                </div>
                <div style={{ padding: '36px 32px 40px' }}>
                  <div style={{ fontFamily: 'Rajdhani', fontSize: '11px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '10px' }}>{car.series}</div>
                  <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(24px,3vw,36px)', fontWeight: 700, color: 'var(--text)', letterSpacing: '.04em', marginBottom: '12px' }}>{car.name}</h2>
                  <p style={{ fontFamily: 'Exo 2', fontSize: '14px', lineHeight: 1.7, color: 'rgba(242,237,232,0.4)', fontWeight: 200, marginBottom: '28px' }}>{car.tagline}</p>
                  <div style={{ display: 'flex', gap: '32px', marginBottom: '28px' }}>
                    {car.quickStats.slice(0, 3).map((s) => (
                      <div key={s.l}>
                        <div style={{ fontFamily: 'Syncopate', fontSize: '18px', color: 'var(--text)', letterSpacing: '.04em' }}>{s.v}</div>
                        <div style={{ fontFamily: 'Rajdhani', fontSize: '9px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase', marginTop: '4px' }}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <span className="btn-ghost" style={{ display: 'inline-flex', fontSize: '11px', padding: '12px 24px' }}>
                    Explore 3D Model <span>→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
