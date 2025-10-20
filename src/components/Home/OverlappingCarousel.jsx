import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function OverlappingCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const slides = [
        {
            image: 'https://picsum.photos/seed/mexico1/1200/600',
            date: '27th April, 2025',
            title: 'Attended inauguration of new offices of MSN Laboratories in Mexico City',
            caption: 'Embassy Officials in a Meeting with Ms. Sadia Salam and Ms. Joli Divon Saraf....'
        },
        {
            image: 'https://picsum.photos/seed/meeting1/1200/600',
            date: '28th April, 2025',
            title: "Hon'ble PM Narendra Modi appreciating the first-ever piñata from Mexico showcased",
            caption: 'Special ceremony highlighting cultural exchange between nations...'
        },
        {
            image: 'https://picsum.photos/seed/museum1/1200/600',
            date: '15th May, 2025',
            title: 'Cultural Exchange Program at the National Museum',
            caption: 'Dignitaries attending the cultural exhibition opening ceremony...'
        }
    ];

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

    const visibleCards = getVisibleCards();

    

    return (
        <div className="w-full mx-auto relative">
            <div className="relative h-[600px] overflow-hidden bg-gray-900">
                <div className='absolute z-[5] h-[40%] w-full bg-[#000] bottom-0 blur-3xl opacity-30 pointer-events-none'></div>
                
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src={slides[currentIndex].image}
                        alt=""
                        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ${
                            isTransitioning ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
                        }`}
                        style={{ filter: 'brightness(0.6)', minHeight: '100%', minWidth: '100%' }}
                    />
                </div>

                <div className="absolute inset-0 flex items-end justify-between p-8">
                    {/* Left Text Content */}
                    <div className={`text-white z-10 max-w-xl transition-all duration-700 ${
                        isTransitioning ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
                    }`}>
                        <div className="text-sm mb-3 opacity-90">{slides[currentIndex].date}</div>
                        <h2 className="text-4xl font-bold leading-tight mb-6">
                            {slides[currentIndex].title}
                        </h2>
                    </div>

                    <div className="flex items-center gap-5 z-10 mb-10">
                        {/* <button
                            onClick={prevSlide}
                            disabled={isTransitioning}
                            className="z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-6 h-6 text-gray-800" />
                        </button> */}

                {visibleCards.map((card, idx) => (
                            <div
                                key={currentIndex + idx + 1}
                                className={`transition-all duration-700 hover:scale-105 group cursor-pointer ${
                                    isTransitioning && idx === 0 
                                        ? 'scale-x-[4.5] scale-y-[2.35] translate-x-[-500px] translate-y-[-100px] opacity-0' 
                                        : 'scale-100 translate-x-0 translate-y-0 opacity-100'
                                }`}
                                style={{
                                    zIndex: 2 - idx,
                                    transformOrigin: 'center center'
                                }}
                                onClick={() => idx === 0 && !isTransitioning && nextSlide()}
                            >
                                <div className={`w-64 h-64 overflow-hidden shadow-2xl bg-white relative transition-all duration-700 ${
                                    isTransitioning && idx === 0 ? 'border-0' : 'border-4 border-white'
                                }`}>
                                    <img
                                        src={card.image}
                                        alt=""
                                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
                                    />
                                    <div className='p-4 absolute bottom-0 left-0 right-0 bg-opacity-90 blur-xl bg-black'></div>
                                    <div className="p-4 absolute bottom-0 left-0 right-0 bg-opacity-90 group-hover:bg-opacity-100 transition-all">
                                        <p className="text-sm text-white font-semibold line-clamp-3">
                                            {card.caption}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={nextSlide}
                            disabled={isTransitioning}
                            className="z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-6 h-6 text-gray-800" />
                        </button>
                    </div>
                </div>

                {/* Dots Indicator */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                    {slides.slice(0, 3).map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                if (!isTransitioning) {
                                    setIsTransitioning(true);
                                    setTimeout(() => {
                                        setCurrentIndex(idx);
                                        setIsTransitioning(false);
                                    }, 600);
                                }
                            }}
                            className={`h-2 rounded-full transition-all ${
                                idx === currentIndex
                                    ? 'bg-white w-8'
                                    : 'bg-white/50 hover:bg-white/75 w-2'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}