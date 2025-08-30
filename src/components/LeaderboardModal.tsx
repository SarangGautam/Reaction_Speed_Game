import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, X, Target, Zap, Percent, Calendar } from 'lucide-react';
import { getPlayerScores } from '../utils';
import { mockLeaderboard } from '../mockData';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
}) => {
  const playerScores = getPlayerScores();
  
  // Combine player scores with mock data and sort by score
  const allScores = [
    ...playerScores.map((score: any, index: number) => ({
      ...score,
      rank: 0, // Will be calculated after sorting
      isPlayer: true,
    })),
    ...mockLeaderboard.map(entry => ({ ...entry, isPlayer: false }))
  ].sort((a, b) => b.score - a.score)
   .map((entry, index) => ({ ...entry, rank: index + 1 }));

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
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-hidden border border-white/20 shadow-2xl"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Trophy className="w-6 h-6 text-amber-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">Global Leaderboard</h2>
              </div>
              <motion.button
                className="text-gray-400 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Leaderboard List */}
            <div className="overflow-y-auto max-h-96 space-y-2">
              {allScores.slice(0, 20).map((entry, index) => (
                <motion.div
                  key={`${entry.name}-${entry.score}-${index}`}
                  className={`flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
                    entry.isPlayer
                      ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30'
                      : index === 0 
                        ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/30' 
                        : 'bg-white/5 hover:bg-white/10'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mr-4 ${
                      index === 0 ? 'bg-amber-500' : 
                      index === 1 ? 'bg-gray-400' : 
                      index === 2 ? 'bg-amber-600' : 
                      entry.isPlayer ? 'bg-blue-500' : 'bg-gray-600'
                    }`}>
                      {entry.rank}
                    </div>
                    <div>
                      <div className={`font-medium ${entry.isPlayer ? 'text-blue-400' : 'text-white'}`}>
                        {entry.name} {entry.isPlayer && '(You)'}
                      </div>
                      <div className="text-sm text-gray-400 flex items-center space-x-3">
                        <span className="flex items-center">
                          <Target className="w-3 h-3 mr-1" />
                          {entry.score.toLocaleString()}
                        </span>
                        <span className="flex items-center">
                          <Zap className="w-3 h-3 mr-1" />
                          L{entry.level}
                        </span>
                        <span className="flex items-center">
                          <Percent className="w-3 h-3 mr-1" />
                          {entry.accuracy}%
                        </span>
                        {entry.date && (
                          <span className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {new Date(entry.date).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {index < 3 && (
                    <motion.div
                      className="text-2xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    >
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {playerScores.length === 0 && (
              <motion.div
                className="text-center py-8 text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Trophy className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Play your first game to appear on the leaderboard!</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};