import React from 'react';
import { useGame } from '../contexts/GameContext';

interface PlantSelectionProps {
  onPlantSelected: () => void;
}

const PlantSelection: React.FC<PlantSelectionProps> = ({ onPlantSelected }) => {
  const { dispatch } = useGame();

  const handleStartGame = () => {
    onPlantSelected();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-400 via-green-400 to-emerald-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-md mx-4 border-4 border-green-600">
        <div className="mb-8">
          <div className="text-8xl mb-4 animate-bounce">🌱</div>
          <h2 className="text-3xl font-bold text-green-800 mb-2">Ready to Play?</h2>
          <p className="text-lg text-green-600">
            Discover what each plant needs by experimenting with different conditions!
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-6">
          <h3 className="font-bold text-gray-800 mb-4">🎮 How to Play:</h3>
          <div className="space-y-2 text-sm text-gray-700 text-left">
            <p>• Choose plants and place them on the grid</p>
            <p>• Adjust environment conditions</p>
            <p>• Watch your plants grow or struggle</p>
            <p>• Answer quiz questions for bonus points</p>
            <p>• Reach the target score to win!</p>
          </div>
        </div>

        <button
          onClick={handleStartGame}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105 border-4 border-green-600 shadow-lg hover:shadow-xl"
        >
          🚀 Start Growing!
        </button>
      </div>
    </div>
  );
};

export default PlantSelection;