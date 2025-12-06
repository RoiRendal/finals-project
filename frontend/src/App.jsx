import { useState } from 'react';
import Layout from './components/Layout';
import Navbar from './components/Navbar';
import Welcome from './components/Welcome';
import CatWiki from './components/CatWiki';
import Quiz from './components/Quiz';
import PhotoGallery from './components/PhotoGallery';
import Guestbook from './components/Guestbook';
import { speciesList } from './data/moreCats';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderContent = () => {
    switch (activePage) {
        case 'home': return <Welcome />;
        case 'quiz': return <Quiz />;
        case 'gallery': return <PhotoGallery />;
        case 'guestbook': return <Guestbook />;
        default: 
            // Check dynamic species
            const speciesData = speciesList.find(s => s.id === activePage);
            if (speciesData) return <CatWiki data={speciesData} />;
            
            // 404
            return (
                <div className="flex items-center justify-center h-full flex-col bg-black text-green-500 font-mono">
                    <h1 className="text-6xl font-bold animate-pulse">404</h1>
                    <p className="mt-4">THE PAGE YOU REQUESTED IS LOST IN CYBERSPACE.</p>
                    <button className="text-white underline mt-4" onClick={() => setActivePage('home')}>
                    [ CLICK TO RETURN ]
                    </button>
                </div>
            );
    }
  };

  return (
    <Layout>
      <Navbar setPage={setActivePage} activePage={activePage} />
      {/* Added 'relative' to ensure absolute positioning works inside children if needed */}
      <main className="flex-1 relative h-full overflow-hidden">
        {renderContent()}
      </main>
    </Layout>
  );
}

export default App;