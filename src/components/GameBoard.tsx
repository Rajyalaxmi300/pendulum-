import React, { useEffect, useState, useCallback } from 'react';
import { useGame } from '../contexts/GameContext';
import PlantGrid from './PlantGrid';
import PlantSelector from './PlantSelector';
import EnvironmentTools from './EnvironmentTools';
import MCQPopup from './MCQPopup';
import GameHeader from './GameHeader';
import { Home } from 'lucide-react';

interface GameBoardProps {
  onLevelComplete: () => void;
  onBackToMenu: () => void;
}

const GameBoard: React.FC<GameBoardProps> = ({ onLevelComplete, onBackToMenu }) => {
  const { state, dispatch, gameLevels, mcqQuestions } = useGame();
  const [gameTimer, setGameTimer] = useState(0);
  const [mcqTimer, setMcqTimer] = useState(0);

  const currentLevel = gameLevels.find(level => level.id === state.currentLevel);

  // Start game automatically
  useEffect(() => {
    dispatch({ type: 'START_PLAYING' });
  }, [dispatch]);

  // Main game timer
  useEffect(() => {
    if (!state.isPlaying || state.showMCQ) return;

    const timer = setInterval(() => {
      setGameTimer(prev => prev + 1);
      dispatch({ type: 'UPDATE_TIMER', time: state.timeRemaining - 1 });
      
      if (state.timeRemaining <= 1) {
        // Time's up - end game
        if (state.score >= (currentLevel?.requiredScore || 0)) {
          onLevelComplete();
        } else {
          alert('Time\'s up! Try again to reach the target score.');
          onBackToMenu();
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [state.isPlaying, state.showMCQ, state.timeRemaining, dispatch, currentLevel, state.score, onLevelComplete, onBackToMenu]);

  // MCQ popup timer
  useEffect(() => {
    if (!state.isPlaying || state.showMCQ) return;

    const mcqInterval = setInterval(() => {
      setMcqTimer(prev => {
        if (prev >= 15) { // Show MCQ every 15 seconds
          const randomMCQ = mcqQuestions[Math.floor(Math.random() * mcqQuestions.length)];
          dispatch({ type: 'SHOW_MCQ', mcq: randomMCQ });
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(mcqInterval);
  }, [state.isPlaying, state.showMCQ, dispatch, mcqQuestions]);

  // Check for level completion
  useEffect(() => {
    if (currentLevel && state.score >= currentLevel.requiredScore) {
      setTimeout(() => {
        onLevelComplete();
      }, 1000);
    }
  }, [state.score, currentLevel, onLevelComplete]);

  // Plant health monitoring
  useEffect(() => {
    if (!state.isPlaying || state.showMCQ) return;

    const healthInterval = setInterval(() => {
      Object.entries(state.plantedCells).forEach(([cellId, cellData]) => {
        const plant = cellData.plant;
        const conditions = state.conditions;
        
        let healthChange = 0;
        
        // Check if conditions match plant needs
        const waterMatch = conditions.water === plant.idealConditions.water;
        const sunlightMatch = conditions.sunlight === plant.idealConditions.sunlight;
        const soilMatch = conditions.soil === plant.idealConditions.soil;
        const climateMatch = conditions.climate === plant.idealConditions.climate;
        
        const matchCount = [waterMatch, sunlightMatch, soilMatch, climateMatch].filter(Boolean).length;
        
        if (matchCount === 4) {
          healthChange = 10; // Perfect conditions
          dispatch({ type: 'ADD_SCORE', points: 5 });
          dispatch({ type: 'ADD_COINS', amount: 2 });
        } else if (matchCount >= 2) {
          healthChange = 2; // Okay conditions
        } else {
          healthChange = -8; // Poor conditions
        }
        
        const newHealth = cellData.health + healthChange;
        dispatch({ type: 'UPDATE_CELL_HEALTH', cellId, health: newHealth });
        
        // Award points for healthy plants
        if (newHealth >= 80) {
          dispatch({ type: 'ADD_SCORE', points: 3 });
        }
        
        // Remove dead plants
        if (newHealth <= 0) {
          dispatch({ type: 'LOSE_LIFE' });
        }
      });
    }, 2000);

    return () => clearInterval(healthInterval);
  }, [state.isPlaying, state.showMCQ, state.plantedCells, state.conditions, dispatch]);

  if (!currentLevel) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-lime-400 to-green-500">
        <div className="text-center text-white">
          <p className="text-xl mb-4">Level not found!</p>
          <button
            onClick={onBackToMenu}
            className="bg-white text-green-600 px-6 py-2 rounded-full font-bold"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-400 via-green-400 to-emerald-500 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <GameHeader 
          level={currentLevel}
          score={state.score}
          lives={state.lives}
          timeRemaining={state.timeRemaining}
          coins={state.coins}
          onBackToMenu={onBackToMenu}
        />

        {/* Main Game Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mt-4">
          {/* Game Grid */}
          <div className="lg:col-span-3">
            <PlantGrid />
          </div>

          {/* Side Panel */}
          <div className="space-y-4">
            <PlantSelector />
            <EnvironmentTools />
          </div>
        </div>

        {/* MCQ Popup */}
        {state.showMCQ && state.currentMCQ && (
          <MCQPopup mcq={state.currentMCQ} />
        )}
      </div>
    </div>
  );
};

export default GameBoard;