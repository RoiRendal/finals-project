import { useRef, useEffect } from 'react';

const CatWiki = ({ data }) => {
  const topRef = useRef(null);

  // Scroll to top when data changes
  useEffect(() => {
    if (topRef.current) {
      topRef.current.scrollTop = 0;
    }
  }, [data.id]);

  const makeId = (text) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

  // --- NEW LOGIC: EXTRACT STATUS DYNAMICALLY ---
  // 1. Find the block with type 'stats'
  const statsBlock = data.content.find(block => block.type === 'stats');
  
  // 2. Get the specific text, or default to 'UNKNOWN' if missing
  const conservationStatus = statsBlock?.data["Conservation Status"] || "UNKNOWN";

  return (
    <div 
      ref={topRef}
      className="w-full h-full overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] bg-white scroll-smooth relative"
    >
      
      {/* 1. UPDATED DYNAMIC MARQUEE */}
      <div className="bg-black text-green-400 border-b-4 border-black p-1 overflow-hidden whitespace-nowrap shrink-0 sticky top-0 z-50 shadow-md">
        <div className="animate-marquee font-mono text-sm">
          +++ ACCESSING ARCHIVE: {data.name.toUpperCase()} +++ STATUS: {conservationStatus.toUpperCase()} +++ SOURCE: WIKIPEDIA_PDF_DEC_2025.TXT +++
        </div>
      </div>

      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        
        
        <div className="flex flex-col md:flex-row gap-6 items-center mb-8 border-b-4 border-double border-gray-400 pb-6">
          <div className="relative group">
            <div className="text-8xl md:text-9xl bg-gradient-to-br from-yellow-200 to-white border-4 border-black shadow-[8px_8px_0px_maroon] p-4 rotate-3 transition-transform group-hover:rotate-0">
              {data.emoji}
            </div>
            <div className="absolute -bottom-2 -right-2 bg-red-600 text-white text-xs px-2 border border-black font-mono animate-bounce">
              NEW!
            </div>
          </div>
          
          <div className="text-center md:text-left flex-1">
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-yellow-600 to-red-800 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] font-serif">
              {data.name}
            </h1>
            <p className="text-xl italic font-serif text-gray-600 mt-2">"{data.scientificName}"</p>
            <div className="flex gap-2 mt-4 justify-center md:justify-start">
              <span className="bg-blue-800 text-white px-2 py-1 border-2 border-blue-300 text-xs font-mono">
                Kingdom: Animalia
              </span>
              <span className="bg-blue-800 text-white px-2 py-1 border-2 border-blue-300 text-xs font-mono">
                Class: Mammalia
              </span>
            </div>
          </div>
        </div>

        {/* 3. TWO-COLUMN LAYOUT (Text Left, Sticky TOC Right) */}
        <div className="flex flex-col xl:flex-row gap-8 relative">
          
          {/* COLUMN A: MAIN CONTENT (Takes up remaining space) */}
          <div className="flex-1 order-2 xl:order-1 space-y-6 text-gray-800 min-w-0">
            {data.content.map((block, index) => {
              switch (block.type) {
                case 'intro':
                  return (
                    <div key={index} className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:text-red-800 font-serif text-lg leading-relaxed text-justify mb-6">
                      {block.text}
                    </div>
                  );

                case 'header':
                  return (
                    <div key={index} id={makeId(block.text)} className="mt-12 mb-4 scroll-mt-24 border-b-4 border-gray-800">
                      <h2 className="text-2xl md:text-3xl font-bold text-[#003366] mb-1 flex items-center gap-2 bg-yellow-200 inline-block px-2 transform -skew-x-6">
                        {block.text}
                      </h2>
                    </div>
                  );

                case 'sub-header':
                  return (
                    <h3 key={index} className="text-xl font-bold text-black mt-6 mb-2 font-mono bg-gray-200 inline-block px-2 border-l-4 border-gray-500 shadow-sm">
                      {block.text}
                    </h3>
                  );

                case 'paragraph':
                  return (
                    <p key={index} className="text-justify font-sans leading-7 mb-2 text-sm md:text-base">
                      {block.text}
                    </p>
                  );

                case 'quote':
                  return (
                    <blockquote key={index} className="bg-white border-4 border-double border-blue-800 p-4 my-4 font-serif italic text-gray-700 text-center shadow-[6px_6px_0px_rgba(0,0,0,0.2)]">
                      "{block.text}"
                      {block.source && <div className="text-xs font-bold not-italic mt-2 text-red-800">SOURCE: {block.source}</div>}
                    </blockquote>
                  );

                case 'warning':
                  return (
                    <div key={index} className="bg-red-100 border-2 border-red-600 p-2 my-4 flex gap-4 items-center animate-pulse shadow-[4px_4px_0px_red]">
                      <div className="text-3xl">⚠</div>
                      <div className="font-bold text-red-900 text-sm font-mono">{block.text}</div>
                    </div>
                  );

                case 'stats':
                  return (
                    <div key={index} className="bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black p-1 my-6 shadow-lg max-w-md mx-auto">
                      <div className="bg-blue-800 text-white font-bold text-center py-1 mb-1 font-mono text-sm">
                        📊 STAT_BLOCK.EXE
                      </div>
                      <table className="w-full text-left font-mono text-xs md:text-sm bg-white border border-gray-500">
                        <tbody>
                          {Object.entries(block.data).map(([key, value], i) => (
                            <tr key={key} className={i % 2 === 0 ? "bg-gray-100" : "bg-white"}>
                              <td className="p-2 border border-gray-400 font-bold text-blue-900 w-1/3 align-top">{key}</td>
                              <td className="p-2 border border-gray-400 text-black">{value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );

                case 'list':
                  return (
                    <div key={index} className="bg-yellow-50 border-2 border-black p-4 ml-4 md:ml-8 shadow-[4px_4px_0px_black]">
                      {block.title && <h4 className="font-bold underline mb-2 text-sm uppercase text-yellow-800">{block.title}</h4>}
                      <ul className="list-square pl-5 space-y-1 text-sm font-bold text-blue-900">
                        {block.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  );
                default: return null;
              }
            })}
          </div>

          {/* COLUMN B: STICKY TOC (On Desktop) */}
          <div className="xl:w-64 shrink-0 order-1 xl:order-2">
            <div className="sticky top-12">
               <div className="bg-[#FFFFCC] border-2 border-blue-800 p-2 shadow-[8px_8px_0px_rgba(0,0,0,0.5)]">
                <div className="bg-blue-800 text-white font-bold text-center mb-2 text-sm font-mono py-1 border border-white">
                  [ QUICK_NAV ]
                </div>
                <div className="border border-blue-300 p-2 bg-white h-auto max-h-[60vh] overflow-y-auto custom-scrollbar">
                  <ul className="text-xs font-bold font-mono space-y-2">
                    {data.content.filter(b => b.type === 'header').map((block, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-red-500">&gt;</span>
                        <a 
                          href={`#${makeId(block.text)}`} 
                          className="text-blue-700 hover:bg-blue-600 hover:text-white block w-full truncate transition-colors"
                        >
                          {block.text.toUpperCase()}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-2 text-[10px] text-center font-mono text-gray-500">
                  © 2025 CAT_WIKI
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Footer Nav */}
      <div className="text-center py-8 bg-gray-100 border-t-2 border-gray-400 mt-8">
        <button 
          onClick={() => topRef.current.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="text-blue-800 font-bold hover:bg-yellow-300 px-4 py-1 border-2 border-blue-800 shadow-[4px_4px_0px_black] active:translate-y-1 active:shadow-none transition-all"
        >
          [▲ RETURN TO TOP]
        </button>
      </div>
    </div>
  );
};

export default CatWiki;