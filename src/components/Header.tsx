// src/components/Header.tsx
import { useState } from 'react';

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#mobil', label: 'Mobil' },
  { href: '#why', label: 'Kenapa Pilih' },
  { href: '#cara', label: 'Cara Pesan' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#faq', label: 'FAQ' },
];

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-white/85 to-white/75 backdrop-blur-sm border-b border-slate-900/5">
      <div className="max-w-[1200px] mx-auto px-5 flex items-center justify-between py-3">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-card-dark to-accent1 text-white font-extrabold text-lg shadow-[0_8px_26px_rgba(14,165,164,0.12)]">
            LC
          </div>
          <div>
            <div className="font-extrabold text-slate-900">LuxCar</div>
            <div className="text-muted text-xs mt-0.5">Premium Car Rental</div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-slate-800 hover:text-accent1 font-semibold no-underline">
              {link.label}
            </a>
          ))}
          <a href="#form" className="inline-flex items-center gap-2 py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-card-dark to-accent1 text-white font-extrabold">
            Booking
          </a>
        </nav>

        {/* Mobile Burger Button */}
        <div className="md:hidden">
          <button
            aria-label="menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 border border-slate-900/10 rounded-xl"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="#0f1724" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden pb-4 px-5">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="py-2 text-slate-800 font-semibold" onClick={() => setIsMobileMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#form" className="py-2.5 px-3.5 text-center mt-2 rounded-xl bg-gradient-to-r from-card-dark to-accent1 text-white font-extrabold" onClick={() => setIsMobileMenuOpen(false)}>
              Booking
            </a>
          </div>
        </div>
      )}
    </header>
  );
};