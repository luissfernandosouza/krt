import React from 'react';
import { KRT_ASSETS, KRT_INFO } from '../data/krtData';

export const KartSection: React.FC = () => {
  return (
    <section id="kart" className="py-24 sm:py-32 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Minimal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-zinc-800/80">
          <div>
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 font-semibold block mb-2">
              O Equipamento
            </span>
            <h2 className="font-racing font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-none">
              KART MINI R2 <span className="text-emerald-400">#{KRT_INFO.kartNumber}</span>
            </h2>
          </div>

          <div className="text-left sm:text-right">
            <span className="font-racing font-bold text-xl sm:text-2xl text-emerald-400 uppercase block">
              {KRT_INFO.preparation}
            </span>
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Ano 2012 • Chassi Homologado F4
            </span>
          </div>
        </div>

        {/* Large Visual Focus - The Kart */}
        <div className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl group">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src={KRT_ASSETS.kartShowcase}
              alt="Kart Mini R2 2012 #948 da Kombuca Racing Team"
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Minimal Floating Badges */}
          <div className="absolute top-6 left-6 flex items-center gap-3">
            <span className="px-3.5 py-1.5 bg-emerald-500 text-zinc-950 font-racing font-bold text-lg rounded shadow-md">
              #{KRT_INFO.kartNumber}
            </span>
            <span className="px-3 py-1 bg-zinc-950/80 backdrop-blur text-xs font-mono text-white rounded border border-zinc-700/80">
              KART MINI R2 2012
            </span>
          </div>
        </div>

        {/* Minimal 3-Point Spec Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
            <div className="text-xs font-mono text-zinc-400 uppercase">Chassi & Ano</div>
            <div className="font-racing font-bold text-2xl text-white mt-1">Kart Mini R2 (2012)</div>
            <p className="text-zinc-400 text-xs mt-2 leading-relaxed">
              Estrutura tubular de alta rigidez para controle ágil nas frenagens e tangências.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
            <div className="text-xs font-mono text-zinc-400 uppercase">Preparação</div>
            <div className="font-racing font-bold text-2xl text-emerald-400 mt-1">Categoria F4</div>
            <p className="text-zinc-400 text-xs mt-2 leading-relaxed">
              Motor 4 tempos equalizado com torque linear e confiabilidade mecânica.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
            <div className="text-xs font-mono text-zinc-400 uppercase">Identificação</div>
            <div className="font-racing font-bold text-2xl text-white mt-1">Número 948</div>
            <p className="text-zinc-400 text-xs mt-2 leading-relaxed">
              Cores oficiais: verde, preto e branco na carenagem aerodinâmica.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
