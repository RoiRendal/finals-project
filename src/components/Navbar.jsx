import { speciesList } from '../data/moreCats';

const Navbar = ({ setPage, activePage }) => {
  return (
    <aside className="w-full md:w-56 bg-gray-300 border-r-2 border-b-2 border-gray-500 border-t-white border-l-white p-2 flex flex-col gap-2 shrink-0 h-full overflow-y-auto">
      <div className="text-center font-bold bg-blue-900 text-white mb-2 py-1 shadow-sm">
        [ MAIN MENU ]
      </div>
      
      {/* Static Links */}
      <NavButton 
        label="🏠 Home Base" 
        onClick={() => setPage('home')} 
        isActive={activePage === 'home'} 
      />
      
      <div className="border-b border-gray-500 my-1"></div>
      
      {/* Dynamic Links from Data File */}
      {speciesList.map((animal) => (
        <NavButton
          key={animal.id}
          label={animal.navLabel}
          onClick={() => setPage(animal.id)}
          isActive={activePage === animal.id}
        />
      ))}

      <div className="border-b border-gray-500 my-1"></div>

      {/* Static Quiz Link */}
      <NavButton 
        label="❓ Trivia Quiz" 
        onClick={() => setPage('quiz')} 
        isActive={activePage === 'quiz'} 
      />
    </aside>
  );
};

// Helper component to keep code clean
const NavButton = ({ label, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`
      w-full text-left px-2 py-1 border-2 font-bold text-sm transition-all
      ${isActive 
        ? 'bg-blue-800 text-white border-white border-inset' 
        : 'bg-gray-200 text-black border-gray-400 border-outset hover:bg-white hover:text-blue-800'
      }
    `}
  >
    {label}
  </button>
);

export default Navbar;
