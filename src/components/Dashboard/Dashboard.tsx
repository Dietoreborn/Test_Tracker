import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StatusBar from './StatusBar';
import QuickActions from './QuickActions';
import LifeAreasGrid from '../LifeAreas/LifeAreasGrid';
import HabitsGrid from '../Habits/HabitsGrid';
import PomodoroTimer from '../Timer/PomodoroTimer';
import RewardsList from '../Rewards/RewardsList';
import AnalyticsPanel from '../Analytics/AnalyticsPanel';
import { useHabits } from '../../hooks/useHabits';
import { useStats } from '../../hooks/useStats';
import { useNotifications } from '../../hooks/useNotifications';

const Dashboard: React.FC = () => {
  const { habits, loading } = useHabits();
  const { stats, updateStats } = useStats();
  const { requestPermission } = useNotifications();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics'>('dashboard');

  useEffect(() => {
    requestPermission();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center py-8 bg-black/20 backdrop-blur-sm"
      >
        <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          🎮 Gamified Habit Tracker
        </h1>
        <p className="text-gray-300 text-sm">
          Level up your life, one habit at a time
        </p>

        {/* Tab Navigation */}
        <div className="flex justify-center mt-6">
          <div className="bg-black/30 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-2 rounded-md transition-all \${
                activeTab === 'dashboard' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-6 py-2 rounded-md transition-all \${
                activeTab === 'analytics' 
                  ? 'bg-primary-500 text-white' 
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Analytics
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence mode="wait">
        {activeTab === 'dashboard' ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto px-4 pb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Status Bar */}
              <div className="lg:col-span-1">
                <StatusBar stats={stats} />
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3 space-y-6">
                {/* Quick Actions */}
                <QuickActions />

                {/* Life Areas */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                    🎯 Life Areas
                  </h2>
                  <LifeAreasGrid />
                </section>

                {/* Good Habits */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                    ✅ Daily Good Habits
                  </h2>
                  <HabitsGrid type="good" habits={habits.filter(h => h.type === 'good')} />
                </section>

                {/* Timer and Rewards Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <section>
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      ⏰ Pomodoro Timer
                    </h2>
                    <PomodoroTimer />
                  </section>

                  <section>
                    <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                      🎁 Rewards
                    </h2>
                    <RewardsList />
                  </section>
                </div>

                {/* Bad Habits */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                    ❌ Daily Bad Habits
                  </h2>
                  <HabitsGrid type="bad" habits={habits.filter(h => h.type === 'bad')} />
                </section>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="analytics"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <AnalyticsPanel />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;