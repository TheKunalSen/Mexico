import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function AccordionSections() {
  const [expanded, setExpanded] = useState(0);
  const [prevExpanded, setPrevExpanded] = useState(0);
  const sections = [
    { label: '01.10.2025', title: 'Autonomous Univeristy of Guerrero', subtitle: 'Productive meeting with representatives of Autonomous Univeristy of Guerrero at the Embassy 01.10.2025', images: ['https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400'], buttonText: 'View More' },
    { label: 'Label', title: 'ITEC Day 2025', date: '01.10.2025', subtitle: 'Excepteur sint occaecat cupidatat non proident', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', buttonText: 'Call to action' },
    { label: 'Label', title: 'Study Tour at Mexico', date: '04.10.2025', subtitle: 'Ut enim ad minim veniam, quis nostrud exercitation', description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo.', buttonText: 'Call to action' },
    { label: 'Label', title: 'Viksit Bharat Run 2025', date: '28.09.2025', subtitle: 'Sed ut perspiciatis unde omnis iste natus error sit', description: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore.', buttonText: 'Call to action' }
  ];
  const handleClick = (idx) => { setPrevExpanded(expanded); setExpanded(idx); };
  const getExpandedTransform = (idx) => { if (idx === expanded) return 'translateX(0)'; if (idx === prevExpanded) return expanded > prevExpanded ? 'translateX(-100%)' : 'translateX(100%)'; return 'translateX(0)'; };
  const getCollapsedTransform = (idx) => { if (idx === expanded) return 'translateX(0)'; if (idx === prevExpanded) return expanded > prevExpanded ? 'translateX(100%)' : 'translateX(-100%)'; const min = Math.min(prevExpanded, expanded); const max = Math.max(prevExpanded, expanded); if (idx > min && idx < max) return expanded > prevExpanded ? 'translateX(100%)' : 'translateX(-100%)'; return 'translateX(0)'; };

  i18n.use(initReactI18next).init({
    resources: {
      en: {
        translation: {
          autonomousUni: 'Autonomous University of Guerrero',
          autonomousUniSubtitle: 'Productive meeting with representatives of Autonomous University of Guerrero at the Embassy 01.10.2025',
          itecDay: 'ITEC Day 2025',
          itecDaySubtitle: 'Excepteur sint occaecat cupidatat non proident',
          itecDayDesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          studyTour: 'Study Tour at Mexico',
          studyTourSubtitle: 'Ut enim ad minim veniam, quis nostrud exercitation',
          studyTourDesc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo.',
          viksitRun: 'Viksit Bharat Run 2025',
          viksitRunSubtitle: 'Sed ut perspiciatis unde omnis iste natus error sit',
          viksitRunDesc: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore.',
          viewMore: 'View More',
          callToAction: 'Call to action'
        }
      },
      es: {
        translation: {
          autonomousUni: 'Universidad Autónoma de Guerrero',
          autonomousUniSubtitle: 'Reunión productiva con representantes de la Universidad Autónoma de Guerrero en la Embajada 01.10.2025',
          itecDay: 'Día ITEC 2025',
          itecDaySubtitle: 'Excepteur sint occaecat cupidatat non proident',
          itecDayDesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          studyTour: 'Gira de Estudio en México',
          studyTourSubtitle: 'Ut enim ad minim veniam, quis nostrud exercitation',
          studyTourDesc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
          viksitRun: 'Carrera Viksit Bharat 2025',
          viksitRunSubtitle: 'Sed ut perspiciatis unde omnis iste natus error sit',
          viksitRunDesc: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
          viewMore: 'Ver más',
          callToAction: 'Llamar a la acción'
        }
      },
      hi: {
        translation: {
          autonomousUni: 'ग्युरेरो की स्वायत्त विश्वविद्यालय',
          autonomousUniSubtitle: '01.10.2025 को दूतावास में ग्युरेरो की स्वायत्त विश्वविद्यालय के प्रतिनिधियों के साथ उपयोगी बैठक',
          itecDay: 'आईटीईसी दिवस 2025',
          itecDaySubtitle: 'एक्सेप्टर सिंट ओकैकेट क्यूपिडेट नॉन प्रोइडेंट',
          itecDayDesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          studyTour: 'मेक्सिको में अध्ययन दौरा',
          studyTourSubtitle: 'Ut enim ad minim veniam, quis nostrud exercitation',
          studyTourDesc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
          viksitRun: 'विकसित भारत रन 2025',
          viksitRunSubtitle: 'Sed ut perspiciatis unde omnis iste natus error sit',
          viksitRunDesc: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
          viewMore: 'अधिक देखें',
          callToAction: 'कार्रवाई के लिए कॉल करें'
        }
      },
      fr: {
        translation: {
          autonomousUni: 'Université autonome du Guerrero',
          autonomousUniSubtitle: 'Réunion productive avec les représentants de l’Université autonome du Guerrero à l’Ambassade 01.10.2025',
          itecDay: 'Journée ITEC 2025',
          itecDaySubtitle: 'Excepteur sint occaecat cupidatat non proident',
          itecDayDesc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          studyTour: 'Voyage d\'études au Mexique',
          studyTourSubtitle: 'Ut enim ad minim veniam, quis nostrud exercitation',
          studyTourDesc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
          viksitRun: 'Course Viksit Bharat 2025',
          viksitRunSubtitle: 'Sed ut perspiciatis unde omnis iste natus error sit',
          viksitRunDesc: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
          viewMore: 'Voir plus',
          callToAction: 'Appel à l\'action'
        }
      }
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });


  return (
    <div style={{ width: '100%', maxWidth: '1200px', height: '500px', display: 'flex', marginLeft: '0' }} className=''>
      {sections.map((section, idx) => (
        <div
          key={idx}
          className=''
          onClick={() => handleClick(idx)}
          style={{
            flex: expanded === idx ? '1 1 60%' : '1 1 13.33%',
            background: idx === 0 ? '#bfdbfe' : idx === 1 ? '#dbeafe' : idx === 2 ? '#bae6fd' : '#e0f2fe',
            borderRadius: '24px',
            padding: expanded === idx ? '32px' : '20px',
            cursor: 'pointer',
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflow: 'hidden',
            marginLeft: idx === 0 ? '0' : '-40px',
            zIndex: expanded === idx ? 10 : sections.length - idx,
            position: 'relative'
          }}
        >
          <div style={{ position: 'relative', width: '100%', flex: '1', display: 'flex', flexDirection: 'column' }} className=''>
            {expanded === idx ? (
              <div style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', transform: getExpandedTransform(idx), transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)', opacity: 1, pointerEvents: 'auto', zIndex: 2, display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '11px', color: '#475569', marginBottom: '16px', fontWeight: '500', letterSpacing: '0.5px', background: 'white', padding: '4px 12px', borderRadius: '12px', alignSelf: 'flex-start' }}>{idx === 0 ? section.label : section.date || section.label}</div>
                <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: '700', color: '#1e293b', marginBottom: '16px', lineHeight: '1.1' }}>{section.title}</h2>
                <p style={{ fontSize: '16px', color: '#334155', marginBottom: '16px', fontWeight: '400', lineHeight: '1.5' }}>{section.subtitle}</p>
                {section.description && <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', marginBottom: 'auto' }}>{section.description}</p>}
                {section.images && <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>{section.images.map((img, i) => <div key={i} style={{ width: '180px', height: '135px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}><img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>)}</div>}
              </div>
            ) : (
              <div className='flex justify-start' style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)', opacity: 1, zIndex: 2, flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontSize: '11px', color: '#475569', fontWeight: '500', letterSpacing: '0.5px', background: 'white', padding: '4px 12px', borderRadius: '12px', writingMode: 'horizontal-tb', transform: 'none' }}>{idx === 0 ? section.label : section.date || section.label}</div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1e293b', writingMode: 'vertical-rl', transform: 'rotate(180deg)', whiteSpace: 'nowrap', lineHeight: '1.2', textAlign: 'center' }}>{section.title}</h3>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: expanded === idx ? 'flex-start' : 'center', marginTop: '16px', zIndex: 3 }}>
            {expanded === idx ? <button style={{ background: '#1e3a8a', color: 'white', padding: '12px 28px', borderRadius: '9999px', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} onMouseOver={(e) => { e.target.style.background = '#1e40af'; e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.2)' }} onMouseOut={(e) => { e.target.style.background = '#1e3a8a'; e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)' }}>{section.buttonText}</button> : <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid #1e3a8a', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s', background: 'transparent' }}><ChevronRight size={24} color="#1e3a8a" /></div>}
          </div>
        </div>
      ))}
    </div>
  );
}