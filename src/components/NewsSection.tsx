import React, { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { NEWS_ITEMS } from '../data/krtData';
import { NewsItem } from '../types';

export const NewsSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  // Take the 3 key updates
  const articles = NEWS_ITEMS.slice(0, 3);

  return (
    <section id="news" className="py-24 sm:py-32 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 font-semibold block mb-2">
              Atualizações
            </span>
            <h2 className="font-racing font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-none">
              ÚLTIMAS <span className="text-emerald-400">NOTÍCIAS</span>
            </h2>
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            Temporada 2026
          </span>
        </div>

        {/* Clean 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedArticle(item)}
              className="cursor-pointer group flex flex-col space-y-4"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-emerald-500/50 transition-colors">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block">
                  {item.date}
                </span>
                <h3 className="font-racing font-bold text-xl text-white group-hover:text-emerald-400 transition-colors uppercase leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2">
                  {item.summary}
                </p>
                <div className="pt-1 flex items-center gap-1 text-xs font-mono font-medium text-emerald-400 group-hover:text-emerald-300">
                  <span>Ler notícia</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Discreet Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95 duration-200 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                {selectedArticle.date} • {selectedArticle.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="p-1 text-zinc-400 hover:text-white"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-racing font-bold text-2xl sm:text-3xl text-white uppercase leading-tight">
              {selectedArticle.title}
            </h3>

            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-zinc-950">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-4 text-zinc-300 text-sm leading-relaxed">
              {selectedArticle.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-800 text-right">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded text-xs font-mono uppercase"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
