
import React from 'react';
import { Language, Translation } from '../types';
import { TRANSLATIONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (lang: Language) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, lang, setLang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen flex flex-col selection:bg-stone-900 selection:text-white">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20 -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-stone-200 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-stone-100 blur-[100px] rounded-full"></div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-stone-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-stone-900 flex items-center justify-center rounded-lg shadow-lg group-hover:rotate-12 transition-transform">
              <span className="text-white font-serif font-black text-xl">M</span>
            </div>
            <div className="hidden sm:flex flex-col ml-3">
               <span className="text-lg font-serif font-black text-stone-900 tracking-tight leading-none uppercase">Museum Explorer</span>
               <span className="text-[10px] font-bold tracking-[0.3em] text-stone-400 uppercase leading-tight mt-1">Fine Art Curation</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex bg-stone-100/50 p-1 rounded-xl text-[10px] font-black tracking-widest border border-stone-200 shadow-inner">
              <button 
                onClick={() => setLang('en')}
                className={`px-4 py-2 rounded-lg transition-all uppercase ${lang === 'en' ? 'bg-white shadow-md text-stone-900 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
              >
                ENG
              </button>
              <button 
                onClick={() => setLang('zh')}
                className={`px-4 py-2 rounded-lg transition-all ${lang === 'zh' ? 'bg-white shadow-md text-stone-900 scale-105' : 'text-stone-400 hover:text-stone-600'}`}
              >
                中文
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-20 overflow-hidden relative">
        {/* Abstract Canvas Texture */}
        <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <filter id="noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-6 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 border-2 border-stone-800 rounded flex items-center justify-center">
                  <span className="text-stone-300 font-serif font-bold text-sm">M</span>
                </div>
                <h3 className="text-2xl font-serif font-black text-white tracking-tight uppercase">{t.title}</h3>
              </div>
              <p className="text-sm leading-relaxed max-w-sm text-stone-400 italic">
                {t.subtitle}
              </p>
              <div className="flex space-x-4 pt-4">
                 <div className="h-px w-12 bg-stone-800 mt-2"></div>
                 <span className="text-[10px] tracking-[0.4em] text-stone-600 font-black uppercase">Established MMXXIV</span>
              </div>
            </div>
            
            <div className="md:col-span-6 flex flex-col md:items-end justify-between h-full space-y-8 md:space-y-0">
               <div className="space-y-4 md:text-right">
                  <p className="text-[10px] tracking-[0.4em] text-stone-600 font-black uppercase">Project Credits</p>
                  <p className="text-sm text-stone-300 font-medium tracking-wide">{t.designBy}</p>
                  <p className="text-sm text-stone-300 font-medium tracking-wide">{t.author}</p>
               </div>
               
               <div className="pt-12 md:text-right opacity-30">
                  <p className="text-[10px] tracking-[0.3em] uppercase leading-relaxed">
                    Designed for visual excellence.<br />
                    Powered by Google Gemini Intelligence.<br />
                    &copy; {new Date().getFullYear()} DaKES Institute.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
