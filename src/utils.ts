export const SHAPE_TYPES = ['circle', 'square', 'triangle'] as const;
export const SHAPE_COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#06B6D4', // Cyan
];

export const getRandomPosition = (containerWidth: number, containerHeight: number, shapeSize: number) => {
  const margin = shapeSize / 2 + 20; // Add some margin from edges
  return {
    x: Math.random() * (containerWidth - 2 * margin) + margin,
    y: Math.random() * (containerHeight - 2 * margin) + margin,
  };
};

export const getRandomShape = () => {
  return SHAPE_TYPES[Math.floor(Math.random() * SHAPE_TYPES.length)];
};

export const getRandomColor = () => {
  return SHAPE_COLORS[Math.floor(Math.random() * SHAPE_COLORS.length)];
};

export const calculateScore = (timeLeft: number, maxTime: number, level: number) => {
  const timeBonus = Math.round((timeLeft / maxTime) * 100);
  const levelBonus = level * 10;
  return Math.max(10, timeBonus + levelBonus);
};

export const calculateNextLevel = (shapesClicked: number) => {
  return Math.floor(shapesClicked / 5) + 1;
};

export const calculateMaxTime = (level: number) => {
  return Math.max(1, 3 - (level - 1) * 0.1);
};

export const formatTime = (time: number) => {
  return time.toFixed(1);
};

export const saveGameStats = (stats: any) => {
  localStorage.setItem('reactionGameStats', JSON.stringify(stats));
};

export const loadGameStats = () => {
  const saved = localStorage.getItem('reactionGameStats');
  return saved ? JSON.parse(saved) : {
    totalGames: 0,
    totalShapesClicked: 0,
    totalMissed: 0,
    averageReactionTime: 0,
    bestReactionTime: 0,
  };
};

export const savePlayerScore = (score: any) => {
  const scores = getPlayerScores();
  scores.push(score);
  // Keep only the last 50 scores
  const limitedScores = scores.slice(-50);
  localStorage.setItem('reactionGamePlayerScores', JSON.stringify(limitedScores));
};

export const getPlayerScores = () => {
  const saved = localStorage.getItem('reactionGamePlayerScores');
  return saved ? JSON.parse(saved) : [];
};

export const saveGameSettings = (settings: any) => {
  localStorage.setItem('reactionGameSettings', JSON.stringify(settings));
};

export const loadGameSettings = () => {
  const saved = localStorage.getItem('reactionGameSettings');
  return saved ? JSON.parse(saved) : {
    difficulty: 'normal',
    playerName: 'Player',
  };
};

export const getDifficultyMultiplier = (difficulty: string) => {
  switch (difficulty) {
    case 'easy': return 1.5;
    case 'normal': return 1.0;
    case 'hard': return 0.7;
    case 'insane': return 0.4;
    default: return 1.0;
  }
};