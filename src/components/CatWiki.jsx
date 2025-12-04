// src/components/CatWiki.jsx
import { useRef, useState, useEffect } from 'react';

const CatWiki = ({ data }) => {
  const scrollContainerRef = useRef(null);
  const [showToc, setShowToc] = useState(true);

  // Auto-scroll to top when data changes (e.g. switching from Lion to Tiger)
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [data.id]);

  const scrollToTop = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Generate Table of Contents based on 'header' blocks
  const tocItems = data.content
    .map((block, index) => block.type === 'header' ? { text: block.text, id: `sec-${index}` } : null)
    .filter(Boolean);

  return (
    <div 
      ref={scrollContainerRef}
      className="w-full h-full overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] bg-white scroll-smooth"
    >
      
      {/* Marquee Header */}
      <div className="bg-black text-green-400 border-b-4 border-black p-1 overflow-hidden whitespace-nowrap sticky top-0 z-50">
        <div className="animate-marquee font-mono text-sm">
          +++ ENCYCLOPEDIA ENTRY: {data.name.toUpperCase()} +++ SOURCE: WIKIPEDIA_ARCHIVE_2025.PDF +++ STATUS: {data.status.toUpperCase()} +++
        </div>
      </div>

      <div className="p-4 md:p-8 max-w-5xl mx-auto">
        
        {/* Title Section */}
        <div className="flex flex-col md:flex-row gap-6 items-start mb-8 border-b-4 border-double border-gray-400 pb-6">
          <div className="text-8xl bg-gradient-to-br from-yellow-200 to-white border-4 border-outset border-gray-400 p-2 shadow-xl">
            {data.emoji}
          </div>
          <div className="flex-1">
            <h1 className="text-5xl md:text-7xl font-bold text-blue-900 drop-shadow-[3px_3px_0px_rgba(0,0,0,0.2)] font-retro">
              {data.name}
            </h1>
            <div className="font-serif italic text-xl text-gray-600 mt-2">
              (Scientific Name: {data.scientificName})
            </div>
            <div className="mt-4 flex gap-2">
               <span className="bg-red-600 text-white px-2 py-1 font-bold border-2 border-black shadow-[2px_2px_0px_black] text-xs">
                 Status: {data.status}
               </span>
               <span className="bg-blue-600 text-white px-2 py-1 font-bold border-2 border-black shadow-[2px_2px_0px_black] text-xs">
                 Range: {data.range}
               </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT: Main Article */}
          <div className="flex-1 space-y-6">
            {data.content.map((block, index) => {
              switch (block.type) {
                case 'intro':
                  return (
                    <div key={index} className="first-letter:text-5xl first-letter:font-bold first-letter:text-blue-900 first-letter:float-left first-letter:mr-2 text-justify font-serif text-lg leading-relaxed">
                      {block.text}
                    </div>
                  );

                case 'stats':
                  return (
                    <fieldset key={index} className="border-2 border-black bg-gray-100 p-4 shadow-[4px_4px_0px_gray]">
                      <legend className="bg-blue-800 text-white px-2 font-bold font-mono">📊 VITAL_STATISTICS</legend>
                      <table className="w-full text-sm font-mono border-collapse">
                        <tbody>
                          {Object.entries(block.data).map(([k, v], i) => (
                            <tr key={k} className={i % 2 === 0 ? "bg-white" : "bg-gray-200"}>
                              <td className="border border-gray-400 p-1 font-bold text-blue-900">{k}</td>
                              <td className="border border-gray-400 p-1">{v}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </fieldset>
                  );

                case 'header':
                  return (
                    <div key={index} id={`sec-${index}`} className="scroll-mt-16">
                      <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-blue-600 text-white px-4 py-1 mt-8 mb-4 border-l-8 border-yellow-400 shadow-md flex items-center gap-2">
                        <span>📂</span> {block.text}
                      </h2>
                    </div>
                  );

                case 'paragraph':
                  return <p key={index} className="text-justify font-serif leading-7 mb-2 text-gray-800">{block.text}</p>;

                case 'list':
                  return (
                    <div key={index} className="bg-yellow-50 border border-yellow-200 p-4 ml-4">
                      {block.title && <h3 className="font-bold underline mb-2">{block.title}</h3>}
                      <ul className="list-disc pl-5 space-y-1 font-bold text-sm text-gray-800">
                        {block.items.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                  );

                case 'image':
                  return (
                    <div key={index} className="my-6 border-4 border-outset border-gray-300 bg-gray-200 p-1 w-full md:w-3/4 mx-auto">
                      <div className="bg-black h-48 md:h-64 w-full flex items-center justify-center text-gray-500 overflow-hidden relative group">
                        {/* Placeholder for real images since we don't have files */}
                        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center text-4xl">
                            {block.altEmoji || "📷"}
                        </div>
                        <span className="relative z-10 font-mono text-xs text-white bg-black/50 px-2">
                            [IMG: {block.src}]
                        </span>
                      </div>
                      <div className="text-center font-mono text-xs p-2 bg-gray-100 border-t border-gray-400">
                        {block.caption}
                      </div>
                    </div>
                  );
                
                case 'quote':
                   return (
                     <blockquote key={index} className="border-l-4 border-blue-800 pl-4 italic text-gray-600 my-4 bg-gray-50 p-2">
                       "{block.text}"
                     </blockquote>
                   );

                default: return null;
              }
            })}
             {/* Footer Citation */}
            <div className="mt-12 pt-4 border-t-2 border-gray-400 text-xs text-gray-500 font-mono">
                <p>REFERENCES:</p>
                <p>1. Wikipedia Contributors, "Lion," Wikipedia, The Free Encyclopedia.</p>
                <p>2. Schaller, G. B. (1972). The Serengeti Lion.</p>
                <div className="mt-2 text-center">
                    <button onClick={scrollToTop} className="text-blue-800 underline font-bold cursor-pointer hover:bg-yellow-200 px-2">
                        [▲ RETURN TO TOP]
                    </button>
                </div>
            </div>
          </div>

          {/* RIGHT: Sidebar / TOC (Hidden on mobile, sticky on desktop) */}
          <div className="hidden lg:block w-64 shrink-0">
             <div className="sticky top-12 border-4 border-outset border-gray-300 bg-gray-200 shadow-[8px_8px_0px_rgba(0,0,0,0.5)]">
                <div 
                    className="bg-blue-800 text-white font-bold p-1 px-2 cursor-pointer flex justify-between items-center"
                    onClick={() => setShowToc(!showToc)}
                >
                    <span>CONTENTS.TXT</span>
                    <span>{showToc ? '▼' : '▲'}</span>
                </div>
                {showToc && (
                    <div className="p-2 bg-white border-t-2 border-gray-400 max-h-[70vh] overflow-y-auto">
                        <ul className="space-y-1 font-mono text-xs">
                            {tocItems.map((item) => (
                                <li key={item.id}>
                                    <button 
                                        onClick={() => scrollToSection(item.id)}
                                        className="text-blue-800 hover:underline hover:bg-yellow-200 text-left w-full truncate"
                                    >
                                        {item.text}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CatWiki;
