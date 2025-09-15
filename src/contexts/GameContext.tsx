import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface Plant {
  id: string;
  name: string;
  emoji: string;
  description: string;
  idealConditions: {
    water: 'low' | 'medium' | 'high';
    sunlight: 'full' | 'partial' | 'shade';
    soil: 'sandy' | 'clay' | 'loamy';
    climate: 'desert' | 'tropical' | 'temperate';
  };
  health: number;
  maxHealth: number;
  isUnlocked: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  cost: number;
}

export interface StressEnemy {
  id: string;
  name: string;
  type: string;
  emoji: string;
  description: string;
  question?: string;
  answers?: string[];
  correctAnswer?: number;
  isActive: boolean;
}

export interface MCQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  points: number;
  category: 'photosynthesis' | 'soil' | 'adaptation' | 'lifecycle' | 'general';
}

export interface GameLevel {
  id: number;
  title: string;
  objective: string;
  requiredScore: number;
  timeLimit: number;
  unlockedPlants: string[];
}

interface GameState {
  currentLevel: number;
  selectedPlant: Plant | null;
  plants: Plant[];
  conditions: {
    water: 'low' | 'medium' | 'high';
    sunlight: 'full' | 'partial' | 'shade';
    soil: 'sandy' | 'clay' | 'loamy';
    climate: 'desert' | 'tropical' | 'temperate';
  };
  enemies: StressEnemy[];
  score: number;
  lives: number;
  timeRemaining: number;
  isPlaying: boolean;
  badges: string[];
  currentMCQ: MCQuestion | null;
  showMCQ: boolean;
  plantedCells: { [key: string]: { plant: Plant; health: number; isGrowing: boolean } };
  selectedTool: string | null;
  coins: number;
}

type GameAction = 
  | { type: 'SELECT_PLANT'; plant: Plant }
  | { type: 'SET_CONDITION'; conditionType: keyof GameState['conditions']; value: string }
  | { type: 'SPAWN_ENEMY'; enemy: StressEnemy }
  | { type: 'DEFEAT_ENEMY'; enemyId: string }
  | { type: 'UPDATE_PLANT_HEALTH'; health: number }
  | { type: 'ADD_SCORE'; points: number }
  | { type: 'LOSE_LIFE' }
  | { type: 'START_PLAYING' }
  | { type: 'PAUSE_GAME' }
  | { type: 'ADD_BADGE'; badge: string }
  | { type: 'SHOW_MCQ'; mcq: MCQuestion }
  | { type: 'HIDE_MCQ' }
  | { type: 'NEXT_LEVEL' }
  | { type: 'PLANT_IN_CELL'; cellId: string; plant: Plant }
  | { type: 'UPDATE_CELL_HEALTH'; cellId: string; health: number }
  | { type: 'SELECT_TOOL'; tool: string }
  | { type: 'ADD_COINS'; amount: number }
  | { type: 'SPEND_COINS'; amount: number }
  | { type: 'UPDATE_TIMER'; time: number };

