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

    i18n.use(initReactI18next).init({
        resources: {
            en: {
                translation: {
                    // Carousel Section
                    carouselDate1: "27th April, 2025",
                    carouselDate2: "28th April, 2025",
                    carouselDate3: "15th May, 2025",

                    carouselTitle1:
                        "Attended inauguration of new offices of MSN Laboratories in Mexico City",
                    carouselTitle2:
                        "Hon'ble PM Narendra Modi appreciating the first-ever piñata from Mexico showcased",
                    carouselTitle3: "Cultural Exchange Program at the National Museum",

                    carouselCaption1:
                        "Embassy Officials in a Meeting with Ms. Sadia Salam and Ms. Joli Divon Saraf....",
                    carouselCaption2:
                        "Special ceremony highlighting cultural exchange between nations...",
                    carouselCaption3:
                        "Dignitaries attending the cultural exhibition opening ceremony...",
                },
            },

            es: {
                translation: {
                    carouselDate1: "27 de abril de 2025",
                    carouselDate2: "28 de abril de 2025",
                    carouselDate3: "15 de mayo de 2025",

                    carouselTitle1:
                        "Asistió a la inauguración de las nuevas oficinas de MSN Laboratories en Ciudad de México",
                    carouselTitle2:
                        "El Honorable Primer Ministro Narendra Modi aprecia la primera piñata de México presentada",
                    carouselTitle3: "Programa de Intercambio Cultural en el Museo Nacional",

                    carouselCaption1:
                        "Funcionarios de la embajada en una reunión con la Sra. Sadia Salam y la Sra. Joli Divon Saraf....",
                    carouselCaption2:
                        "Ceremonia especial que resalta el intercambio cultural entre naciones...",
                    carouselCaption3:
                        "Dignatarios que asisten a la inauguración de la exposición cultural...",
                },
            },

            hi: {
                translation: {
                    carouselDate1: "27 अप्रैल, 2025",
                    carouselDate2: "28 अप्रैल, 2025",
                    carouselDate3: "15 मई, 2025",

                    carouselTitle1:
                        "मैक्सिको सिटी में एमएसएन लेबोरेट्रीज के नए कार्यालयों के उद्घाटन में भाग लिया",
                    carouselTitle2:
                        "माननीय प्रधानमंत्री नरेंद्र मोदी ने मैक्सिको से आई पहली पिनाटा की सराहना की",
                    carouselTitle3: "राष्ट्रीय संग्रहालय में सांस्कृतिक आदान-प्रदान कार्यक्रम",

                    carouselCaption1:
                        "दूतावास के अधिकारी सुश्री सादिया सलाम और सुश्री जोली डिवोन सराफ से मुलाकात में....",
                    carouselCaption2:
                        "राष्ट्रों के बीच सांस्कृतिक आदान-प्रदान को उजागर करने वाला विशेष समारोह...",
                    carouselCaption3:
                        "गणमान्य व्यक्ति सांस्कृतिक प्रदर्शनी के उद्घाटन समारोह में शामिल हुए...",
                },
            },

            fr: {
                translation: {
                    carouselDate1: "27 avril 2025",
                    carouselDate2: "28 avril 2025",
                    carouselDate3: "15 mai 2025",

                    carouselTitle1:
                        "A assisté à l'inauguration des nouveaux bureaux de MSN Laboratories à Mexico",
                    carouselTitle2:
                        "Le Premier ministre Narendra Modi apprécie la première piñata du Mexique présentée",
                    carouselTitle3: "Programme d'échange culturel au Musée national",

                    carouselCaption1:
                        "Les responsables de l'ambassade en réunion avec Mme Sadia Salam et Mme Joli Divon Saraf....",
                    carouselCaption2:
                        "Cérémonie spéciale mettant en valeur les échanges culturels entre nations...",
                    carouselCaption3:
                        "Dignitaires assistant à la cérémonie d'ouverture de l'exposition culturelle...",
                },
            },
        },
        lng: "en",
        fallbackLng: "en",
        interpolation: { escapeValue: false },
    });


    return (
        <div className="w-full mx-auto relative">
            <div className="relative h-[600px] overflow-hidden bg-gray-900">
                <div className='absolute z-[5] h-[40%] w-full bg-[#000] bottom-0 blur-3xl opacity-30 pointer-events-none'></div>

                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src={slides[currentIndex].image}
                        alt=""
                        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ${isTransitioning ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
                            }`}
                        style={{ filter: 'brightness(0.6)', minHeight: '100%', minWidth: '100%' }}
                    />
                </div>

                <div className="absolute inset-0 flex items-end justify-between p-8">
                    {/* Left Text Content */}
                    <div className={`text-white z-10 max-w-xl transition-all duration-700 ${isTransitioning ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
                        }`}>
                        <div className="text-sm mb-3 opacity-90">{slides[currentIndex].date}</div>
                        <h2 className="text-4xl font-bold leading-tight mb-6">
                            {slides[currentIndex].title}
                        </h2>
                    </div>

                    <div className="flex items-center gap-5 z-10 mb-10">
                        <button
                            onClick={prevSlide}
                            disabled={isTransitioning}
                            className="z-20 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-6 h-6 text-gray-800" />
                        </button>

                        {visibleCards.map((card, idx) => (
                            <div
                                key={currentIndex + idx + 1}
                                className={`transition-all duration-700 hover:scale-105 group cursor-pointer ${isTransitioning && idx === 0
                                        ? 'scale-x-[4.5] scale-y-[2.35] translate-x-[-500px] translate-y-[-100px] opacity-0'
                                        : 'scale-100 translate-x-0 translate-y-0 opacity-100'
                                    }`}
                                style={{
                                    zIndex: 2 - idx,
                                    transformOrigin: 'center center'
                                }}
                                onClick={() => idx === 0 && !isTransitioning && nextSlide()}
                            >
                                <div className={`w-64 h-64 overflow-hidden shadow-2xl bg-white relative transition-all duration-700 ${isTransitioning && idx === 0 ? 'border-0' : 'border-4 border-white'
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
                            className={`h-2 rounded-full transition-all ${idx === currentIndex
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