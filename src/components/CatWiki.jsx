import { useRef } from 'react'; // 1. Import useRef

const CatWiki = ({ data }) => {
  const scrollContainerRef = useRef(null); // 2. Create the ref

  const scrollToTop = () => {
    // 3. The function to scroll the container
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    // 4. Attach ref to the main scrolling div
    <div 
      ref={scrollContainerRef}
      className="w-full h-full overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] bg-white"
    >
      
      {/* ... (Header Marquee and Content same as before) ... */}
      <div className="bg-black text-green-400 border-b-4 border-black p-1 overflow-hidden whitespace-nowrap">
        <div className="animate-marquee font-mono text-sm">
          +++ READING ABOUT: {data.name.toUpperCase()} +++ DO NOT FEED THE ANIMALS +++ {data.name.toUpperCase()} FACTS LOADED +++
        </div>
      </div>

      <div className="p-4 md:p-8">
        {/* Retro Header */}
        <div className="flex flex-col md:flex-row gap-4 items-center mb-8 border-b-4 border-double border-gray-400 pb-6">
          <div className="text-8xl md:text-9xl bg-gradient-to-br from-blue-200 to-white border-4 border-black shadow-[8px_8px_0px_purple] p-4 rotate-3">
            {data.emoji}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-red-600 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              {data.name}
            </h1>
            <span className="bg-yellow-300 text-black px-2 text-sm border border-black italic">
              Scientifically verified info!
            </span>
          </div>
        </div>

        {/* Content Blocks */}
        <div className="space-y-6">
          {data.content.map((block, index) => {
             // ... (Keep existing block rendering logic) ...
             switch (block.type) {
              case 'intro':
                return (
                  <div key={index} className="bg-blue-100 border-l-8 border-blue-600 p-4 font-serif text-lg italic shadow-md">
                    "{block.text}"
                  </div>
                );

              case 'stats':
                return (
                  <fieldset key={index} className="border-4 border-groove border-gray-300 p-4 bg-gray-50 my-6">
                    <legend className="px-2 font-bold text-blue-800 bg-gray-200 border border-gray-400">📊 VITAL_STATS.XLS</legend>
                    <table className="w-full text-left font-mono text-sm md:text-base">
                      <tbody>
                        {Object.entries(block.data).map(([key, value], i) => (
                          <tr key={key} className={i % 2 === 0 ? "bg-white" : "bg-gray-200"}>
                            <td className="p-2 border border-gray-400 font-bold text-red-800">{key}</td>
                            <td className="p-2 border border-gray-400 text-black">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </fieldset>
                );

              case 'header':
                return (
                  <div key={index} className="flex items-center gap-2 mt-8 mb-4">
                    <img src="https://media.tenor.com/On7kvXwcxQIAAAAj/spinning-star-star.gif" className="w-6 h-6" alt="*" />
                    <h2 className="text-2xl font-bold bg-purple-700 text-white px-4 py-1 shadow-[4px_4px_0px_black]">
                      {block.text}
                    </h2>
                  </div>
                );

              case 'paragraph':
                return (
                  <p key={index} className="text-justify font-mono leading-7 mb-4">
                    {block.text}
                  </p>
                );

              case 'list':
                return (
                  <div key={index} className="bg-yellow-100 border-2 border-dashed border-red-500 p-4 rotate-1">
                    {block.title && <h3 className="font-bold underline text-red-600 mb-2 decoration-wavy">{block.title}</h3>}
                    <ul className="list-disc pl-6 space-y-1 font-bold">
                      {block.items.map((item, i) => (
                        <li key={i} className="marker:text-blue-600">{item}</li>
                      ))}
                    </ul>
                  </div>
                );
              default: return null;
            }
          })}
        </div>
      </div>
      
      <div className="text-center py-8">
        <button 
          onClick={scrollToTop} 
          className="text-blue-800 underline text-sm hover:bg-yellow-300 cursor-pointer"
        >
          [▲ Back to Top]
        </button>
      </div>
    </div>
  );
};

export default CatWiki;
