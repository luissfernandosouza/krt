import React from 'react';
import { ArrowDown, ChevronRight } from 'lucide-react';
import { KRT_ASSETS } from '../data/krtData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-end sm:items-center justify-center pt-24 pb-16 overflow-hidden bg-zinc-950"
    >
      {/* High-impact Kart Image Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={KRT_ASSETS.heroKart}
          alt="Kart #948 da Kombuca Racing Team"
          className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        {/* Soft atmospheric gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-zinc-950/60" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-zinc-950/80" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 space-y-6">
        {/* Headline */}
        <div className="space-y-3">
          <h1 className="font-racing font-bold text-4xl sm:text-6xl md:text-7xl uppercase italic tracking-tight text-white leading-none">
            KOMBUCA <span className="text-emerald-400">RACING TEAM</span>
          </h1>
          <p className="text-zinc-300 font-racing text-lg sm:text-2xl uppercase tracking-widest max-w-2xl mx-auto">
            Velocidade, paixão e competição no kartismo
          </p>
        </div>

        {/* Minimal Action */}
        <div className="pt-4 flex items-center justify-center gap-4">
          <a
            href="#about"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-racing font-bold text-base tracking-wider uppercase rounded transition-all duration-200 shadow-[0_0_25px_rgba(16,185,129,0.35)]"
          >
            <span>Conhecer a Equipe</span>
            <ChevronRight className="w-4 h-4" />
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-zinc-900/80 hover:bg-zinc-800 text-white font-racing font-semibold text-base tracking-wider uppercase border border-zinc-700/80 rounded transition-all duration-200"
          >
            <span>Ver Galeria</span>
          </a>
        </div>
      </div>

      {/* Discreet bottom scroll arrow */}
      <a
        href="#about"
        aria-label="Rolar para Sobre"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-emerald-400 transition-colors p-2"
      >
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
