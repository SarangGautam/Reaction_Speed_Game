import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Timer, Zap } from 'lucide-react';
import { formatTime } from '../utils';

interface ScoreBoardProps {
  score: number;
  bestScore: number;
  level: number;
  timeLeft: number;
  maxTime: number;
  shapesClicked: number;
  isPlaying: boolean;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  score,
  bestScore,
  level,
  timeLeft,
  maxTime,
  shapesClicked,
  isPlaying,
}) => {
  const timePercentage = (timeLeft / maxTime) * 100;
  const isTimeRunningOut = timePercentage < 30;

  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Score */}
        <motion.div
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="flex items-center justify-center mb-2">
            <Target className="w-5 h-5 text-blue-400 mr-2" />
            <span className="text-sm font-medium text-gray-300">Score</span>
          </div>
          <motion.div
            className="text-2xl md:text-3xl font-bold text-blue-400"
            key={score}
            initial={{ scale: 1.2, color: "#60A5FA" }}
            animate={{ scale: 1, color: "#3B82F6" }}
            transition={{ duration: 0.2 }}
          >
            {score.toLocaleString()}
          </motion.div>
        </motion.div>

        {/* Best Score */}
        <motion.div
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="flex items-center justify-center mb-2">
            <Trophy className="w-5 h-5 text-amber-400 mr-2" />
            <span className="text-sm font-medium text-gray-300">Best</span>
          </div>
          <motion.div
            className="text-2xl md:text-3xl font-bold text-amber-400"
            key={bestScore}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {bestScore.toLocaleString()}
          </motion.div>
        </motion.div>

        {/* Level */}
        <motion.div
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="flex items-center justify-center mb-2">
            <Zap className="w-5 h-5 text-purple-400 mr-2" />
            <span className="text-sm font-medium text-gray-300">Level</span>
          </div>
          <motion.div
            className="text-2xl md:text-3xl font-bold text-purple-400"
            key={level}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {level}
          </motion.div>
        </motion.div>

        {/* Timer */}
        <motion.div
          className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="flex items-center justify-center mb-2">
            <Timer className="w-5 h-5 text-emerald-400 mr-2" />
            <span className="text-sm font-medium text-gray-300">Time</span>
          </div>
          <motion.div
            className={`text-2xl md:text-3xl font-bold ${
              isTimeRunningOut ? 'text-red-400' : 'text-emerald-400'
            }`}
            animate={{
              scale: isTimeRunningOut && isPlaying ? [1, 1.1, 1] : 1,
              color: isTimeRunningOut ? '#EF4444' : '#10B981'
            }}
            transition={{ 
              scale: { repeat: isTimeRunningOut && isPlaying ? Infinity : 0, duration: 0.5 },
              color: { duration: 0.2 }
            }}
          >
            {formatTime(timeLeft)}s
          </motion.div>
        </motion.div>
      </div>

      {/* Progress Bar */}
      {isPlaying && (
        <motion.div
          className="mt-4 bg-white/10 rounded-full h-3 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className={`h-full rounded-full ${
              isTimeRunningOut ? 'bg-red-400' : 'bg-emerald-400'
            }`}
            style={{ width: `${timePercentage}%` }}
            animate={{
              boxShadow: isTimeRunningOut 
                ? ['0 0 10px #EF4444', '0 0 20px #EF4444', '0 0 10px #EF4444']
                : '0 0 10px #10B981'
            }}
            transition={{ 
              boxShadow: { repeat: isTimeRunningOut ? Infinity : 0, duration: 0.5 }
            }}
          />
        </motion.div>
      )}

      {/* Stats */}
      <motion.div
        className="mt-4 text-center text-gray-400 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Shapes Clicked: {shapesClicked}
      </motion.div>
    </div>
  );
};