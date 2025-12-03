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
    <div className="bg-white border-2 border-gray-500 p-6 w-full h-full flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-6 text-purple-700 bg-yellow-300 px-2 border-2 border-purple-700 -rotate-2">
        THE TRIVIA CHALLENGE
      </h2>

      {showResult ? (
        <div className="text-center bg-gray-100 p-8 border-4 border-double border-black">
          <p className="text-xl mb-4">Game Over!</p>
          <p className="text-3xl font-bold mb-4">
            You scored: <span className="text-blue-600">{score} / {questions.length}</span>
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-green-600 text-white px-4 py-2 border-b-4 border-r-4 border-green-900 active:border-0 active:translate-y-1"
          >
            Play Again
          </button>
        </div>
      ) : (
        <div className="w-full max-w-md">
          <div className="mb-4 font-bold">Question {currentQ + 1} of {questions.length}</div>
          <div className="bg-blue-50 border-2 border-blue-200 p-4 mb-4 font-serif text-lg">
            {questions[currentQ].question}
          </div>
          
          <div className="space-y-2 mb-6">
            {questions[currentQ].options.map((opt) => (
              <label key={opt} className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 p-2 border border-transparent hover:border-gray-300">
                <input 
                  type="radio" 
                  name="quiz" 
                  value={opt} 
                  checked={selected === opt}
                  onChange={(e) => setSelected(e.target.value)}
                />
                {opt}
              </label>
            ))}
          </div>

          <button 
            onClick={handleNext}
            disabled={!selected}
            className="w-full bg-gray-300 border-2 border-black py-2 font-bold hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
          >
            SUBMIT ANSWER &gt;&gt;
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
