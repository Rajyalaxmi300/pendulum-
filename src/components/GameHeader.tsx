import React from 'react';
import { GameLevel } from '../contexts/GameContext';
import { Home, Heart, Clock, Star, Coins } from 'lucide-react';

interface GameHeaderProps {
  level: GameLevel;
  score: number;
  lives: number;
  timeRemaining: number;
  coins: number;
  onBackToMenu: () => void;
}

const GameHeader: React.FC<GameHeaderProps> = ({
  level,
  score,
  lives,
  timeRemaining,
  coins,
  onBackToMenu
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = Math.min((score / level.requiredScore) * 100, 100);

  return (
    <div className="bg-green-600 rounded-2xl p-4 shadow-lg border-4 border-green-700">
      <div className="flex items-center justify-between">
        {/* Left side - Back button and level info */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToMenu}
            className="bg-green-500 hover:bg-green-400 text-white p-2 rounded-xl transition-all duration-200 transform hover:scale-105 border-2 border-green-400"
          >
            <Home className="w-5 h-5" />
          </button>
          <div className="text-white">
            <h2 className="text-xl font-bold">{level.title} - Level {level.id}</h2>
            <p className="text-green-100 text-sm">{level.objective}</p>
          </div>
        </div>

        {/* Right side - Stats */}
        <div className="flex items-center gap-6">
          {/* Coins */}
          <div className="flex items-center gap-2 bg-yellow-500 px-3 py-2 rounded-xl border-2 border-yellow-400">
            <Coins className="w-5 h-5 text-yellow-800" />
            <span className="font-bold text-yellow-800">{coins}</span>
          </div>

          {/* Lives */}
          <div className="flex items-center gap-2 bg-red-500 px-3 py-2 rounded-xl border-2 border-red-400">
            <Heart className="w-5 h-5 text-white" />
            <span className="font-bold text-white">{lives}</span>
          </div>

          {/* Score */}
          <div className="flex items-center gap-2 bg-orange-500 px-3 py-2 rounded-xl border-2 border-orange-400">
            <Star className="w-5 h-5 text-white" />
            <span className="font-bold text-white">{score}</span>
          </div>

          {/* Timer */}
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 ${
            timeRemaining <= 30 
              ? 'bg-red-500 border-red-400 animate-pulse' 
              : 'bg-blue-500 border-blue-400'
          }`}>
            <Clock className="w-5 h-5 text-white" />
            <span className="font-bold text-white">{formatTime(timeRemaining)}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white font-medium">Progress to Goal</span>
          <span className="text-white font-bold">{score} / {level.requiredScore}</span>
        </div>
        <div className="w-full bg-green-800 rounded-full h-4 border-2 border-green-700">
          <div
            className="bg-gradient-to-r from-yellow-400 to-orange-400 h-full rounded-full transition-all duration-500 border border-yellow-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default GameHeader;