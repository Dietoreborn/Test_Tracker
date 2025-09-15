export interface Habit {
  id: string;
  userId: string;
  name: string;
  description: string;
  type: 'good' | 'bad';
  xp: number;
  lifeArea: 'Life' | 'Work' | 'Fitness' | 'Self-Development';
  icon?: string;
  completed: boolean;
  streak: number;
  weeklyGoal?: number;
  weeklyProgress?: number;
  completionHistory?: Date[];
  createdAt: Date;
  lastUpdated?: Date;
}

export interface UserStats {
  dailyXP: number;
  totalXP: number;
  weekProgress: number;
  monthProgress: number;
  yearProgress: number;
  currentStreak: number;
  level: string;
}

export interface Reward {
  id: string;
  userId: string;
  name: string;
  description: string;
  cost: number;
  claimed: boolean;
  claimedAt?: Date;
  icon?: string;
}

export interface LifeArea {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  preferences: {
    theme: 'dark' | 'light';
    notifications: boolean;
    sounds: boolean;
    language: string;
  };
}