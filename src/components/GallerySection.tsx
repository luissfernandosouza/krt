import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, Play, Pause } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/krtData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const photos = GALLERY_ITEMS;
  const total = photos.length;

  // Touch swipe handling
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Autoplay timer (5 seconds)
  useEffect(() => {
    if (!isPlaying || isHovered || lightboxOpen) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [isPlaying, isHovered, lightboxOpen, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, lightboxOpen]);

  // Touch swipe events
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) {
      nextSlide();
    } else if (distance < -50) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const currentPhoto = photos[currentIndex];

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-zinc-950 text-white border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-900 pb-8">
          <div className="space-y-3">
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 font-semibold block">
              Galeria Oficial
            </span>
            <h2 className="font-racing font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white">
              A KRT <span className="text-emerald-400">EM AÇÃO</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-xl">
              Momentos marcantes no asfalto, bastidores mecânicos e acertos no box da Kombuca Racing Team.
            </p>
          </div>

          {/* Carousel Controls Deck */}
          <div className="flex items-center gap-3">
            {/* Slide Index Counter */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono">
              <span className="text-emerald-400 font-bold">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-zinc-600">/</span>
              <span className="text-zinc-400">{String(total).padStart(2, '0')}</span>
            </div>

            {/* Play / Pause Toggle */}
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pausar rotação automática' : 'Iniciar rotação automática'}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
              title={isPlaying ? 'Pausar rotação' : 'Iniciar rotação'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Foto anterior"
                className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Próxima foto"
                className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Carousel Frame */}
        <div
          className="relative group rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800/90 shadow-2xl"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Slides Container - Square on mobile, 4:3 photographic format on desktop */}
          <div className="relative aspect-square sm:aspect-[4/3] w-full overflow-hidden bg-black select-none">
            <div
              className="flex h-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className="w-full h-full flex-shrink-0 relative bg-zinc-950 flex items-center justify-center cursor-pointer"
                  onClick={() => setLightboxOpen(true)}
                >
                  {/* Subtle Blurred Ambience */}
                  <img
                    src={photo.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover filter blur-2xl opacity-20 scale-110 pointer-events-none"
                    referrerPolicy="no-referrer"
                  />

                  {/* Main Clear Image */}
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="relative z-10 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />

                  {/* Subtle Dark Gradient Vignette for Text Readability */}
                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                </div>
              ))}
            </div>

            {/* Quick Fullscreen Button */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Abrir em tela cheia"
              className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-zinc-950/70 backdrop-blur-md border border-zinc-700 text-white hover:bg-emerald-500 hover:text-zinc-950 hover:border-emerald-500 transition-all duration-200 shadow-lg"
              title="Expandir foto"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Floating Lateral Navigation Arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              aria-label="Foto anterior"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-zinc-950/70 backdrop-blur-md border border-zinc-700/80 text-white hover:bg-emerald-500 hover:text-zinc-950 hover:border-emerald-500 transition-all duration-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 shadow-xl"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              aria-label="Próxima foto"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-zinc-950/70 backdrop-blur-md border border-zinc-700/80 text-white hover:bg-emerald-500 hover:text-zinc-950 hover:border-emerald-500 transition-all duration-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 shadow-xl"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Simple Single-Line Title Overlay */}
            <div className="absolute bottom-0 inset-x-0 z-30 p-4 sm:p-5 flex items-center justify-between pointer-events-none">
              <h3 className="font-racing font-bold text-base sm:text-xl text-white uppercase tracking-wide drop-shadow-md truncate max-w-2xl">
                {currentPhoto.title}
              </h3>
            </div>

            {/* Subtle Progress Bar */}
            <div className="absolute top-0 inset-x-0 z-30 h-1 bg-zinc-800/80">
              <div
                className="h-full bg-emerald-500 transition-all duration-300 ease-out"
                style={{
                  width: `${((currentIndex + 1) / total) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Minimal Slide Dots Indicator */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Ir para foto ${idx + 1}: ${photo.title}`}
              className={`h-1.5 transition-all duration-300 rounded-full ${
                idx === currentIndex
                  ? 'w-10 bg-emerald-500 shadow-sm shadow-emerald-500/50'
                  : 'w-3 bg-zinc-800 hover:bg-zinc-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal with Carousel Navigation */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:px-6 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <span className="text-zinc-600">·</span>
                <h4 className="font-racing font-bold text-base sm:text-lg text-white uppercase truncate">
                  {currentPhoto.title}
                </h4>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                aria-label="Fechar visualizador"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image Area */}
            <div className="relative flex-1 bg-black flex items-center justify-center p-4 min-h-[50vh] overflow-hidden">
              <img
                src={currentPhoto.image}
                alt={currentPhoto.title}
                className="max-h-[68vh] w-auto max-w-full object-contain select-none"
                referrerPolicy="no-referrer"
              />

              {/* Lightbox Prev / Next Controls */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Foto anterior"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-900/80 hover:bg-emerald-500 hover:text-zinc-950 text-white border border-zinc-700 transition-all shadow-xl"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Próxima foto"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-900/80 hover:bg-emerald-500 hover:text-zinc-950 text-white border border-zinc-700 transition-all shadow-xl"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
