import { useState, useEffect } from 'react';

const Guestbook = () => {
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  /* Read from LocalStorage when component mounts */
  useEffect(() => {
    const savedData = localStorage.getItem('bigCatsGuestbook');
    if (savedData) {
      setEntries(JSON.parse(savedData));
    }
  }, []);

  /* Write to LocalStorage whenever 'entries' changes */
  useEffect(() => {
    localStorage.setItem('bigCatsGuestbook', JSON.stringify(entries));
  }, [entries]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry = {
      id: Date.now(),
      name: name,
      message: message,
      date: new Date().toLocaleString(),
      avatar: Math.random() > 0.5 ? '🦁' : '🐯' /* Random avatar */
    };

    /* Add new entry to the TOP of the list */
    setEntries([newEntry, ...entries]);
    
    /* Clear inputs */
    setName('');
    setMessage('');
  };

  const handleDelete = (id) => {
    const confirm = window.confirm("ADMIN ACTION: Delete this entry?");
    if (confirm) {
      setEntries(entries.filter(entry => entry.id !== id));
    }
  }

  return (
    <div className="w-full h-full overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-black text-white p-4 font-mono">
      
      {/* FLASHY HEADER */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 animate-pulse font-retro tracking-widest drop-shadow-[4px_4px_0px_red]">
          ✎ SIGN MY GUESTBOOK ✎
        </h1>
        <div className="mt-2 text-cyan-300 text-sm">
          Let us know which Big Cat is your favorite!!!
        </div>
        <div className="w-full h-1 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 my-4"></div>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* LEFT COLUMN: THE FORM */}
        <div className="w-full md:w-1/3">
          <div className="bg-gray-300 border-t-4 border-l-4 border-white border-b-4 border-r-4 border-gray-800 p-1">
            <div className="bg-blue-900 text-white font-bold px-2 py-1 mb-2 flex justify-between items-center">
              <span>New_Entry.exe</span>
              <button className="bg-gray-300 text-black border border-black px-1 text-xs">X</button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-2 flex flex-col gap-4">
              <div>
                <label className="block text-black font-bold mb-1 text-sm">Name / Handle:</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border-2 border-gray-600 border-inset bg-white text-black px-1 font-sans"
                  placeholder="CoolCat99"
                  maxLength={20}
                />
              </div>

              <div>
                <label className="block text-black font-bold mb-1 text-sm">Message:</label>
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full h-32 border-2 border-gray-600 border-inset bg-white text-black px-1 font-sans resize-none"
                  placeholder="Type your message here..."
                  maxLength={100}
                />
              </div>

              <button 
                type="submit"
                className="bg-gray-300 text-black font-bold py-2 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-800 active:border-t-gray-800 active:border-l-gray-800 active:border-b-white active:border-r-white active:translate-y-1"
              >
                💾 SIGN GUESTBOOK
              </button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <img src="https://media.tenor.com/On7kvXwcxQIAAAAj/spinning-star-star.gif" className="inline-block w-8 mx-2" />
            <img src="https://media.tenor.com/On7kvXwcxQIAAAAj/spinning-star-star.gif" className="inline-block w-8 mx-2" />
            <img src="https://media.tenor.com/On7kvXwcxQIAAAAj/spinning-star-star.gif" className="inline-block w-8 mx-2" />
          </div>
        </div>

        {/* RIGHT COLUMN: THE ENTRIES */}
        <div className="w-full md:w-2/3">
          <div className="bg-white/10 border-2 border-cyan-500 p-4 h-[600px] overflow-y-auto custom-scrollbar">
            
            {entries.length === 0 ? (
              <div className="text-center text-gray-400 mt-20">
                <p>No entries yet...</p>
                <p className="animate-blink">BE THE FIRST!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {entries.map((entry) => (
                  <div key={entry.id} className="bg-yellow-100 text-black border-2 border-black shadow-[8px_8px_0px_rgba(255,255,255,0.5)] p-2 relative">
                    {/* Retro "Tape" at top */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-400/50 rotate-1"></div>
                    
                    <div className="flex justify-between items-start border-b border-black/20 pb-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl bg-white border border-black rounded p-1">{entry.avatar}</span>
                        <div>
                          <span className="font-bold text-blue-800 block leading-none">{entry.name}</span>
                          <span className="text-[10px] text-gray-500 font-sans">{entry.date}</span>
                        </div>
                      </div>
                      <span className="text-xs text-gray-400 font-mono">#{entry.id.toString().slice(-4)}</span>
                    </div>
                    
                    <p className="font-serif text-lg leading-tight break-words">
                      {entry.message}
                    </p>

                    {/* Admin Delete Button (Just for show/functionality) */}
                    <button 
                      onClick={() => handleDelete(entry.id)}
                      className="absolute bottom-1 right-1 text-[10px] text-red-500 hover:bg-red-200 px-1 border border-transparent hover:border-red-500 cursor-pointer"
                    >
                      [del]
                    </button>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default Guestbook;
