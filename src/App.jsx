// src/App.jsx
import { useState } from 'react';
import Layout from './components/Layout';
import Navbar from './components/Navbar';
import Welcome from './components/Welcome';
import CatWiki from './components/CatWiki';
import Quiz from './components/Quiz';
import { speciesList } from './data/moreCats'; // Import the data

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderContent = () => {
    // 1. Check for static pages
    if (activePage === 'home') return <Welcome />;
    if (activePage === 'quiz') return <Quiz />;

    // 2. Search for dynamic species data
    const speciesData = speciesList.find(s => s.id === activePage);

    // 3. If found, render the Wiki with that data
    if (speciesData) {
      return <CatWiki data={speciesData} />;
    }

    // 4. Fallback (404 Not Found style)
    return (
      <div className="flex items-center justify-center h-full flex-col">
        <h1 className="text-4xl font-bold text-red-600 blink">404 ERROR</h1>
        <p>File not found on server.</p>
        <button className="text-blue-800 underline mt-4" onClick={() => setActivePage('home')}>
          Return Home
        </button>
      </div>
    );
  };

  return (
    <Layout>
      <Navbar setPage={setActivePage} activePage={activePage} />
      <main className="flex-1 bg-gray-400 border-2 border-gray-600 border-t-black border-l-black p-1 shadow-inner h-full overflow-hidden relative">
        {renderContent()}
      </main>
    </Layout>
  );
}

export default App;
