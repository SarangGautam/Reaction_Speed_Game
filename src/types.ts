export interface GameState {
  isPlaying: boolean;
  isPaused: boolean;
  isGameOver: boolean;
  score: number;
  bestScore: number;
  level: number;
  timeLeft: number;
  maxTime: number;
  shapesClicked: number;
  missedShapes: number;
}

export interface Shape {
  id: string;
  x: number;
  y: number;
  type: 'circle' | 'square' | 'triangle';
  size: number;
  color: string;
  spawnTime: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  level: number;
  accuracy: number;
}

export interface GameStats {
  totalGames: number;
  totalShapesClicked: number;
  totalMissed: number;
  averageReactionTime: number;
  bestReactionTime: number;
}

export interface PlayerScore {
  id: string;
  name: string;
  score: number;
  level: number;
  accuracy: number;
  date: string;
}

export interface GameSettings {
  difficulty: 'easy' | 'normal' | 'hard' | 'insane';
  playerName: string;
}