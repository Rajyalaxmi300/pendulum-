import React from 'react';
import { useGame } from '../contexts/GameContext';

const PlantGrid: React.FC = () => {
  const { state, dispatch } = useGame();

  const handleCellClick = (cellId: string) => {
    if (state.selectedPlant && !state.plantedCells[cellId]) {
      if (state.coins >= state.selectedPlant.cost) {
        dispatch({ type: 'PLANT_IN_CELL', cellId, plant: state.selectedPlant });
        dispatch({ type: 'SPEND_COINS', amount: state.selectedPlant.cost });
      } else {
        alert('Not enough coins!');
      }
    }
  };

  const getHealthColor = (health: number) => {
    if (health > 70) return 'bg-green-400 border-green-500';
    if (health > 40) return 'bg-yellow-400 border-yellow-500';
    return 'bg-red-400 border-red-500';
  };

  const getPlantSize = (health: number) => {
    if (health > 80) return 'text-4xl';
    if (health > 60) return 'text-3xl';
    if (health > 40) return 'text-2xl';
    if (health > 20) return 'text-xl';
    return 'text-lg opacity-50';
  };

  return (
    <div className="bg-lime-300 rounded-2xl p-6 border-4 border-lime-400 shadow-lg">
      <div className="grid grid-cols-8 grid-rows-5 gap-3 h-96">
        {Array.from({ length: 40 }).map((_, index) => {
          const cellId = `cell-${index}`;
          const cellData = state.plantedCells[cellId];
          const isEmpty = !cellData;
          const canPlant = state.selectedPlant && isEmpty && state.coins >= state.selectedPlant.cost;

          return (
            <div
              key={cellId}
              onClick={() => handleCellClick(cellId)}
              className={`
                rounded-xl border-4 transition-all duration-300 cursor-pointer flex items-center justify-center relative overflow-hidden
                ${isEmpty 
                  ? canPlant 
                    ? 'bg-green-300 border-green-400 hover:bg-green-200 hover:scale-105 shadow-lg' 
                    : 'bg-green-500 border-green-600 hover:bg-green-400'
                  : `${getHealthColor(cellData.health)} hover:scale-105`
                }
                ${canPlant ? 'animate-pulse' : ''}
              `}
            >
              {cellData ? (
                <div className="text-center">
                  <div className={`${getPlantSize(cellData.health)} transition-all duration-500 ${
                    cellData.health > 80 ? 'animate-bounce' : ''
                  }`}>
                    {cellData.plant.emoji}
                  </div>
                  {/* Health bar */}
                  <div className="absolute bottom-1 left-1 right-1 bg-black bg-opacity-30 rounded-full h-1">
                    <div
                      className="bg-white rounded-full h-full transition-all duration-500"
                      style={{ width: `${cellData.health}%` }}
                    ></div>
                  </div>
                </div>
              ) : canPlant ? (
                <div className="text-2xl opacity-60">
                  {state.selectedPlant.emoji}
                </div>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-green-400 to-green-600 rounded-lg"></div>
              )}
              
              {/* Sparkle effects for healthy plants */}
              {cellData && cellData.health > 90 && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-1 right-1 text-yellow-300 text-xs animate-ping">✨</div>
                  <div className="absolute bottom-1 left-1 text-yellow-300 text-xs animate-ping" style={{ animationDelay: '0.5s' }}>✨</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Action Bar */}
      <div className="flex justify-center mt-4 gap-4">
        <button className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-xl border-4 border-green-700 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center gap-2">
          <span>🌱</span>
          Start Growing!
        </button>
        <button className="bg-red-500 hover:bg-red-400 text-white font-bold py-3 px-8 rounded-xl border-4 border-red-600 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center gap-2">
          <span>🔄</span>
          Reset Level
        </button>
      </div>
    </div>
  );
};

export default PlantGrid;