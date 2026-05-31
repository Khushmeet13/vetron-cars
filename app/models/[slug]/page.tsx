'use client';
import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import Reveal from '../../components/Reveal';
import InViewTrigger from '../../components/InViewTrigger';
import { CAR_COLORS, getCarBySlug } from '../../data/cars';

const CarScene = dynamic(() => import('../../components/CarScene'), {
  ssr: false,
  loading: () => (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#050505' }}>
      <div className="loader-ring" />
      <div className="loader-text">Loading Model</div>
      <div className="loader-bar"><div className="loader-bar-fill" /></div>
    </div>
  ),
});

function useCountUp(target: number, active: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let cur = 0;
    const id = setInterval(() => {
      cur += Math.max(1, Math.ceil((target - cur) * 0.08));
      if (cur >= target) { setN(target); clearInterval(id); } else setN(cur);
    }, 16);
    return () => clearInterval(id);
  }, [active, target]);
  return n;
}

function StatCard({ label, value, unit, icon, divisor = 1, active }: {
  label: string; value: number; unit: string; icon: string; divisor?: number; active: boolean;
}) {
  const raw = useCountUp(value, active);
  const display = divisor > 1 ? (raw / divisor).toFixed(1) : raw.toLocaleString();
  return (
    <div style={{
      padding: '32px 28px', borderTop: '1px solid #161616', borderRight: '1px solid #161616',
      position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg, #0c0c0c 0%, #080808 100%)',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--accent), var(--accent2), transparent)' }} />
      <div style={{ position: 'absolute', top: '16px', right: '20px', fontSize: '18px', color: 'rgba(232,98,26,0.2)', fontFamily: 'Rajdhani' }}>{icon}</div>
      <div style={{ fontFamily: 'Rajdhani', fontSize: '10px', fontWeight: 700, letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '12px' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
        <span className="stat-num" style={{ fontSize: 'clamp(32px,3.5vw,52px)' }}>{display}</span>
        <span style={{ fontFamily: 'Rajdhani', fontSize: '14px', color: 'var(--accent)', fontWeight: 600, letterSpacing: '.1em' }}>{unit}</span>
      </div>
    </div>
  );
}

export default function CarDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const car = getCarBySlug(slug);

  const [color, setColor] = useState(car?.defaultColor ?? '#c0392b');
  const [colorName, setColorName] = useState(
    CAR_COLORS.find((c) => c.hex === car?.defaultColor)?.name ?? 'Custom',
  );
  const [statsActive, setStatsActive] = useState(false);

  if (!car) notFound();

  return (
    <>
      <SiteHeader />

      {/* Interactive 3D viewer */}
      <section style={{ position: 'relative', height: '100vh', minHeight: '640px', overflow: 'hidden', background: 'var(--bg)' }}>
        <CarScene bodyColor={color} variant="interactive" />

        <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(5,5,5,0.6) 0%, transparent 25%, transparent 70%, rgba(5,5,5,0.85) 100%)' }} />

        <div style={{ position: 'absolute', top: '88px', left: '8vw', zIndex: 10 }}>
          <Link href="/models" style={{ fontFamily: 'Rajdhani', fontSize: '11px', fontWeight: 600, letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
          >
            ← All Models
          </Link>
          <div className="chip" style={{ marginBottom: '20px' }}><span className="chip-dot" />{car.series}</div>
          <h1 style={{ fontFamily: 'Syncopate', fontWeight: 700, fontSize: 'clamp(40px,6vw,80px)', lineHeight: 1, letterSpacing: '.02em', color: 'var(--text)', marginBottom: '12px' }}>
            VETRON <span style={{ color: 'var(--accent)' }}>{car.name}</span>
          </h1>
          <p style={{ fontFamily: 'Exo 2', fontSize: '14px', lineHeight: 1.7, color: 'rgba(242,237,232,0.45)', fontWeight: 200, maxWidth: '400px' }}>{car.tagline}</p>
        </div>

        {/* Color picker */}
        <div style={{ position: 'absolute', right: '6vw', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
          <div style={{ fontFamily: 'Rajdhani', fontSize: '10px', fontWeight: 700, letterSpacing: '.35em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '16px', textAlign: 'right' }}>Exterior Color</div>
          <div style={{ fontFamily: 'Syncopate', fontSize: '12px', color: 'var(--text)', textAlign: 'right', marginBottom: '16px', letterSpacing: '.05em' }}>{colorName}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end' }}>
            {CAR_COLORS.map((c) => (
              <button key={c.hex} className={`swatch ${color === c.hex ? 'active' : ''}`}
                style={{ background: c.hex, outline: 'none', border: color === c.hex ? '2px solid var(--accent)' : '2px solid transparent' }}
                onClick={() => { setColor(c.hex); setColorName(c.name); }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Controls hint */}
        <div style={{ position: 'absolute', bottom: '48px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', gap: '32px', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontFamily: 'Rajdhani', fontSize: '10px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase' }}>Drag to rotate</span>
            <div style={{ width: '24px', height: '1px', background: 'var(--subtle)' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontFamily: 'Rajdhani', fontSize: '10px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase' }}>Scroll to zoom</span>
            <div style={{ width: '24px', height: '1px', background: 'var(--subtle)' }} />
          </div>
        </div>

        {/* Quick stats */}
        <div style={{ position: 'absolute', bottom: '48px', left: '8vw', zIndex: 10, display: 'flex', gap: '40px' }}>
          {car.quickStats.map((s, i) => (
            <div key={s.l} style={{ borderLeft: '1px solid var(--subtle)', paddingLeft: '14px' }}>
              <div style={{ fontFamily: 'Syncopate', fontSize: '18px', color: i === 0 ? 'var(--accent)' : 'var(--text)', letterSpacing: '.04em' }}>{s.v}</div>
              <div style={{ fontFamily: 'Rajdhani', fontSize: '9px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase', marginTop: '4px' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Performance */}
      <section style={{ padding: '100px 8vw', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
        <Reveal style={{ marginBottom: '60px' }}>
          <div className="section-label">Performance Data</div>
          <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 700, lineHeight: 1.05 }}>
            {car.name.toUpperCase()}<br /><span style={{ color: 'var(--accent)' }}>BY THE NUMBERS</span>
          </h2>
        </Reveal>
        <InViewTrigger onVisible={() => setStatsActive(true)} style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1px', background: 'var(--border)', marginBottom: '80px' }}>
          {car.performance.map((p) => (
            <StatCard key={p.label} {...p} active={statsActive} />
          ))}
        </InViewTrigger>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <Reveal variant="left">
            <p style={{ fontFamily: 'Exo 2', fontSize: '15px', lineHeight: 1.85, color: 'rgba(242,237,232,0.5)', fontWeight: 200, marginBottom: '40px' }}>{car.description}</p>
            <div style={{ borderTop: '1px solid var(--border)' }}>
              {car.specs.map((s) => (
                <div key={s.key} className="spec-row">
                  <span className="spec-key">{s.key}</span>
                  <span className="spec-val">{s.val}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal variant="right" className="img-zoom" style={{ aspectRatio: '4/5' }}>
            <img src={car.heroImage} alt={car.name} style={{ filter: 'brightness(0.8) contrast(1.1) saturate(0.9)' }} />
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '100px 8vw 130px', background: '#080808' }}>
        <Reveal style={{ marginBottom: '60px' }}>
          <div className="section-label">Engineering Features</div>
          <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 700, lineHeight: 1.05 }}>
            BUILT FOR<br /><span style={{ color: 'var(--accent)' }}>EXCELLENCE</span>
          </h2>
        </Reveal>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {car.features.map((f, i) => (
            <Reveal key={f.n} variant={i % 2 === 0 ? 'left' : 'right'} delay={i * 0.1}>
              <div style={{ display: 'grid', gridTemplateColumns: i % 2 === 0 ? '5fr 4fr' : '4fr 5fr', minHeight: '360px' }}>
                {i % 2 !== 0 && (
                  <div className="img-zoom">
                    <img src={f.img} alt={f.title} style={{ height: '360px', filter: 'brightness(0.7) saturate(0.85)' }} />
                  </div>
                )}
                <div style={{ padding: '48px', background: i % 2 === 0 ? '#0c0c0c' : '#0a0a0a', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ fontFamily: 'Syncopate', fontSize: '64px', fontWeight: 700, color: 'rgba(232,98,26,0.06)', lineHeight: 1, marginBottom: '-16px' }}>{f.n}</div>
                  <div className="chip" style={{ marginBottom: '16px', width: 'fit-content' }}><span className="chip-dot" />{f.tag}</div>
                  <h3 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(18px,2vw,26px)', fontWeight: 700, letterSpacing: '.05em', marginBottom: '16px' }}>{f.title}</h3>
                  <p style={{ fontFamily: 'Exo 2', fontSize: '14px', lineHeight: 1.85, color: 'rgba(242,237,232,0.45)', fontWeight: 200, marginBottom: '28px' }}>{f.body}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                    <span style={{ fontFamily: 'Syncopate', fontSize: '32px', fontWeight: 700, color: 'var(--accent)' }}>{f.stat}</span>
                    <span style={{ fontFamily: 'Rajdhani', fontSize: '10px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase' }}>{f.statLabel}</span>
                  </div>
                </div>
                {i % 2 === 0 && (
                  <div className="img-zoom">
                    <img src={f.img} alt={f.title} style={{ height: '360px', filter: 'brightness(0.7) saturate(0.85)' }} />
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal style={{ textAlign: 'center', marginTop: '80px' }}>
          <Link href="/#configure" className="btn-primary" style={{ fontSize: '13px', padding: '18px 52px' }}>Configure {car.name} →</Link>
        </Reveal>
      </section>

      <SiteFooter />
    </>
  );
}
