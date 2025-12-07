import { useState } from 'react';
// REMOVED: import { speciesList } from '../data/moreCats'; 

// ADD: speciesList prop here
const Navbar = ({ setPage, activePage, speciesList }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSpecies = speciesList.filter(animal => 
    animal.navLabel.toLowerCase().includes(searchTerm.toLowerCase()) || 
    animal.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="w-full md:w-64 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] bg-blue-100 border-b-4 md:border-b-0 md:border-r-4 border-black p-4 flex flex-col gap-3 shrink-0 h-auto max-h-48 md:max-h-full md:h-full overflow-y-auto">
      
      {/* ... (Header and Static Links remain the same) ... */}
      <div className="text-center border-4 border-double border-blue-800 bg-yellow-300 p-2 mb-2 rotate-1 shadow-lg">
        <h2 className="font-bold text-red-600 text-xl animate-pulse">NAVIGATION</h2>
      </div>

      <NavButton 
        label="🏠 HOME BASE" 
        onClick={() => setPage('home')} 
        isActive={activePage === 'home'} 
        color="bg-green-300"
      />
      
      <div className="text-center text-blue-500 font-bold my-1 tracking-widest text-xs">~*~ SPECIES DATABASE ~*~</div>
      
      {/* SEARCH BAR */}
      <div className="bg-gray-200 p-1 border-2 border-gray-500 border-outset">
        <input 
          type="text" 
          placeholder="🔎 Find a cat..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border-2 border-gray-600 border-inset p-1 font-mono text-xs bg-white text-black focus:bg-yellow-50 outline-none placeholder:text-gray-400"
        />
      </div>

      {/* RENDER FILTERED LIST (Now using props) */}
      <div className="flex flex-col gap-2">
        {filteredSpecies.length > 0 ? (
          filteredSpecies.map((animal) => (
            <NavButton
              key={animal.id} // Ensure your DB objects have unique IDs
              label={animal.navLabel}
              onClick={() => setPage(animal.id)}
              isActive={activePage === animal.id}
              color="bg-pink-300"
            />
          ))
        ) : (
          <div className="text-xs font-mono text-red-600 text-center border border-red-600 bg-red-100 p-1">
            ERROR: SPECIES_NOT_FOUND
          </div>
        )}
      </div>

      <div className="text-center text-blue-500 font-bold my-1 tracking-widest text-xs">~*~ EXTRAS ~*~</div>

      {/* ... (Rest of Extras buttons remain the same) ... */}
      <NavButton 
        label="❓ TRIVIA QUIZ" 
        onClick={() => setPage('quiz')} 
        isActive={activePage === 'quiz'} 
        color="bg-cyan-300"
      />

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

      {/* Hit Counter */}
      <div className="mt-auto pt-6 text-center">
        <div className="text-xs font-bold mb-1">YOU ARE VISITOR NUMBER:</div>
        <div className="bg-black text-red-600 font-mono text-lg border-4 border-gray-400 inline-block px-3 tracking-widest shadow-inner">
          014832
        </div>
        <div className="mt-2 text-[10px] text-blue-800 underline cursor-pointer">Email Webmaster</div>
      </div>
    </aside>
  );
};

// ... (NavButton helper remains the same) ...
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
