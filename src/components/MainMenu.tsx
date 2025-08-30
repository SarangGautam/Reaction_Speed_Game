import React from 'react';
import { motion } from 'framer-motion';
import { Play, Trophy, Settings, Info } from 'lucide-react';
import { LeaderboardModal } from './LeaderboardModal';
import { SettingsModal } from './SettingsModal';

interface MainMenuProps {
  onStartGame: () => void;
  bestScore: number;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onStartGame, bestScore }) => {
  const [showLeaderboard, setShowLeaderboard] = React.useState(false);
  const [showSettings, setShowSettings] = React.useState(false);

  return (
    <>
      <motion.div
        className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center max-w-md w-full">
          {/* Game Title */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <motion.h1
              className="text-5xl md:text-6xl font-bold text-white mb-4"
              animate={{ 
                textShadow: [
                  '0 0 20px #3B82F6',
                  '0 0 30px #3B82F6',
                  '0 0 20px #3B82F6'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Reaction
            </motion.h1>
            <motion.h2
              className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Speed Challenge
            </motion.h2>
          </motion.div>

          {/* Game Description */}
          <motion.p
            className="text-gray-300 text-lg mb-8 px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Test your reflexes! Click the shapes before time runs out. Each level gets faster!
          </motion.p>

          {/* Best Score */}
          {bestScore > 0 && (
            <motion.div
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
            >
              <div className="flex items-center justify-center">
                <Trophy className="w-5 h-5 text-amber-400 mr-2" />
                <span className="text-gray-300 mr-2">Best Score:</span>
                <span className="text-2xl font-bold text-amber-400">{bestScore.toLocaleString()}</span>
              </div>
            </motion.div>
          )}

          {/* Menu Buttons */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.button
              className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(16, 185, 129, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartGame}
            >
              <Play className="w-6 h-6" />
              <span className="text-xl">Start Game</span>
            </motion.button>

            <div className="grid grid-cols-3 gap-3">
              <motion.button
                className="bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowLeaderboard(true)}
              >
                <Trophy className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                className="bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSettings(true)}
              >
                <Settings className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                className="bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Info className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>

          {/* Floating Shapes Animation */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-8 h-8 bg-blue-400/20 rounded-full"
                animate={{
                  x: [0, Math.random() * 400 - 200],
                  y: [0, Math.random() * 400 - 200],
                  rotate: [0, 360],
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: 4 + Math.random() * 2,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
                style={{
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Modals */}
      <LeaderboardModal
        isOpen={showLeaderboard}
        onClose={() => setShowLeaderboard(false)}
      />
      
      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
    </>
  );
};