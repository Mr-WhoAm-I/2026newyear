
import React from 'react';
import { ComicSticker } from '../types';

interface StickerProps {
  sticker: ComicSticker;
}

const Sticker: React.FC<StickerProps> = ({ sticker }) => {
  return (
    <div
      className={`fixed z-50 pointer-events-none select-none px-4 py-2 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-white font-black italic comic-font text-3xl transition-opacity duration-1000 animate-bounce uppercase ${sticker.color}`}
      style={{
        left: sticker.x,
        top: sticker.y,
        transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
        opacity: 0,
        animation: 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards, fadeOut 1.5s ease-in forwards'
      }}
    >
      {sticker.text}
      <style>{`
        @keyframes popIn {
          from { transform: translate(-50%, -50%) rotate(\${sticker.rotation}deg) scale(0); opacity: 1; }
          to { transform: translate(-50%, -50%) rotate(\${sticker.rotation}deg) scale(\${sticker.scale}); opacity: 1; }
        }
        @keyframes fadeOut {
          0% { opacity: 1; }
          70% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Sticker;
