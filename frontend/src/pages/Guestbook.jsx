import { useState, useEffect } from 'react';

const Guestbook = () => {
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  
  // EDITING STATE
  const [editingId, setEditingId] = useState(null); // ID of the entry being edited
  const [editText, setEditText] = useState('');     // The text inside the edit box

  // UI States
  const [status, setStatus] = useState('IDLE'); 
  const [errorMsg, setErrorMsg] = useState('');

  // 1. FETCH (GET)
  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/guestbook');
        const data = await res.json();
        setEntries(data);
      } catch (err) {
        console.error("Guestbook load error:", err);
      }
    };
    fetchEntries();
  }, []);

  // 2. CREATE (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setStatus('LOADING');

    const newEntry = {
      name: name,
      message: message,
      avatar: Math.random() > 0.5 ? '🦁' : '🐯'
    };

    try {
      const res = await fetch('http://localhost:5000/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEntry)
      });

      if (!res.ok) throw new Error('Server rejected the message.');

      const savedEntry = await res.json();
      setEntries([savedEntry, ...entries]);
      setName('');
      setMessage('');
      setStatus('SUCCESS');
      setTimeout(() => setStatus('IDLE'), 3000);

    } catch (err) {
      setStatus('ERROR');
      setErrorMsg(err.message);
    }
  };

  // 3. DELETE (DELETE)
  const handleDelete = async (id) => {
    if(!window.confirm("ADMIN: Delete this entry permanently?")) return;

    try {
      await fetch(`http://localhost:5000/api/guestbook/${id}`, { method: 'DELETE' });
      setEntries(entries.filter(entry => entry._id !== id));
    } catch (err) {
      alert("Failed to delete entry.");
    }
  };

  // 4. PREPARE EDIT (UI Only)
  const startEditing = (entry) => {
    setEditingId(entry._id);
    setEditText(entry.message);
  };

  // 5. UPDATE (PUT) - The New Requirement
  const handleUpdate = async (id) => {
    if (!editText.trim()) return;

    try {
      const res = await fetch(`http://localhost:5000/api/guestbook/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: editText })
      });

      if (!res.ok) throw new Error('Update failed');

      const updatedEntry = await res.json();

      // Update the specific item in the list
      setEntries(entries.map(entry => 
        entry._id === id ? updatedEntry : entry
      ));

      setEditingId(null); // Exit edit mode
    } catch (err) {
      alert("Failed to update message.");
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] bg-black text-white p-4 font-mono">
      
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 animate-pulse font-retro tracking-widest drop-shadow-[4px_4px_0px_red]">
          ✎ SIGN MY GUESTBOOK ✎
        </h1>
        <div className="mt-2 text-cyan-300 text-sm">
          Powered by MongoDB & Express
        </div>
        <div className="w-full h-1 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 my-4"></div>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* LEFT COLUMN: FORM */}
        <div className="w-full md:w-1/3">
          <div className="bg-gray-300 border-t-4 border-l-4 border-white border-b-4 border-r-4 border-gray-800 p-1 sticky top-4">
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
                disabled={status === 'LOADING'}
                className={`
                  font-bold py-2 border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-800 active:translate-y-1
                  ${status === 'LOADING' ? 'bg-gray-400 cursor-wait' : 'bg-gray-300 hover:bg-gray-200 text-black'}
                  ${status === 'SUCCESS' ? '!bg-green-500 !text-white' : ''}
                  ${status === 'ERROR' ? '!bg-red-500 !text-white' : ''}
                `}
              >
                {status === 'IDLE' && '💾 SIGN GUESTBOOK'}
                {status === 'LOADING' && 'UPLOADING...'}
                {status === 'SUCCESS' && '✅ SENT!'}
                {status === 'ERROR' && '❌ ERROR'}
              </button>

              {status === 'ERROR' && (
                <div className="text-red-600 text-xs font-bold bg-white p-1 border border-red-600">
                  {errorMsg}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: ENTRIES LIST */}
        <div className="w-full md:w-2/3">
          <div className="bg-white/10 border-2 border-cyan-500 p-4 h-[600px] overflow-y-auto custom-scrollbar">
            
            {entries.length === 0 ? (
              <div className="text-center text-gray-400 mt-20">
                <p>Connecting to Database...</p>
                <p className="animate-blink">...OR NO ENTRIES YET</p>
              </div>
            ) : (
              <div className="space-y-6">
                {entries.map((entry) => (
                  <div key={entry._id} className="bg-yellow-100 text-black border-2 border-black shadow-[8px_8px_0px_rgba(255,255,255,0.5)] p-2 relative group">
                    
                    {/* Header Line */}
                    <div className="flex justify-between items-start border-b border-black/20 pb-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl bg-white border border-black rounded p-1">{entry.avatar}</span>
                        <div>
                          <span className="font-bold text-blue-800 block leading-none">{entry.name}</span>
                          <span className="text-[10px] text-gray-500 font-sans">
                            {new Date(entry.createdAt).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* EDIT MODE vs VIEW MODE */}
                    {editingId === entry._id ? (
                      <div className="flex gap-2">
                        <textarea 
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="w-full h-16 border border-blue-500 p-1 font-serif text-lg leading-tight"
                          maxLength={100}
                        />
                        <div className="flex flex-col gap-1">
                          <button onClick={() => handleUpdate(entry._id)} className="bg-green-500 text-white text-xs px-2 py-1 border border-black">OK</button>
                          <button onClick={() => setEditingId(null)} className="bg-red-500 text-white text-xs px-2 py-1 border border-black">X</button>
                        </div>
                      </div>
                    ) : (
                      <p className="font-serif text-lg leading-tight break-words">
                        {entry.message}
                      </p>
                    )}

                    {/* ACTION BUTTONS */}
                    <div className="absolute bottom-1 right-1 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {editingId !== entry._id && (
                        <>
                          <button 
                            onClick={() => startEditing(entry)}
                            className="text-[10px] text-blue-600 hover:bg-blue-200 px-1 border border-transparent hover:border-blue-500 cursor-pointer"
                          >
                            [edit]
                          </button>
                          <button 
                            onClick={() => handleDelete(entry._id)}
                            className="text-[10px] text-red-500 hover:bg-red-200 px-1 border border-transparent hover:border-red-500 cursor-pointer"
                          >
                            [delete]
                          </button>
                        </>
                      )}
                    </div>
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
