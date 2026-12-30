import React from 'react';
import { KRT_INFO } from '../data/krtData';
import { KrtLogo } from './KrtLogo';

export const Footer: React.FC = () => {
  return (
    <footer id="main-footer" className="bg-zinc-950 text-zinc-500 border-t border-zinc-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <KrtLogo size="sm" showText={false} />
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono uppercase tracking-wider text-zinc-400">
            <a href="#about" className="hover:text-emerald-400 transition-colors">Sobre</a>
            <a href="#gallery" className="hover:text-emerald-400 transition-colors">Galeria</a>
            <a href="#sponsors" className="hover:text-emerald-400 transition-colors">Patrocinadores</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contato</a>
          </nav>

          {/* Copyright */}
          <div className="text-xs font-mono text-zinc-400 text-center sm:text-right">
            © {new Date().getFullYear()} {KRT_INFO.teamName} ({KRT_INFO.abbreviation})
          </div>
        </div>
      </div>
    </footer>
  );
};
