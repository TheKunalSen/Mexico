
import React, { useState, useEffect, createContext, useContext } from 'react';

const LangContext = createContext();

const translations = {
  en: { skipMain: 'Skip to main content', screenReader: 'Screen Reader Access', textSize: 'Text Size', embassyHindi: 'भारत का दूतावास, मेक्सिको सिटी', embassyEng: 'Embassy of India Mexico City', highComm: 'High Commission of India to Belize', home: 'Home', embassy: 'Embassy', bilateral: 'Bilateral Relations', indianAssoc: 'Indian Association of Mexico', visaPass: 'Visa, Passport & Consular', commercial: 'Commercial', culture: 'Culture', media: 'Media Centre', tenders: 'Tenders', indmex: 'IndMex', imrc: 'IMRC', itec: 'ITEC/Education', contact: 'Contact Us', work: 'Work with Us', search: 'Ask anything about India-Mexico services...', searchMobile: 'Search...', menu: 'Menu', accessibility: 'Accessibility', fontSize: 'Font Size', theme: 'Theme' },
  es: { skipMain: 'Saltar al contenido principal', screenReader: 'Acceso para lectores de pantalla', textSize: 'Tamaño del texto', embassyHindi: 'भारत का दूतावास, मेक्सिको सिटी', embassyEng: 'Embajada de India Ciudad de México', highComm: 'Alta Comisión de India en Belice', home: 'Inicio', embassy: 'Embajada', bilateral: 'Relaciones Bilaterales', indianAssoc: 'Asociación India de México', visaPass: 'Visa, Pasaporte y Consular', commercial: 'Comercial', culture: 'Cultura', media: 'Centro de Medios', tenders: 'Licitaciones', indmex: 'IndMex', imrc: 'IMRC', itec: 'ITEC/Educación', contact: 'Contáctenos', work: 'Trabaja con nosotros', search: 'Pregunte cualquier cosa sobre los servicios India-México...', searchMobile: 'Buscar...', menu: 'Menú', accessibility: 'Accesibilidad', fontSize: 'Tamaño de fuente', theme: 'Tema' }
};

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState('en');
  const t = (key) => translations[lang][key] || key;
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);