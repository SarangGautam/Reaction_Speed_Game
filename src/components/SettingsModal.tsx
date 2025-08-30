import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, User, Zap } from 'lucide-react';
import { loadGameSettings, saveGameSettings } from '../utils';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [settings, setSettings] = useState(loadGameSettings());

  const handleSave = () => {
    saveGameSettings(settings);
    onClose();
  };

  const difficultyOptions = [
    { value: 'easy', label: 'Easy', description: 'More time per shape', color: 'text-emerald-400' },
    { value: 'normal', label: 'Normal', description: 'Balanced gameplay', color: 'text-blue-400' },
    { value: 'hard', label: 'Hard', description: 'Less time per shape', color: 'text-amber-400' },
    { value: 'insane', label: 'Insane', description: 'Lightning fast!', color: 'text-red-400' },
  ];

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
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 max-w-md w-full border border-white/20 shadow-2xl"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <Settings className="w-6 h-6 text-blue-400 mr-3" />
                <h2 className="text-2xl font-bold text-white">Game Settings</h2>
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

            {/* Player Name */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <label className="block text-white font-medium mb-3 flex items-center">
                <User className="w-4 h-4 mr-2" />
                Player Name
              </label>
              <input
                type="text"
                value={settings.playerName}
                onChange={(e) => setSettings(prev => ({ ...prev, playerName: e.target.value }))}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                placeholder="Enter your name"
                maxLength={20}
              />
            </motion.div>

            {/* Difficulty Settings */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-white font-medium mb-4 flex items-center">
                <Zap className="w-4 h-4 mr-2" />
                Difficulty Level
              </label>
              <div className="space-y-2">
                {difficultyOptions.map((option, index) => (
                  <motion.label
                    key={option.value}
                    className={`flex items-center p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                      settings.difficulty === option.value
                        ? 'bg-blue-500/20 border border-blue-400/50'
                        : 'bg-white/5 hover:bg-white/10 border border-transparent'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index + 0.3 }}
                  >
                    <input
                      type="radio"
                      name="difficulty"
                      value={option.value}
                      checked={settings.difficulty === option.value}
                      onChange={(e) => setSettings(prev => ({ ...prev, difficulty: e.target.value as any }))}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${
                      settings.difficulty === option.value
                        ? 'border-blue-400 bg-blue-400'
                        : 'border-gray-400'
                    }`}>
                      {settings.difficulty === option.value && (
                        <motion.div
                          className="w-2 h-2 bg-white rounded-full"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${option.color}`}>{option.label}</div>
                      <div className="text-sm text-gray-400">{option.description}</div>
                    </div>
                  </motion.label>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <motion.button
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
              >
                Save Settings
              </motion.button>
              <motion.button
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};