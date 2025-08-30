import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameLogic } from './hooks/useGameLogic';
import { MainMenu } from './components/MainMenu';
import { ScoreBoard } from './components/ScoreBoard';
import { GameBoard } from './components/GameBoard';
import { GameControls } from './components/GameControls';
import { GameOverModal } from './components/GameOverModal';
import { PauseModal } from './components/PauseModal';
import { Leaderboard } from './components/Leaderboard';

function App() {
  const {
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
  } = useGameLogic();

  if (showMainMenu) {
    return <MainMenu onStartGame={startGame} bestScore={gameState.bestScore} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Reaction Speed Challenge
          </h1>
          <p className="text-gray-300">Click the shapes before time runs out!</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Game Area */}
          <div className="flex-1">
            <ScoreBoard
              score={gameState.score}
              bestScore={gameState.bestScore}
              level={gameState.level}
              timeLeft={gameState.timeLeft}
              maxTime={gameState.maxTime}
              shapesClicked={gameState.shapesClicked}
              isPlaying={gameState.isPlaying && !gameState.isPaused}
            />

            <GameControls
              isPlaying={gameState.isPlaying}
              isPaused={gameState.isPaused}
              onPause={pauseGame}
              onResume={resumeGame}
              onRestart={restartGame}
              onMainMenu={goToMainMenu}
            />

            <motion.div
              ref={gameAreaRef}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <GameBoard
                shapes={shapes}
                onShapeClick={handleShapeClick}
                isGameActive={gameState.isPlaying && !gameState.isPaused}
                onBoardClick={handleBoardClick}
              />
            </motion.div>
          </div>

          {/* Leaderboard Sidebar */}
          <div className="lg:w-80">
            <Leaderboard currentScore={gameState.score} />
          </div>
        </div>
      </div>

      {/* Modals */}
      <PauseModal
        isOpen={gameState.isPaused}
        onResume={resumeGame}
        onRestart={restartGame}
        onMainMenu={goToMainMenu}
      />

      <GameOverModal
        isOpen={gameState.isGameOver}
        score={gameState.score}
        bestScore={gameState.bestScore}
        level={gameState.level}
        shapesClicked={gameState.shapesClicked}
        missedShapes={gameState.missedShapes}
        isNewBest={isNewBest}
        onRestart={restartGame}
        onClose={goToMainMenu}
      />

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>
    </div>
  );
}

export default App;