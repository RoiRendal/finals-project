import { useState } from 'react';
import Layout from './components/layout';
import Navbar from './components/Navbar';
import Welcome from './components/Welcome';
import CatWiki from './components/CatWiki';
import Quiz from './components/Quiz';

// Data for the wiki pages
const catData = {
  lion: {
    name: "The Lion",
    emoji: "🦁",
    speed: "80 km/h",
    habitat: "Grasslands",
    status: "Vulnerable",
    facts: [
      "Lions are the only cats that live in groups called prides.",
      "A lion's roar can be heard from 5 miles away.",
      "Female lions do 90% of the hunting."
    ]
  },
  tiger: {
    name: "The Tiger",
    emoji: "🐯",
    speed: "65 km/h",
    habitat: "Rainforests",
    status: "Endangered",
    facts: [
      "Tigers are the largest wild cat species in the world.",
      "Every tiger has a unique pattern of stripes, like a fingerprint.",
      "Unlike most cats, tigers love to swim!"
    ]
  },
  cheetah: {
    name: "The Cheetah",
    emoji: "🐆",
    speed: "120 km/h",
    habitat: "Savannahs",
    status: "Vulnerable",
    facts: [
      "The cheetah is the fastest land animal.",
      "They cannot roar; instead, they purr and chirp.",
      "They have distinctive black 'tear marks' running from their eyes."
    ]
  }
};

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderContent = () => {
    switch (activePage) {
      case 'home': return <Welcome />;
      case 'quiz': return <Quiz />;
      case 'lion': return <CatWiki data={catData.lion} />;
      case 'tiger': return <CatWiki data={catData.tiger} />;
      case 'cheetah': return <CatWiki data={catData.cheetah} />;
      default: return <Welcome />;
    }
  };

  return (
    <Layout>
      <Navbar setPage={setActivePage} />
      <main className="flex-1 bg-gray-400 border-2 border-gray-600 p-1 shadow-inner h-full overflow-hidden">
        {renderContent()}
      </main>
    </Layout>
  );
}

export default App;
