import { speciesList } from '../data/moreCats';

const Navbar = ({ setPage, activePage }) => {
  return (
    <aside className="w-full md:w-64 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] bg-blue-100 border-b-4 md:border-b-0 md:border-r-4 border-black p-4 flex flex-col gap-3 shrink-0 h-auto max-h-48 md:max-h-full md:h-full overflow-y-auto">
      
      <div className="text-center border-4 border-double border-blue-800 bg-yellow-300 p-2 mb-2 rotate-1 shadow-lg">
        <h2 className="font-bold text-red-600 text-xl animate-pulse">NAVIGATION</h2>
      </div>

      <NavButton 
        label="🏠 HOME BASE" 
        onClick={() => setPage('home')} 
        isActive={activePage === 'home'} 
        color="bg-green-300"
      />
      
      <div className="text-center text-blue-500 font-bold my-1 tracking-widest text-xs">~*~ SPECIES ~*~</div>
      
      {speciesList.map((animal) => (
        <NavButton
          key={animal.id}
          label={animal.navLabel}
          onClick={() => setPage(animal.id)}
          isActive={activePage === animal.id}
          color="bg-pink-300"
        />
      ))}

      <div className="text-center text-blue-500 font-bold my-1 tracking-widest text-xs">~*~ EXTRAS ~*~</div>

      <NavButton 
        label="❓ TRIVIA QUIZ" 
        onClick={() => setPage('quiz')} 
        isActive={activePage === 'quiz'} 
        color="bg-cyan-300"
      />

      {/* NEW GALLERY BUTTON */}
      <NavButton 
        label="📸 PHOTO GALLERY" 
        onClick={() => setPage('gallery')} 
        isActive={activePage === 'gallery'} 
        color="bg-purple-300"
      />

      <NavButton 
        label="✎ GUESTBOOK" 
        onClick={() => setPage('guestbook')} 
        isActive={activePage === 'guestbook'} 
        color="bg-orange-300"
      />

      <div className="mt-auto pt-6 text-center">
        <div className="text-xs font-bold mb-1">YOU ARE VISITOR NUMBER:</div>
        <div className="bg-black text-red-600 font-mono text-lg border-4 border-gray-400 inline-block px-3 tracking-widest shadow-inner">
          014832
        </div>
      </div>
    </aside>
  );
};

const NavButton = ({ label, onClick, isActive, color }) => (
  <button
    onClick={onClick}
    className={`
      w-full text-left px-3 py-2 border-t-2 border-l-2 border-b-4 border-r-4 border-black font-bold font-mono text-sm uppercase transition-transform
      ${isActive 
        ? 'bg-blue-800 text-yellow-300 translate-y-1 border-b-2 border-r-2' 
        : `${color} text-black hover:bg-white hover:text-blue-800 active:translate-y-1 active:border-b-2 active:border-r-2`
      }
    `}
  >
    {isActive && <span className="mr-2">➤</span>}
    {label}
  </button>
);

export default Navbar;
