import React from 'react';
import { Plant, StressEnemy } from '../contexts/GameContext';
import { Heart } from 'lucide-react';

interface PlantDisplayProps {
  plant: Plant;
  enemies: StressEnemy[];
  isPaused: boolean;
}

const PlantDisplay: React.FC<PlantDisplayProps> = ({ plant, enemies, isPaused }) => {
  const getPlantSize = (health: number) => {
    if (health > 80) return 'text-8xl';
    if (health > 60) return 'text-7xl';
    if (health > 40) return 'text-6xl';
    if (health > 20) return 'text-5xl';
    return 'text-4xl';
  };

  const getPlantAnimation = (health: number) => {
    if (health > 80) return 'animate-pulse';
    if (health < 30) return 'animate-bounce';
    return '';
  };

  const healthPercentage = (plant.health / plant.maxHealth) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 h-96 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
          {Array.from({ length: 48 }).map((_, i) => (
            <div key={i} className="border border-green-300"></div>
          ))}
        </div>
      </div>

      {/* Plant Health Bar */}
      <div className="absolute top-4 left-4 right-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">{plant.name} Health</span>
          <div className="flex items-center gap-1">
            <Heart className="w-4 h-4 text-red-500" />
            <span className="text-sm font-bold">{plant.health}/100</span>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${
              healthPercentage > 60 ? 'bg-green-500' : 
              healthPercentage > 30 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${healthPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Main Plant */}
      <div className="flex items-center justify-center h-full">
        <div className={`${getPlantSize(plant.health)} ${getPlantAnimation(plant.health)} transition-all duration-500`}>
          {plant.emoji}
        </div>
      </div>

      {/* Enemies */}
      {enemies.map((enemy, index) => (
        <div
          key={enemy.id}
          className={`absolute text-4xl ${
            isPaused ? '' : 'animate-bounce'
          } transition-all duration-300`}
          style={{
            top: `${20 + (index * 15)}%`,
            right: `${10 + (index * 10)}%`
          }}
        >
          <div className="relative">
            {enemy.emoji}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              {enemy.name}
            </div>
          </div>
        </div>
      ))}

      {/* Growth Effects */}
      {plant.health > 80 && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-ping text-green-400 text-2xl"
              style={{
                top: `${20 + Math.random() * 60}%`,
                left: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              ✨
            </div>
          ))}
        </div>
      )}

      {/* Status Messages */}
      <div className="absolute bottom-4 left-4 right-4">
        {plant.health > 80 && (
          <div className="bg-green-100 border border-green-300 text-green-800 px-4 py-2 rounded-lg text-sm">
            🌟 Your plant is thriving! Perfect conditions!
          </div>
        )}
        {plant.health < 30 && (
          <div className="bg-red-100 border border-red-300 text-red-800 px-4 py-2 rounded-lg text-sm">
            ⚠️ Your plant is in danger! Adjust conditions quickly!
          </div>
        )}
        {enemies.length > 0 && (
          <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-lg text-sm mt-2">
            🛡️ Defeat enemies to save your plant!
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantDisplay;