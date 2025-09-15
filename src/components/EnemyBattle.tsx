import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import { Shield, Zap, CheckCircle } from 'lucide-react';

const EnemyBattle: React.FC = () => {
  const { state, dispatch } = useGame();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [battleResult, setBattleResult] = useState<'correct' | 'incorrect' | null>(null);

  const activeEnemy = state.enemies.find(enemy => enemy.isActive);

  if (!activeEnemy) return null;

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === activeEnemy.correctAnswer;
    setBattleResult(isCorrect ? 'correct' : 'incorrect');
    setShowResult(true);

    if (isCorrect) {
      // Defeat enemy and restore health
      dispatch({ type: 'DEFEAT_ENEMY', enemyId: activeEnemy.id });
      dispatch({ type: 'UPDATE_PLANT_HEALTH', health: (state.selectedPlant?.health || 0) + 20 });
      dispatch({ type: 'ADD_SCORE', points: 50 });
      
      // Add educational badge
      const badges: { [key: string]: string } = {
        'drought': 'Water Master 💧',
        'flood': 'Drainage Expert 🌊',
        'nutrient-thief': 'Soil Scientist 🧪',
        'sunburn': 'Light Manager ☀️',
        'frost': 'Climate Controller 🌡️'
      };
      const badge = badges[activeEnemy.type];
      if (badge && !state.badges.includes(badge)) {
        dispatch({ type: 'ADD_BADGE', badge });
      }
    }

    setTimeout(() => {
      setShowResult(false);
      setBattleResult(null);
      setSelectedAnswer(null);
    }, 2000);
  };

  return (
    <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <Shield className="w-6 h-6 text-red-600" />
        <h3 className="text-xl font-bold text-red-800">Battle Time!</h3>
      </div>

      <div className="text-center mb-6">
        <div className="text-6xl mb-3 animate-bounce">{activeEnemy.emoji}</div>
        <h4 className="text-lg font-bold text-red-700 mb-2">{activeEnemy.name}</h4>
        <p className="text-sm text-red-600 mb-4">{activeEnemy.description}</p>
      </div>

      {!showResult ? (
        <div>
          <div className="bg-white p-4 rounded-xl mb-4 border border-red-200">
            <p className="font-medium text-gray-800 mb-4">{activeEnemy.question}</p>
            
            <div className="space-y-2">
              {activeEnemy.answers?.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedAnswer(index)}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all duration-200 ${
                    selectedAnswer === index
                      ? 'bg-blue-100 border-blue-500 text-blue-800'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {String.fromCharCode(65 + index)}. {answer}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAnswerSubmit}
            disabled={selectedAnswer === null}
            className={`w-full py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-200 ${
              selectedAnswer !== null
                ? 'bg-green-500 hover:bg-green-600 text-white transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Zap className="w-5 h-5" />
            Defeat Enemy!
          </button>
        </div>
      ) : (
        <div className="text-center">
          {battleResult === 'correct' ? (
            <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl">
              <CheckCircle className="w-8 h-8 mx-auto mb-2" />
              <h4 className="font-bold text-lg mb-2">Victory! 🎉</h4>
              <p>You defeated the {activeEnemy.name}!</p>
              <p className="text-sm mt-2">+20 Health, +50 Points</p>
            </div>
          ) : (
            <div className="bg-red-100 border border-red-300 text-red-800 p-4 rounded-xl">
              <h4 className="font-bold text-lg mb-2">Not quite right!</h4>
              <p>The correct answer was: <br />
              <span className="font-medium">
                {activeEnemy.answers?.[activeEnemy.correctAnswer!]}
              </span></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EnemyBattle;