
import React from 'react';
import { Museum, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface MuseumCardProps {
  museum: Museum;
  lang: Language;
  onClick: (id: string) => void;
}

const MuseumCard: React.FC<MuseumCardProps> = ({ museum, lang, onClick }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div 
      className="group relative h-[500px] overflow-hidden rounded-[2rem] bg-stone-900 shadow-2xl transition-all duration-700 cursor-pointer active:scale-95"
      onClick={() => onClick(museum.id)}
    >
      <div className="absolute inset-0">
        <img 
          src={museum.coverImage} 
          alt={museum.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent"></div>
        <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8 pb-10 space-y-4 z-10 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
        <div className="flex items-center space-x-3">
          <div className="h-px w-8 bg-stone-400"></div>
          <p className="text-[10px] font-black tracking-[0.4em] uppercase text-stone-300">{museum.location}</p>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-3xl md:text-4xl font-serif font-black text-white tracking-tight leading-tight">
            {museum.name}
          </h3>
        </div>

        <div className="max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-700 ease-in-out">
          <p className="text-sm text-stone-300 line-clamp-3 leading-relaxed font-medium">
            {museum.description}
          </p>
          <div className="mt-6 flex items-center space-x-2 text-white font-black text-[10px] tracking-[0.3em] uppercase group/btn">
            <span>{t.explore}</span>
            <svg className="w-4 h-4 translate-x-0 group-hover/btn:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Decorative Border */}
      <div className="absolute inset-4 border border-white/5 rounded-[1.5rem] pointer-events-none group-hover:border-white/20 transition-colors duration-500"></div>
    </div>
  );
};

export default MuseumCard;
