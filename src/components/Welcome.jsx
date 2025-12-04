const Welcome = () => {
  return (
    <div className="w-full h-full overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/checkered-pattern.png')] bg-gray-100 p-6 flex flex-col items-center">
      
      <div className="border-4 border-double border-red-600 p-2 mb-6 bg-yellow-200 animate-pulse">
        <h1 className="text-3xl md:text-5xl font-bold text-center text-red-600 font-retro uppercase tracking-tighter">
          ⚠ Welcome to the Jungle ⚠
        </h1>
      </div>

      <p className="text-center font-mono max-w-lg mb-8 bg-white border border-black p-4 shadow-[6px_6px_0px_rgba(0,0,0,0.2)]">
        Hello and welcome to my <b>FINALS PROJECT</b>! This represents the <span className="animate-rainbow font-bold">ULTIMATE COLLECTION</span> of knowledge regarding the genus Panthera.
      </p>

      <div className="grid grid-cols-2 gap-8 mb-8">
        <div className="flex flex-col items-center gap-2">
          <div className="w-32 h-32 bg-blue-500 border-4 border-outset border-gray-400 flex items-center justify-center text-5xl text-white shadow-lg">
            🦁
          </div>
          <span className="bg-black text-white px-2 text-xs">lion_pic.jpg</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="w-32 h-32 bg-orange-500 border-4 border-outset border-gray-400 flex items-center justify-center text-5xl text-white shadow-lg">
            🐯
          </div>
          <span className="bg-black text-white px-2 text-xs">tiger_pic.bmp</span>
        </div>
      </div>

      <div className="w-full max-w-md bg-gray-200 border-2 border-gray-500 p-1">
        <div className="bg-blue-800 text-white text-xs px-1 font-bold">updates.txt</div>
        <div className="bg-white border border-gray-400 h-32 overflow-y-scroll p-2 font-mono text-xs">
          <p>12/10/25 - Added Tiger facts!</p>
          <p>12/09/25 - Started the project.</p>
          <p>12/08/25 - Learned React + Tailwind.</p>
          <p>12/01/25 - Thought about cats.</p>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <img src="https://web.archive.org/web/20090829023727/http://geocities.com/Heartland/Bluffs/6282/construction_bar.gif" alt="Construction Bar" className="h-4" />
      </div>
    </div>
  );
};

export default Welcome;
