'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import Reveal from './components/Reveal';
import InViewTrigger from './components/InViewTrigger';
import { CAR_COLORS, CARS } from './data/cars';

const CarScene = dynamic(() => import('./components/CarScene'), {
  ssr: false,
  loading: () => (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#050505' }}>
      <div className="loader-ring" />
      <div className="loader-text">Loading Model</div>
      <div className="loader-bar"><div className="loader-bar-fill" /></div>
    </div>
  ),
});

const PERFORMANCE = [
  { label: 'Top Speed', value: 320, unit: 'km/h', icon: '◈' },
  { label: '0–100 km/h', value: 28, unit: 's', icon: '◉', divisor: 10 },
  { label: 'Power Output', value: 710, unit: 'hp', icon: '◆' },
  { label: 'Engine Torque', value: 850, unit: 'Nm', icon: '◇' },
];

const SPECS = [
  { key: 'Engine', val: '3.9L Twin-Turbo V8' },
  { key: 'Displacement', val: '3,902 cc' },
  { key: 'Max Power', val: '710 hp @ 8,000 rpm' },
  { key: 'Max Torque', val: '850 Nm @ 3,000 rpm' },
  { key: 'Transmission', val: '7-Speed F1 DCT' },
  { key: 'Drive System', val: 'RWD + e-Diff' },
  { key: 'Dry Weight', val: '1,380 kg' },
  { key: 'Wheelbase', val: '2,650 mm' },
  { key: 'Fuel System', val: 'Direct + Port Injection' },
  { key: 'Compression', val: '9.4 : 1' },
];

const FEATURES = [
  {
    n: '01', tag: 'Aerodynamics',
    title: 'Active Aero System',
    body: 'The adaptive front splitter and rear diffuser autonomously adjust 120 times per second, generating up to 320 kg of downforce at top speed while maintaining a Cd of just 0.29.',
    img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=85',
    stat: '320kg', statLabel: 'Downforce',
  },
  {
    n: '02', tag: 'Chassis',
    title: 'Carbon Fibre Tub',
    body: 'Forged carbon and aluminum honeycomb monocoque tub: 78 kg of structure delivering 46,000 Nm/° of torsional rigidity. Every gram placed with surgical intent.',
    img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=85',
    stat: '78 kg', statLabel: 'Tub Weight',
  },
  {
    n: '03', tag: 'Braking',
    title: 'Ceramic CCM-R Brakes',
    body: '420 mm cross-drilled ceramic composite discs with eight-piston Brembo monobloc calipers. Full fade-free stops from 320 km/h in under 5.9 seconds.',
    img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=900&q=85',
    stat: '5.9s', statLabel: '320→0 km/h',
  },
  {
    n: '04', tag: 'Intelligence',
    title: 'Dynamic Chassis Control',
    body: 'Magnetorheological dampers read road conditions 1,000 times per second. Six driving modes from Comfort to Race reshape throttle, steering, traction and stability in real-time.',
    img: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=900&q=85',
    stat: '1000×', statLabel: 'Reads/sec',
  },
];

