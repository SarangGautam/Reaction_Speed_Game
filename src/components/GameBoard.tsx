import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shape } from './Shape';
import { Shape as ShapeType } from '../types';

interface GameBoardProps {
  shapes: ShapeType[];
  onShapeClick: (shapeId: string, reactionTime: number) => void;
  isGameActive: boolean;
  onBoardClick: () => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  shapes,
  onShapeClick,
  isGameActive,
  onBoardClick,
}) => {
  return (
    <motion.div
      className="relative w-full h-96 md:h-[500px] bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
      onClick={onBoardClick}
      whileHover={{ 
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(59, 130, 246, 0.3)' 
      }}
      transition={{ duration: 0.3 }}
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/20 rounded-full"
            animate={{
              x: [0, Math.random() * 800],
              y: [0, Math.random() * 500],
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

      {/* Game Instructions */}
      {!isGameActive && shapes.length === 0 && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-center text-gray-400">
            <motion.div
              className="text-6xl mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              🎯
            </motion.div>
            <p className="text-lg md:text-xl font-medium mb-2">
              Click the shapes before time runs out!
            </p>
            <p className="text-sm opacity-75">
              Get ready for the ultimate reaction challenge
            </p>
          </div>
        </motion.div>
      )}

      {/* Active Shapes */}
      <AnimatePresence mode="popLayout">
        {shapes.map((shape) => (
          <Shape
            key={shape.id}
            shape={shape}
            onShapeClick={onShapeClick}
            isGameActive={isGameActive}
          />
        ))}
      </AnimatePresence>

      {/* Click Ripple Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={false}
      />
    </motion.div>
  );
};