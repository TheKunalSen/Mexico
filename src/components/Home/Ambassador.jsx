import React, { useEffect } from 'react';
import { CheckCircle, User, ArrowRight } from 'lucide-react';

function Ambassador() {
  useEffect(() => {
    // Set dark mode by default on component mount
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <section 
      className="my-20" 
      style={{ backgroundColor: 'var(--bgcolor)' }}
      aria-labelledby="ambassador-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-10 items-center justify-between h-[500px] max-h-[700px]">
          {/* Left Card */}
          <article 
            className="rounded-3xl p-3 w-[900px] max-w-[1000px]" 
            style={{ 
              background: `linear-gradient(to bottom, var(--ambassador-card-gradient-start), var(--ambassador-card-gradient-end))` 
            }}
            aria-label="Ambassador profile card"
          >
            <div className="">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop" 
                alt="Dr. Pankaj Sharma, Ambassador of India to Mexico and High Commissioner of India to Belize"
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>
            
            <div className="text-center" style={{ color: 'var(--ambassador-name-text)' }}>
              <div className="flex items-center justify-center gap-2 mb-2">
                <h2 className="text-2xl font-bold">Dr. Pankaj Sharma</h2>
                <CheckCircle 
                  size={24} 
                  fill="currentColor" 
                  style={{ color: 'var(--ambassador-check-icon)' }}
                  aria-label="Verified profile"
                />
              </div>
              
              <p className="text-sm mb-2" style={{ color: 'var(--ambassador-title-text)' }}>
                Ambassador of India to Mexico
              </p>
              <p className="text-sm mb-6" style={{ color: 'var(--ambassador-title-text)' }}>
                High Commissioner of India to Belize
              </p>
              
              <a
                href="#ambassador-profile"
                className="px-6 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                style={{ 
                  backgroundColor: 'var(--ambassador-button-bg)', 
                  color: 'var(--ambassador-button-text)' 
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--ambassador-button-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--ambassador-button-bg)'}
                aria-label="View full profile of Dr. Pankaj Sharma"
              >
                <User size={20} aria-hidden="true" />
                Ambassador Profile
              </a>
            </div>
          </article>

          {/* Right Content */}
          <article className="flex flex-col justify-between h-full">
            <div>
              <h1 
                id="ambassador-heading"
                className="text-4xl font-semibold mb-6" 
                style={{ color: 'var(--mainheadingtext)' }}
              >
                Ambassador of India to Mexico & High Commissioner of India to Belize
              </h1>
              
              <div 
                className="space-y-4 leading-relaxed" 
                style={{ color: 'var(--ambassador-description-text)' }}
                role="region"
                aria-label="Biography of Dr. Pankaj Sharma"
              >
                <p>
                  Ambassador Pankaj Sharma, a career diplomat, belongs to the 1991 Batch of the Indian Foreign Service. He took charge as the Ambassador of India to Mexico on 9th February, 2022. Prior to his current assignment in Mexico, he was the Ambassador/Permanent Representative of India to the Conference on Disarmament in Geneva, Switzerland.
                </p>
                
                <p>
                  Ambassador Sharma has over three decades of rich experience in the gamut of Indian diplomacy, covering political, security, disarmament, geo-strategic, economic & commercial affairs, and India's development partnerships with other countries.
                </p>
                
                <p>
                  He holds a Ph.D. in Management/Information Technology and a Master of Technology in Management and Systems from the Indian Institute of Technology, Delhi. He was a Visiting Faculty Member at the Department of Management Information Systems at the Krannert School of Management, Purdue University, USA from 2001-2002.
                </p>
              </div>
            </div>
            
            <a 
              href="#full-biography"
              className="mt-6 font-semibold flex items-center gap-2 hover:gap-3 transition-all hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded w-fit" 
              style={{ color: 'var(--ambassador-viewmore-text)' }}
              aria-label="View complete biography and achievements of Dr. Pankaj Sharma"
            >
              View More 
              <ArrowRight size={20} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Ambassador;
