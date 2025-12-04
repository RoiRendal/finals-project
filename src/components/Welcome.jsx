const Welcome = () => {
  return (
    <div className="w-full h-full overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/checkered-pattern.png')] bg-gray-100 p-6 flex flex-col items-center">
      
      {/* HEADER */}
      <div className="border-4 border-double border-red-600 p-2 mb-6 bg-yellow-200 animate-pulse z-10 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
        <h1 className="text-2xl md:text-5xl font-bold text-center text-red-600 font-retro uppercase tracking-tighter">
          ⚠ Welcome to the Jungle ⚠
        </h1>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center mb-8">
        <img 
            src="https://media.tenor.com/On7kvXwcxQIAAAAj/spinning-star-star.gif" 
            alt="Star" 
            className="w-12 h-12"
        />
        <p className="text-center md:text-left font-mono max-w-lg bg-white border border-black p-4 shadow-[6px_6px_0px_rgba(0,0,0,0.2)]">
            Hello and welcome to my <b>FINALS PROJECT</b>! This represents the <span className="animate-rainbow font-bold">ULTIMATE COLLECTION</span> of knowledge regarding the genus Panthera.
        </p>
        <img 
            src="https://media.tenor.com/On7kvXwcxQIAAAAj/spinning-star-star.gif" 
            alt="Star" 
            className="w-12 h-12"
        />
      </div>

      {/* UPDATES BOX */}
      <div className="w-full max-w-md bg-gray-200 border-2 border-gray-500 p-1 mb-8">
        <div className="bg-blue-800 text-white text-xs px-1 font-bold flex justify-between">
            <span>updates.txt</span>
            <span>X</span>
        </div>
        <div className="bg-white border border-gray-400 h-32 overflow-y-scroll p-2 font-mono text-xs leading-5">
          <p className="font-bold text-red-600">NEW: Added Photo Gallery to Extras!</p>
          <p>12/11/25 - Moved Drag engine to separate page.</p>
          <p>12/10/25 - Fixed mobile clipping issues.</p>
          <p>12/09/25 - Started the project.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-center mt-4">
        <div className="bg-white border-2 border-black p-2 shadow-lg rotate-2">
            <div className="text-4xl">🦁</div>
            <div className="text-xs font-bold mt-1">LION.HTML</div>
        </div>
        <div className="bg-white border-2 border-black p-2 shadow-lg -rotate-2">
            <div className="text-4xl">🐯</div>
            <div className="text-xs font-bold mt-1">TIGER.HTML</div>
        </div>
      </div>

      <div className="mt-12 flex gap-4">
        <img src="https://web.archive.org/web/20090829023727/http://geocities.com/Heartland/Bluffs/6282/construction_bar.gif" alt="Construction Bar" className="h-4" />
      </div>
    </div>
  );
};

export default Welcome;
