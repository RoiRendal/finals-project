import { useState, useEffect, useRef } from 'react';

// Images
import tigerImg from '../assets/cats/tiger.png';
import lionImg from '../assets/cats/lion.png';
import jaguarImg from '../assets/cats/jaguar.png';
import cougarImg from '../assets/cats/cougar.png';
import snowLeoImg from '../assets/cats/snow_leopard.png';

const INITIAL_CATS = [
  { id: 1, src: tigerImg, alt: "Cool Tiger" },
  { id: 2, src: lionImg, alt: "Roaring Lion" },
  { id: 3, src: jaguarImg, alt: "Spotted Jaguar" },
  { id: 4, src: cougarImg, alt: "Mountain Lion" },
  { id: 5, src: snowLeoImg, alt: "Snow Leopard" },
];

const Welcome = () => {
  const containerRef = useRef(null);

  const [stickers, setStickers] = useState(() => {
    // 1. RESPONSIVE SPAWNING LOGIC
    // We check the window width to ensure cats don't spawn off-screen.
    const containerWidth = window.innerWidth < 768 ? window.innerWidth - 50 : 600; 
    
    return INITIAL_CATS.map(cat => ({
      ...cat,
      // Random X is now limited by the container width (minus image size approx 120px)
      x: Math.random() * (containerWidth - 120) + 10, 
      y: Math.random() * 200 + 10, // Keep them relatively high up initially
      rotate: Math.random() * 60 - 30,
      zIndex: Math.floor(Math.random() * 10),
    }));
  });

  const [dragState, setDragState] = useState(null);

  const handleMouseDown = (e, id) => {
    e.preventDefault();
    e.stopPropagation(); // Stop bubbling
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
    <div className="w-full h-full overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/checkered-pattern.png')] bg-gray-100 p-4 md:p-6 flex flex-col items-center select-none">
      
      {/* HEADER */}
      <div className="border-4 border-double border-red-600 p-2 mb-6 bg-yellow-200 animate-pulse z-10 shadow-lg">
        <h1 className="text-2xl md:text-5xl font-bold text-center text-red-600 font-retro uppercase tracking-tighter">
          ⚠ Welcome to the Jungle ⚠
        </h1>
      </div>

      <p className="text-center font-mono max-w-lg mb-8 bg-white border border-black p-4 shadow-[6px_6px_0px_rgba(0,0,0,0.2)] z-10 relative text-sm md:text-base">
        Hello and welcome to my <b>FINALS PROJECT</b>! This represents the <span className="animate-rainbow font-bold">ULTIMATE COLLECTION</span> of knowledge regarding the genus Panthera.
      </p>

      {/* UPDATES BOX */}
      <div className="w-full max-w-md bg-gray-200 border-2 border-gray-500 p-1 mb-8 z-10 relative">
        <div className="bg-blue-800 text-white text-xs px-1 font-bold">updates.txt</div>
        <div className="bg-white border border-gray-400 h-24 overflow-y-scroll p-2 font-mono text-xs">
          <p>12/11/25 - Added Drag & Drop engine (v1.1)</p>
          <p>12/10/25 - Fixed mobile clipping issues.</p>
          <p>12/09/25 - Started the project.</p>
        </div>
      </div>

      {/* --- DRAGGABLE AREA --- */}
      {/* 
          CSS FIX: 
          1. 'overflow-auto': Adds scrollbars inside this box if cats are out of bounds.
          2. 'w-full': Takes full width of the parent.
          3. 'h-[50vh]': Height is 50% of the viewport (responsive).
      */}
      <div 
        ref={containerRef}
        className="w-full max-w-4xl border-4 border-dashed border-gray-400 bg-blue-50 p-4 relative h-[50vh] min-h-[400px] mb-8 overflow-auto shadow-inner"
      >
        <div className="sticky top-0 left-0 inline-block bg-yellow-300 text-black px-2 border border-black font-bold z-50 pointer-events-none mb-4">
           📸 PHOTO_DUMP_FOLDER (Drag items!)
        </div>

        {/* We wrap the cats in a div that acts as the coordinate space */}
        <div className="relative w-full h-full min-w-[300px] min-h-[300px]">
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
                className="w-24 md:w-48 transition-shadow duration-200 drop-shadow-[5px_5px_0px_rgba(0,0,0,0.5)] active:drop-shadow-[15px_15px_0px_rgba(0,0,0,0.3)] active:scale-105"
            />
            ))}
        </div>

        <div className="absolute bottom-2 right-2 text-xs text-gray-400 font-mono pointer-events-none sticky">
          system_ready... OK
        </div>
      </div>

      <div className="flex gap-4 z-10">
        <img src="https://web.archive.org/web/20090829023727/http://geocities.com/Heartland/Bluffs/6282/construction_bar.gif" alt="Construction Bar" className="h-4" />
      </div>
    </div>
  );
};

export default Welcome;
