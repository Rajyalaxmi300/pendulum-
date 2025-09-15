import React from 'react';
import { useGame } from '../contexts/GameContext';
import { Droplets, Sun, Mountain, Thermometer } from 'lucide-react';

const EnvironmentTools: React.FC = () => {
  const { state, dispatch } = useGame();

  const handleConditionChange = (conditionType: any, value: string) => {
    dispatch({ type: 'SET_CONDITION', conditionType, value });
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'water': return <Droplets className="w-5 h-5" />;
      case 'sunlight': return <Sun className="w-5 h-5" />;
      case 'soil': return <Mountain className="w-5 h-5" />;
      case 'climate': return <Thermometer className="w-5 h-5" />;
      default: return null;
    }
  };

  const conditions = [
    {
      type: 'sunlight',
      label: 'Sunlight',
      options: [
        { value: 'full', label: 'Full Sunlight', emoji: '☀️' },
        { value: 'partial', label: 'Partial Shade', emoji: '⛅' },
        { value: 'shade', label: 'Full Shade', emoji: '🌫️' }
      ]
    },
    {
      type: 'water',
      label: 'Water',
      options: [
        { value: 'low', label: 'Low Water', emoji: '💧' },
        { value: 'medium', label: 'Medium Water', emoji: '💧💧' },
        { value: 'high', label: 'High Water', emoji: '💧💧💧' }
      ]
    },
    {
      type: 'soil',
      label: 'Soil Type',
      options: [
        { value: 'sandy', label: 'Sandy Soil', emoji: '🏖️' },
        { value: 'clay', label: 'Clay Soil', emoji: '🧱' },
        { value: 'loamy', label: 'Loamy Soil', emoji: '🌱' }
      ]
    },
    {
      type: 'climate',
      label: 'Climate',
      options: [
        { value: 'desert', label: 'Desert', emoji: '🏜️' },
        { value: 'tropical', label: 'Tropical', emoji: '🌴' },
        { value: 'temperate', label: 'Temperate', emoji: '🌳' }
      ]
    }
  ];

  return (
    <div className="bg-orange-500 rounded-2xl p-4 border-4 border-orange-600 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🌍</span>
        <h3 className="text-white font-bold text-lg">Environment Tools</h3>
      </div>
      
      <div className="space-y-4">
        {conditions.map((condition) => (
          <div key={condition.type}>
            <div className="flex items-center gap-2 text-white font-bold mb-2">
              {getIcon(condition.type)}
              <span>{condition.label}</span>
            </div>
            
            <div className="space-y-1">
              {condition.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleConditionChange(condition.type, option.value)}
                  className={`w-full p-2 rounded-lg border-2 transition-all duration-200 transform hover:scale-105 text-sm font-medium ${
                    state.conditions[condition.type as keyof typeof state.conditions] === option.value
                      ? 'bg-white text-orange-600 border-orange-300'
                      : 'bg-orange-400 text-white border-orange-500 hover:bg-orange-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option.emoji} {option.label}</span>
                    {state.conditions[condition.type as keyof typeof state.conditions] === option.value && (
                      <span className="text-orange-600">✓</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* Current Settings Summary */}
      <div className="mt-4 p-3 bg-orange-400 rounded-xl border-2 border-orange-500">
        <div className="text-white font-bold text-sm mb-2">Current Environment:</div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-orange-600 p-2 rounded text-white text-center">
            ☀️ {state.conditions.sunlight}
          </div>
          <div className="bg-orange-600 p-2 rounded text-white text-center">
            💧 {state.conditions.water}
          </div>
          <div className="bg-orange-600 p-2 rounded text-white text-center">
            🌱 {state.conditions.soil}
          </div>
          <div className="bg-orange-600 p-2 rounded text-white text-center">
            🌡️ {state.conditions.climate}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnvironmentTools;