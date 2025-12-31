import React, { useState, useEffect, useCallback } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Sticker from './components/Sticker';
import { ComicSticker, Wish } from './types';
import { COMIC_COLORS, COMIC_WORDS, COMIC_WISHES } from './constants';

const App: React.FC = () => {
  const [stickers, setStickers] = useState<ComicSticker[]>([]);
  const [isGiftOpened, setIsGiftOpened] = useState(false);
  const [wish, setWish] = useState<Wish>({ text: "", isGenerating: false });

  // Функция для создания случайного стикера в любой части экрана
  const createRandomSticker = useCallback((x?: number, y?: number) => {
    const randomWord = COMIC_WORDS[Math.floor(Math.random() * COMIC_WORDS.length)];
    const randomColor = COMIC_COLORS[Math.floor(Math.random() * COMIC_COLORS.length)];
    
    const newSticker: ComicSticker = {
      id: Math.random() + Date.now(),
      text: randomWord,
      x: x ?? Math.random() * window.innerWidth,
      y: y ?? Math.random() * window.innerHeight,
      rotation: (Math.random() - 0.5) * 60,
      color: randomColor,
      scale: 0.7 + Math.random() * 0.8,
    };

    setStickers((prev) => [...prev, newSticker]);
    
    setTimeout(() => {
      setStickers((prev) => prev.filter((s) => s.id !== newSticker.id));
    }, 2500);
  }, []);

  // Эффект для случайного появления слов в фоне
  useEffect(() => {
    const interval = setInterval(() => {
      // Создаем стикер только если страница активна (не спамим в фоне)
      if (!document.hidden) {
        createRandomSticker();
      }
    }, 1000); // Появляется каждые 3 секунды

    return () => clearInterval(interval);
  }, [createRandomSticker]);

  const handleScreenClick = (e: React.MouseEvent) => {
    createRandomSticker(e.clientX, e.clientY);
  };

  const handleOpenGift = () => {
    setIsGiftOpened(true);
    const randomIndex = Math.floor(Math.random() * COMIC_WISHES.length);
    setWish({ text: COMIC_WISHES[randomIndex], isGenerating: false });

    // "ВЗРЫВ" — теперь распределен по всему экрану
    const burstCount = 20; // Увеличили количество для эффекта
    for (let i = 0; i < burstCount; i++) {
        setTimeout(() => {
            // Чтобы не закрывать текст, будем чаще генерировать стикеры по краям экрана
            // Но оставим полную случайность для "хаоса"
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;

            // Логика: если стикер попал в центр, где текст, уменьшаем его масштаб или пропускаем
            const isCenter = x > window.innerWidth * 0.25 && x < window.innerWidth * 0.75 &&
                           y > window.innerHeight * 0.3 && y < window.innerHeight * 0.7;

            const sticker: ComicSticker = {
                id: Date.now() + i,
                text: COMIC_WORDS[Math.floor(Math.random() * COMIC_WORDS.length)],
                x: x,
                y: y,
                rotation: (Math.random() - 0.5) * 100,
                color: COMIC_COLORS[Math.floor(Math.random() * COMIC_COLORS.length)],
                scale: isCenter ? 0.6 : 1.2, // В центре стикеры будут меньше
            };
            
            setStickers(prev => [...prev, sticker]);
            setTimeout(() => {
                setStickers((prev) => prev.filter((s) => s.id !== sticker.id));
            }, 2000);
        }, i * 30);
    }
  };

  return (
    <div 
      className="relative min-h-screen w-full bg-[#fde047] cursor-crosshair overflow-hidden flex flex-col items-center justify-center p-4 select-none"
      onClick={handleScreenClick}
    >
      <div className="absolute inset-0 halftone pointer-events-none" />
      <ParticleCanvas />

      <div className="relative z-20 max-w-4xl w-full text-center flex flex-col items-center gap-8">
        <div className="bg-red-600 border-8 border-black p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] -rotate-2 transform transition-transform hover:rotate-0 mb-8">
          <h1 className="comic-title text-4xl md:text-6xl text-white uppercase tracking-tighter drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
            С НОВЫМ 2026 ГОДОМ!
          </h1>
        </div>

        {/* Контентная панель с более высоким z-index, чтобы быть выше фоновых стикеров */}
        <div className="z-30 bg-white border-8 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] rotate-1 transform relative max-w-2xl">
          {!isGiftOpened ? (
            <div className="flex flex-col items-center gap-6">
              <p className="comic-font text-3xl md:text-4xl text-black">
                ЭЙ, КРАСОТКА! <br/> 
                <span className="text-red-600 font-black">ТВОЙ СУПЕРГЕРОЙ</span> ПРИГОТОВИЛ СЮРПРИЗ!
              </p>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenGift();
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white border-4 border-black p-6 text-4xl comic-font uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all group"
              >
                ОТКРЫТЬ ПОДАРОК!
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-6 animate-in zoom-in duration-500">
               <div className="bg-pink-100 border-4 border-dashed border-pink-500 p-6 relative">
                  <div className="absolute -top-8 -left-8 bg-pink-500 text-white p-2 border-4 border-black rotate-12 comic-font text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    KISS!
                  </div>
                  <p className="comic-font text-2xl md:text-4xl text-black leading-tight">
                    {wish.text}
                  </p>
               </div>
               
               <button
                 onClick={(e) => {
                   e.stopPropagation();
                   handleOpenGift();
                 }}
                 className="bg-green-600 hover:bg-green-700 text-white border-4 border-black px-8 py-3 text-2xl comic-font uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all"
               >
                 ЕЩЕ ПОЗДРАВЛЕНИЕ!
               </button>
            </div>
          )}
        </div>

        <div className="mt-8 bg-black text-white px-6 py-2 rotate-1 shadow-[4px_4px_0px_0px_#ef4444]">
          <p className="comic-font text-2xl italic">
            МЫ – ЛУЧШАЯ КОМАНДА ВО ВСЕЛЕННОЙ!
          </p>
        </div>
      </div>

      {stickers.map((s) => (
        <Sticker key={s.id} sticker={s} />
      ))}
    </div>
  );
};

export default App;