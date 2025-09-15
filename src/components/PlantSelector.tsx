import React from 'react';
import { useGame } from '../contexts/GameContext';
import { Coins } from 'lucide-react';

const PlantSelector: React.FC = () => {
  const { state, dispatch, gameLevels } = useGame();
  
  const currentLevel = gameLevels.find(l => l.id === state.currentLevel);
  const availablePlants = state.plants.filter(plant => 
    currentLevel?.unlockedPlants.includes(plant.id) && plant.isUnlocked
  );

  const handlePlantSelect = (plant: any) => {
    dispatch({ type: 'SELECT_PLANT', plant });
  };

  return (
    <div className="bg-orange-500 rounded-2xl p-4 border-4 border-orange-600 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🌱</span>
        <h3 className="text-white font-bold text-lg">Choose Your Plant</h3>
      </div>
      
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {availablePlants.map((plant) => (
          <button
            key={plant.id}
            onClick={() => handlePlantSelect(plant)}
            disabled={state.coins < plant.cost}
            className={`w-full p-3 rounded-xl border-3 transition-all duration-200 transform hover:scale-105 ${
              state.selectedPlant?.id === plant.id
                ? 'bg-yellow-400 border-yellow-500 text-yellow-900'
                : state.coins >= plant.cost
                  ? 'bg-green-500 border-green-600 text-white hover:bg-green-400'
                  : 'bg-gray-400 border-gray-500 text-gray-600 cursor-not-allowed opacity-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{plant.emoji}</span>
                <div className="text-left">
                  <div className="font-bold">{plant.name}</div>
                  <div className="text-xs opacity-80">{plant.description}</div>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-black bg-opacity-20 px-2 py-1 rounded-lg">
                <Coins className="w-4 h-4" />
                <span className="font-bold text-sm">{plant.cost}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      {state.selectedPlant && (
        <div className="mt-4 p-3 bg-yellow-400 rounded-xl border-3 border-yellow-500">
          <div className="text-yellow-900 font-bold text-center">
            Selected: {state.selectedPlant.name}
          </div>
          <div className="text-yellow-800 text-xs text-center mt-1">
            Click on empty grid cells to plant!
          </div>
        </div>
      )}
    </div>
  );
};

export default PlantSelector;