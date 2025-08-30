import React from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, Home } from 'lucide-react';

interface GameControlsProps {
  isPlaying: boolean;
  isPaused: boolean;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  isPlaying,
  isPaused,
  onPause,
  onResume,
  onRestart,
  onMainMenu,
}) => {
  return (
    <motion.div
      className="flex justify-center space-x-3 mb-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {isPlaying && !isPaused && (
        <motion.button
          className="bg-white/20 hover:bg-white/30 text-white font-medium py-2 px-4 rounded-xl transition-all duration-200 flex items-center space-x-2 backdrop-blur-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPause}
        >
          <Pause className="w-4 h-4" />
          <span>Pause</span>
        </motion.button>
      )}

      {isPaused && (
        <motion.button
          className="bg-emerald-500/80 hover:bg-emerald-500 text-white font-medium py-2 px-4 rounded-xl transition-all duration-200 flex items-center space-x-2 backdrop-blur-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onResume}
        >
          <Play className="w-4 h-4" />
          <span>Resume</span>
        </motion.button>
      )}

      <motion.button
        className="bg-white/20 hover:bg-white/30 text-white font-medium py-2 px-4 rounded-xl transition-all duration-200 flex items-center space-x-2 backdrop-blur-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRestart}
      >
        <RotateCcw className="w-4 h-4" />
        <span>Restart</span>
      </motion.button>

      <motion.button
        className="bg-white/20 hover:bg-white/30 text-white font-medium py-2 px-4 rounded-xl transition-all duration-200 flex items-center space-x-2 backdrop-blur-sm"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onMainMenu}
      >
        <Home className="w-4 h-4" />
        <span>Menu</span>
      </motion.button>
    </motion.div>
  );
};