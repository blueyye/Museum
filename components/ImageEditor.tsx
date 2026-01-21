
import React, { useState, useRef, useEffect } from 'react';
import { Masterpiece, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { geminiService } from '../services/geminiService';

interface ImageEditorProps {
  masterpiece: Masterpiece;
  lang: Language;
}

interface ArtStyle {
  id: string;
  name: string;
  zhName: string;
  description: string;
}

const ART_STYLES: ArtStyle[] = [
  { id: 'impressionism', name: 'Impressionism', zhName: '印象派', description: 'Small, thin, visible brush strokes and open composition.' },
  { id: 'cubism', name: 'Cubism', zhName: '立体主义', description: 'Fragmented objects and multiple viewpoints.' },
  { id: 'surrealism', name: 'Surrealism', zhName: '超现实主义', description: 'Dream-like, bizarre, and illogical scenes.' },
  { id: 'pop-art', name: 'Pop Art', zhName: '波普艺术', description: 'Bold colors and imagery from popular culture.' },
  { id: 'pencil-sketch', name: 'Pencil Sketch', zhName: '铅笔素描', description: 'Monochrome, hand-drawn look with graphite textures.' },
  { id: 'cyberpunk', name: 'Cyberpunk', zhName: '赛博朋克', description: 'Neon lights, high-tech, and futuristic urban vibes.' },
  { id: 'renaissance', name: 'Renaissance', zhName: '文艺复兴', description: 'Realistic anatomy and classic perspective.' },
  { id: 'watercolor', name: 'Watercolor', zhName: '水彩画', description: 'Soft, transparent layers and fluid textures.' },
  { id: 'ukiyo-e', name: 'Ukiyo-e', zhName: '浮世绘', description: 'Japanese woodblock print style with flat colors and bold outlines.' },
  { id: 'pointillism', name: 'Pointillism', zhName: '点彩派', description: 'A technique of painting in which small, distinct dots of color are applied.' },
  { id: 'fauvism', name: 'Fauvism', zhName: '野兽派', description: 'Characterized by wild brushwork and strident colors.' },
  { id: 'art-nouveau', name: 'Art Nouveau', zhName: '新艺术运动', description: 'Intricate, flowing lines inspired by organic forms.' },
  { id: 'abstract-expressionism', name: 'Abstract Expressionism', zhName: '抽象表现主义', description: 'Spontaneous, subconscious creation with emotional intensity.' }
];

const ImageEditor: React.FC<ImageEditorProps> = ({ masterpiece, lang }) => {
  const t = TRANSLATIONS[lang];
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState(masterpiece.imageUrl);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentImageUrl(masterpiece.imageUrl);
    setZoomLevel(1);
    setSelectedStyle(null);
    setPrompt('');
  }, [masterpiece]);

  const handleTransform = async () => {
    const finalPrompt = selectedStyle 
      ? `Transform this masterpiece into the ${selectedStyle.name} style. ${prompt}`
      : prompt;

    if (!finalPrompt.trim()) return;
    
    setIsProcessing(true);
    setError(null);

    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = currentImageUrl;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const base64 = canvas.toDataURL('image/png');
        
        const editedUrl = await geminiService.editImage(base64, finalPrompt);
        if (editedUrl) {
          setCurrentImageUrl(editedUrl);
          setPrompt('');
          setZoomLevel(1);
        } else {
          setError(lang === 'zh' ? '图像转换失败。请尝试其他提示语。' : 'Failed to transform image. Please try another prompt.');
        }
      }
    } catch (err) {
      console.error(err);
      setError(lang === 'zh' ? '转换过程中出错。' : 'An error occurred during transformation.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetImage = () => {
    setCurrentImageUrl(masterpiece.imageUrl);
    setZoomLevel(1);
    setError(null);
    setSelectedStyle(null);
  };

  const zoomIn = () => setZoomLevel(prev => Math.min(prev + 0.5, 5));
  const zoomOut = () => setZoomLevel(prev => Math.max(prev - 0.5, 1));

  return (
    <div className="bg-white rounded-3xl p-8 border border-stone-100 shadow-xl overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Image Preview & Zoom Section */}
        <div className="w-full lg:w-3/5 space-y-4">
          <div className="relative group rounded-2xl overflow-hidden shadow-inner bg-stone-100 border border-stone-200">
            {/* Zoom Controls Overlay */}
            <div className="absolute top-4 right-4 z-20 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={zoomIn}
                className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md text-stone-800 hover:bg-stone-900 hover:text-white transition-all"
                title="Zoom In"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              </button>
              <button 
                onClick={zoomOut}
                className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md text-stone-800 hover:bg-stone-900 hover:text-white transition-all"
                title="Zoom Out"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
              </button>
              <button 
                onClick={() => setZoomLevel(1)}
                className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md text-stone-800 hover:bg-stone-900 hover:text-white transition-all text-xs font-bold"
                title="Reset Zoom"
              >
                1:1
              </button>
            </div>

            {/* Processing State */}
            {isProcessing && (
              <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-stone-900/60 backdrop-blur-md text-white transition-all duration-500">
                <div className="relative w-16 h-16 mb-4">
                  <div className="absolute inset-0 border-4 border-stone-100/30 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-t-white rounded-full animate-spin"></div>
                </div>
                <p className="text-sm font-medium tracking-widest uppercase animate-pulse">
                  {lang === 'zh' ? '正在重塑艺术...' : 'Reshaping Artistry...'}
                </p>
              </div>
            )}

            {/* Zoomable Image Container */}
            <div 
              ref={imageContainerRef}
              className="aspect-square flex items-center justify-center overflow-auto cursor-zoom-in scrollbar-hide"
            >
              <img 
                src={currentImageUrl} 
                alt="Art preview" 
                style={{ 
                  transform: `scale(${zoomLevel})`, 
                  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transformOrigin: 'center center'
                }}
                className="max-w-full max-h-full object-contain pointer-events-none"
              />
            </div>
          </div>
          
          <div className="flex justify-between items-center px-2">
             <button 
              onClick={resetImage}
              className="text-xs font-bold text-stone-400 uppercase tracking-widest hover:text-stone-900 transition-colors py-1 border-b border-transparent hover:border-stone-900"
            >
              {lang === 'zh' ? '还原最初面貌' : 'Restore Original'}
            </button>
            <span className="text-[10px] uppercase tracking-[0.2em] text-stone-300 font-bold">Studio Mode</span>
          </div>
          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Controls Section */}
        <div className="w-full lg:w-2/5 space-y-8 flex flex-col justify-center">
          <div className="space-y-3">
            <h4 className="text-3xl font-serif font-bold text-stone-900 leading-tight">
              {t.editWithAI}
            </h4>
            <div className="w-12 h-1 bg-stone-900 rounded-full"></div>
            <p className="text-stone-500 text-sm leading-relaxed">
              {lang === 'zh' 
                ? '利用 Gemini 2.5 Flash Image 的强大视觉能力。选择艺术风格或输入指令，为经典名作注入现代灵魂。' 
                : 'Harness Gemini 2.5 Flash Image. Select an art style or enter custom instructions to reimagine the classics.'}
            </p>
          </div>

          {/* Style Selector */}
          <div className="space-y-4">
            <p className="text-[10px] font-black tracking-widest uppercase text-stone-400">
              {lang === 'zh' ? '艺术风格选择' : 'Select Art Style'}
            </p>
            <div className="grid grid-cols-4 gap-2 max-h-[200px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-stone-300">
              {ART_STYLES.map(style => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style === selectedStyle ? null : style)}
                  className={`p-2 rounded-xl text-[10px] font-bold transition-all border
                    ${selectedStyle?.id === style.id 
                      ? 'bg-stone-900 text-white border-stone-900' 
                      : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-stone-400'}`}
                  title={lang === 'zh' ? style.description : style.description}
                >
                  {lang === 'zh' ? style.zhName : style.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative group">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={selectedStyle ? (lang === 'zh' ? `已选择：${selectedStyle.zhName}。可添加更多指令...` : `Selected: ${selectedStyle.name}. Add more instructions...`) : t.aiPromptPlaceholder}
                className="w-full h-32 p-6 text-sm bg-stone-50 border border-stone-200 rounded-2xl focus:ring-1 focus:ring-stone-900 focus:bg-white outline-none transition-all resize-none shadow-inner"
                disabled={isProcessing}
              />
              <div className="absolute bottom-4 right-4 text-[10px] text-stone-300 uppercase tracking-widest font-bold opacity-0 group-focus-within:opacity-100 transition-opacity">
                Prompt Active
              </div>
            </div>
            
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-2 rounded-lg text-xs italic">
                {error}
              </div>
            )}
            
            <button
              onClick={handleTransform}
              disabled={isProcessing || (!prompt.trim() && !selectedStyle)}
              className={`group relative w-full py-5 rounded-2xl text-sm font-black tracking-[0.3em] uppercase transition-all overflow-hidden shadow-lg active:scale-95
                ${isProcessing || (!prompt.trim() && !selectedStyle) 
                  ? 'bg-stone-200 text-stone-400 cursor-not-allowed shadow-none' 
                  : 'bg-stone-900 text-white hover:bg-stone-800'}`}
            >
              <span className="relative z-10">{isProcessing ? (lang === 'zh' ? '生成中...' : 'Generating...') : t.generate}</span>
              {!isProcessing && (prompt.trim() || selectedStyle) && (
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="p-5 bg-stone-50 rounded-2xl border border-stone-100 space-y-2">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Model</span>
                <p className="text-xs font-bold text-stone-700">Gemini 2.5 Flash</p>
             </div>
             <div className="p-5 bg-stone-50 rounded-2xl border border-stone-100 space-y-2">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Mode</span>
                <p className="text-xs font-bold text-stone-700">Visual Laboratory</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
