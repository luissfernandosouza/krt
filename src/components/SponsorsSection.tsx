import React from 'react';
import { SPONSORS_DATA } from '../data/krtData';

export const SponsorsSection: React.FC = () => {
  // Filter for clean official partners and one clear partnership callout
  const activeSponsors = SPONSORS_DATA.filter((s) => !s.isPlaceholder);

  return (
    <section id="sponsors" className="py-20 sm:py-28 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
        <div className="space-y-2">
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 font-semibold block">
            Apoio Oficial
          </span>
          <h2 className="font-racing font-bold text-2xl sm:text-4xl uppercase tracking-tight text-white">
            PATROCINADORES & <span className="text-emerald-400">PARCEIROS</span>
          </h2>
        </div>

        {/* Minimal Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 items-center">
          {activeSponsors.map((sponsor) => (
            <div
              key={sponsor.id}
              className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800/60 hover:border-zinc-700 transition-colors flex flex-col items-center justify-center min-h-[100px] text-center"
            >
              <span className="font-racing font-bold text-base sm:text-lg text-zinc-300 uppercase tracking-wider block text-center leading-tight">
                {sponsor.logoText}
              </span>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1">
                {sponsor.tier}
              </span>
            </div>
          ))}

          {/* Clean "Your Brand Here" Space */}
          <a
            href="#contact"
            className="p-6 rounded-xl border border-dashed border-zinc-800 hover:border-emerald-500/70 hover:bg-zinc-900/40 transition-colors flex flex-col items-center justify-center min-h-[100px] group"
          >
            <span className="font-racing font-bold text-base text-zinc-500 group-hover:text-emerald-400 uppercase tracking-wider transition-colors">
              + Sua Marca Aqui
            </span>
            <span className="text-[10px] font-mono text-zinc-500 mt-1">
              Patrocínio 2026
            </span>
          </a>
        </div>

        <p className="text-xs font-mono text-zinc-500">
          A Kombuca Racing Team está aberta a novas parcerias comerciais e técnicas para a Categoria F4.
        </p>
      </div>
    </section>
  );
};
