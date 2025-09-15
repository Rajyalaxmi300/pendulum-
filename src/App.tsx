import React, { useState, useEffect } from 'react';
import GameMenu from './components/GameMenu';
import PlantSelection from './components/PlantSelection';
import GameBoard from './components/GameBoard';
import LevelComplete from './components/LevelComplete';
import { GameProvider } from './contexts/GameContext';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState<'menu' | 'plant-selection' | 'game' | 'level-complete'>('menu');

  return (
    <GameProvider>
      <div className="min-h-screen bg-gradient-to-b from-green-100 to-blue-100 overflow-hidden">
        {currentScreen === 'menu' && (
          <GameMenu onStartGame={() => setCurrentScreen('plant-selection')} />
        )}
        {currentScreen === 'plant-selection' && (
          <PlantSelection onPlantSelected={() => setCurrentScreen('game')} />
        )}
        {currentScreen === 'game' && (
          <GameBoard 
            onLevelComplete={() => setCurrentScreen('level-complete')}
            onBackToMenu={() => setCurrentScreen('menu')}
          />
        )}
        {currentScreen === 'level-complete' && (
          <LevelComplete 
            onNextLevel={() => setCurrentScreen('plant-selection')}
            onBackToMenu={() => setCurrentScreen('menu')}
          />
        )}
      </div>
    </GameProvider>
  );
}

export default App;