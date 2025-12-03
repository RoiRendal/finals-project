const Navbar = ({ setPage }) => {
  const links = [
    { id: 'home', label: '🏠 Home Base' },
    { id: 'lion', label: '🦁 The Lion' },
    { id: 'tiger', label: '🐯 The Tiger' },
    { id: 'cheetah', label: '🐆 The Cheetah' },
    { id: 'quiz', label: '❓ Trivia Quiz' },
  ];

  return (
    <aside className="w-full md:w-48 bg-gray-300 border-2 border-gray-500 p-2 flex flex-col gap-2 shrink-0">
      <div className="text-center font-bold border-b-2 border-gray-500 mb-2 pb-1">
        NAVIGATION
      </div>
      {links.map((link) => (
        <button
          key={link.id}
          onClick={() => setPage(link.id)}
          className="bg-blue-100 hover:bg-yellow-200 text-blue-800 border-2 border-blue-800 p-1 text-left font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,255,0.5)] active:translate-y-1 active:shadow-none transition-all"
        >
          {link.label}
        </button>
      ))}
      
      <div className="mt-auto pt-4 text-center">
        <div className="text-xs mb-1">Visitors:</div>
        <div className="bg-black text-red-500 font-mono border-2 border-gray-500 inline-block px-2 py-1">
          09284
        </div>
      </div>
    </aside>
  );
};

export default Navbar;
