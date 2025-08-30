import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Shape } from '../types';
import { 
  getRandomPosition, 
  getRandomShape, 
  getRandomColor, 
  calculateScore, 
  calculateNextLevel, 
  calculateMaxTime,
  saveGameStats,
  loadGameStats,
  savePlayerScore,
  loadGameSettings,
  getDifficultyMultiplier
} from '../utils';

export const useGameLogic = () => {
  const [gameState, setGameState] = useState<GameState>({
    isPlaying: false,
    isPaused: false,
    isGameOver: false,
    score: 0,
    bestScore: parseInt(localStorage.getItem('reactionGameBestScore') || '0'),
    level: 1,
    timeLeft: 3,
    maxTime: 3,
    shapesClicked: 0,
    missedShapes: 0,
  });

  const [shapes, setShapes] = useState<Shape[]>([]);
  const [showMainMenu, setShowMainMenu] = useState(true);
  const [isNewBest, setIsNewBest] = useState(false);
  
  const timerRef = useRef<number | null>(null);
  const spawnTimerRef = useRef<number | null>(null);
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const startGame = useCallback(() => {
    const settings = loadGameSettings();
    const difficultyMultiplier = getDifficultyMultiplier(settings.difficulty);
    const newMaxTime = calculateMaxTime(1) * difficultyMultiplier;
    
    setGameState({
      isPlaying: true,
      isPaused: false,
      isGameOver: false,
      score: 0,
      bestScore: parseInt(localStorage.getItem('reactionGameBestScore') || '0'),
      level: 1,
      timeLeft: newMaxTime,
      maxTime: newMaxTime,
      shapesClicked: 0,
      missedShapes: 0,
    });
    setShapes([]);
    setShowMainMenu(false);
    setIsNewBest(false);
    spawnShape();
  }, []);

  const pauseGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isPaused: true }));
    if (timerRef.current) clearInterval(timerRef.current);
    if (spawnTimerRef.current) clearTimeout(spawnTimerRef.current);
  }, []);

  const resumeGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isPaused: false }));
  }, []);

  const restartGame = useCallback(() => {
    startGame();
  }, [startGame]);

  const goToMainMenu = useCallback(() => {
    setGameState(prev => ({ ...prev, isPlaying: false, isPaused: false, isGameOver: false }));
    setShapes([]);
    setShowMainMenu(true);
    if (timerRef.current) clearInterval(timerRef.current);
    if (spawnTimerRef.current) clearTimeout(spawnTimerRef.current);
  }, []);

  const endGame = useCallback(() => {
    setGameState(prev => {
      const newBest = prev.score > prev.bestScore;
      if (newBest) {
        localStorage.setItem('reactionGameBestScore', prev.score.toString());
        setIsNewBest(true);
      }

      // Save game stats
      const stats = loadGameStats();
      const updatedStats = {
        ...stats,
        totalGames: stats.totalGames + 1,
        totalShapesClicked: stats.totalShapesClicked + prev.shapesClicked,
        totalMissed: stats.totalMissed + prev.missedShapes,
      };
      saveGameStats(updatedStats);

      // Save player score to leaderboard
      const settings = loadGameSettings();
      const accuracy = prev.shapesClicked + prev.missedShapes > 0 
        ? Math.round((prev.shapesClicked / (prev.shapesClicked + prev.missedShapes)) * 100) 
        : 0;
      
      const playerScore = {
        id: `score-${Date.now()}`,
        name: settings.playerName || 'Player',
        score: prev.score,
        level: prev.level,
        accuracy,
        date: new Date().toISOString(),
      };
      
      savePlayerScore(playerScore);

      return {
        ...prev,
        isPlaying: false,
        isGameOver: true,
        bestScore: newBest ? prev.score : prev.bestScore,
      };
    });
    
    setShapes([]);
    if (timerRef.current) clearInterval(timerRef.current);
    if (spawnTimerRef.current) clearTimeout(spawnTimerRef.current);
    
    // Removed automatic return to main menu to make it manual only
    // setTimeout(() => {
    //   setShowMainMenu(true);
    // }, 3000);
  }, []);

  const spawnShape = useCallback(() => {
    if (!gameAreaRef.current) return;

    const rect = gameAreaRef.current.getBoundingClientRect();
    const shapeSize = 60 + Math.random() * 40; // Random size between 60-100px
    const position = getRandomPosition(rect.width, rect.height, shapeSize);

    const newShape: Shape = {
      id: `shape-${Date.now()}-${Math.random()}`,
      x: position.x,
      y: position.y,
      type: getRandomShape(),
      size: shapeSize,
      color: getRandomColor(),
      spawnTime: Date.now(),
    };

    setShapes([newShape]);
  }, []);

  const handleShapeClick = useCallback((shapeId: string, reactionTime: number) => {
    const clickedShape = shapes.find(s => s.id === shapeId);
    if (!clickedShape) return;

    setGameState(prev => {
      const newShapesClicked = prev.shapesClicked + 1;
      const newLevel = calculateNextLevel(newShapesClicked);
      const settings = loadGameSettings();
      const difficultyMultiplier = getDifficultyMultiplier(settings.difficulty);
      const newMaxTime = calculateMaxTime(newLevel) * difficultyMultiplier;
      const scoreGained = calculateScore(prev.timeLeft, prev.maxTime, prev.level);
      const newScore = prev.score + scoreGained;

      return {
        ...prev,
        score: newScore,
        level: newLevel,
        shapesClicked: newShapesClicked,
        timeLeft: newMaxTime,
        maxTime: newMaxTime,
      };
    });

    // Remove the clicked shape and spawn a new one
    setShapes([]);
    setTimeout(() => {
      spawnShape();
    }, 200);
  }, [shapes, spawnShape]);

  const handleBoardClick = useCallback(() => {
    if (shapes.length === 0 && gameState.isPlaying && !gameState.isPaused) {
      setGameState(prev => ({ ...prev, missedShapes: prev.missedShapes + 1 }));
    }
  }, [shapes.length, gameState.isPlaying, gameState.isPaused]);

  // Timer effect
  useEffect(() => {
    if (gameState.isPlaying && !gameState.isPaused && !gameState.isGameOver) {
      timerRef.current = setInterval(() => {
        setGameState(prev => {
          const newTimeLeft = Math.max(0, prev.timeLeft - 0.1);
          if (newTimeLeft <= 0) {
            // Call endGame immediately when time runs out
            endGame();
            return { ...prev, timeLeft: 0 };
          }
          return { ...prev, timeLeft: newTimeLeft };
        });
      }, 100);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [gameState.isPlaying, gameState.isPaused, gameState.isGameOver, endGame]);

  // Check for game over
  useEffect(() => {
    if (gameState.isPlaying && gameState.timeLeft <= 0 && shapes.length > 0) {
      endGame();
    }
  }, [gameState.timeLeft, gameState.isPlaying, shapes.length, endGame]);

  // Initial shape spawn
  useEffect(() => {
    if (gameState.isPlaying && !gameState.isPaused && shapes.length === 0 && gameState.timeLeft > 0) {
      const delay = gameState.shapesClicked === 0 ? 1000 : 500; // Initial delay or quick spawn
      spawnTimerRef.current = setTimeout(() => {
        spawnShape();
      }, delay);

      return () => {
        if (spawnTimerRef.current) clearTimeout(spawnTimerRef.current);
      };
    }
  }, [gameState.isPlaying, gameState.isPaused, shapes.length, gameState.shapesClicked, spawnShape]);

  return {
    gameState,
    shapes,
    showMainMenu,
    isNewBest,
    gameAreaRef,
    startGame,
    pauseGame,
    resumeGame,
    restartGame,
    goToMainMenu,
    handleShapeClick,
    handleBoardClick,
  };
};