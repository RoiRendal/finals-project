import { useState, useEffect, useRef } from 'react';

/* Images */
import tigerImg from '../assets/cats/photo_gallery/tiger.png';
import lionImg from '../assets/cats/photo_gallery/lion.png';
import jaguarImg from '../assets/cats/photo_gallery/jaguar.png';
import cougarImg from '../assets/cats/photo_gallery/cougar.png';
import snowLeoImg from '../assets/cats/photo_gallery/snow_leopard.png';
import cheetahImg from '../assets/cats/photo_gallery/cheetah.png';

const INITIAL_CATS = [
  { id: 1, src: tigerImg, alt: "Cool Tiger" },
  { id: 2, src: lionImg, alt: "Roaring Lion" },
  { id: 3, src: jaguarImg, alt: "Spotted Jaguar" },
  { id: 4, src: cougarImg, alt: "Mountain Lion" },
  { id: 5, src: snowLeoImg, alt: "Snow Leopard" },
  { id: 6, src: cheetahImg, alt: "Speedy Cheetah" },
];

const PhotoGallery = () => {
  const containerRef = useRef(null);

  /* STATE: Responsive Spawning Logic */
  const [stickers, setStickers] = useState(() => {
    // Check available width/height (fallback to standard desktop size if unavailable)
    const winW = typeof window !== 'undefined' ? window.innerWidth : 800;
    const winH = typeof window !== 'undefined' ? window.innerHeight : 600;

    /*
    Logic: 
    - On mobile (<768), spawn within a smaller width.
    - On desktop, use more space.
    - Subtract padding (150px) to prevent spawning on the scrollbar edge.
    */
    const spawnW = winW < 768 ? winW - 50 : winW - 200;
    const spawnH = winH < 600 ? 400 : winH - 300; /* Keep them in the upper/middle area initially */

    return INITIAL_CATS.map(cat => ({
      ...cat,
      /* Ensure X is at least 10px, max spawnW */
      x: Math.random() * (Math.max(spawnW, 200)) + 10, 
      y: Math.random() * (Math.max(spawnH, 200)) + 10, 
      rotate: Math.random() * 60 - 30,
      zIndex: Math.floor(Math.random() * 10),
    }));
  });

  const [dragState, setDragState] = useState(null);

  const handleMouseDown = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    const cat = stickers.find(s => s.id === id);
    
    bringToFront(id);

    setDragState({
      id: id,
      startX: e.clientX,
      startY: e.clientY,
      initialCatX: cat.x,
      initialCatY: cat.y,
    });
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!dragState) return;

      const deltaX = e.clientX - dragState.startX;
      const deltaY = e.clientY - dragState.startY;

      setStickers(prev => prev.map(cat => {
        if (cat.id !== dragState.id) return cat;
        return {
          ...cat,
          x: dragState.initialCatX + deltaX,
          y: dragState.initialCatY + deltaY
        };
      }));
    };

    const handleMouseUp = () => {
      setDragState(null);
    };

    if (dragState) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragState]);

  const bringToFront = (id) => {
    setStickers(prev => {
      const maxZ = Math.max(...prev.map(s => s.zIndex));
      return prev.map(cat => 
        cat.id === id ? { ...cat, zIndex: maxZ + 1 } : cat
      );
    });
  };

  return (
    <div className="w-full h-full flex flex-col bg-[url('https://www.transparenttextures.com/patterns/graph-paper.png')] bg-blue-50">
      
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-600 text-white p-2 border-b-4 border-black flex justify-between items-center shadow-md shrink-0">
        <h2 className="font-bold font-retro text-xl tracking-wider">📸 MULTIMEDIA_GALLERY.EXE</h2>
        <span className="text-xs font-mono bg-black px-2 text-green-400 animate-pulse">Running...</span>
      </div>

      {/* Toolbar */}
      <div className="bg-gray-300 border-b-2 border-gray-500 p-1 flex gap-2 text-sm font-bold shrink-0">
        <button className="px-3 py-1 bg-gray-200 border-2 border-white border-b-gray-600 border-r-gray-600 active:border-t-gray-600 active:bg-gray-300">File</button>
        <button className="px-3 py-1 bg-gray-200 border-2 border-white border-b-gray-600 border-r-gray-600 active:border-t-gray-600 active:bg-gray-300">View</button>
        <div className="ml-auto text-gray-600 italic px-2 hidden md:block">Drag images to rearrange!</div>
      </div>

      {/* 
         FIXED CONTAINER:
         1. overflow-auto: Enables scrolling if content (or dragged cat) goes out of bounds.
         2. relative: Needed for absolute children.
      */}
      <div 
        ref={containerRef}
        className="flex-1 w-full relative overflow-auto"
      >
        {/* 
           FIXED CANVAS:
           We create a "virtual canvas" with a minimum height.
           This ensures there is always space to drop items, even on mobile.
        */}
        <div className="relative w-full h-full min-h-[600px] min-w-[300px]">
            {stickers.map((cat) => (
            <img 
                key={cat.id}
                src={cat.src} 
                alt={cat.alt}
                onMouseDown={(e) => handleMouseDown(e, cat.id)}
                style={{
                transform: `translate(${cat.x}px, ${cat.y}px) rotate(${cat.rotate}deg)`,
                zIndex: cat.zIndex,
                cursor: dragState?.id === cat.id ? 'grabbing' : 'grab',
                position: 'absolute',
                top: 0,
                left: 0,
                }}
                className="w-32 md:w-56 transition-shadow duration-200 drop-shadow-[8px_8px_0px_rgba(0,0,0,0.5)] active:drop-shadow-[15px_15px_0px_rgba(0,0,0,0.3)] active:scale-105"
            />
            ))}
        </div>
      </div>

      {/* Footer Status */}
      <div className="bg-gray-300 border-t-2 border-white p-1 text-xs font-mono shrink-0 z-20">
        Status: {stickers.length} objects loaded. Memory: 64MB OK.
      </div>
    </div>
  );
};

export default PhotoGallery;
