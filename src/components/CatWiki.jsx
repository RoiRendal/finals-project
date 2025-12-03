const CatWiki = ({ data }) => {
  return (
    <div className="bg-white border-2 border-gray-500 p-4 w-full h-full overflow-y-auto">
      <h2 className="text-3xl font-bold bg-blue-800 text-white inline-block px-2 mb-4">
        {data.name}
      </h2>
      
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="bg-gray-200 border-2 border-black p-2 w-full md:w-1/2 flex items-center justify-center text-9xl bg-gradient-to-br from-gray-300 to-gray-100">
          {data.emoji}
        </div>
        
        <div className="w-full md:w-1/2">
          <table className="w-full border-2 border-black">
            <tbody>
              <tr className="bg-gray-300">
                <td className="border border-black p-1 font-bold">Speed</td>
                <td className="border border-black p-1">{data.speed}</td>
              </tr>
              <tr>
                <td className="border border-black p-1 font-bold">Habitat</td>
                <td className="border border-black p-1">{data.habitat}</td>
              </tr>
              <tr className="bg-gray-300">
                <td className="border border-black p-1 font-bold">Status</td>
                <td className="border border-black p-1 text-red-600 font-bold">{data.status}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="border-t-2 border-black pt-2">
        <h3 className="font-bold text-xl underline decoration-wavy decoration-blue-500 mb-2">Fun Facts:</h3>
        <ul className="list-disc pl-5 space-y-2">
          {data.facts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CatWiki;
