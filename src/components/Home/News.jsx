import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function News() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    // Set dark mode by default on component mount
    document.documentElement.classList.add('dark');
  }, []);

  const spotlightItems = [
    "Notification",
    "Caution: Fake/ fraudulent Indian e-Visa websites",
    "Fraudulent calls received by Indian nationals in México",
    "Advisory to Indian Nationals in Mexico and Belize",
    "Important advisory for Indian citizens traveling to Mexico without proper documentation 25 May 2025",
    "Migration laws of Mexico",
    "Advisory on overcharging by agents for overseas recruitment, offering fake overseas jobs and illegal recruitment"
  ];

  const slides = spotlightItems.map(title => ({
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    title: title
  }));

  const importantLinks = [
    "Registration of NRIs/PIOs/OCIs",
    "Feedback",
    "Right to Information",
    "Press Releases",
    "List of Holidays",
    "Tenders",
    "Events & Photo Gallery",
    "Publications"
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section 
      className="min-h-screen py-12 px-4" 
      style={{ backgroundColor: 'var(--news-bg)' }}
      aria-labelledby="news-events-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <p className="text-lg font-medium mb-2" style={{ color: 'var(--secondaryheadingtext)' }}>
            Spotlight & Announcement
          </p>
          <h1 
            id="news-events-heading"
            className="text-4xl md:text-5xl font-bold" 
            style={{ color: 'var(--mainheadingtext)' }}
          >
            News and Events
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Spotlight */}
          <article className="lg:col-span-2" aria-labelledby="spotlight-heading">
            <div className="rounded-lg shadow-lg overflow-hidden" style={{ backgroundColor: 'var(--news-card-bg)' }}>
              {/* Header */}
              <div className="text-white px-6 py-4" style={{ backgroundColor: 'var(--news-spotlight-header)' }}>
                <h2 id="spotlight-heading" className="text-xl font-semibold text-center">
                  Spotlight
                </h2>
              </div>

              {/* Image Slider */}
              <div 
                className="relative" 
                role="region" 
                aria-label="Spotlight carousel"
                aria-live="polite"
              >
                <div className="relative h-76 overflow-hidden">
                  <img
                    src={slides[currentSlide].image}
                    alt={`Spotlight item ${currentSlide + 1}: ${slides[currentSlide].title}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay bar at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-6 py-4" style={{ backgroundColor: 'var(--news-overlay-bg)' }}>
                    <h3 className="text-white text-lg font-medium flex-1">
                      {slides[currentSlide].title}
                    </h3>
                    <a 
                      href="#"
                      className="text-white px-6 py-2 rounded flex items-center gap-2 transition ml-4" 
                      style={{ backgroundColor: 'var(--news-button-bg)' }} 
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--news-button-hover)'} 
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--news-button-bg)'}
                      aria-label={`View more about ${slides[currentSlide].title}`}
                    >
                      View More
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Navigation Arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 transition"
                    aria-label="Previous spotlight item"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" aria-hidden="true" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 transition"
                    aria-label="Next spotlight item"
                  >
                    <ChevronRight className="w-6 h-6 text-white" aria-hidden="true" />
                  </button>
                </div>
                
                {/* Carousel position indicator */}
                <div className="sr-only" aria-live="polite" aria-atomic="true">
                  Slide {currentSlide + 1} of {slides.length}
                </div>
              </div>

              {/* Spotlight Items List */}
              <div className="p-6">
                <ul className="space-y-4" role="list" aria-label="All spotlight items">
                  {spotlightItems.map((item, index) => (
                    <li 
                      key={index} 
                      className="flex items-start gap-3 cursor-pointer transition" 
                      style={{ color: 'var(--news-spotlight-text)' }}
                    >
                      <span className="mt-1" style={{ color: 'var(--news-bullet)' }} aria-hidden="true">
                        •
                      </span>
                      <a 
                        href="#" 
                        className="text-sm leading-relaxed hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded"
                        aria-label={`Read more about ${item}`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6" aria-label="Additional resources and contacts">
            {/* Important Links */}
            <nav aria-labelledby="important-links-heading">
              <div className="rounded-lg shadow-lg overflow-hidden" style={{ backgroundColor: 'var(--news-card-bg)' }}>
                <div className="text-white px-6 py-4" style={{ backgroundColor: 'var(--news-important-header)' }}>
                  <h2 id="important-links-heading" className="text-lg font-semibold">
                    Important Links
                  </h2>
                </div>
                <div className="p-4">
                  <ul className="space-y-3" role="list">
                    {importantLinks.map((link, index) => (
                      <li key={index}>
                        <a 
                          href="#" 
                          className="text-sm flex items-start gap-2 transition hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" 
                          style={{ color: 'var(--news-spotlight-text)' }}
                          aria-label={`Navigate to ${link}`}
                        >
                          <span className="mt-1" style={{ color: 'var(--news-bullet)' }} aria-hidden="true">
                            •
                          </span>
                          <span>{link}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </nav>

            {/* Newsletter and Social Media */}
            <nav aria-labelledby="social-media-heading">
              <div className="rounded-lg shadow-lg overflow-hidden" style={{ backgroundColor: 'var(--news-card-bg)' }}>
                <div className="text-white px-6 py-4" style={{ backgroundColor: 'var(--news-newsletter-header)' }}>
                  <h2 id="social-media-heading" className="text-lg font-semibold">
                    Newsletter and Social Media
                  </h2>
                </div>
                <div className="p-4">
                  <ul className="space-y-3" role="list">
                    <li>
                      <a 
                        href="#" 
                        className="text-sm flex items-center justify-between transition group hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" 
                        style={{ color: 'var(--news-spotlight-text)' }}
                        aria-label="Subscribe to newsletter"
                      >
                        <div className="flex items-center gap-2">
                          <span style={{ color: 'var(--news-bullet)' }} aria-hidden="true">•</span>
                          <span>Newsletter</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a 
                        href="#" 
                        className="text-sm flex items-center justify-between transition group hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" 
                        style={{ color: 'var(--news-spotlight-text)' }}
                        aria-label="Visit our Facebook page"
                      >
                        <div className="flex items-center gap-2">
                          <span style={{ color: 'var(--news-bullet)' }} aria-hidden="true">•</span>
                          <span>Facebook</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a 
                        href="#" 
                        className="text-sm flex items-center justify-between transition group hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" 
                        style={{ color: 'var(--news-spotlight-text)' }}
                        aria-label="Follow us on Twitter"
                      >
                        <div className="flex items-center gap-2">
                          <span style={{ color: 'var(--news-bullet)' }} aria-hidden="true">•</span>
                          <span>Twitter</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>

            {/* Emergency Contact */}
            <div className="rounded-lg shadow-lg overflow-hidden" style={{ backgroundColor: 'var(--news-card-bg)' }} role="region" aria-labelledby="emergency-contact-heading">
              <div className="text-white px-6 py-4" style={{ backgroundColor: 'var(--news-emergency-header)' }}>
                <h2 id="emergency-contact-heading" className="text-lg font-semibold">
                  EMERGENCY CONTACT
                </h2>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl" role="img" aria-label="Phone icon">📞</span>
                  <a 
                    href="tel:5548477539"
                    className="text-2xl font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" 
                    style={{ color: 'var(--news-emergency-phone)' }}
                    aria-label="Call emergency contact at 554-847-7539"
                  >
                    554-847-7539
                  </a>
                </div>
                <p className="text-sm" style={{ color: 'var(--news-spotlight-text)' }}>
                  Only for Indian nationals in distress
                </p>
                <p className="text-xs" style={{ color: 'var(--greytext)' }}>
                  (NOT for general consular queries)
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}