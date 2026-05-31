'use client';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Models', href: '/models' },
  { label: 'Performance', href: '/#performance' },
  { label: 'Design', href: '/#design' },
  { label: 'Heritage', href: '/#gallery' },
  { label: 'Configure', href: '/#configure' },
];

export default function SiteHeader() {
  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 6vw', height: '68px',
      background: 'linear-gradient(to bottom, rgba(5,5,5,0.98) 0%, rgba(5,5,5,0.7) 100%)',
      borderBottom: '1px solid rgba(255,255,255,0.04)',
      backdropFilter: 'blur(12px)',
    }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
        <svg width="34" height="34" viewBox="0 0 34 34">
          <polygon points="17,2 32,10 32,24 17,32 2,24 2,10" fill="none" stroke="#e8621a" strokeWidth="1.5" />
          <polygon points="17,8 26,13 26,21 17,26 8,21 8,13" fill="#e8621a" opacity="0.15" />
          <text x="17" y="21" textAnchor="middle" fill="#e8621a" fontSize="10" fontFamily="Rajdhani" fontWeight="700">V</text>
        </svg>
        <span style={{ fontFamily: 'Syncopate', fontSize: '15px', letterSpacing: '.12em', color: 'var(--text)' }}>VETRON</span>
      </Link>

      <nav style={{ display: 'flex', gap: '36px' }}>
        {NAV_LINKS.map((l) => (
          <Link key={l.label} href={l.href} style={{
            fontFamily: 'Rajdhani', fontSize: '12px', fontWeight: 600,
            letterSpacing: '.25em', textTransform: 'uppercase',
            color: 'var(--muted)', textDecoration: 'none',
            transition: 'color .2s',
          }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
          >{l.label}</Link>
        ))}
      </nav>

      <Link href="/#configure" className="btn-primary" style={{ padding: '10px 24px', fontSize: '11px', animation: 'none' }}>
        Configure
        <span style={{ fontSize: '14px' }}>→</span>
      </Link>
    </header>
  );
}
