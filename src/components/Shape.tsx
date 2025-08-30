import React from 'react';
import { motion } from 'framer-motion';
import { Shape as ShapeType } from '../types';

interface ShapeProps {
  shape: ShapeType;
  onShapeClick: (shapeId: string, reactionTime: number) => void;
  isGameActive: boolean;
}

export const Shape: React.FC<ShapeProps> = ({ shape, onShapeClick, isGameActive }) => {
  const handleClick = () => {
    if (!isGameActive) return;
    const reactionTime = Date.now() - shape.spawnTime;
    onShapeClick(shape.id, reactionTime);
  };

  const shapeVariants = {
    initial: { 
      scale: 0, 
      rotate: 0,
      opacity: 0,
    },
    animate: { 
      scale: 1, 
      rotate: shape.type === 'square' ? 0 : 360,
      opacity: 1,
    },
    exit: { 
      scale: 0.8, 
      opacity: 0,
      transition: { duration: 0.2 }
    },
    hover: { 
      scale: 1.1,
      boxShadow: `0 0 20px ${shape.color}`,
    },
    tap: { 
      scale: 0.9,
    }
  };

  const getShapeClasses = () => {
    const baseClasses = "absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center font-bold text-white shadow-lg";
    
    switch (shape.type) {
      case 'circle':
        return `${baseClasses} rounded-full`;
      case 'square':
        return `${baseClasses} rounded-lg`;
      case 'triangle':
        return `${baseClasses} rounded-lg transform rotate-45`;
      default:
        return `${baseClasses} rounded-full`;
    }
  };

  const getShapeContent = () => {
    switch (shape.type) {
      case 'triangle':
        return '▲';
      case 'square':
        return '◆';
      default:
        return '●';
    }
  };

  return (
    <motion.div
      className={getShapeClasses()}
      style={{
        left: shape.x,
        top: shape.y,
        width: shape.size,
        height: shape.size,
        backgroundColor: shape.color,
      }}
      variants={shapeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover="hover"
      whileTap="tap"
      onClick={handleClick}
      layoutId={shape.id}
    >
      <motion.span
        className={`text-white text-lg ${shape.type === 'triangle' ? 'transform -rotate-45' : ''}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {getShapeContent()}
      </motion.span>
    </motion.div>
  );
};