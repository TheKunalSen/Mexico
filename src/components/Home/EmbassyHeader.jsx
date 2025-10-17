import React, { useState, useEffect } from 'react';
import { Search, Send, Plus, Minus, Menu, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { skipMain: 'Skip to main content', screenReader: 'Screen Reader Access', textSize: 'Text Size', embassyHindi: 'भारत का दूतावास, मेक्सिको सिटी', embassyEng: 'Embassy of India Mexico City', highComm: 'High Commission of India to Belize', home: 'Home', embassy: 'Embassy', bilateral: 'Bilateral Relations', indianAssoc: 'Indian Association of Mexico', visaPass: 'Visa, Passport & Consular', commercial: 'Commercial', culture: 'Culture', media: 'Media Centre', tenders: 'Tenders', indmex: 'IndMex', imrc: 'IMRC', itec: 'ITEC/Education', contact: 'Contact Us', work: 'Work with Us', search: 'Ask anything about India-Mexico services...', searchMobile: 'Search...', menu: 'Menu', accessibility: 'Accessibility', fontSize: 'Font Size', theme: 'Theme' }},
    es: { translation: { skipMain: 'Saltar al contenido principal', screenReader: 'Acceso para lectores de pantalla', textSize: 'Tamaño del texto', embassyHindi: 'भारत का दूतावास, मेक्सिको सिटी', embassyEng: 'Embajada de India Ciudad de México', highComm: 'Alta Comisión de India en Belice', home: 'Inicio', embassy: 'Embajada', bilateral: 'Relaciones Bilaterales', indianAssoc: 'Asociación India de México', visaPass: 'Visa, Pasaporte y Consular', commercial: 'Comercial', culture: 'Cultura', media: 'Centro de Medios', tenders: 'Licitaciones', indmex: 'IndMex', imrc: 'IMRC', itec: 'ITEC/Educación', contact: 'Contáctenos', work: 'Trabaja con nosotros', search: 'Pregunte cualquier cosa sobre los servicios India-México...', searchMobile: 'Buscar...', menu: 'Menú', accessibility: 'Accesibilidad', fontSize: 'Tamaño de fuente', theme: 'Tema' }},
    hi: { translation: { skipMain: 'मुख्य सामग्री पर जाएं', screenReader: 'स्क्रीन रीडर एक्सेस', textSize: 'पाठ का आकार', embassyHindi: 'भारत का दूतावास, मेक्सिको सिटी', embassyEng: 'भारतीय दूतावास मेक्सिको सिटी', highComm: 'बेलीज में भारत का उच्चायोग', home: 'होम', embassy: 'दूतावास', bilateral: 'द्विपक्षीय संबंध', indianAssoc: 'मेक्सिको की भारतीय संस्था', visaPass: 'वीजा, पासपोर्ट और कांसुलर', commercial: 'वाणिज्यिक', culture: 'संस्कृति', media: 'मीडिया केंद्र', tenders: 'निविदाएं', indmex: 'इंडमेक्स', imrc: 'आईएमआरसी', itec: 'आईटीईसी/शिक्षा', contact: 'संपर्क करें', work: 'हमारे साथ काम करें', search: 'भारत-मेक्सिको सेवाओं के बारे में कुछ भी पूछें...', searchMobile: 'खोजें...', menu: 'मेनू', accessibility: 'सुलभता', fontSize: 'फ़ॉन्ट आकार', theme: 'थीम' }},
    fr: { translation: { skipMain: 'Aller au contenu principal', screenReader: 'Accès lecteur d\'écran', textSize: 'Taille du texte', embassyHindi: 'भारत का दूतावास, मेक्सिको सिटी', embassyEng: 'Ambassade d\'Inde Mexico', highComm: 'Haut-commissariat de l\'Inde au Belize', home: 'Accueil', embassy: 'Ambassade', bilateral: 'Relations bilatérales', indianAssoc: 'Association indienne du Mexique', visaPass: 'Visa, Passeport et Consulaire', commercial: 'Commercial', culture: 'Culture', media: 'Centre des médias', tenders: 'Appels d\'offres', indmex: 'IndMex', imrc: 'IMRC', itec: 'ITEC/Éducation', contact: 'Nous contacter', work: 'Travailler avec nous', search: 'Demandez n\'importe quoi sur les services Inde-Mexique...', searchMobile: 'Rechercher...', menu: 'Menu', accessibility: 'Accessibilité', fontSize: 'Taille de police', theme: 'Thème' }}
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default function EmbassyHeader() {
  const { t, i18n } = useTranslation();
  const [searchText, setSearchText] = useState('');
  const [fontSize, setFontSize] = useState(16);
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => { document.documentElement.style.fontSize = `${fontSize}px`; }, [fontSize]);
  useEffect(() => { document.body.style.overflow = menuOpen ? 'hidden' : 'unset'; }, [menuOpen]);

  const changeLang = (lng) => { i18n.changeLanguage(lng); setLangOpen(false); };

  return (
    <div className="w-full">
      <div className="bg-[#002B5B] text-white px-4 md:px-6 py-2 flex items-center justify-between" style={{fontSize: '0.75rem'}}>
        <div className="flex items-center gap-2 md:gap-6">
          <span className="hidden sm:inline">26 Sept 2025 | Fri</span>
          <div className="flex items-center gap-2">
            <span className="w-4 h-3 md:w-5 md:h-3.5 bg-gradient-to-b from-orange-500 via-white to-green-600"></span>
            <span className="hidden sm:inline">PM</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline">05:06:21</span>
            <span className="w-4 h-3 md:w-5 md:h-3.5 bg-gradient-to-r from-green-600 via-white to-red-600"></span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <a href="#main" className="hover:underline hidden md:inline">{t('skipMain')}</a>
          <span className="text-gray-400 hidden md:inline">|</span>
          <a href="#" className="hover:underline hidden lg:inline">{t('screenReader')}</a>
          <span className="text-gray-400 hidden lg:inline">|</span>
          <div className="flex items-center gap-1 md:gap-2">
            <span className="hidden md:inline">{t('textSize')}</span>
            <Minus size={14} className="cursor-pointer hover:text-gray-300" onClick={() => setFontSize(Math.max(12, fontSize - 2))} />
            <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="hover:text-gray-300 hidden sm:inline">A</button>
            <button onClick={() => setFontSize(Math.min(20, fontSize + 2))} className="hover:text-gray-300 hidden sm:inline" style={{fontSize: '1.125rem'}}>A</button>
            <Plus size={14} className="cursor-pointer hover:text-gray-300" onClick={() => setFontSize(Math.min(20, fontSize + 2))} />
          </div>
          <span className="text-gray-400 hidden md:inline">|</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setIsDark(false)} className={`w-3 h-3 md:w-4 md:h-4 ${!isDark ? 'bg-white' : 'bg-gray-600'}`}></button>
            <button onClick={() => setIsDark(true)} className={`w-3 h-3 md:w-4 md:h-4 ${isDark ? 'bg-gray-800' : 'bg-white border border-gray-400'}`}></button>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm">
        <div className="px-4 md:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/120px-Emblem_of_India.svg.png" alt="Indian Emblem" className="h-12 w-12 md:h-20 md:w-20" />
              <div>
                <div className="text-[#002B5B] text-sm md:text-lg font-semibold mb-0.5 md:mb-1">{t('embassyHindi')}</div>
                <div className="text-[#002B5B] text-xs md:text-base font-medium">{t('embassyEng')}</div>
                <div className="text-[#002B5B] text-xs md:text-sm font-medium mt-0.5 hidden sm:block">{t('highComm')}</div>
              </div>
            </div>

            <button onClick={() => setMenuOpen(true)} className="lg:hidden text-[#002B5B] p-2"><Menu size={28} /></button>

            <div className="hidden lg:flex flex-1 flex-col items-end gap-3">
              <nav>
                <ul className="flex flex-wrap items-center gap-6 text-sm justify-end">
                  <li className="text-blue-600 font-medium cursor-pointer hover:text-blue-700">{t('home')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">{t('embassy')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">{t('bilateral')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">{t('indianAssoc')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">{t('visaPass')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">{t('commercial')}</li>
                </ul>
              </nav>
              <nav>
                <ul className="flex flex-wrap items-center gap-6 text-sm justify-end">
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">{t('culture')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">{t('media')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">{t('tenders')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">{t('indmex')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">{t('imrc')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer">{t('itec')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">{t('contact')}</li>
                  <li className="text-gray-700 hover:text-blue-600 cursor-pointer whitespace-nowrap">{t('work')}</li>
                </ul>
              </nav>
              <div className="flex items-center gap-3 mt-1">
                <div className="relative">
                  <button onClick={() => setLangOpen(!langOpen)} className="bg-black text-white px-3 py-1.5 text-xs font-bold flex items-center gap-1 hover:bg-gray-800">
                    <Globe size={14} />
                    {i18n.language.toUpperCase()}
                  </button>
                  {langOpen && (
                    <div className="absolute top-full mt-1 bg-white border border-gray-300 shadow-lg rounded z-50 w-32">
                      <button onClick={() => changeLang('en')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">English</button>
                      <button onClick={() => changeLang('es')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Español</button>
                      <button onClick={() => changeLang('hi')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">हिन्दी</button>
                      <button onClick={() => changeLang('fr')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Français</button>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Search size={20} className="text-gray-600" />
                  <div className="relative">
                    <input type="text" placeholder={t('search')} value={searchText} onChange={(e) => setSearchText(e.target.value)} className="w-96 pl-4 pr-12 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#002B5B]" />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#002B5B] text-white p-1.5 rounded"><Send size={16} /></button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:hidden mt-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
              <input type="text" placeholder={t('searchMobile')} value={searchText} onChange={(e) => setSearchText(e.target.value)} className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#002B5B]" />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#002B5B] text-white p-1.5 rounded"><Send size={16} /></button>
            </div>
          </div>
        </div>
      </div>

      {menuOpen && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setMenuOpen(false)}></div>
          <div className="fixed top-0 right-0 h-full w-80 bg-[#002B5B] shadow-2xl z-50 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="text-white text-xl font-semibold">{t('menu')}</div>
                <button onClick={() => setMenuOpen(false)} className="text-white hover:text-gray-300"><X size={28} /></button>
              </div>
              
              <nav className="space-y-1">
                <a href="#" className="block text-white bg-blue-600 px-4 py-3 rounded font-medium hover:bg-blue-700">{t('home')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('embassy')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('bilateral')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('indianAssoc')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('visaPass')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('commercial')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('culture')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('media')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('tenders')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('indmex')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('imrc')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('itec')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('contact')}</a>
                <a href="#" className="block text-white px-4 py-3 rounded hover:bg-[#003d7a]">{t('work')}</a>
              </nav>

              <div className="mt-8 pt-8 border-t border-white/20">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-white text-sm font-semibold mb-3">{t('accessibility')}</div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm">{t('fontSize')}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-sm">A</button>
                      <button onClick={() => setFontSize(Math.min(20, fontSize + 2))} className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded">A</button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white text-sm">{t('theme')}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setIsDark(false)} className={`w-8 h-8 rounded ${!isDark ? 'bg-white' : 'bg-gray-600'}`}></button>
                      <button onClick={() => setIsDark(true)} className={`w-8 h-8 rounded ${isDark ? 'bg-gray-800' : 'bg-white/20 border-2 border-white'}`}></button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm">Language</span>
                    <select onChange={(e) => changeLang(e.target.value)} value={i18n.language} className="bg-white/20 text-white px-3 py-1.5 rounded text-sm border border-white/30">
                      <option value="en" className="bg-[#002B5B]">English</option>
                      <option value="es" className="bg-[#002B5B]">Español</option>
                      <option value="hi" className="bg-[#002B5B]">हिन्दी</option>
                      <option value="fr" className="bg-[#002B5B]">Français</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}