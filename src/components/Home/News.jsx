import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useLang } from '../../context/LangContext'; // adjust import as needed

export default function News() {
  const { t } = useLang();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const spotlightItems = [
    t('notification'),
    t('fakeVisaWarning'),
    t('fraudCalls'),
    t('advisoryMexicoBelize'),
    t('travelDocsAdvisory'),
    t('migrationLaws'),
    t('fakeRecruitmentAdvisory')
  ];

  const slides = spotlightItems.map(title => ({
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    title: title
  }));

  const importantLinks = [
    t('registrationNRI'),
    t('feedback'),
    t('rti'),
    t('pressReleases'),
    t('holidays'),
    t('tenders'),
    t('eventsGallery'),
    t('publications')
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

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
            {t('spotlightAnnouncement')}
          </p>
          <h1 
            id="news-events-heading"
            className="text-4xl md:text-5xl font-bold" 
            style={{ color: 'var(--mainheadingtext)' }}
          >
            {t('newsEvents')}
          </h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Spotlight */}
          <article className="lg:col-span-2" aria-labelledby="spotlight-heading">
            <div className="rounded-lg shadow-lg overflow-hidden" style={{ backgroundColor: 'var(--news-card-bg)' }}>
              {/* Header */}
              <div className="text-white px-6 py-4" style={{ backgroundColor: 'var(--news-spotlight-header)' }}>
                <h2 id="spotlight-heading" className="text-xl font-semibold text-center">
                  {t('spotlight')}
                </h2>
              </div>

              {/* Image Slider */}
              <div 
                className="relative" 
                role="region" 
                aria-label={t('spotlightCarousel')}
                aria-live="polite"
              >
                <div className="relative h-76 overflow-hidden">
                  <img
                    src={slides[currentSlide].image}
                    alt={`${t('spotlightItem')} ${currentSlide + 1}: ${slides[currentSlide].title}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay bar */}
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
                      aria-label={`${t('viewMoreAbout')} ${slides[currentSlide].title}`}
                    >
                      {t('viewMore')}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Navigation Arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 transition"
                    aria-label={t('prevSpotlight')}
                  >
                    <ChevronLeft className="w-6 h-6 text-white" aria-hidden="true" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 transition"
                    aria-label={t('nextSpotlight')}
                  >
                    <ChevronRight className="w-6 h-6 text-white" aria-hidden="true" />
                  </button>
                </div>

                <div className="sr-only" aria-live="polite" aria-atomic="true">
                  {t('slide')} {currentSlide + 1} {t('of')} {slides.length}
                </div>
              </div>

              {/* Spotlight Items List */}
              <div className="p-6">
                <ul className="space-y-4" role="list" aria-label={t('allSpotlightItems')}>
                  {spotlightItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 cursor-pointer transition" style={{ color: 'var(--news-spotlight-text)' }}>
                      <span className="mt-1" style={{ color: 'var(--news-bullet)' }} aria-hidden="true">•</span>
                      <a href="#" className="text-sm leading-relaxed hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" aria-label={`${t('readMoreAbout')} ${item}`}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6" aria-label={t('additionalResources')}>
            {/* Important Links */}
            <nav aria-labelledby="important-links-heading">
              <div className="rounded-lg shadow-lg overflow-hidden" style={{ backgroundColor: 'var(--news-card-bg)' }}>
                <div className="text-white px-6 py-4" style={{ backgroundColor: 'var(--news-important-header)' }}>
                  <h2 id="important-links-heading" className="text-lg font-semibold">
                    {t('importantLinks')}
                  </h2>
                </div>
                <div className="p-4">
                  <ul className="space-y-3" role="list">
                    {importantLinks.map((link, index) => (
                      <li key={index}>
                        <a href="#" className="text-sm flex items-start gap-2 transition hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" style={{ color: 'var(--news-spotlight-text)' }} aria-label={`${t('navigateTo')} ${link}`}>
                          <span className="mt-1" style={{ color: 'var(--news-bullet)' }} aria-hidden="true">•</span>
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
                    {t('newsletterSocialMedia')}
                  </h2>
                </div>
                <div className="p-4">
                  <ul className="space-y-3" role="list">
                    <li>
                      <a href="#" className="text-sm flex items-center justify-between transition group hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" style={{ color: 'var(--news-spotlight-text)' }} aria-label={t('subscribeNewsletter')}>
                        <div className="flex items-center gap-2">
                          <span style={{ color: 'var(--news-bullet)' }} aria-hidden="true">•</span>
                          <span>{t('newsletter')}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-sm flex items-center justify-between transition group hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" style={{ color: 'var(--news-spotlight-text)' }} aria-label={t('visitFacebook')}>
                        <div className="flex items-center gap-2">
                          <span style={{ color: 'var(--news-bullet)' }} aria-hidden="true">•</span>
                          <span>{t('facebook')}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-sm flex items-center justify-between transition group hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" style={{ color: 'var(--news-spotlight-text)' }} aria-label={t('followTwitter')}>
                        <div className="flex items-center gap-2">
                          <span style={{ color: 'var(--news-bullet)' }} aria-hidden="true">•</span>
                          <span>{t('twitter')}</span>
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
                  {t('emergencyContact')}
                </h2>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl" role="img" aria-label="Phone icon">📞</span>
                  <a href="tel:5548477539" className="text-2xl font-bold hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded" style={{ color: 'var(--news-emergency-phone)' }} aria-label={t('callEmergency')}>
                    554-847-7539
                  </a>
                </div>
                <p className="text-sm" style={{ color: 'var(--news-spotlight-text)' }}>
                  {t('emergencyNote')}
                </p>
                <p className="text-xs" style={{ color: 'var(--greytext)' }}>
                  {t('notForGeneralQueries')}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
