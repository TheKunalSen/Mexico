import { useState, useRef, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { useLang } from '../../context/LangContext';

export default function AccordionSections() {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(0);
  const [prevExpanded, setPrevExpanded] = useState(0);
  const sectionRefs = useRef([]);
  
  const sections = [
    { label: '01.10.2025', titleKey: 'autonomousUniversity', subtitleKey: 'productiveMeeting', title: t('autonomousUniversity'), subtitle: `${t('productiveMeeting')} 01.10.2025`, images: ['https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400'], buttonText: t('viewMore') },
    { label: 'Label', titleKey: 'itecDay', title: t('itecDay'), date: '01.10.2025', subtitle: 'Excepteur sint occaecat cupidatat non proident', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', buttonText: t('callToAction') },
    { label: 'Label', titleKey: 'studyTour', title: t('studyTour'), date: '04.10.2025', subtitle: 'Ut enim ad minim veniam, quis nostrud exercitation', description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo.', buttonText: t('callToAction') },
    { label: 'Label', titleKey: 'viksitBharat', title: t('viksitBharat'), date: '28.09.2025', subtitle: 'Sed ut perspiciatis unde omnis iste natus error sit', description: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore.', buttonText: t('callToAction') }
  ];

  // useEffect(() => {
  //   if (sectionRefs.current[expanded]) {
  //     sectionRefs.current[expanded].focus();
  //   }
  // }, [expanded]);

  const handleClick = (idx) => { 
    setPrevExpanded(expanded); 
    setExpanded(idx); 
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick(idx);
    } else if (e.key === 'ArrowRight' && idx < sections.length - 1) {
      e.preventDefault();
      handleClick(idx + 1);
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      e.preventDefault();
      handleClick(idx - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleClick(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      handleClick(sections.length - 1);
    }
  };

  const getExpandedTransform = (idx) => { 
    if (idx === expanded) return 'translateX(0)'; 
    if (idx === prevExpanded) return expanded > prevExpanded ? 'translateX(-100%)' : 'translateX(100%)'; 
    return 'translateX(0)'; 
  };

  const getCollapsedTransform = (idx) => { 
    if (idx === expanded) return 'translateX(0)'; 
    if (idx === prevExpanded) return expanded > prevExpanded ? 'translateX(100%)' : 'translateX(-100%)'; 
    const min = Math.min(prevExpanded, expanded); 
    const max = Math.max(prevExpanded, expanded); 
    if (idx > min && idx < max) return expanded > prevExpanded ? 'translateX(100%)' : 'translateX(-100%)'; 
    return 'translateX(0)'; 
  };
  
  return (
    <div style={{ width: '100%', maxWidth: '1200px', height: '500px', display: 'flex', marginLeft: '0' }} className="accordion-container" role="tablist" aria-label={t('eventsGalleryTitle')}>
      <style>{`
        @media (max-width: 768px) {
          .accordion-container { flex-direction: column !important; height: auto !important; gap: 12px; }
          .accordion-section { margin-left: 0 !important; flex: 1 1 auto !important; min-height: 80px; }
          .accordion-section.expanded-mobile { min-height: 400px; }
          .collapsed-content { writing-mode: horizontal-tb !important; transform: none !important; flex-direction: row !important; gap: 16px !important; align-items: center !important; padding: 0 8px !important; }
          .collapsed-title { writing-mode: horizontal-tb !important; transform: none !important; font-size: 16px !important; white-space: normal !important; }
          .expanded-title { font-size: clamp(24px, 6vw, 48px) !important; }
          .image-grid { flex-direction: column; }
          .image-item { width: 100% !important; max-width: 280px; }
        }
        .accordion-section:focus { outline: 2px solid #1e3a8a; outline-offset: 2px; }
        .accordion-section:focus-visible { outline: 2px solid #1e3a8a; outline-offset: 2px; }
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border-width: 0; }
        .collapsed-content { padding: 16px 8px; }
      `}</style>
      {sections.map((section, idx) => (
        <article key={idx} ref={el => sectionRefs.current[idx] = el} className={`accordion-section ${expanded === idx ? 'expanded-mobile' : ''}`} onClick={() => handleClick(idx)} onKeyDown={(e) => handleKeyDown(e, idx)} tabIndex={0} role="tab" aria-selected={expanded === idx} aria-controls={`panel-${idx}`} id={`tab-${idx}`} aria-label={`${section.title}, ${idx === 0 ? section.label : section.date || section.label}`} style={{ flex: expanded === idx ? '1 1 60%' : '1 1 13.33%', background: idx === 0 ? '#bfdbfe' : idx === 1 ? '#dbeafe' : idx === 2 ? '#bae6fd' : '#e0f2fe', borderRadius: '24px', padding: expanded === idx ? '32px' : '20px', cursor: 'pointer', transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden', marginLeft: idx === 0 ? '0' : '-40px', zIndex: expanded === idx ? 10 : sections.length - idx, position: 'relative' }}>
          <div style={{ position: 'relative', width: '100%', flex: '1', display: 'flex', flexDirection: 'column', minHeight: '0' }} id={`panel-${idx}`} role="tabpanel" aria-labelledby={`tab-${idx}`} aria-hidden={expanded !== idx}>
            {expanded === idx ? (
              <div style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', transform: getExpandedTransform(idx), transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)', opacity: 1, pointerEvents: 'auto', zIndex: 2, display: 'flex', flexDirection: 'column' }}>
                <time className="text-xs text-slate-600 mb-4 font-medium tracking-wide bg-white px-3 py-1 rounded-xl inline-block self-start" dateTime={idx === 0 ? section.label : section.date || section.label}>{idx === 0 ? section.label : section.date || section.label}</time>
                <h2 className="expanded-title text-4xl md:text-5xl font-bold text-slate-800 mb-4 leading-tight">{section.title}</h2>
                <p className="text-base text-slate-700 mb-4 font-normal leading-relaxed">{section.subtitle}</p>
                {section.description && <p className="text-sm text-slate-600 leading-relaxed mb-auto">{section.description}</p>}
                {section.images && <div className="image-grid flex gap-3 mt-5" role="list" aria-label={t('eventPhotos')}>{section.images.map((img, i) => <div key={i} className="image-item w-45 h-34 rounded-2xl overflow-hidden shadow-md" role="listitem"><img src={img} alt={`${section.title} ${t('photo')} ${i + 1}`} className="w-full h-full object-cover" loading="lazy" /></div>)}</div>}
              </div>
            ) : (
              <div className="flex justify-start collapsed-content" style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)', opacity: 1, zIndex: 2, flexDirection: 'column', gap: '30px', padding: '20px 30px' }}>
                <time className="text-xs text-slate-600 font-medium tracking-wide bg-white px-2 ml-8 py-1 rounded-xl flex-shrink-0" dateTime={idx === 0 ? section.label : section.date || section.label}>{idx === 0 ? section.label : section.date || section.label}</time>
                <h3 className="collapsed-title text-xl font-semibold text-slate-800 leading-tight text-center flex-1 flex items-center justify-center" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', maxHeight: '100%', overflow: 'hidden' }}>{section.title}</h3>
              </div>
            )}
          </div>
          <div className="flex items-center mt-2 z-10 flex-shrink-0" style={{ justifyContent: expanded === idx ? 'flex-start' : 'center' }}>
            {expanded === idx ? (
              <button className="bg-blue-900 text-white px-7 py-3 rounded-full border-none text-sm font-semibold cursor-pointer transition-all shadow-md hover:bg-blue-800 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:ring-offset-2" aria-label={`${section.buttonText} - ${section.title}`}>{section.buttonText}</button>
            ) : (
              <div className="w-12 h-12 rounded-full border-2 border-blue-900 flex items-center justify-center transition-all bg-transparent flex-shrink-0" role="presentation" aria-hidden="true"><ChevronRight size={24} color="#1e3a8a" aria-hidden="true" /></div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}