import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function OverlappingCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const slides = [
        {
            image: 'https://picsum.photos/seed/mexico1/1200/600',
            date: '27th April, 2025',
            title: 'Attended inauguration of new offices of MSN Laboratories in Mexico City',
            cards: [
                {
                    image: 'https://picsum.photos/seed/meeting1/400/300',
                    caption: 'Embassy Officials in a Meeting with Ms. Sadia Salam and Ms. Joli Divon Saraf....'
                },
                {
                    image: 'https://picsum.photos/seed/pm1/400/300',
                    caption: "Hon'ble PM Narendra Modi appreciating the first-ever piñata from Mexico showcased..."
                }
            ]
        },
        {
            image: 'https://picsum.photos/seed/museum1/1200/600',
            date: '15th May, 2025',
            title: 'Cultural Exchange Program at the National Museum',
            cards: [
                {
                    image: 'https://picsum.photos/seed/culture1/400/300',
                    caption: 'Dignitaries attending the cultural exhibition opening ceremony...'
                },
                {
                    image: 'https://picsum.photos/seed/art1/400/300',
                    caption: 'Traditional art showcase featuring local Mexican artists...'
                }
            ]
        },
        {
            image: 'https://picsum.photos/seed/summit1/1200/600',
            date: '3rd June, 2025',
            title: 'International Business Summit 2025',
            cards: [
                {
                    image: 'https://picsum.photos/seed/panel1/400/300',
                    caption: 'Panel discussion on global trade and economic cooperation...'
                },
                {
                    image: 'https://picsum.photos/seed/network1/400/300',
                    caption: 'Networking session with international business leaders...'
                }
            ]
        }
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="w-full mx-auto relative">
            <div className="relative h-[600px] overflow-hidden bg-gray-900">
                <div className='absolute z-[5] h-[40%] w-full bg-[#000] bottom-0 blur-3xl opacity-30 pointer-events-none'>
                </div>
                
                {/* Background Image */}
                <img
                    src={slides[currentIndex].image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                    style={{ filter: 'brightness(0.6)' }}
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 flex items-end justify-between p-8">
                    {/* Left Text Content */}
                    <div className="text-white z-10 max-w-xl">
                        <div className="text-sm mb-3 opacity-90">{slides[currentIndex].date}</div>
                        <h2 className="text-4xl font-bold leading-tight mb-6">
                            {slides[currentIndex].title}
                        </h2>
                    </div>

                    <div className="flex items-center gap-20 z-10 mb-10">

                        <button
                            onClick={prevSlide}
                            className=" z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                        >
                            <ChevronLeft className="w-6 h-6 text-gray-800" />
                        </button>


                        {slides[currentIndex].cards.map((card, idx) => (
                            <div
                                key={idx}
                                className="transition-all duration-300 hover:scale-105 hover:z-50"
                                style={{
                                    marginLeft: idx > 0 ? '-60px' : '0',
                                    zIndex: slides[currentIndex].cards.length - idx
                                }}
                            >
                                <div className="w-64 h-64 border-5 border-white overflow-hidden shadow-2xl bg-white relative">
                                    <img
                                        src={card.image}
                                        alt=""
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                                    />
                                    <div className='p-4 absolute bottom-0 left-0 right-0 bg-opacity-90 group-hover:bg-opacity-100 transition-all blur-xl bg-black'>

                                    </div>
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
                            className="z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                        >
                            <ChevronRight className="w-6 h-6 text-gray-800" />
                        </button>

                    </div>
                </div>



                {/* Dots Indicator */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentIndex(idx)}
                            className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex
                                    ? 'bg-white w-8'
                                    : 'bg-white/50 hover:bg-white/75'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}