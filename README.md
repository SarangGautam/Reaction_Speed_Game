# Reaction Speed Challenge Game

A fast-paced reaction speed game built with React, TypeScript, and Framer Motion. Test your reflexes by clicking shapes before time runs out!

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation
1. Clone or download the project files
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Game
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to `http://localhost:5173`
3. The game will load and you can start playing!

### Building for Production
```bash
npm run build
```

## 🎮 Controls

- **Click/Tap**: Click on the colored shapes that appear on the game board
- **Pause/Resume**: Use the pause button to pause the game, resume button to continue
- **Restart**: Restart the current game session
- **Main Menu**: Return to the main menu at any time

## ✨ Features

### Core Gameplay
- **Reaction Testing**: Click shapes before the timer runs out
- **Progressive Difficulty**: Game gets faster and more challenging as you level up
- **Score System**: Earn points based on reaction time and level
- **Level Progression**: Advance through levels by clicking more shapes

### Game Management
- **Pause/Resume**: Control the game flow with pause functionality
- **High Score Tracking**: Persistent high scores saved in localStorage
- **Auto-Save**: Game statistics and scores are automatically saved
- **Leaderboard**: View your performance history and best scores

### Visual Experience
- **Smooth Animations**: Powered by Framer Motion for fluid interactions
- **Responsive Design**: Works on desktop and mobile devices
- **Visual Feedback**: Clear indicators for game state and performance
- **Background Effects**: Animated gradient backgrounds for immersive experience

### Statistics & Analytics
- **Real-time Stats**: Track score, level, time remaining, and accuracy
- **Game Over Summary**: Detailed performance review after each game
- **Accuracy Tracking**: Monitor your click accuracy percentage
- **Performance History**: View past game results in the leaderboard

## 🐛 Known Issues

- **Mobile Performance**: Some older mobile devices may experience slight animation lag
- **High Score Sync**: High scores are stored locally and not synced across devices
- **Sound Effects**: Currently no sound effects implemented
- **Customization**: Limited options for game customization (difficulty, themes, etc.)

## 🛠️ Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Build Tool**: Vite
- **Icons**: Lucide React

## 📊 Game Mechanics

- **Scoring**: Points are calculated based on remaining time and current level
- **Level System**: Levels increase based on the number of shapes clicked
- **Timer**: Each level has a decreasing time limit for increased challenge
- **Accuracy**: Tracked as the percentage of successful clicks vs missed clicks

## 🎯 Tips for Success

1. Stay focused and keep your eyes on the game area
2. Click shapes as soon as they appear for maximum points
3. Practice regularly to improve your reaction time
4. Use the pause button if you need a break
5. Check the leaderboard to track your progress over time

Enjoy the game and happy clicking! 🎮
