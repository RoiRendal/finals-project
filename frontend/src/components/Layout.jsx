const Layout = ({ children }) => {
  return (
    <div className="min-h-screen p-2 md:p-6 flex flex-col items-center justify-center
      /* --- RETRO SCROLLBAR DEFINITION (Pure Tailwind) --- */
      [&_*::-webkit-scrollbar]:w-4 
      [&_*::-webkit-scrollbar]:bg-[#c0c0c0] 
      [&_*::-webkit-scrollbar]:border-l-2 
      [&_*::-webkit-scrollbar]:border-white
      [&_*::-webkit-scrollbar-thumb]:bg-[#000080] 
      [&_*::-webkit-scrollbar-thumb]:border-2 
      [&_*::-webkit-scrollbar-thumb]:border-white 
      [&_*::-webkit-scrollbar-thumb]:shadow-[inset_2px_2px_0_gray]
    ">
      
      {/* The "Monitor" Container */}
      <div className="w-full max-w-6xl bg-[#c0c0c0] border-t-4 border-l-4 border-white border-b-4 border-r-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,0.7)] flex flex-col h-[95vh] md:h-[85vh]">
        
        {/* ... (Keep the rest of your Title Bar and Content exactly the same) ... */}
        
        {/* Title Bar */}
        <div className="bg-[#000080] text-white px-2 py-1 flex justify-between items-center select-none font-bold font-sans text-sm md:text-base gradient-title">
          <div className="flex items-center gap-2">
            <span>🌐 NETSCAPE: [ BIG_CATS_FAN_CLUB ]</span>
          </div>
          <div className="flex gap-1">
            <button className="w-5 h-5 bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black text-black text-xs leading-none active:border-t-black active:border-l-black">_</button>
            <button className="w-5 h-5 bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black text-black text-xs leading-none active:border-t-black active:border-l-black">❐</button>
            <button className="w-5 h-5 bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black text-black text-xs leading-none active:border-t-black active:border-l-black">X</button>
          </div>
        </div>

        {/* Fake Browser Toolbar */}
        <div className="bg-[#c0c0c0] p-2 border-b-2 border-gray-500 flex flex-col gap-2">
          <div className="hidden md:flex gap-4 text-sm underline px-2">
            <span>File</span><span>Edit</span><span>View</span><span>Go</span><span>Help</span>
          </div>
          <div className="flex items-center gap-2 bg-white border-2 border-gray-500 inset-shadow p-1">
            <span className="text-gray-500 text-xs md:text-sm">Location:</span>
            <input 
              type="text" 
              readOnly 
              value="http://www.geocities.com/SunsetStrip/Alley/cat-wiki.html" 
              className="w-full outline-none font-mono text-xs md:text-sm text-blue-800 bg-transparent"
            />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden border-2 border-gray-600 border-t-black m-2 bg-white">
          {children}
        </div>

        {/* Footer Status Bar */}
        <div className="bg-[#c0c0c0] border-t-2 border-white px-2 py-1 text-xs font-mono flex justify-between">
          <span>Document: Done</span>
          <span className="animate-blink text-green-700 font-bold">● ONLINE</span>
        </div>
      </div>
      
      {/* Copyright Footer */}
      <div className="text-white font-mono text-xs mt-4 text-center">
        BEST VIEWED WITH INTERNET EXPLORER 4.0 • 800x600 RESOLUTION
      </div>
    </div>
  );
};

export default Layout;
