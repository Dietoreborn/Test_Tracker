import React from 'react';
import { motion } from 'framer-motion';
import ProgressBar from '../Common/ProgressBar';
import { UserStats } from '../../types';

interface StatusBarProps {
  stats: UserStats;
}

const StatusBar: React.FC<StatusBarProps> = ({ stats }) => {
  const getLevelInfo = (xp: number) => {
    if (xp >= 1000) return { level: '🧙‍♂️ Wizard', color: 'purple', progress: 100 };
    if (xp >= 500) return { level: '🏆 Expert', color: 'gold', progress: (xp - 500) / 500 * 100 };
    if (xp >= 200) return { level: '⭐ Advanced', color: 'blue', progress: (xp - 200) / 300 * 100 };
    if (xp >= 50) return { level: '📈 Intermediate', color: 'green', progress: (xp - 50) / 150 * 100 };
    return { level: '🌱 Beginner', color: 'gray', progress: xp / 50 * 100 };
  };

  const levelInfo = getLevelInfo(stats.totalXP);

  return (
    <motion.div 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 sticky top-4"
    >
      {/* Profile Avatar */}
      <div className="text-center mb-6">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-3xl mb-3 shadow-lg"
        >
          👤
        </motion.div>
        <h3 className="text-white font-semibold">Habit Master</h3>
      </div>

      {/* Level & XP */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white text-sm font-medium">{levelInfo.level}</span>
          <span className="text-primary-400 text-xs">{stats.totalXP} XP</span>
        </div>
        <ProgressBar 
          progress={levelInfo.progress} 
          color={levelInfo.color}
          showPercentage={false}
        />
      </div>

      {/* Statistics */}
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-300 text-sm">Year</span>
            <span className="text-white text-sm font-medium">{Math.round(stats.yearProgress)}%</span>
          </div>
          <ProgressBar progress={stats.yearProgress} color="green" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-300 text-sm">Month</span>
            <span className="text-white text-sm font-medium">{Math.round(stats.monthProgress)}%</span>
          </div>
          <ProgressBar progress={stats.monthProgress} color="yellow" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-300 text-sm">Week</span>
            <span className="text-white text-sm font-medium">{Math.round(stats.weekProgress)}%</span>
          </div>
          <ProgressBar progress={stats.weekProgress} color="blue" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-300 text-sm">Today</span>
            <span className="text-white text-sm font-medium">{stats.dailyXP} XP</span>
          </div>
          <ProgressBar progress={Math.min(stats.dailyXP / 60 * 100, 100)} color="purple" />
        </div>
      </div>

      {/* Daily Streak */}
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="mt-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-3 text-center"
      >
        <div className="text-2xl mb-1">🔥</div>
        <div className="text-white font-bold">{stats.currentStreak} Days</div>
        <div className="text-orange-100 text-xs">Current Streak</div>
      </motion.div>

      {/* Achievement Badge */}
      {stats.totalXP >= 100 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-3 text-center"
        >
          <div className="text-2xl mb-1">🏆</div>
          <div className="text-white font-bold text-xs">Century Club</div>
          <div className="text-purple-100 text-xs">100+ XP Earned</div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default StatusBar;