import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import { MCQuestion } from '../contexts/GameContext';
import { X, CheckCircle, XCircle } from 'lucide-react';

interface MCQPopupProps {
  mcq: MCQuestion;
}

const MCQPopup: React.FC<MCQPopupProps> = ({ mcq }) => {
  const { dispatch } = useGame();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    const correct = selectedAnswer === mcq.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);
    
    if (correct) {
      dispatch({ type: 'ADD_SCORE', points: mcq.points });
      dispatch({ type: 'ADD_COINS', amount: 10 });
    }
    
    setTimeout(() => {
      dispatch({ type: 'HIDE_MCQ' });
    }, 3000);
  };

  const handleClose = () => {
    dispatch({ type: 'HIDE_MCQ' });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full border-4 border-blue-500 shadow-2xl animate-bounce-in">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧠</span>
            <h3 className="text-xl font-bold text-blue-800">Quick Quiz!</h3>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!showResult ? (
          <>
            <div className="mb-6">
              <p className="text-gray-800 font-medium text-lg mb-4">{mcq.question}</p>
              
              <div className="space-y-2">
                {mcq.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full p-3 text-left rounded-xl border-2 transition-all duration-200 transform hover:scale-105 ${
                      selectedAnswer === index
                        ? 'bg-blue-100 border-blue-500 text-blue-800'
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedAnswer === index
                          ? 'bg-blue-500 border-blue-500 text-white'
                          : 'border-gray-300'
                      }`}>
                        {selectedAnswer === index && '✓'}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600">
                Reward: +{mcq.points} points, +10 coins
              </div>
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className={`px-6 py-2 rounded-xl font-bold transition-all duration-200 transform hover:scale-105 ${
                  selectedAnswer !== null
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Submit Answer
              </button>
            </div>
          </>
        ) : (
          <div className="text-center">
            <div className={`text-6xl mb-4 ${isCorrect ? 'animate-bounce' : 'animate-shake'}`}>
              {isCorrect ? <CheckCircle className="w-16 h-16 text-green-500 mx-auto" /> : <XCircle className="w-16 h-16 text-red-500 mx-auto" />}
            </div>
            
            <h4 className={`text-2xl font-bold mb-2 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {isCorrect ? 'Correct! 🎉' : 'Not quite right! 🤔'}
            </h4>
            
            <p className="text-gray-700 mb-4">{mcq.explanation}</p>
            
            {isCorrect && (
              <div className="bg-green-100 border border-green-300 text-green-800 p-3 rounded-xl">
                <p className="font-bold">+{mcq.points} points, +10 coins earned!</p>
              </div>
            )}
            
            {!isCorrect && (
              <div className="bg-blue-100 border border-blue-300 text-blue-800 p-3 rounded-xl">
                <p className="font-medium">The correct answer was:</p>
                <p className="font-bold">{mcq.options[mcq.correctAnswer]}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MCQPopup;