import { useState, useEffect } from 'react';
import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  onSnapshot,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { Habit } from '../types';
import { useAuth } from './useAuth';

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setHabits([]);
      setLoading(false);
      return;
    }

    const habitsRef = collection(db, 'habits');
    const q = query(
      habitsRef, 
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const habitsData: Habit[] = [];
      snapshot.forEach((doc) => {
        habitsData.push({ id: doc.id, ...doc.data() } as Habit);
      });
      setHabits(habitsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const addHabit = async (habitData: Omit<Habit, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return;

    try {
      const newHabit = {
        ...habitData,
        userId: user.uid,
        createdAt: Timestamp.now(),
        completed: false,
        streak: 0,
        completionHistory: [],
      };

      await addDoc(collection(db, 'habits'), newHabit);
    } catch (error) {
      console.error('Error adding habit:', error);
      throw error;
    }
  };

  const toggleHabit = async (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;

    try {
      const habitRef = doc(db, 'habits', habitId);
      const today = new Date().toDateString();
      const wasCompletedToday = habit.completionHistory?.some(
        date => new Date(date).toDateString() === today
      );

      let newCompletionHistory = habit.completionHistory || [];
      let newStreak = habit.streak || 0;

      if (!wasCompletedToday) {
        // Mark as completed
        newCompletionHistory.push(Timestamp.now());

        // Update streak
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const completedYesterday = habit.completionHistory?.some(
          date => new Date(date).toDateString() === yesterday.toDateString()
        );

        if (completedYesterday || newStreak === 0) {
          newStreak += 1;
        } else {
          newStreak = 1;
        }
      } else {
        // Mark as not completed
        newCompletionHistory = newCompletionHistory.filter(
          date => new Date(date).toDateString() !== today
        );
        newStreak = Math.max(0, newStreak - 1);
      }

      await updateDoc(habitRef, {
        completed: !wasCompletedToday,
        completionHistory: newCompletionHistory,
        streak: newStreak,
        lastUpdated: Timestamp.now(),
      });

      // Update user stats
      await updateUserStats(!wasCompletedToday ? habit.xp : -habit.xp);
    } catch (error) {
      console.error('Error toggling habit:', error);
      throw error;
    }
  };

  const updateUserStats = async (xpChange: number) => {
    if (!user) return;

    // This would update user stats in a separate collection
    // Implementation depends on your stats structure
  };

  const deleteHabit = async (habitId: string) => {
    try {
      await deleteDoc(doc(db, 'habits', habitId));
    } catch (error) {
      console.error('Error deleting habit:', error);
      throw error;
    }
  };

  const getTodaysHabits = () => {
    const today = new Date().toDateString();
    return habits.map(habit => ({
      ...habit,
      completed: habit.completionHistory?.some(
        date => new Date(date).toDateString() === today
      ) || false
    }));
  };

  const getHabitStats = (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return null;

    const completionHistory = habit.completionHistory || [];
    const thisWeek = completionHistory.filter(date => {
      const day = new Date(date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return day >= weekAgo;
    }).length;

    const thisMonth = completionHistory.filter(date => {
      const day = new Date(date);
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return day >= monthAgo;
    }).length;

    return {
      totalCompletions: completionHistory.length,
      thisWeek,
      thisMonth,
      currentStreak: habit.streak || 0,
      averagePerWeek: thisMonth / 4,
    };
  };

  return {
    habits: getTodaysHabits(),
    loading,
    addHabit,
    toggleHabit,
    deleteHabit,
    getHabitStats,
  };
};