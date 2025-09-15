import React from 'react';
import { useGame } from '../contexts/GameContext';
import { Trophy, Star, ArrowRight, Home } from 'lucide-react';

interface LevelCompleteProps {
  onNextLevel: () => void;
  onBackToMenu: () => void;
}

const LevelComplete: React.FC<LevelCompleteProps> = ({ onNextLevel, onBackToMenu }) => {
  const { state, dispatch, gameLevels } = useGame();
  const currentLevel = gameLevels.find(level => level.id === state.currentLevel);
  const isLastLevel = state.currentLevel >= gameLevels.length;

  const handleNextLevel = () => {
    if (!isLastLevel) {
      dispatch({ type: 'NEXT_LEVEL' });
      onNextLevel();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-400 via-green-400 to-emerald-500 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-md mx-4 border-4 border-green-600">
        <div className="mb-6">
          <div className="text-8xl mb-4 animate-bounce">🏆</div>
          <h2 className="text-3xl font-bold text-green-800 mb-2">
            {isLastLevel ? 'Congratulations!' : 'Level Complete!'}
          </h2>
          <p className="text-lg text-green-600">
            {isLastLevel 
              ? 'You\'ve mastered plant biology!' 
              : `You completed ${currentLevel?.title}!`
            }
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-6">
          <h3 className="font-bold text-gray-800 mb-4">🎉 Your Results:</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span>Final Score</span>
              </div>
              <span className="font-bold text-yellow-600">{state.score}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-purple-500" />
                <span>Badges Earned</span>
              </div>
              <span className="font-bold text-purple-600">{state.badges.length}</span>
            </div>
          </div>

          {state.badges.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-2">Latest Badges:</p>
              <div className="flex flex-wrap gap-2">
                {state.badges.slice(-3).map((badge, index) => (
                  <span
                    key={index}
                    className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {!isLastLevel ? (
            <button
              onClick={handleNextLevel}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl border-4 border-green-600"
            >
              <ArrowRight className="w-6 h-6" />
              Next Level
            </button>
          ) : (
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-xl text-lg border-4 border-purple-600">
              🎓 Biology Master Achieved!
            </div>
          )}

          <button
            onClick={onBackToMenu}
            className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3 border-4 border-gray-600"
          >
            <Home className="w-5 h-5" />
            Back to Menu
          </button>
        </div>

        {/* Fun facts */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl text-left">
          <h4 className="font-bold text-blue-800 mb-2">🌱 Did You Know?</h4>
          <p className="text-sm text-blue-700">
            Plants produce all the oxygen we breathe through photosynthesis! 
            A single large tree can provide enough oxygen for two people for a whole day.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LevelComplete;