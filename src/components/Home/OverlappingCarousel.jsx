import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '../../context/LangContext';

export default function OverlappingCarousel() {
  const { t } = useLang();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const carouselRef = useRef(null);

  const slides = [
    { image: 'https://picsum.photos/seed/mexico1/1200/600', date: t('apr27_2025'), title: t('msnInauguration'), caption: t('msnCaption') },
    { image: 'https://picsum.photos/seed/meeting1/1200/600', date: t('apr28_2025'), title: t('modiPinata'), caption: t('pinataCaption') },
    { image: 'https://picsum.photos/seed/museum1/1200/600', date: t('may15_2025'), title: t('culturalExchange'), caption: t('museumCaption') }
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      }
    };
    const carousel = carouselRef.current;
    if (carousel) carousel.addEventListener('keydown', handleKeyDown);
    return () => { if (carousel) carousel.removeEventListener('keydown', handleKeyDown); };
  }, [isTransitioning]);

  const getVisibleCards = () => {
    const next1 = (currentIndex + 1) % slides.length;
    const next2 = (currentIndex + 2) % slides.length;
    return [slides[next1], slides[next2]];
  };

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
      setIsTransitioning(false);
    }, 600);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
      setIsTransitioning(false);
    }, 600);
  };

  const goToSlide = (idx) => {
    if (!isTransitioning && idx !== currentIndex) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex(idx);
        setIsTransitioning(false);
      }, 600);
    }
  };

  const visibleCards = getVisibleCards();

  return (
    <section ref={carouselRef} className="w-full mx-auto relative" aria-roledescription="carousel" aria-label={t('eventsCarousel')} tabIndex={0}>
      <style>{`
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0; }
        @media (max-width: 640px) {
          .carousel-cards-container { padding-right: 48px; }
        }
      `}</style>
      <div className="relative h-[600px] md:h-[500px] sm:h-[400px] overflow-hidden bg-gray-900">
        <div className="absolute z-[5] h-[40%] w-full bg-[#000] bottom-0 blur-3xl opacity-30 pointer-events-none" aria-hidden="true"></div>

        <div className="absolute inset-0" role="img" aria-label={`${slides[currentIndex].title}, ${slides[currentIndex].date}`}>
          <img src={slides[currentIndex].image} alt="" className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ${isTransitioning ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`} style={{ filter: 'brightness(0.6)', minHeight: '100%', minWidth: '100%' }} aria-hidden="true" />
        </div>

        <div className="absolute inset-0 flex flex-col sm:flex-row items-end justify-between p-4 sm:p-6 md:p-8">
          <div className={`text-white z-10 max-w-xl transition-all duration-700 mb-6 sm:mb-0 ${isTransitioning ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'}`} role="group" aria-live="polite" aria-atomic="true">
            <time className="text-xs sm:text-sm mb-2 sm:mb-3 opacity-90 block" dateTime={slides[currentIndex].date}>{slides[currentIndex].date}</time>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4 sm:mb-6">{slides[currentIndex].title}</h2>
            <span className="sr-only">{t('slide')} {currentIndex + 1} {t('of')} {slides.length}</span>
          </div>

          <div className="flex items-center justify-end gap-2 sm:gap-3 md:gap-5 z-10 mb-4 sm:mb-10 w-full sm:w-auto carousel-cards-container" role="group" aria-label={t('upcomingSlides')}>
            {visibleCards.map((card, idx) => (
              <article key={currentIndex + idx + 1} className={`transition-all duration-700 hover:scale-105 group cursor-pointer ${isTransitioning && idx === 0 ? 'scale-x-[4.5] scale-y-[2.35] translate-x-[-500px] translate-y-[-100px] opacity-0' : 'scale-100 translate-x-0 translate-y-0 opacity-100'}`} style={{ zIndex: 2 - idx, transformOrigin: 'center center' }} onClick={() => idx === 0 && !isTransitioning && nextSlide()} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && idx === 0 && !isTransitioning) { e.preventDefault(); nextSlide(); }}} tabIndex={idx === 0 ? 0 : -1} role="button" aria-label={`${t('viewNext')}: ${card.caption}`}>
                <div className={`w-32 h-32 xs:w-36 xs:h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 overflow-hidden shadow-2xl bg-white relative transition-all duration-700 ${isTransitioning && idx === 0 ? 'border-0' : 'border-2 sm:border-4 border-white'}`}>
                  <img src={card.image} alt="" className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
                  <div className="p-4 absolute bottom-0 left-0 right-0 bg-opacity-90 blur-xl bg-black" aria-hidden="true"></div>
                  <div className="p-2 sm:p-3 md:p-4 absolute bottom-0 left-0 right-0 bg-opacity-90 group-hover:bg-opacity-100 transition-all">
                    <p className="text-xs sm:text-sm text-white font-semibold line-clamp-2 sm:line-clamp-3">{card.caption}</p>
                  </div>
                </div>
              </article>
            ))}

            <button onClick={nextSlide} disabled={isTransitioning} className="z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900 flex-shrink-0" aria-label={t('nextSlide')}>
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-1 sm:gap-2" aria-label={t('carouselNavigation')}>
          {slides.map((slide, idx) => (
            <button key={idx} onClick={() => goToSlide(idx)} disabled={isTransitioning} className={`h-1.5 sm:h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-1 ${idx === currentIndex ? 'bg-white w-6 sm:w-8' : 'bg-white/50 hover:bg-white/75 w-2 sm:w-3'}`} aria-label={`${t('goToSlide')} ${idx + 1}: ${slide.title}`} aria-current={idx === currentIndex ? 'true' : 'false'}>
              <span className="sr-only">{idx === currentIndex ? t('currentSlide') : ''}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}