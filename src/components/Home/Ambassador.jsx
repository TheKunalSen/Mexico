import React from 'react';
import { CheckCircle, User, ArrowRight } from 'lucide-react';
import { useLang } from '../../context/LangContext';
import ambasa from "../../assets/Ambassador.png";

function Ambassador() {
  const { t } = useLang();

  return (
    <div className="my-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-10 items-center justify-between h-[500px] max-h-[700px] flex-col lg:flex-row">
          {/* Left Card */}
          <div className="bg-gradient-to-b from-blue-900 to-blue-800 rounded-3xl p-3 w-full lg:w-[900px] max-w-[1000px]">
            <div>
              <img 
                src={ambasa} 
                alt={t('ambassadorAlt')}
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>
            
            <div className="text-white text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <h2 className="text-2xl font-bold">{t('ambassadorName')}</h2>
                <CheckCircle className="text-green-400" size={24} fill="currentColor" />
              </div>
              
              <p className="text-blue-200 text-sm mb-2">{t('ambassadorOfIndia')}</p>
              <p className="text-blue-200 text-sm mb-6">{t('highCommissioner')}</p>
              
              <button className="bg-white text-blue-900 px-6 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto hover:bg-gray-100 transition">
                <User size={20} />
                {t('ambassadorProfile')}
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-between h-full mt-10 lg:mt-0">
            <div>
              <h1 className="text-4xl font-semibold text-[#1C2B78] mb-6">
                {t('ambassadorTitle')}
              </h1>
              
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>{t('ambassadorBio1')}</p>
                <p>{t('ambassadorBio2')}</p>
                <p>{t('ambassadorBio3')}</p>
              </div>
            </div>
            
            <button className="mt-6 text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              {t('viewMore')} <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ambassador;
