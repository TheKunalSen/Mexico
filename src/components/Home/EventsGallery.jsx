import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import AccordionSections from './AccordionSections';


export default function EventsGallery() {

  i18n.use(initReactI18next).init({
    resources: {
      en: {
        translation: {
          albums: 'Albums',
          eventsGallery: 'Events Gallery',
          eventsGalleryDesc: 'Browse through our photo albums and video gallery to relive key events, cultural celebrations, official ceremonies, and other activities organized by the Embassy, showcasing our vibrant engagement with the community.'
        }
      },
      es: {
        translation: {
          albums: 'Álbumes',
          eventsGallery: 'Galería de Eventos',
          eventsGalleryDesc: 'Explore nuestros álbumes de fotos y galería de videos para revivir eventos importantes, celebraciones culturales, ceremonias oficiales y otras actividades organizadas por la Embajada, que muestran nuestro compromiso vibrante con la comunidad.'
        }
      },
      hi: {
        translation: {
          albums: 'एल्बम',
          eventsGallery: 'कार्यक्रम गैलरी',
          eventsGalleryDesc: 'हमारे फोटो एल्बम और वीडियो गैलरी को ब्राउज़ करें ताकि आप दूतावास द्वारा आयोजित प्रमुख कार्यक्रमों, सांस्कृतिक उत्सवों, आधिकारिक समारोहों और अन्य गतिविधियों को फिर से देख सकें, जो समुदाय के साथ हमारे जीवंत जुड़ाव को प्रदर्शित करते हैं।'
        }
      },
      fr: {
        translation: {
          albums: 'Albums',
          eventsGallery: 'Galerie d\'événements',
          eventsGalleryDesc: 'Parcourez nos albums photo et notre galerie vidéo pour revivre les événements clés, les célébrations culturelles, les cérémonies officielles et d\'autres activités organisées par l\'ambassade, illustrant notre engagement dynamique auprès de la communauté.'
        }
      }
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });




  return (
    <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 py-12 px-4 w-full flex flex-col justify-center items-center">
      <div className="mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <p className="text-blue-200 text-sm uppercase tracking-wider mb-3">
            Albums
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Events Gallery
          </h1>
          <p className="text-blue-100 max-w-3xl mx-auto leading-relaxed">
            "Browse through our photo albums and video gallery to relive key events,
            cultural celebrations, official ceremonies, and other activities organized
            by the Embassy, showcasing our vibrant engagement with the community."
          </p>
        </div>

        {/* Accordion Sections */}
        <AccordionSections />

        {/* Decorative Element */}
        <div className="fixed bottom-8 right-8">
          <div className="bg-white rounded-full p-4 shadow-lg">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 via-white to-green-500 rounded-full flex items-center justify-center">
              <span className="text-2xl">🇮🇳</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}