import { useState, useEffect } from 'react';
import { useHabits } from './useHabits';
import { UserStats } from '../types';

export const useStats = () => {
  const { habits } = useHabits();
  const [stats, setStats] = useState<UserStats>({
    dailyXP: 0,
    totalXP: 0,
    weekProgress: 0,
    monthProgress: 0,
    yearProgress: 0,
    currentStreak: 0,
    level: 'Beginner',
  });

  useEffect(() => {
    calculateStats();
  }, [habits]);

  const calculateStats = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const startOfYear = new Date(today.getFullYear(), 0, 1);

    // Calculate daily XP
    const dailyXP = habits
      .filter(habit => habit.completed)
      .reduce((total, habit) => total + habit.xp, 0);

    // Calculate total XP (would be stored in user profile in real app)
    const totalXP = habits.reduce((total, habit) => {
      return total + (habit.completionHistory?.length || 0) * habit.xp;
    }, 0);

    // Calculate streaks and progress
    const weeklyGoal = 60; // Target XP per week
    const monthlyGoal = 240; // Target XP per month
    const yearlyGoal = 3000; // Target XP per year

    const weekProgress = Math.min((dailyXP * 7) / weeklyGoal * 100, 100);
    const monthProgress = Math.min(totalXP / monthlyGoal * 100, 100);
    const yearProgress = Math.min(totalXP / yearlyGoal * 100, 100);

    // Calculate current streak
    const currentStreak = calculateLongestStreak();

    // Determine level
    const level = getLevelFromXP(totalXP);

    setStats({
      dailyXP,
      totalXP,
      weekProgress,
      monthProgress,
      yearProgress,
      currentStreak,
      level,
    });
  };

  const calculateLongestStreak = () => {
    // This would calculate the current consecutive days with completed habits
    // Simplified version here
    const goodHabits = habits.filter(h => h.type === 'good');
    if (goodHabits.length === 0) return 0;

    const averageStreak = goodHabits.reduce((sum, habit) => sum + (habit.streak || 0), 0) / goodHabits.length;
    return Math.round(averageStreak);
  };

  const getLevelFromXP = (xp: number): string => {
    if (xp >= 1000) return '🧙‍♂️ Wizard';
    if (xp >= 500) return '🏆 Expert';
    if (xp >= 200) return '⭐ Advanced';
    if (xp >= 50) return '📈 Intermediate';
    return '🌱 Beginner';
  };

  const getXPToNextLevel = () => {
    const { totalXP } = stats;
    if (totalXP >= 1000) return 0; // Max level
    if (totalXP >= 500) return 1000 - totalXP;
    if (totalXP >= 200) return 500 - totalXP;
    if (totalXP >= 50) return 200 - totalXP;
    return 50 - totalXP;
  };

  const updateStats = (xpChange: number) => {
    setStats(prev => ({
      ...prev,
      dailyXP: prev.dailyXP + xpChange,
      totalXP: prev.totalXP + xpChange,
    }));
  };

  return {
    stats,
    updateStats,
    getXPToNextLevel,
    calculateStats,
  };
};