const GALLERY = [
  { src: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=1400&q=85', label: 'Front Fascia' },
  { src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&q=85', label: 'Profile' },
  { src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400&q=85', label: 'Rear Quarter' },
  { src: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=1400&q=85', label: 'Interior' },
  { src: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1400&q=85', label: 'Detail' },
];

function useCountUp(target: number, dur: number, active: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return;
    let cur = 0;
    const id = setInterval(() => {
      cur += Math.max(1, Math.ceil((target - cur) * 0.08));
      if (cur >= target) { setN(target); clearInterval(id); } else setN(cur);
    }, 16);
    return () => clearInterval(id);
  }, [active, target, dur]);
  return n;
}

function StatCard({ label, value, unit, icon, divisor = 1, active }: {
  label: string; value: number; unit: string; icon: string; divisor?: number; active: boolean;
}) {
  const raw = useCountUp(value, 1200, active);
  const display = divisor > 1 ? (raw / divisor).toFixed(1) : raw.toLocaleString();
  return (
    <div style={{
      padding: '40px 32px', borderTop: '1px solid #161616', borderRight: '1px solid #161616',
      position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg, #0c0c0c 0%, #080808 100%)',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, var(--accent), var(--accent2), transparent)' }} />
      <div style={{ position: 'absolute', top: '20px', right: '24px', fontSize: '20px', color: 'rgba(232,98,26,0.2)', fontFamily: 'Rajdhani' }}>{icon}</div>
      <div style={{ fontFamily: 'Rajdhani', fontSize: '11px', fontWeight: 700, letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '16px' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '24px' }}>
        <span className="stat-num" style={{ fontSize: 'clamp(40px,4vw,62px)' }}>{display}</span>
        <span style={{ fontFamily: 'Rajdhani', fontSize: '16px', color: 'var(--accent)', fontWeight: 600, letterSpacing: '.1em' }}>{unit}</span>
      </div>
      <div style={{ height: '2px', background: '#111', overflow: 'hidden' }}>
        <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--accent), var(--accent2))', width: active ? '100%' : '0%', transition: 'width 1.6s cubic-bezier(.16,1,.3,1) .4s' }} />
      </div>
    </div>
  );
}

export default function Page() {
  const [color, setColor] = useState(CAR_COLORS[0].hex);
  const [colorName, setColorName] = useState(CAR_COLORS[0].name);
  const [statsActive, setStatsActive] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(0);

  const S = { /* shorthand inline style builder */
    section: (bg = 'var(--bg)', pt = '130px', pb = '130px') => ({
      padding: `${pt} 8vw ${pb}`, background: bg, position: 'relative' as const, overflow: 'hidden' as const,
    }),
  };

  return (
    <>
      <SiteHeader />

      {/* ── HERO ── */}
      <section style={{ position: 'relative', height: '100vh', minHeight: '640px', overflow: 'hidden', background: 'var(--bg)' }}>
        {/* 3D background */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
          <CarScene bodyColor={color} variant="hero" />
        </div>

        {/* Gradient masks */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(105deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.55) 42%, rgba(5,5,5,0.12) 68%, transparent 100%)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '280px', zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(to top, var(--bg) 0%, transparent 100%)' }} />
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '140px', zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(to bottom, rgba(5,5,5,0.5) 0%, transparent 100%)' }} />

        {/* LEFT — hero text */}
        <div style={{ position: 'absolute', left: '8vw', top: '50%', transform: 'translateY(-50%)', zIndex: 10, maxWidth: '560px' }}>
          <div className="chip" style={{ marginBottom: '28px' }}>
            <span className="chip-dot" />
            2026 Limited Edition
          </div>
          <h1 style={{
            fontFamily: 'Syncopate', fontWeight: 700,
            fontSize: 'clamp(52px, 8vw, 108px)', lineHeight: '1.0',
            letterSpacing: '0.02em', marginBottom: '10px', color: 'var(--text)',
          }}>
            VETRON<br />
            <span style={{ color: 'var(--accent)', WebkitTextStroke: '0px', textShadow: '0 0 40px rgba(232,98,26,0.5)' }}>GTS</span>
            <span style={{ color: 'var(--text)' }}> R</span>
          </h1>
          <div style={{ fontFamily: 'Rajdhani', fontSize: '14px', letterSpacing: '.3em', color: 'var(--muted)', marginBottom: '32px', textTransform: 'uppercase', fontWeight: 500 }}>
            Apex Series · Unit 01 of 99
          </div>
          <p style={{ fontFamily: 'Exo 2', fontSize: '15px', lineHeight: '1.8', color: 'rgba(242,237,232,0.5)', fontWeight: 200, maxWidth: '400px', marginBottom: '44px' }}>
            Born from 700 hours of wind-tunnel development. The GTS R exists at the intersection of raw mechanical violence and surgical Italian precision.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link href="/models/gts-r" className="btn-primary">Explore 3D Model <span>→</span></Link>
            <a href="#performance" className="btn-ghost">View Specs</a>
          </div>
        </div>

        {/* RIGHT — live color picker */}
        <div style={{ position: 'absolute', right: '6vw', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }}>
          <div style={{ fontFamily: 'Rajdhani', fontSize: '10px', fontWeight: 700, letterSpacing: '.35em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '20px', textAlign: 'right' }}>Exterior Color</div>
          <div style={{ fontFamily: 'Syncopate', fontSize: '13px', color: 'var(--text)', textAlign: 'right', marginBottom: '20px', letterSpacing: '.05em' }}>{colorName}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end' }}>
            {CAR_COLORS.map(c => (
              <button key={c.hex} className={`swatch ${color === c.hex ? 'active' : ''}`}
                style={{ background: c.hex, outline: 'none', border: color === c.hex ? '2px solid var(--accent)' : '2px solid transparent' }}
                onClick={() => { setColor(c.hex); setColorName(c.name); }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* BOTTOM — quick stats */}
        <div style={{ position: 'absolute', bottom: '60px', left: '8vw', right: '8vw', zIndex: 10, display: 'flex', gap: '48px' }}>
          {[{ v: '3.0s', l: '0–100' }, { v: '710hp', l: 'Power' }, { v: '320', l: 'km/h Top' }, { v: 'V8TT', l: 'Engine' }].map((s, i) => (
            <div key={i} style={{ borderLeft: '1px solid var(--subtle)', paddingLeft: '16px' }}>
              <div style={{ fontFamily: 'Syncopate', fontSize: '20px', color: i === 0 ? 'var(--accent)' : 'var(--text)', letterSpacing: '.04em' }}>{s.v}</div>
              <div style={{ fontFamily: 'Rajdhani', fontSize: '10px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase', marginTop: '4px' }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div style={{ position: 'absolute', bottom: '36px', right: '8vw', zIndex: 10, display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontFamily: 'Rajdhani', fontSize: '10px', letterSpacing: '.4em', color: 'var(--muted)', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, var(--accent), transparent)' }} />
        </div>
      </section>

      {/* ── MODELS ── */}
      <section id="models" {...{ style: S.section('#080808', '130px', '130px') }}>
        <Reveal style={{ marginBottom: '72px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <div className="section-label">The Collection</div>
            <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(36px,5vw,64px)', fontWeight: 700, lineHeight: 1.05 }}>
              CHOOSE YOUR<br /><span style={{ color: 'var(--accent)' }}>VETRON</span>
            </h2>
          </div>
          <Link href="/models" className="btn-ghost" style={{ fontSize: '11px', padding: '14px 28px' }}>View All Models →</Link>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px', background: 'var(--border)' }}>
          {CARS.map((car, i) => (
            <Reveal key={car.slug} variant="scale" delay={i * 0.08}>
            <Link
              href={`/models/${car.slug}`}
              className="model-card"
              style={{ display: 'block', textDecoration: 'none', background: '#0a0a0a', overflow: 'hidden' }}
            >
              <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                <img src={car.heroImage} alt={car.name} className="model-card-img" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6) saturate(0.85)', transition: 'transform .6s cubic-bezier(.16,1,.3,1), filter .4s' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,0.9) 0%, transparent 50%)' }} />
              </div>
              <div style={{ padding: '28px 24px 32px' }}>
                <div style={{ fontFamily: 'Rajdhani', fontSize: '9px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase', marginBottom: '8px' }}>{car.units}</div>
                <h3 style={{ fontFamily: 'Syncopate', fontSize: '18px', fontWeight: 700, color: 'var(--text)', letterSpacing: '.04em', marginBottom: '16px' }}>{car.name}</h3>
                <div style={{ display: 'flex', gap: '20px' }}>
                  {car.quickStats.slice(0, 2).map((s) => (
                    <div key={s.l}>
                      <div style={{ fontFamily: 'Syncopate', fontSize: '14px', color: 'var(--accent)' }}>{s.v}</div>
                      <div style={{ fontFamily: 'Rajdhani', fontSize: '8px', letterSpacing: '.25em', color: 'var(--muted)', textTransform: 'uppercase', marginTop: '2px' }}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PERFORMANCE ── */}
      <section id="performance" {...{ style: S.section('var(--bg)') }}>
        {/* BG number watermark */}
        <div style={{ position: 'absolute', right: '-2vw', top: '50%', transform: 'translateY(-50%)', fontFamily: 'Syncopate', fontSize: 'clamp(120px, 18vw, 220px)', fontWeight: 700, color: 'rgba(232,98,26,0.03)', lineHeight: 1, pointerEvents: 'none', userSelect: 'none', whiteSpace: 'nowrap' }}>710HP</div>

        <Reveal style={{ marginBottom: '72px' }}>
          <div className="section-label">Performance Data</div>
          <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(36px,5vw,64px)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '.03em' }}>
            NUMBERS THAT<br /><span style={{ color: 'var(--accent)' }}>DEFINE</span> GREATNESS
          </h2>
        </Reveal>

        <InViewTrigger onVisible={() => setStatsActive(true)} style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1px', background: 'var(--border)', marginBottom: '80px' }}>
          {PERFORMANCE.map((p, i) => (
            <StatCard key={p.label} {...p} active={statsActive} />
          ))}
        </InViewTrigger>

        {/* Two col – text + image */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          <div>
            <Reveal variant="left" style={{ marginBottom: '36px' }}>
              <div className="section-label">The Powertrain</div>
              <h3 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(28px,3.5vw,46px)', fontWeight: 700, lineHeight: 1.1 }}>
                TWIN-TURBO<br />V8 FURY
              </h3>
            </Reveal>
            <Reveal variant="left" delay={0.1} style={{ fontFamily: 'Exo 2', fontSize: '15px', lineHeight: '1.85', color: 'rgba(242,237,232,0.5)', fontWeight: 200, marginBottom: '44px' }}>
              Dry-sump lubricated and hand-assembled in Maranello, the 3.9-litre flat-plane V8 screams to a 9,000 rpm redline. Two IHI turbochargers with variable geometry eliminate lag entirely below 2,500 rpm.
            </Reveal>
            <div style={{ borderTop: '1px solid var(--border)' }}>
              {SPECS.map((s) => (
                <div key={s.key} className="spec-row">
                  <span className="spec-key">{s.key}</span>
                  <span className="spec-val">{s.val}</span>
                </div>
              ))}
            </div>
          </div>
          <Reveal variant="right" style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', inset: '-30px', background: 'radial-gradient(ellipse at 60% 40%, rgba(232,98,26,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <div className="img-zoom" style={{ aspectRatio: '4/5' }}>
              <img src="https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=900&q=85" alt="Engine bay" style={{ filter: 'brightness(0.85) contrast(1.15) saturate(0.9)' }} />
            </div>
            {/* Floating badge */}
            <div style={{ position: 'absolute', bottom: '-24px', right: '-24px', background: 'var(--accent)', width: '110px', height: '110px', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', animation: 'float-badge 3s ease-in-out infinite', boxShadow: '0 0 60px rgba(232,98,26,0.4)' }}>
              <div style={{ fontFamily: 'Syncopate', fontSize: '22px', fontWeight: 700, color: '#000', lineHeight: 1 }}>V8</div>
              <div style={{ fontFamily: 'Rajdhani', fontSize: '9px', fontWeight: 700, letterSpacing: '.2em', color: 'rgba(0,0,0,0.7)', marginTop: '3px' }}>TWIN TURBO</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── DESIGN FEATURES ── */}
      <section id="design" {...{ style: S.section('#080808') }}>
        <Reveal style={{ marginBottom: '80px' }}>
          <div className="section-label">Engineering Excellence</div>
          <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(36px,5vw,64px)', fontWeight: 700, lineHeight: 1.05 }}>
            EVERY DETAIL<br /><span style={{ color: 'var(--accent)' }}>OBSESSIVELY</span> CRAFTED
          </h2>
        </Reveal>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {FEATURES.map((f, i) => (
            <Reveal key={f.n} variant={i % 2 === 0 ? 'left' : 'right'} delay={i * 0.1}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: i % 2 === 0 ? '5fr 4fr' : '4fr 5fr',
                minHeight: '420px',
              }}>
                {/* Text panel */}
                {i % 2 !== 0 && (
                  <div className="img-zoom">
                    <img src={f.img} alt={f.title} style={{ height: '420px', filter: 'brightness(0.7) saturate(0.85)' }} />
                  </div>
                )}
                <div style={{ padding: '60px', background: i % 2 === 0 ? '#0c0c0c' : '#0a0a0a', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: i % 2 === 0 ? 'linear-gradient(90deg, var(--accent), transparent)' : 'linear-gradient(90deg, transparent, var(--accent))' }} />
                  <div style={{ fontFamily: 'Syncopate', fontSize: '80px', fontWeight: 700, color: 'rgba(232,98,26,0.06)', lineHeight: 1, marginBottom: '-20px', letterSpacing: '.04em' }}>{f.n}</div>
                  <div className="chip" style={{ marginBottom: '20px', width: 'fit-content' }}><span className="chip-dot" />{f.tag}</div>
                  <h3 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(20px,2.5vw,30px)', fontWeight: 700, letterSpacing: '.05em', marginBottom: '20px', color: 'var(--text)' }}>{f.title}</h3>
                  <p style={{ fontFamily: 'Exo 2', fontSize: '14px', lineHeight: '1.85', color: 'rgba(242,237,232,0.45)', fontWeight: 200, marginBottom: '36px' }}>{f.body}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                    <span style={{ fontFamily: 'Syncopate', fontSize: '36px', fontWeight: 700, color: 'var(--accent)' }}>{f.stat}</span>
                    <span style={{ fontFamily: 'Rajdhani', fontSize: '11px', letterSpacing: '.3em', color: 'var(--muted)', textTransform: 'uppercase' }}>{f.statLabel}</span>
                  </div>
                </div>
                {i % 2 === 0 && (
                  <div className="img-zoom">
                    <img src={f.img} alt={f.title} style={{ height: '420px', filter: 'brightness(0.7) saturate(0.85)' }} />
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" style={{ padding: '130px 0', background: 'var(--bg)', overflow: 'hidden' }}>
        <Reveal style={{ padding: '0 8vw', marginBottom: '60px' }}>
          <div className="section-label">Visual Identity</div>
          <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(36px,5vw,64px)', fontWeight: 700, lineHeight: 1.05 }}>
            EVERY ANGLE<br /><span style={{ color: 'var(--accent)' }}>TELLS</span> THE STORY
          </h2>
        </Reveal>

        {/* Featured image */}
        <div style={{ padding: '0 8vw', marginBottom: '3px' }}>
          <Reveal variant="scale" className="img-zoom" style={{ height: '540px', position: 'relative' }}>
            <img src={GALLERY[galleryIdx].src} alt={GALLERY[galleryIdx].label} style={{ filter: 'brightness(0.8) saturate(0.9)' }} />
            <div style={{ position: 'absolute', bottom: '28px', left: '28px', background: 'rgba(5,5,5,0.85)', padding: '10px 20px', backdropFilter: 'blur(10px)', borderLeft: '2px solid var(--accent)' }}>
              <div style={{ fontFamily: 'Rajdhani', fontSize: '11px', fontWeight: 700, letterSpacing: '.3em', color: 'var(--accent)', textTransform: 'uppercase' }}>{GALLERY[galleryIdx].label}</div>
            </div>
            <div style={{ position: 'absolute', bottom: '28px', right: '28px', display: 'flex', gap: '8px' }}>
              {GALLERY.map((_, i) => (
                <button key={i} onClick={() => setGalleryIdx(i)} style={{
                  width: i === galleryIdx ? '28px' : '8px', height: '8px',
                  borderRadius: '4px', border: 'none', outline: 'none', cursor: 'none',
                  background: i === galleryIdx ? 'var(--accent)' : 'rgba(255,255,255,0.25)',
                  transition: 'all .3s',
                }} />
              ))}
            </div>
          </Reveal>
        </div>

        {/* Thumbnails */}
        <div style={{ display: 'flex', gap: '3px', padding: '0 8vw' }}>
          {GALLERY.map((g, i) => (
            <div key={i} className="img-zoom" style={{ flex: 1, height: '160px', cursor: 'none', opacity: i === galleryIdx ? 1 : 0.45, transition: 'opacity .3s', outline: i === galleryIdx ? '2px solid var(--accent)' : 'none' }}
              onClick={() => setGalleryIdx(i)}>
              <img src={g.src} alt={g.label} style={{ height: '160px', filter: 'brightness(0.7) saturate(0.8)' }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── CONFIGURE CTA ── */}
      <section id="configure" style={{ padding: '160px 8vw', background: '#080808', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative rings */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', borderRadius: '50%', border: '1px solid rgba(232,98,26,0.06)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '400px', height: '400px', borderRadius: '50%', border: '1px solid rgba(232,98,26,0.1)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '200px', height: '200px', borderRadius: '50%', border: '1px solid rgba(232,98,26,0.15)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(232,98,26,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <Reveal>
          <div className="chip" style={{ margin: '0 auto 32px', width: 'fit-content' }}><span className="chip-dot" />Exclusively Yours</div>
          <h2 style={{ fontFamily: 'Syncopate', fontSize: 'clamp(48px,7vw,100px)', fontWeight: 700, lineHeight: '.95', letterSpacing: '.02em', marginBottom: '32px' }}>
            99 UNITS<br /><span style={{ color: 'var(--accent)', textShadow: '0 0 60px rgba(232,98,26,0.4)' }}>ONLY</span>
          </h2>
          <p style={{ fontFamily: 'Exo 2', fontSize: '16px', lineHeight: '1.8', color: 'rgba(242,237,232,0.4)', fontWeight: 200, maxWidth: '500px', margin: '0 auto 56px' }}>
            Each GTS R is hand-assembled over 340 hours by a single master technician in Maranello. Yours starts with a blank canvas and your vision.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="btn-primary" style={{ fontSize: '13px', padding: '18px 52px' }}>Begin Configuration →</a>
            <a href="#" className="btn-ghost" style={{ fontSize: '13px', padding: '17px 36px' }}>Request Brochure</a>
          </div>
          <p style={{ fontFamily: 'Rajdhani', fontSize: '11px', letterSpacing: '.3em', color: 'var(--muted)', marginTop: '48px', textTransform: 'uppercase' }}>
            Deliveries from Q3 2025 · Wolfsburg · Maranello · Stuttgart
          </p>
        </Reveal>
      </section>

      <SiteFooter />
    </>
  );
}
