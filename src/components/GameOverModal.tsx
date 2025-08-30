import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RotateCcw, Target, Zap, Clock } from 'lucide-react';

interface GameOverModalProps {
  isOpen: boolean;
  score: number;
  bestScore: number;
  level: number;
  shapesClicked: number;
  missedShapes: number;
  isNewBest: boolean;
  onRestart: () => void;
  onClose: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  isOpen,
  score,
  bestScore,
  level,
  shapesClicked,
  missedShapes,
  isNewBest,
  onRestart,
  onClose,
}) => {
  const accuracy = shapesClicked + missedShapes > 0 
    ? Math.round((shapesClicked / (shapesClicked + missedShapes)) * 100) 
    : 0;

  // Auto-close after 3 seconds and return to main menu
  React.useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 max-w-md w-full border border-white/20 shadow-2xl"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-6">
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {isNewBest ? '🏆' : '🎯'}
              </motion.div>
              <motion.h2
                className={`text-3xl font-bold ${isNewBest ? 'text-amber-400' : 'text-white'}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {isNewBest ? 'New Best Score!' : 'Game Over'}
              </motion.h2>
              <motion.p
                className="text-gray-400 text-sm mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Returning to main menu in 3 seconds...
              </motion.p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <motion.div
                className="bg-white/10 rounded-xl p-4 text-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Target className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-400">{score.toLocaleString()}</div>
                <div className="text-sm text-gray-400">Final Score</div>
              </motion.div>

              <motion.div
                className="bg-white/10 rounded-xl p-4 text-center"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Zap className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-400">{level}</div>
                <div className="text-sm text-gray-400">Level Reached</div>
              </motion.div>

              <motion.div
                className="bg-white/10 rounded-xl p-4 text-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Clock className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-emerald-400">{shapesClicked}</div>
                <div className="text-sm text-gray-400">Shapes Hit</div>
              </motion.div>

              <motion.div
                className="bg-white/10 rounded-xl p-4 text-center"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Trophy className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-amber-400">{accuracy}%</div>
                <div className="text-sm text-gray-400">Accuracy</div>
              </motion.div>
            </div>

            {/* Best Score Display */}
            {!isNewBest && (
              <motion.div
                className="text-center mb-6 p-4 bg-white/5 rounded-xl"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="text-sm text-gray-400 mb-1">Your Best Score</div>
                <div className="text-xl font-bold text-amber-400">{bestScore.toLocaleString()}</div>
              </motion.div>
            )}

            {/* Action Button */}
            <motion.button
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              onClick={onRestart}
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Again</span>
            </motion.button>

            <motion.button
              className="w-full mt-3 bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              onClick={onClose}
            >
              Main Menu
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};