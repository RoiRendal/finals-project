import { useState, useEffect } from 'react';

// COMPONENTS (Reusable UI parts)
import Layout from './components/Layout';
import Navbar from './components/Navbar';

// PAGES (The main views)
import Welcome from './pages/Welcome';         
import CatWiki from './pages/CatWiki';         
import Quiz from './pages/Quiz';               
import PhotoGallery from './pages/PhotoGallery'; 
import Guestbook from './pages/Guestbook';     

function App() {
  const [activePage, setActivePage] = useState('home');
  const [speciesList, setSpeciesList] = useState([]); // <--- Data from DB goes here
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 1. FETCH DATA FROM API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/species');
        if (!response.ok) {
          throw new Error('Failed to connect to the Mainframe.');
        }
        const data = await response.json();
        setSpeciesList(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderContent = () => {
    if (activePage === 'home') return <Welcome />;
    if (activePage === 'quiz') return <Quiz />;
    if (activePage === 'gallery') return <PhotoGallery />;
    if (activePage === 'guestbook') return <Guestbook />;

    // Find the species data from our STATE, not the file
    const speciesData = speciesList.find(s => s.id === activePage);
    if (speciesData) return <CatWiki data={speciesData} />;

    return (
      <div className="flex items-center justify-center h-full flex-col bg-black text-green-500 font-mono">
        <h1 className="text-6xl font-bold animate-pulse">404</h1>
        <p className="mt-4">THE PAGE YOU REQUESTED IS LOST IN CYBERSPACE.</p>
        <button className="text-white underline mt-4" onClick={() => setActivePage('home')}>
          [ CLICK TO RETURN ]
        </button>
      </div>
    );
  };

  // 2. RETRO LOADING SCREEN
  if (loading) {
    return (
      <div className="min-h-screen bg-blue-900 text-white flex flex-col items-center justify-center font-mono">
        <div className="border-4 border-white p-8 bg-blue-800 shadow-[10px_10px_0px_black]">
          <h2 className="text-2xl mb-4 animate-pulse">CONNECTING TO SERVER...</h2>
          <div className="w-64 h-6 border-2 border-white p-1">
            <div className="h-full bg-green-400 animate-[width_2s_ease-in-out_infinite] w-full origin-left"></div>
          </div>
          <p className="mt-4 text-xs text-yellow-300">Dialing 56k Modem...</p>
        </div>
      </div>
    );
  }

  // 3. ERROR SCREEN
  if (error) {
    return (
      <div className="min-h-screen bg-red-900 text-white flex flex-col items-center justify-center font-mono p-4">
        <h1 className="text-4xl font-bold blink">SYSTEM ERROR</h1>
        <p className="mt-4 border-2 border-white p-4 bg-red-800">{error}</p>
        <p className="mt-2 text-sm">Please check if your Backend Server is running on Port 5000.</p>
      </div>
    );
  }

  return (
    <Layout>
      {/* Pass the fetched list to Navbar so it knows what buttons to make */}
      <Navbar 
        setPage={setActivePage} 
        activePage={activePage} 
        speciesList={speciesList} 
      />
      <main className="flex-1 relative h-full overflow-hidden">
        {renderContent()}
      </main>
    </Layout>
  );
}

export default App;
