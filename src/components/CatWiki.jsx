const CatWiki = ({ data }) => {
  if (!data) return <div className="p-4">Error loading data...</div>;

  return (
    <div className="bg-white border-2 border-gray-500 p-6 w-full h-full overflow-y-auto font-serif">
      {/* Main Header */}
      <div className="flex justify-between items-center border-b-4 border-black mb-6 pb-2">
        <h1 className="text-4xl font-bold text-blue-900">{data.name}</h1>
        <div className="text-5xl bg-gray-200 border-2 border-gray-400 p-1 rounded">
          {data.emoji}
        </div>
      </div>

      {/* Dynamic Content Renderer */}
      <div className="space-y-6">
        {data.content.map((block, index) => {
          switch (block.type) {
            
            case 'intro':
              return (
                <p key={index} className="text-xl font-bold italic text-gray-700 border-l-4 border-gray-400 pl-4">
                  {block.text}
                </p>
              );

            case 'stats':
              return (
                <div key={index} className="bg-gray-100 border-2 border-dashed border-gray-400 p-4 my-4">
                  <table className="w-full text-left border-collapse">
                    <tbody>
                      {Object.entries(block.data).map(([key, value]) => (
                        <tr key={key} className="border-b border-gray-300">
                          <th className="py-2 pr-4 font-bold text-blue-800 w-1/3">{key}:</th>
                          <td className="py-2 text-black">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );

            case 'header':
              return (
                <h2 key={index} className="text-2xl font-bold bg-blue-800 text-yellow-300 px-2 inline-block shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mt-4">
                  {block.text}
                </h2>
              );

            case 'paragraph':
              return (
                <p key={index} className="leading-relaxed text-lg text-justify">
                  {block.text}
                </p>
              );

            case 'list':
              return (
                <div key={index} className="bg-yellow-50 border border-yellow-200 p-4">
                  {block.title && <h3 className="font-bold underline mb-2">{block.title}</h3>}
                  <ul className="list-square pl-6 space-y-1">
                    {block.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              );

            default:
              return null;
          }
        })}
      </div>
      
      {/* Footer / Citation style */}
      <div className="mt-12 pt-4 border-t-2 border-gray-300 text-xs text-center text-gray-500 font-mono">
        Last Updated: 2025-12-04 | Source: ENCYCLOPEDIA_CD_ROM.ISO
      </div>
    </div>
  );
};

export default CatWiki;
