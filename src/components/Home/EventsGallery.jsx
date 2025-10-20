import React from 'react';
import { ChevronRight } from 'lucide-react';
import AccordionSections from './AccordionSections';
import { useLang } from '../../context/LangContext'; // ✅ import translation context

export default function EventsGallery() {
  const { t } = useLang(); // ✅ translation hook

  return (
    <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 py-12 px-4 w-full flex flex-col justify-center items-center">
      <div className="mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <p className="text-blue-200 text-sm uppercase tracking-wider mb-3">
            {t('albums')}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('eventsGalleryTitle')}
          </h1>
          <p className="text-blue-100 max-w-3xl mx-auto leading-relaxed">
            {t('eventsGalleryDescription')}
          </p>
        </div>

        {/* Accordion Sections */}
        <AccordionSections />

        {/* Decorative Element */}
        <div className="fixed bottom-8 right-8">
          <div className="bg-white rounded-full p-4 shadow-lg">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-white to-green-500 rounded-full flex items-center justify-center">
              <span className="text-2xl" role="img" aria-label={t('indianFlag')}>
                🇮🇳
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
