import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        {/* Subtle Category Marker */}
        <span className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 font-semibold block">
          Sobre a Equipe
        </span>

        {/* Crisp Heading */}
        <h2 className="font-racing font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
          PAIXÃO PELO KART,{' '}
          <span className="text-emerald-400">VONTADE DE EVOLUIR.</span>
        </h2>

        {/* Brief, elegant intro copy */}
        <div className="space-y-6 text-zinc-300 text-lg sm:text-xl font-normal leading-relaxed max-w-3xl mx-auto">
          <p>
            A <strong className="text-white font-semibold">Kombuca Racing Team (KRT)</strong> é uma equipe de kart de Pouso Redondo – SC, criada a partir da paixão pelo automobilismo e pelo desejo de fazer parte desse esporte.
          </p>
          <p className="text-zinc-400 text-base sm:text-lg">
            Com o <strong className="text-emerald-400">Kart #948</strong>, levamos para as pistas um projeto construído com dedicação, trabalho em equipe e muita vontade de aprender e evoluir a cada volta.
          </p>
          <p className="text-zinc-400 text-base sm:text-lg">
            Mais do que competir, queremos aproveitar cada experiência, superar desafios e fortalecer nossa história no kartismo.
          </p>
        </div>
      </div>
    </section>
  );
};
