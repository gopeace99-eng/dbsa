import React from 'react';
import { Language } from '../types';

interface HeroProps {
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ language }) => {
  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-brand-900">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-70 transform scale-105 hover:scale-100 transition-transform duration-[20s]"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518182170546-0766aa6f6a56?q=80&w=2070&auto=format&fit=crop")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <div className="w-16 h-16 md:w-24 md:h-24 mb-6 opacity-90 drop-shadow-2xl">
            {/* Larger Stupa Icon for Hero */}
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white">
                <path d="M12 2L15 8H9L12 2Z" fill="currentColor" />
                <path d="M7 8H17V11C17 11 17 13 12 13C7 13 7 11 7 11V8Z" fill="currentColor" />
                <path d="M5 14H19V17H5V14Z" fill="currentColor" />
                <path d="M3 18H21V22H3V18Z" fill="currentColor" />
                <path d="M12 2V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
        </div>
        
        <span className="inline-block py-1 px-4 border border-brand-300/30 rounded-full text-brand-50 text-xs md:text-sm tracking-[0.2em] uppercase mb-6 backdrop-blur-sm shadow-lg">
          {language === Language.ZH ? '持戒為本 · 净土為歸' : language === Language.EN ? 'Precepts as Root, Pure Land as Refuge' : '戒律を本とし、浄土を帰とする'}
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-8 drop-shadow-xl leading-tight tracking-wide">
          {language === Language.ZH ? '南林尼僧苑' : language === Language.EN ? 'Daksinavana Buddhist Samgha Ashram' : '南林尼僧苑'}
        </h1>
        <p className="text-lg md:text-2xl text-brand-100 max-w-3xl font-light leading-relaxed tracking-wider opacity-90 drop-shadow-md">
          {language === Language.ZH && '依律而行・清淨修學・僧俗共修・福慧雙修'}
          {language === Language.EN && 'Practice according to precepts, pure cultivation, Sangha and Laity together, cultivating both merit and wisdom.'}
          {language === Language.JP && '律に従って行い、清浄に修学し、僧俗共に修行し、福慧を共に修める。'}
          {language === Language.FR && 'Pratiquer selon les préceptes, pure cultivation, Sangha et laïcs ensemble.'}
        </p>
      </div>
    </div>
  );
};

export default Hero;