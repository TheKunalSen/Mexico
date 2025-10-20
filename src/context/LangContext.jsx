
import React, { useState, useEffect, createContext, useContext } from 'react';

const LangContext = createContext();

const translations = {
    en: {
        skipMain: 'Skip to main content',
        screenReader: 'Screen Reader Access',
        textSize: 'Text Size',
        embassyHindi: 'भारत का दूतावास, मेक्सिको सिटी',
        embassyEng: 'Embassy of India Mexico City',
        highComm: 'High Commission of India to Belize',
        home: 'Home',
        embassy: 'Embassy',
        bilateral: 'Bilateral Relations',
        indianAssoc: 'Indian Association of Mexico',
        visaPass: 'Visa, Passport & Consular',
        commercial: 'Commercial',
        culture: 'Culture',
        media: 'Media Centre',
        tenders: 'Tenders',
        indmex: 'IndMex',
        imrc: 'IMRC',
        itec: 'ITEC/Education',
        contact: 'Contact Us',
        work: 'Work with Us',
        search: 'Ask anything about India-Mexico services...',
        searchMobile: 'Search...',
        menu: 'Menu',
        accessibility: 'Accessibility',
        fontSize: 'Font Size',
        theme: 'Theme',
        viewMore: 'View More',
        callToAction: 'Call to action',
        expandSection: 'Expand section',
        collapseSection: 'Collapse section',
        // Accordion specific translations
        autonomousUniversity: 'Autonomous University of Guerrero',
        productiveMeeting: 'Productive meeting with representatives of Autonomous University of Guerrero at the Embassy',
        itecDay: 'ITEC Day 2025',
        studyTour: 'Study Tour at Mexico',
        viksitBharat: 'Viksit Bharat Run 2025',
        ambassadorAlt: 'Dr. Pankaj Sharma',
        ambassadorName: 'Dr. Pankaj Sharma',
        ambassadorOfIndia: 'Ambassador of India to Mexico',
        highCommissioner: 'High Commissioner of India to Belize',
        ambassadorProfile: 'Ambassador Profile',
        ambassadorTitle: 'Ambassador of India to Mexico & High Commissioner of India to Belize',
        ambassadorBio1: 'Ambassador Pankaj Sharma, a career diplomat, belongs to the 1991 Batch of the Indian Foreign Service. He took charge as the Ambassador of India to Mexico on 9th February, 2022. Prior to his current assignment in Mexico, he was the Ambassador/Permanent Representative of India to the Conference on Disarmament in Geneva, Switzerland.',
        ambassadorBio2: 'Ambassador Sharma has over three decades of rich experience in the gamut of Indian diplomacy, covering political, security, disarmament, geo-strategic, economic & commercial affairs, and India\'s development partnerships with other countries.',
        ambassadorBio3: 'He holds a Ph.D. in Management/Information Technology and a Master of Technology in Management and Systems from the Indian Institute of Technology, Delhi. He was a Visiting Faculty Member at the Department of Management Information Systems at the Krannert School of Management, Purdue University, USA from 2001–2002.',
        viewMore: 'View More',

    },
    es: {
        skipMain: 'Saltar al contenido principal',
        screenReader: 'Acceso para lectores de pantalla',
        textSize: 'Tamaño del texto',
        embassyHindi: 'भारत का दूतावास, मेक्सिको सिटी',
        embassyEng: 'Embajada de India Ciudad de México',
        highComm: 'Alta Comisión de India en Belice',
        home: 'Inicio',
        embassy: 'Embajada',
        bilateral: 'Relaciones Bilaterales',
        indianAssoc: 'Asociación India de México',
        visaPass: 'Visa, Pasaporte y Consular',
        commercial: 'Comercial',
        culture: 'Cultura',
        media: 'Centro de Medios',
        tenders: 'Licitaciones',
        indmex: 'IndMex',
        imrc: 'IMRC',
        itec: 'ITEC/Educación',
        contact: 'Contáctenos',
        work: 'Trabaja con nosotros',
        search: 'Pregunte cualquier cosa sobre los servicios India-México...',
        searchMobile: 'Buscar...',
        menu: 'Menú',
        accessibility: 'Accesibilidad',
        fontSize: 'Tamaño de fuente',
        theme: 'Tema',
        viewMore: 'Ver más',
        callToAction: 'Llamada a la acción',
        expandSection: 'Expandir sección',
        collapseSection: 'Contraer sección',
        // Accordion specific translations
        autonomousUniversity: 'Universidad Autónoma de Guerrero',
        productiveMeeting: 'Reunión productiva con representantes de la Universidad Autónoma de Guerrero en la Embajada',
        itecDay: 'Día ITEC 2025',
        studyTour: 'Tour de Estudios en México',
        viksitBharat: 'Carrera Viksit Bharat 2025',
        ambassadorAlt: 'Dr. Pankaj Sharma',
        ambassadorName: 'Dr. Pankaj Sharma',
        ambassadorOfIndia: 'Embajador de la India en México',
        highCommissioner: 'Alto Comisionado de la India en Belice',
        ambassadorProfile: 'Perfil del Embajador',
        ambassadorTitle: 'Embajador de la India en México y Alto Comisionado en Belice',
        ambassadorBio1: 'El Embajador Pankaj Sharma, diplomático de carrera, pertenece a la promoción de 1991 del Servicio Exterior de la India. Asumió el cargo de Embajador de la India en México el 9 de febrero de 2022. Antes de su actual asignación en México, fue Embajador/Representante Permanente de la India ante la Conferencia de Desarme en Ginebra, Suiza.',
        ambassadorBio2: 'El Embajador Sharma tiene más de tres décadas de amplia experiencia en la diplomacia india, abarcando asuntos políticos, de seguridad, desarme, geoestrategia, economía, comercio y asociaciones de desarrollo de la India con otros países.',
        ambassadorBio3: 'Posee un doctorado en Gestión/Tecnología de la Información y una Maestría en Tecnología en Gestión y Sistemas del Instituto Indio de Tecnología de Delhi. Fue Profesor Visitante en el Departamento de Sistemas de Información de Gestión en la Krannert School of Management, Universidad Purdue, EE. UU., de 2001 a 2002.',
        viewMore: 'Ver más',

    }
};


export const LangProvider = ({ children }) => {
    const [lang, setLang] = useState('en');
    const t = (key) => translations[lang][key] || key;
    return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);