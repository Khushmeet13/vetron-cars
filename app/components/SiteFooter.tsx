'use client';
import Link from 'next/link';
import { CARS } from '../data/cars';

const FOOTER_COLS = [
  {
    h: 'Models',
    items: CARS.map((c) => ({ label: c.name, href: `/models/${c.slug}` })),
  },
  {
    h: 'Company',
    items: [
      { label: 'Heritage', href: '/#gallery' },
      { label: 'Motorsport', href: '/#performance' },
      { label: 'Atelier', href: '/#design' },
      { label: 'Careers', href: '/#' },
    ],
  },
  {
    h: 'Connect',
    items: [
      { label: 'Dealers', href: '/#' },
      { label: 'Test Drive', href: '/#' },
      { label: 'Press', href: '/#' },
      { label: 'Contact', href: '/#' },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer style={{ background: '#030303', borderTop: '1px solid #111', padding: '60px 8vw 40px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '40px', marginBottom: '60px' }}>
        <div>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', textDecoration: 'none' }}>
            <svg width="28" height="28" viewBox="0 0 34 34">
              <polygon points="17,2 32,10 32,24 17,32 2,24 2,10" fill="none" stroke="#e8621a" strokeWidth="1.5" />
              <text x="17" y="21" textAnchor="middle" fill="#e8621a" fontSize="10" fontFamily="Rajdhani" fontWeight="700">V</text>
            </svg>
            <span style={{ fontFamily: 'Syncopate', fontSize: '14px', letterSpacing: '.12em', color: 'var(--text)' }}>VETRON</span>
          </Link>
          <p style={{ fontFamily: 'Exo 2', fontSize: '13px', lineHeight: '1.7', color: 'var(--muted)', fontWeight: 200 }}>
            Precision automobiles handcrafted for those who demand the extraordinary.
          </p>
        </div>
        {FOOTER_COLS.map((col) => (
          <div key={col.h}>
            <div style={{ fontFamily: 'Rajdhani', fontSize: '11px', fontWeight: 700, letterSpacing: '.3em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '20px' }}>{col.h}</div>
            {col.items.map((item) => (
              <Link key={item.label} href={item.href} style={{ display: 'block', fontFamily: 'Exo 2', fontSize: '13px', color: 'var(--muted)', textDecoration: 'none', marginBottom: '10px', fontWeight: 300, transition: 'color .2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
              >{item.label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '24px', borderTop: '1px solid #0e0e0e' }}>
        <p style={{ fontFamily: 'Rajdhani', fontSize: '11px', letterSpacing: '.15em', color: '#2a2a2a' }}>© 2025 VETRON AUTOMOBILI S.P.A. ALL RIGHTS RESERVED.</p>
        <p style={{ fontFamily: 'Rajdhani', fontSize: '11px', letterSpacing: '.2em', color: '#2a2a2a' }}>WOLFSBURG · MARANELLO · MONACO</p>
      </div>
    </footer>
  );
}
