import { useState } from 'react';

const questions = [
  {
    question: "Which big cat is known for being the fastest land animal?",
    options: ["Lion", "Cheetah", "Leopard", "Garfield"],
    answer: "Cheetah"
  },
  {
    question: "What is a group of lions called?",
    options: ["A Pack", "A Herd", "A Pride", "A Gang"],
    answer: "A Pride"
  },
  {
    question: "Which is the largest big cat species?",
    options: ["Tiger", "Lion", "Jaguar", "Leopard"],
    answer: "Tiger"
  }
];

const Quiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleNext = () => {
    if (selected === questions[currentQ].answer) {
      setScore(score + 1);
    }
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto flex flex-col items-center md:py-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-purple-100 p-4">
      
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-1 shadow-[10px_10px_0px_rgba(0,0,0,1)] rotate-1 mb-8 mt-4 md:mt-0 shrink-0">
        <div className="bg-yellow-300 border-2 border-black px-6 py-2">
          <h2 className="text-3xl font-bold text-black font-retro tracking-wider drop-shadow-md">
            ❓ TRIVIA ZONE ❓
          </h2>
        </div>
      </div>

      {showResult ? (
        <div className="text-center bg-white p-8 border-4 border-black shadow-[15px_15px_0px_rgba(0,0,0,0.5)] max-w-md w-full mb-8">
          <p className="text-xl mb-4 font-mono">=== GAME OVER ===</p>
          <div className="text-6xl mb-6">
            {score > 1 ? "🏆" : "💀"}
          </div>
          <p className="text-2xl font-bold mb-6">
            SCORE: <span className="text-red-600 text-4xl">{score}</span> / {questions.length}
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-green-500 text-white font-bold py-3 border-t-4 border-l-4 border-green-300 border-b-4 border-r-4 border-green-800 active:border-0"
          >
            PLAY AGAIN?
          </button>
        </div>
      ) : (
        <div className="w-full max-w-lg bg-white border-4 border-black p-1 shadow-[8px_8px_0px_gray] mb-8">
          <div className="bg-blue-800 text-white font-bold p-2 flex justify-between">
            <span>QUESTION #{currentQ + 1}</span>
            <span>{questions.length - currentQ - 1} REMAINING</span>
          </div>
          
          <div className="p-6">
            <div className="text-xl font-bold mb-6 font-serif leading-tight">
              {questions[currentQ].question}
            </div>
            
            <div className="space-y-3">
              {questions[currentQ].options.map((opt) => (
                <label key={opt} className={`
                  flex items-center gap-3 cursor-pointer p-3 border-2 font-bold transition-all
                  ${selected === opt 
                    ? 'bg-yellow-200 border-black shadow-[4px_4px_0px_black] -translate-y-1' 
                    : 'bg-gray-100 border-gray-300 hover:bg-white hover:border-gray-500'
                  }
                `}>
                  <input 
                    type="radio" 
                    name="quiz" 
                    value={opt} 
                    checked={selected === opt}
                    onChange={(e) => setSelected(e.target.value)}
                    className="accent-black w-5 h-5"
                  />
                  {opt}
                </label>
              ))}
            </div>

            <button 
              onClick={handleNext}
              disabled={!selected}
              className="mt-8 w-full bg-red-600 text-white font-bold py-2 border-t-4 border-l-4 border-red-400 border-b-4 border-r-4 border-red-900 disabled:opacity-50 disabled:cursor-not-allowed active:border-t-red-900 active:border-l-red-900 active:translate-y-1"
            >
              LOCK IN ANSWER
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;
