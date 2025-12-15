const Layout = ({ children }) => {
  return (
    // 1. MAIN CONTAINER: Full Viewport Width & Height
    <div className="w-screen h-screen flex flex-col bg-[#c0c0c0] font-sans overflow-hidden
      /* Global Scrollbar Styling */
      [&_*::-webkit-scrollbar]:w-4 
      [&_*::-webkit-scrollbar]:bg-[#c0c0c0] 
      [&_*::-webkit-scrollbar]:border-l-2 
      [&_*::-webkit-scrollbar]:border-white
      [&_*::-webkit-scrollbar-thumb]:bg-[#000080] 
      [&_*::-webkit-scrollbar-thumb]:border-2 
      [&_*::-webkit-scrollbar-thumb]:border-white 
      [&_*::-webkit-scrollbar-thumb]:shadow-[inset_2px_2px_0_gray]
    ">
      
      {/* 2. THE HEADER (Title Bar + Fake Toolbar) */}
      <header className="shrink-0 flex flex-col shadow-md z-50">
        
        {/* Title Bar */}
        <div className="bg-[#000080] text-white px-2 py-1 flex justify-between items-center select-none">
          <div className="flex items-center gap-2">
            {/* Netscape Icon Placeholder */}
            <div className="w-4 h-4 bg-gradient-to-br from-cyan-400 to-blue-600 border border-white animate-pulse"></div>
            <span className="font-bold font-sans tracking-wide text-sm md:text-base">
              NETSCAPE NAVIGATOR - [Big_Cats_Fan_Club]
            </span>
          </div>
          
          {/* Window Controls */}
          <div className="flex gap-1">
            <WindowButton>_</WindowButton>
            <WindowButton>❐</WindowButton>
            <WindowButton>X</WindowButton>
          </div>
        </div>

        {/* Browser Toolbar */}
        <div className="bg-[#c0c0c0] p-1 border-b-2 border-gray-600 border-t-2 border-white">
          
          {/* Menu Items */}
          <div className="hidden md:flex gap-4 text-sm px-2 mb-1">
            <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">File</span>
            <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">Edit</span>
            <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">View</span>
            <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">Go</span>
            <span className="underline cursor-pointer hover:bg-blue-800 hover:text-white px-1">Help</span>
          </div>
          
          {/* Address Bar Row */}
          <div className="flex items-center gap-2">
            <span className="text-gray-600 text-xs font-bold pl-1">Location:</span>
            <div className="flex-1 bg-white border-2 border-gray-500 border-inset p-1 shadow-inner flex items-center">
              <span className="mr-2 text-gray-400">🌐</span>
              <input 
                type="text" 
                readOnly 
                value="http://www.geocities.com/SunsetStrip/Alley/cat-wiki.html" 
                className="w-full outline-none font-mono text-sm text-blue-800 bg-transparent"
              />
            </div>
          </div>
        </div>
      </header>

      {/* 3. MAIN CONTENT (Expands to fill space) */}
      {/* 
         - flex-1: Takes up all remaining vertical space
         - flex-row: Lays out Sidebar and Page side-by-side
         - overflow-hidden: Prevents the whole window from scrolling; 
           (individual components like Navbar and CatWiki handle their own scrolling)
      */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative bg-white border-l-2 border-gray-600">
        {children}
      </div>

      {/* 4. STATUS BAR FOOTER */}
      <footer className="bg-[#c0c0c0] border-t-2 border-white px-2 py-1 text-xs font-mono flex justify-between shrink-0 shadow-[inset_0_1px_0_gray]">
        <div className="flex gap-4">
          <span className="border-r border-gray-500 pr-2">Document: Done</span>
          <span>Load time: 0.2s</span>
        </div>
        <div className="flex gap-2">
          <span className="text-gray-600">🔒 Secure</span>
          <span className="animate-blink text-green-700 font-bold">● ONLINE</span>
        </div>
      </footer>

    </div>
  );
};

// Helper for the top-right buttons
const WindowButton = ({ children }) => (
  <button className="w-5 h-5 bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black text-black text-xs flex items-center justify-center leading-none active:border-t-black active:border-l-black active:border-b-white active:border-r-white shadow-sm">
    {children}
  </button>
);

export default Layout;
