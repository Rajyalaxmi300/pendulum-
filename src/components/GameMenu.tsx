import React from 'react';
import { Play, Award, BookOpen } from 'lucide-react';

interface GameMenuProps {
  onStartGame: () => void;
}

const GameMenu: React.FC<GameMenuProps> = ({ onStartGame }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-lime-400 via-green-400 to-emerald-500">
      <div className="text-center p-8 bg-white rounded-3xl shadow-2xl max-w-md mx-4 border-4 border-green-600">
        <div className="mb-8">
          <div className="text-8xl mb-4 animate-bounce">🌱</div>
          <h1 className="text-4xl font-bold text-green-800 mb-2">Plant Life</h1>
          <p className="text-xl text-green-600">Biology Adventure Game</p>
        </div>

        <div className="space-y-4 mb-8">
          <button
            onClick={onStartGame}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl border-4 border-green-600"
          >
            <Play className="w-6 h-6" />
            Start Adventure
          </button>

          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3 border-4 border-blue-600">
            <BookOpen className="w-5 h-5" />
            Plant Guide
          </button>

          <button className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-3 border-4 border-purple-600">
            <Award className="w-5 h-5" />
            Achievements
          </button>
        </div>

        <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-xl">
          <p>🎮 Learn plant biology through fun gameplay!</p>
          <p>🌿 Discover plant needs through experimentation!</p>
          <p>🧠 Answer quiz questions for bonus points!</p>
        </div>
      </div>
    </div>
  );
};

export default GameMenu;