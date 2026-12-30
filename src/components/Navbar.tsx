import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { KrtLogo } from './KrtLogo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sobre', href: '#about' },
    { name: 'Galeria', href: '#gallery' },
    { name: 'Patrocinadores', href: '#sponsors' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/60 py-3.5'
          : 'bg-gradient-to-b from-zinc-950/90 via-zinc-950/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Minimalist Logo */}
          <a
            href="#hero"
            id="nav-logo-link"
            className="group flex items-center focus:outline-none"
            aria-label="Kombuca Racing Team"
          >
            <KrtLogo size="sm" showText={false} />
          </a>

          {/* Clean Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium tracking-wider uppercase text-zinc-400 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Minimal Contact Shortcut */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="text-xs font-racing font-bold tracking-widest uppercase px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 rounded transition-all duration-200"
            >
              Falar com KRT
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-zinc-950/98 border-b border-zinc-800 px-6 py-5 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-racing tracking-wide uppercase text-zinc-300 hover:text-emerald-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-zinc-800">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-2.5 bg-emerald-500 text-zinc-950 font-racing font-bold text-sm uppercase rounded"
            >
              Falar com a Equipe
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
