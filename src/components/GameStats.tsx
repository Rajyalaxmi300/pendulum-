import React from 'react';
import { useGame } from '../contexts/GameContext';
import { Trophy, Star, Target } from 'lucide-react';

const GameStats: React.FC = () => {
  const { state, gameLevels } = useGame();
  const currentLevel = gameLevels.find(level => level.id === state.currentLevel);

  return (
    <div className="flex items-center gap-4 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-xl">
      <div className="flex items-center gap-2">
        <Star className="w-5 h-5 text-yellow-500" />
        <span className="font-bold text-yellow-700">Score: {state.score}</span>
      </div>
      
      {currentLevel && (
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-green-500" />
          <span className="font-bold text-green-700">Goal: {currentLevel.requiredScore}</span>
        </div>
      )}
      
      <div className="flex items-center gap-2">
        <Trophy className="w-5 h-5 text-purple-500" />
        <span className="font-bold text-purple-700">Badges: {state.badges.length}</span>
      </div>
    </div>
  );
};

export default GameStats;