const initialPlants: Plant[] = [
  {
    id: 'sunflower',
    name: 'Sunflower',
    emoji: '🌻',
    description: 'Tall flower that tracks the sun',
    idealConditions: { water: 'medium', sunlight: 'full', soil: 'loamy', climate: 'temperate' },
    health: 100,
    maxHealth: 100,
    isUnlocked: true,
    difficulty: 'easy',
    points: 50,
    cost: 50
  },
  {
    id: 'cactus',
    name: 'Cactus',
    emoji: '🌵',
    description: 'Desert survivor with spines',
    idealConditions: { water: 'low', sunlight: 'full', soil: 'sandy', climate: 'desert' },
    health: 100,
    maxHealth: 100,
    isUnlocked: true,
    difficulty: 'easy',
    points: 60,
    cost: 75
  },
  {
    id: 'rice',
    name: 'Rice',
    emoji: '🌾',
    description: 'Aquatic grain crop',
    idealConditions: { water: 'high', sunlight: 'partial', soil: 'clay', climate: 'tropical' },
    health: 100,
    maxHealth: 100,
    isUnlocked: true,
    difficulty: 'medium',
    points: 70,
    cost: 100
  },
  {
    id: 'fern',
    name: 'Fern',
    emoji: '🌿',
    description: 'Ancient shade-loving plant',
    idealConditions: { water: 'medium', sunlight: 'shade', soil: 'loamy', climate: 'temperate' },
    health: 100,
    maxHealth: 100,
    isUnlocked: false,
    difficulty: 'medium',
    points: 80,
    cost: 125
  },
  {
    id: 'bamboo',
    name: 'Bamboo',
    emoji: '🎋',
    description: 'Fast-growing grass',
    idealConditions: { water: 'high', sunlight: 'partial', soil: 'loamy', climate: 'tropical' },
    health: 100,
    maxHealth: 100,
    isUnlocked: false,
    difficulty: 'medium',
    points: 90,
    cost: 150
  },
  {
    id: 'pine',
    name: 'Pine Tree',
    emoji: '🌲',
    description: 'Evergreen conifer',
    idealConditions: { water: 'medium', sunlight: 'full', soil: 'sandy', climate: 'temperate' },
    health: 100,
    maxHealth: 100,
    isUnlocked: false,
    difficulty: 'hard',
    points: 100,
    cost: 200
  },
  {
    id: 'orchid',
    name: 'Orchid',
    emoji: '🌺',
    description: 'Exotic tropical flower',
    idealConditions: { water: 'low', sunlight: 'partial', soil: 'loamy', climate: 'tropical' },
    health: 100,
    maxHealth: 100,
    isUnlocked: false,
    difficulty: 'hard',
    points: 120,
    cost: 250
  },
  {
    id: 'venus-flytrap',
    name: 'Venus Flytrap',
    emoji: '🪴',
    description: 'Carnivorous plant',
    idealConditions: { water: 'high', sunlight: 'partial', soil: 'sandy', climate: 'temperate' },
    health: 100,
    maxHealth: 100,
    isUnlocked: false,
    difficulty: 'hard',
    points: 150,
    cost: 300
  },
  {
    id: 'lotus',
    name: 'Lotus',
    emoji: '🪷',
    description: 'Sacred water flower',
    idealConditions: { water: 'high', sunlight: 'full', soil: 'clay', climate: 'tropical' },
    health: 100,
    maxHealth: 100,
    isUnlocked: false,
    difficulty: 'hard',
    points: 140,
    cost: 275
  },
  {
    id: 'moss',
    name: 'Moss',
    emoji: '🌱',
    description: 'Tiny carpet plant',
    idealConditions: { water: 'high', sunlight: 'shade', soil: 'loamy', climate: 'temperate' },
    health: 100,
    maxHealth: 100,
    isUnlocked: false,
    difficulty: 'easy',
    points: 40,
    cost: 25
  }
];

const mcqQuestions: MCQuestion[] = [
  {
    id: 'photo1',
    question: 'What do plants need for photosynthesis?',
    options: ['Only water', 'Sunlight, water, and CO₂', 'Just sunlight', 'Only soil'],
    correctAnswer: 1,
    explanation: 'Plants need sunlight, water, and carbon dioxide to make food through photosynthesis!',
    points: 25,
    category: 'photosynthesis'
  },
  {
    id: 'soil1',
    question: 'Which soil drains water the fastest?',
    options: ['Clay soil', 'Sandy soil', 'Loamy soil', 'All drain equally'],
    correctAnswer: 1,
    explanation: 'Sandy soil has large particles with big spaces, so water drains quickly!',
    points: 20,
    category: 'soil'
  },
  {
    id: 'adapt1',
    question: 'How do cacti survive in deserts?',
    options: ['They drink more water', 'They store water in thick stems', 'They grow faster', 'They hide underground'],
    correctAnswer: 1,
    explanation: 'Cacti have thick, waxy stems that store water for dry periods!',
    points: 30,
    category: 'adaptation'
  },
  {
    id: 'photo2',
    question: 'What gas do plants release during photosynthesis?',
    options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
    correctAnswer: 2,
    explanation: 'Plants release oxygen - that\'s why we can breathe!',
    points: 25,
    category: 'photosynthesis'
  },
  {
    id: 'soil2',
    question: 'What does NPK stand for in fertilizers?',
    options: ['Nitrogen, Phosphorus, Potassium', 'Nutrients, Plants, Knowledge', 'Natural Plant Killer', 'New Plant Kit'],
    correctAnswer: 0,
    explanation: 'NPK: Nitrogen for leaves, Phosphorus for roots, Potassium for health!',
    points: 35,
    category: 'soil'
  },
  {
    id: 'lifecycle1',
    question: 'What comes after a seed germinates?',
    options: ['Flower', 'Fruit', 'Seedling', 'Adult plant'],
    correctAnswer: 2,
    explanation: 'After germination, a seed becomes a seedling with first leaves!',
    points: 20,
    category: 'lifecycle'
  },
  {
    id: 'adapt2',
    question: 'Why do some plants have waxy leaves?',
    options: ['To look shiny', 'To prevent water loss', 'To attract insects', 'To grow faster'],
    correctAnswer: 1,
    explanation: 'Waxy leaves prevent water from evaporating in hot, dry conditions!',
    points: 30,
    category: 'adaptation'
  },
  {
    id: 'general1',
    question: 'Which part of the plant absorbs water?',
    options: ['Leaves', 'Flowers', 'Roots', 'Stem'],
    correctAnswer: 2,
    explanation: 'Roots absorb water and nutrients from the soil!',
    points: 15,
    category: 'general'
  }
];

