
import React, { useState, useMemo, useEffect } from 'react';
import { Museum, Language, Masterpiece } from './types';
import { MUSEUMS, TRANSLATIONS } from './constants';
import Layout from './components/Layout';
import MuseumCard from './components/MuseumCard';
import ImageEditor from './components/ImageEditor';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [selectedMuseumId, setSelectedMuseumId] = useState<string | null>(null);
  const [selectedMasterpieceId, setSelectedMasterpieceId] = useState<string | null>(null);
  const [masterpieceInfo, setMasterpieceInfo] = useState<string>('');
  const [isLoadingInfo, setIsLoadingInfo] = useState(false);

  const t = TRANSLATIONS[lang];

  // The Big Four: Louvre, British Museum, Met, Vatican
  const featuredMuseums = useMemo(() => MUSEUMS.slice(0, 4), []);
  // Global List: The rest
  const globalMuseums = useMemo(() => MUSEUMS.slice(4), []);

  const selectedMuseum = useMemo(() => 
    MUSEUMS.find(m => m.id === selectedMuseumId), [selectedMuseumId]);

  const selectedMasterpiece = useMemo(() => 
    selectedMuseum?.masterpieces.find(m => m.id === selectedMasterpieceId), [selectedMuseum, selectedMasterpieceId]);

  const handleMuseumSelect = (id: string) => {
    setSelectedMuseumId(id);
    setSelectedMasterpieceId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMasterpieceSelect = async (m: Masterpiece) => {
    setSelectedMasterpieceId(m.id);
    setMasterpieceInfo('');
    setIsLoadingInfo(true);
    
    if (selectedMuseum) {
      const info = await geminiService.getMasterpieceInfo(m.title, selectedMuseum.name, lang);
      setMasterpieceInfo(info);
    }
    setIsLoadingInfo(false);
  };

  const goHome = () => {
    setSelectedMuseumId(null);
    setSelectedMasterpieceId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout lang={lang} setLang={setLang}>
      {/* Dynamic Hero Section */}
      {!selectedMuseum && (
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-stone-950">
          <div className="absolute inset-0 z-0 scale-105">
            <img 
              src="https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=2000" 
              alt="Art background"
              className="w-full h-full object-cover opacity-60 mix-blend-luminosity brightness-75 animate-slow-zoom"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-stone-950/20 via-transparent to-stone-950"></div>
          </div>
          
          <div className="relative z-10 text-center max-w-5xl px-6 space-y-8">
            <div className="flex flex-col items-center">
              <div className="w-px h-16 bg-gradient-to-b from-transparent to-white mb-6 opacity-50"></div>
              <span className="text-[10px] font-black tracking-[0.5em] text-stone-300 uppercase mb-4 animate-fade-in">Established Excellence</span>
            </div>

            <h2 className="text-6xl md:text-8xl lg:text-9xl font-serif font-black text-white mb-6 tracking-tighter animate-fade-in-up">
              {t.title}
            </h2>
            
            <p className="text-xl md:text-2xl text-stone-400 font-serif italic max-w-2xl mx-auto leading-relaxed opacity-80 animate-fade-in delay-500">
              "{t.subtitle}"
            </p>

            <div className="pt-12 animate-bounce-slow">
              <svg className="w-6 h-6 mx-auto text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
          
          <style>{`
            @keyframes slow-zoom {
              0% { transform: scale(1); }
              100% { transform: scale(1.1); }
            }
            .animate-slow-zoom {
              animation: slow-zoom 30s linear infinite alternate;
            }
            @keyframes bounce-slow {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(10px); }
            }
            .animate-bounce-slow {
              animation: bounce-slow 2s ease-in-out infinite;
            }
          `}</style>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Navigation / Breadcrumbs */}
        {(selectedMuseum || selectedMasterpiece) && (
          <div className="flex items-center space-x-4 text-[10px] font-black tracking-[0.3em] uppercase text-stone-400 mb-12 overflow-x-auto whitespace-nowrap pb-4 border-b border-stone-100">
            <button onClick={goHome} className="hover:text-stone-900 transition-colors flex items-center space-x-2">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              <span>{t.back}</span>
            </button>
            {selectedMuseum && (
              <>
                <span className="opacity-30">/</span>
                <button 
                  onClick={() => setSelectedMasterpieceId(null)}
                  className={`hover:text-stone-900 transition-colors ${!selectedMasterpieceId ? 'text-stone-900 border-b-2 border-stone-900 pb-1' : ''}`}
                >
                  {selectedMuseum.name}
                </button>
              </>
            )}
            {selectedMasterpiece && (
              <>
                <span className="opacity-30">/</span>
                <span className="text-stone-900 border-b-2 border-stone-900 pb-1">{selectedMasterpiece.title}</span>
              </>
            )}
          </div>
        )}

        {/* Home Discovery View */}
        {!selectedMuseum && (
          <div className="space-y-32">
            {/* The Big Four Section */}
            <section className="animate-fade-in-up">
              <div className="flex items-end justify-between mb-16 border-b border-stone-100 pb-8">
                 <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-stone-900 tracking-tight">
                      {t.museums}
                    </h2>
                    <div className="h-1 w-20 bg-stone-900 rounded-full"></div>
                 </div>
                 <div className="hidden md:block text-[10px] font-black tracking-[0.4em] text-stone-300 uppercase pb-2">
                   The Cornerstones of Global Heritage
                 </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {featuredMuseums.map(museum => (
                  <MuseumCard 
                    key={museum.id} 
                    museum={museum} 
                    lang={lang} 
                    onClick={handleMuseumSelect} 
                  />
                ))}
              </div>
            </section>

            {/* Global List Section */}
            <section className="animate-fade-in-up">
              <div className="flex items-end justify-between mb-16 border-b border-stone-100 pb-8">
                 <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-serif font-black text-stone-900 tracking-tight">
                      {lang === 'zh' ? '全球馆藏名录' : 'Global List'}
                    </h2>
                    <div className="h-1 w-20 bg-stone-900 rounded-full"></div>
                 </div>
                 <div className="hidden md:block text-[10px] font-black tracking-[0.4em] text-stone-300 uppercase pb-2">
                   Broadening the Horizon
                 </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {globalMuseums.map(museum => (
                  <MuseumCard 
                    key={museum.id} 
                    museum={museum} 
                    lang={lang} 
                    onClick={handleMuseumSelect} 
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Museum Detail View */}
        {selectedMuseum && !selectedMasterpieceId && (
          <div className="animate-fade-in-up space-y-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-px w-8 bg-stone-300"></div>
                    <p className="text-xs font-black tracking-[0.4em] text-stone-400 uppercase">{selectedMuseum.location}</p>
                  </div>
                  <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-stone-900 tracking-tighter leading-tight">
                    {selectedMuseum.name}
                  </h2>
                </div>
                
                <div className="prose prose-stone prose-lg max-w-none text-stone-600 font-medium leading-relaxed italic">
                  {selectedMuseum.description}
                </div>

                <div className="flex items-center space-x-12 pt-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Collections</p>
                    <p className="text-xl font-serif font-bold text-stone-800">8M+ Objects</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Established</p>
                    <p className="text-xl font-serif font-bold text-stone-800">Historical Era</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl">
                  <img src={selectedMuseum.coverImage} className="w-full h-full object-cover" alt={selectedMuseum.name} />
                  <div className="absolute inset-0 border border-white/20 rounded-[2.5rem] pointer-events-none"></div>
                </div>
              </div>
            </div>

            <section className="space-y-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-stone-100 pb-8 space-y-4">
                <div className="space-y-3">
                  <h3 className="text-3xl font-serif font-black text-stone-900 tracking-tight">
                    {t.masterpieces}
                  </h3>
                  <div className="h-1 w-12 bg-stone-900 rounded-full"></div>
                </div>
                <p className="text-[10px] font-black tracking-[0.3em] text-stone-400 uppercase">Selected Works from the Curated Archive</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {selectedMuseum.masterpieces.map(m => (
                  <div 
                    key={m.id}
                    className="flex flex-col lg:flex-row bg-white rounded-3xl overflow-hidden border border-stone-50 shadow-lg hover:shadow-2xl transition-all duration-500 group"
                  >
                    <div className="lg:w-2/5 aspect-[4/5] overflow-hidden">
                      <img src={m.imageUrl} alt={m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                    </div>
                    <div className="lg:w-3/5 p-8 flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <h4 className="text-2xl font-serif font-black text-stone-900 leading-tight group-hover:text-stone-700 transition-colors">{m.title}</h4>
                          <p className="text-stone-400 text-xs font-black tracking-[0.2em] uppercase">{m.artist} • {m.year}</p>
                        </div>
                        <p className="text-sm text-stone-500 leading-relaxed line-clamp-4 font-medium italic">"{m.description}"</p>
                      </div>
                      
                      <button 
                        onClick={() => handleMasterpieceSelect(m)}
                        className="group/btn relative w-full py-4 bg-stone-900 text-white text-[10px] font-black tracking-[0.4em] uppercase rounded-2xl overflow-hidden shadow-md active:scale-95 transition-all"
                      >
                        <span className="relative z-10">{t.details}</span>
                        <div className="absolute inset-0 bg-stone-700 -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-300"></div>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Masterpiece Deep View (Editor) */}
        {selectedMasterpiece && (
          <div className="animate-fade-in-up space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              <div className="lg:col-span-5">
                <div className="sticky top-24 space-y-8">
                  <div className="relative group">
                    <img 
                      src={selectedMasterpiece.imageUrl} 
                      alt={selectedMasterpiece.title} 
                      className="w-full rounded-[2.5rem] shadow-2xl transition-all duration-700"
                    />
                    <div className="absolute inset-0 border border-stone-900/10 rounded-[2.5rem] pointer-events-none shadow-inner"></div>
                  </div>
                  
                  <div className="p-8 bg-stone-900 rounded-3xl shadow-xl text-white space-y-4">
                    <div className="flex items-center space-x-3">
                       <div className="h-px w-6 bg-stone-500"></div>
                       <span className="text-[10px] font-black tracking-[0.3em] text-stone-400 uppercase">Provenance & Context</span>
                    </div>
                    <h3 className="text-3xl font-serif font-black tracking-tight">{selectedMasterpiece.title}</h3>
                    <p className="text-stone-400 text-sm font-medium italic leading-relaxed">
                       A cornerstone of human artistic achievement, currently housed in the permanent collection of the {selectedMuseum?.name}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-12 flex flex-col justify-center min-h-[600px]">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-black text-stone-900 tracking-tighter leading-tight">{selectedMasterpiece.title}</h2>
                    <p className="text-xl md:text-2xl text-stone-400 font-serif italic">{selectedMasterpiece.artist} ({selectedMasterpiece.year})</p>
                  </div>
                  <div className="h-1 w-24 bg-stone-900 rounded-full"></div>
                </div>
                
                <div className="relative">
                  {/* Decorative quotes */}
                  <div className="absolute -top-10 -left-6 text-9xl text-stone-100 font-serif -z-10 leading-none pointer-events-none">“</div>
                  
                  <div className="min-h-[300px] flex items-center">
                    {isLoadingInfo ? (
                      <div className="w-full py-12 flex flex-col items-center justify-center space-y-6">
                        <div className="relative w-12 h-12">
                           <div className="absolute inset-0 border-2 border-stone-100 rounded-full"></div>
                           <div className="absolute inset-0 border-2 border-t-stone-900 rounded-full animate-spin"></div>
                        </div>
                        <p className="text-[10px] text-stone-400 font-black uppercase tracking-[0.3em] animate-pulse">Consulting the Grand Archive</p>
                      </div>
                    ) : (
                      <div className="text-xl text-stone-700 font-medium leading-loose italic whitespace-pre-wrap animate-fade-in">
                        {masterpieceInfo}
                      </div>
                    )}
                  </div>
                  
                   <div className="absolute -bottom-10 -right-6 text-9xl text-stone-100 font-serif -z-10 leading-none pointer-events-none">”</div>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-12 border-t border-stone-100">
                   <div className="space-y-1">
                      <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Movement</span>
                      <p className="text-lg font-serif font-bold text-stone-800">High Artistry</p>
                   </div>
                   <div className="space-y-1">
                      <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Medium</span>
                      <p className="text-lg font-serif font-bold text-stone-800">Curated Masterwork</p>
                   </div>
                </div>
              </div>
            </div>

            {/* AI Editor Integration Section */}
            <div className="pt-24 border-t border-stone-200">
               <div className="text-center space-y-4 mb-16">
                  <span className="text-[10px] font-black tracking-[0.5em] text-stone-400 uppercase">Visual Laboratory</span>
                  <h3 className="text-4xl md:text-5xl font-serif font-black text-stone-900 tracking-tight">The AI Enhancement Studio</h3>
                  <p className="text-stone-500 font-medium italic max-w-2xl mx-auto">Explore infinite variations. Re-paint history through the lens of artificial intelligence.</p>
               </div>
               <ImageEditor masterpiece={selectedMasterpiece} lang={lang} />
            </div>
          </div>
        )}
      </div>

      <style>{`
        .animate-fade-in { animation: fadeIn 1s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeInUp { 
          from { opacity: 0; transform: translateY(30px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
        .delay-500 { animation-delay: 500ms; }
        
        /* Custom scrollbar for zoom container */
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </Layout>
  );
};

export default App;
