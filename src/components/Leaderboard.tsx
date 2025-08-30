import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Zap, Percent } from 'lucide-react';
import { mockLeaderboard } from '../mockData';
import { getPlayerScores } from '../utils';

interface LeaderboardProps {
  currentScore: number;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ currentScore }) => {
  const playerScores = getPlayerScores();
  
  // Combine player scores with mock data and sort by score
  const allScores = [
    ...playerScores.map((score: any) => ({
      ...score,
      isPlayer: true,
    })),
    ...mockLeaderboard.map(entry => ({ ...entry, isPlayer: false }))
  ].sort((a, b) => b.score - a.score)
   .slice(0, 5); // Show top 5
  
  const currentRank = allScores.findIndex(entry => currentScore > entry.score) + 1;
  
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 w-full max-w-md"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center mb-6">
        <Trophy className="w-6 h-6 text-amber-400 mr-3" />
        <h3 className="text-xl font-bold text-white">Leaderboard</h3>
      </div>

      {/* Current Player Position */}
      {currentScore > 0 && (
        <motion.div
          className="mb-4 p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-400/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                {currentRank || '?'}
              </div>
              <div>
                <div className="font-bold text-white">You</div>
                <div className="text-sm text-blue-400">{currentScore.toLocaleString()} pts</div>
              </div>
            </div>
            <div className="text-blue-400 font-medium">
              {currentRank ? `#${currentRank}` : 'Unranked'}
            </div>
          </div>
        </motion.div>
      )}

      {/* Top 5 Players */}
      <div className="space-y-2">
        {allScores.map((entry, index) => (
          <motion.div
            key={`${entry.name}-${entry.score}-${index}`}
            className={`flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
              entry.isPlayer
                ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30'
                : index === 0 
                ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/30' 
                : 'bg-white/5 hover:bg-white/10'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index + 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3 ${
                entry.isPlayer ? 'bg-blue-500' :
                index === 0 ? 'bg-amber-500' : 
                index === 1 ? 'bg-gray-400' : 
                index === 2 ? 'bg-amber-600' : 'bg-gray-600'
              }`}>
                {index + 1}
              </div>
              <div>
                <div className={`font-medium ${entry.isPlayer ? 'text-blue-400' : 'text-white'}`}>
                  {entry.name} {entry.isPlayer && '(You)'}
                </div>
                <div className="text-sm text-gray-400 flex items-center space-x-2">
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
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View Full Leaderboard */}
      <motion.button
        className="w-full mt-4 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors duration-200"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        View Full Leaderboard →
      </motion.button>
    </motion.div>
  );
};