export const gameLevels: GameLevel[] = [
  { 
    id: 1, 
    title: 'Sunny Garden', 
    objective: 'Score 300 points by growing healthy plants!', 
    requiredScore: 300, 
    timeLimit: 120,
    unlockedPlants: ['sunflower', 'cactus', 'rice']
  },
  { 
    id: 2, 
    title: 'Forest Floor', 
    objective: 'Master shade plants - Score 500 points!', 
    requiredScore: 500, 
    timeLimit: 150,
    unlockedPlants: ['sunflower', 'cactus', 'rice', 'fern', 'moss']
  },
  { 
    id: 3, 
    title: 'Tropical Paradise', 
    objective: 'Grow diverse tropical plants - Score 750 points!', 
    requiredScore: 750, 
    timeLimit: 180,
    unlockedPlants: ['sunflower', 'cactus', 'rice', 'fern', 'bamboo', 'orchid', 'lotus']
  },
  { 
    id: 4, 
    title: 'Expert Botanist', 
    objective: 'Master all plants - Score 1000 points!', 
    requiredScore: 1000, 
    timeLimit: 200,
    unlockedPlants: ['sunflower', 'cactus', 'rice', 'fern', 'bamboo', 'pine', 'orchid', 'venus-flytrap', 'lotus', 'moss']
  }
];

const initialState: GameState = {
  currentLevel: 1,
  selectedPlant: null,
  plants: initialPlants,
  conditions: {
    water: 'medium',
    sunlight: 'full',
    soil: 'loamy',
    climate: 'temperate'
  },
  enemies: [],
  score: 0,
  lives: 5,
  timeRemaining: 120,
  isPlaying: false,
  badges: [],
  currentMCQ: null,
  showMCQ: false,
  plantedCells: {},
  selectedTool: null,
  coins: 150
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SELECT_PLANT':
      return { ...state, selectedPlant: action.plant };
    
    case 'SET_CONDITION':
      return {
        ...state,
        conditions: { ...state.conditions, [action.conditionType]: action.value }
      };
    
    case 'SPAWN_ENEMY':
      return {
        ...state,
        enemies: [...state.enemies, action.enemy]
      };
    
    case 'DEFEAT_ENEMY':
      return {
        ...state,
        enemies: state.enemies.filter(enemy => enemy.id !== action.enemyId)
      };
    
    case 'UPDATE_PLANT_HEALTH':
      if (!state.selectedPlant) return state;
      return {
        ...state,
        selectedPlant: { ...state.selectedPlant, health: Math.max(0, Math.min(100, action.health)) }
      };
    
    case 'ADD_SCORE':
      return { ...state, score: state.score + action.points };
    
    case 'LOSE_LIFE':
      return { ...state, lives: Math.max(0, state.lives - 1) };
    
    case 'START_PLAYING':
      return { ...state, isPlaying: true };
    
    case 'ADD_BADGE':
      if (state.badges.includes(action.badge)) return state;
      return { ...state, badges: [...state.badges, action.badge] };
    
    case 'SHOW_MCQ':
      return { ...state, showMCQ: true, currentMCQ: action.mcq };
    
    case 'HIDE_MCQ':
      return { ...state, showMCQ: false, currentMCQ: null };
    
    case 'NEXT_LEVEL':
      const nextLevel = Math.min(state.currentLevel + 1, gameLevels.length);
      const newLevel = gameLevels.find(l => l.id === nextLevel);
      return {
        ...initialState,
        currentLevel: nextLevel,
        timeRemaining: newLevel?.timeLimit || 120,
        coins: state.coins + 100,
        plants: state.plants.map(plant => ({
          ...plant,
          isUnlocked: newLevel?.unlockedPlants.includes(plant.id) || plant.isUnlocked
        }))
      };
    
    case 'PLANT_IN_CELL':
      return {
        ...state,
        plantedCells: {
          ...state.plantedCells,
          [action.cellId]: { plant: action.plant, health: 100, isGrowing: true }
        },
        selectedPlant: null
      };
    
    case 'UPDATE_CELL_HEALTH':
      const cell = state.plantedCells[action.cellId];
      if (!cell) return state;
      return {
        ...state,
        plantedCells: {
          ...state.plantedCells,
          [action.cellId]: { ...cell, health: Math.max(0, Math.min(100, action.health)) }
        }
      };
    
    case 'SELECT_TOOL':
      return { ...state, selectedTool: action.tool };
    
    case 'ADD_COINS':
      return { ...state, coins: state.coins + action.amount };
    
    case 'SPEND_COINS':
      return { ...state, coins: Math.max(0, state.coins - action.amount) };
    
    case 'UPDATE_TIMER':
      return { ...state, timeRemaining: Math.max(0, action.time) };
    
    default:
      return state;
  }
}

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  gameLevels: GameLevel[];
  mcqQuestions: MCQuestion[];
} | null>(null);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch, gameLevels, mcqQuestions }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};