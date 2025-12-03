const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-gray-200 border-4 border-gray-400 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        {/* Title Bar */}
        <div className="bg-blue-800 text-white px-2 py-1 flex justify-between items-center select-none">
          <span className="font-bold tracking-wider">BIG_CATS_FAN_CLUB.EXE</span>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-gray-300 border border-black text-black text-xs flex items-center justify-center cursor-pointer">_</div>
            <div className="w-4 h-4 bg-gray-300 border border-black text-black text-xs flex items-center justify-center cursor-pointer">X</div>
          </div>
        </div>
        
        {/* Content Body */}
        <div className="p-4 flex flex-col md:flex-row gap-4 h-[80vh] overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
