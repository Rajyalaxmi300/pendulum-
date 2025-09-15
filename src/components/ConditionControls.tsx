import React from 'react';
import { useGame } from '../contexts/GameContext';
import { Droplets, Sun, Mountain, Thermometer } from 'lucide-react';

const ConditionControls: React.FC = () => {
  const { state, dispatch } = useGame();

  const handleConditionChange = (conditionType: any, value: string) => {
    dispatch({ type: 'SET_CONDITION', conditionType, value });
  };

  const conditionOptions = {
    water: ['low', 'medium', 'high'],
    sunlight: ['full', 'partial', 'shade'],
    soil: ['sandy', 'clay', 'loamy'],
    climate: ['desert', 'tropical', 'temperate']
  };

  const getConditionIcon = (type: string) => {
    switch (type) {
      case 'water': return <Droplets className="w-5 h-5" />;
      case 'sunlight': return <Sun className="w-5 h-5" />;
      case 'soil': return <Mountain className="w-5 h-5" />;
      case 'climate': return <Thermometer className="w-5 h-5" />;
      default: return null;
    }
  };

  const getConditionColor = (type: string) => {
    switch (type) {
      case 'water': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'sunlight': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'soil': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'climate': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        🎮 Growth Conditions
      </h3>

      <div className="space-y-6">
        {Object.entries(conditionOptions).map(([conditionType, options]) => (
          <div key={conditionType}>
            <label className={`flex items-center gap-2 text-sm font-medium mb-3 ${getConditionColor(conditionType)}`}>
              {getConditionIcon(conditionType)}
              <span className="capitalize">{conditionType}</span>
            </label>
            
            <div className="grid grid-cols-3 gap-2">
              {options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleConditionChange(conditionType, option)}
                  className={`px-3 py-2 text-sm rounded-lg border-2 transition-all duration-200 font-medium ${
                    state.conditions[conditionType as keyof typeof state.conditions] === option
                      ? `${getConditionColor(conditionType)} border-current`
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Current Plant Requirements */}
      {state.selectedPlant && (
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
          <h4 className="font-bold text-green-800 mb-2">🌱 {state.selectedPlant.name} Needs:</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1">
              <Droplets className="w-3 h-3 text-blue-500" />
              <span className="capitalize">{state.selectedPlant.idealConditions.water} water</span>
            </div>
            <div className="flex items-center gap-1">
              <Sun className="w-3 h-3 text-yellow-500" />
              <span className="capitalize">{state.selectedPlant.idealConditions.sunlight} sun</span>
            </div>
            <div className="flex items-center gap-1">
              <Mountain className="w-3 h-3 text-amber-500" />
              <span className="capitalize">{state.selectedPlant.idealConditions.soil} soil</span>
            </div>
            <div className="flex items-center gap-1">
              <Thermometer className="w-3 h-3 text-green-500" />
              <span className="capitalize">{state.selectedPlant.idealConditions.climate} climate</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConditionControls;