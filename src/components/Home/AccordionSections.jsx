import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useLang } from '../../context/LangContext';

export default function AccordionSections() {
  const { t } = useLang();
  const [expanded, setExpanded] = useState(0);
  const [prevExpanded, setPrevExpanded] = useState(0);
  
  const sections = [
    { 
      label: '01.10.2025', 
      titleKey: 'autonomousUniversity',
      subtitleKey: 'productiveMeeting',
      title: t('autonomousUniversity'),
      subtitle: `${t('productiveMeeting')} 01.10.2025`, 
      images: ['https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400', 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400'], 
      buttonText: t('viewMore')
    },
    { 
      label: 'Label', 
      titleKey: 'itecDay',
      title: t('itecDay'),
      date: '01.10.2025', 
      subtitle: 'Excepteur sint occaecat cupidatat non proident', 
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 
      buttonText: t('callToAction')
    },
    { 
      label: 'Label', 
      titleKey: 'studyTour',
      title: t('studyTour'),
      date: '04.10.2025', 
      subtitle: 'Ut enim ad minim veniam, quis nostrud exercitation', 
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo.', 
      buttonText: t('callToAction')
    },
    { 
      label: 'Label', 
      titleKey: 'viksitBharat',
      title: t('viksitBharat'),
      date: '28.09.2025', 
      subtitle: 'Sed ut perspiciatis unde omnis iste natus error sit', 
      description: 'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore.', 
      buttonText: t('callToAction')
    }
  ];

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
    <div style={{ width: '100%', maxWidth: '1200px', height: '500px', display: 'flex', marginLeft: '0' }} className='accordion-container'>
      <style>{`
        @media (max-width: 768px) {
          .accordion-container {
            flex-direction: column !important;
            height: auto !important;
            gap: 12px;
          }
          .accordion-section {
            margin-left: 0 !important;
            flex: 1 1 auto !important;
            min-height: 80px;
          }
          .accordion-section.expanded-mobile {
            min-height: 400px;
          }
          .collapsed-content {
            writing-mode: horizontal-tb !important;
            transform: none !important;
            flex-direction: row !important;
            gap: 16px !important;
            align-items: center !important;
            padding: 0 8px;
          }
          .collapsed-title {
            writing-mode: horizontal-tb !important;
            transform: none !important;
            font-size: 16px !important;
            white-space: normal !important;
          }
          .expanded-title {
            font-size: clamp(24px, 6vw, 48px) !important;
          }
          .image-grid {
            flex-direction: column;
          }
          .image-item {
            width: 100% !important;
            max-width: 280px;
          }
        }
        
        .accordion-section:focus {
          outline: 2px solid #1e3a8a;
          outline-offset: 2px;
        }
        
        .accordion-section:focus-visible {
          outline: 2px solid #1e3a8a;
          outline-offset: 2px;
        }
      `}</style>
      {sections.map((section, idx) => (
        <div
          key={idx}
          className={`accordion-section ${expanded === idx ? 'expanded-mobile' : ''}`}
          onClick={() => handleClick(idx)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          tabIndex={0}
          role="button"
          aria-expanded={expanded === idx}
          aria-label={`${expanded === idx ? t('collapseSection') : t('expandSection')}: ${section.title}`}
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
                <h2 className="expanded-title" style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: '700', color: '#1e293b', marginBottom: '16px', lineHeight: '1.1' }}>{section.title}</h2>
                <p style={{ fontSize: '16px', color: '#334155', marginBottom: '16px', fontWeight: '400', lineHeight: '1.5' }}>{section.subtitle}</p>
                {section.description && <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', marginBottom: 'auto' }}>{section.description}</p>}
                {section.images && <div className="image-grid" style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>{section.images.map((img, i) => <div key={i} className="image-item" style={{ width: '180px', height: '135px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}><img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>)}</div>}
              </div>
            ) : (
              <div className='flex justify-start collapsed-content' style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)', opacity: 1, zIndex: 2, flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontSize: '11px', color: '#475569', fontWeight: '500', letterSpacing: '0.5px', background: 'white', padding: '4px 12px', borderRadius: '12px', writingMode: 'horizontal-tb', transform: 'none' }}>{idx === 0 ? section.label : section.date || section.label}</div>
                <h3 className="collapsed-title" style={{ fontSize: '20px', fontWeight: '600', color: '#1e293b', writingMode: 'vertical-rl', transform: 'rotate(180deg)', whiteSpace: 'nowrap', lineHeight: '1.2', textAlign: 'center' }}>{section.title}</h3>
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