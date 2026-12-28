import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import DownloadCVButton from './DownloadCVButton';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-2.5 sm:pt-3">
      <div className="max-w-7xl mx-auto rounded-2xl bg-dark/65 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] px-5 sm:px-6 py-2.5 sm:py-3 flex justify-between items-center gap-4">
        <a
          href="#home"
          className="text-lg sm:text-xl lg:text-2xl font-heading uppercase tracking-wider text-white whitespace-nowrap shrink-0"
        >
          <span className="text-primary">Mohamed</span> Houz
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link font-semibold text-xs uppercase tracking-wider text-gray-300 hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <DownloadCVButton compact align="right" />
        </div>

        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 text-white hover:border-primary hover:text-primary transition-colors shrink-0 cursor-pointer"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile / Tablet Glass Drawer */}
      <div
        className={`${
          isMobileMenuOpen ? 'flex' : 'hidden'
        } lg:hidden max-w-7xl mx-auto flex-col gap-1 mt-3 bg-dark/85 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-[0_18px_48px_rgba(0,0,0,0.65)]`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="block px-4 py-3 rounded-xl text-white hover:bg-white/[0.06] hover:text-primary font-semibold text-sm uppercase tracking-wider transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <div className="hidden md:block pt-3 mt-1 border-t border-white/10 px-2">
          <DownloadCVButton compact align="left" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
