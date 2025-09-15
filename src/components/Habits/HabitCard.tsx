import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Howl } from 'howler';
import toast from 'react-hot-toast';
import Confetti from 'react-confetti';
import { Habit } from '../../types';
import { useHabits } from '../../hooks/useHabits';

interface HabitCardProps {
  habit: Habit;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit }) => {
  const { toggleHabit } = useHabits();
  const [showConfetti, setShowConfetti] = useState(false);

  // Sons de feedback
  const successSound = new Howl({ src: ['/sounds/success.mp3'], volume: 0.3 });
  const clickSound = new Howl({ src: ['/sounds/click.mp3'], volume: 0.2 });

  const handleToggle = async () => {
    clickSound.play();

    const wasCompleted = habit.completed;
    await toggleHabit(habit.id);

    if (!wasCompleted) {
      // Habit completed
      successSound.play();
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);

      toast.success(
        `🎉 +${Math.abs(habit.xp)} XP! ${habit.name} completed!`,
        {
          duration: 2000,
          icon: habit.type === 'good' ? '✅' : '❌',
        }
      );
    } else {
      // Habit uncompleted
      toast(`${habit.name} uncompleted`, {
        icon: '↩️',
      });
    }
  };

  const cardVariants = {
    hover: {
      scale: 1.02,
      y: -5,
      boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
    },
    tap: {
      scale: 0.98,
    }
  };

  return (
    <>
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <Confetti
            width={window.innerWidth}
            height={window.innerHeight}
            recycle={false}
            numberOfPieces={50}
          />
        </div>
      )}

      <motion.div
        variants={cardVariants}
        whileHover="hover"
        whileTap="tap"
        onClick={handleToggle}
        className={`relative cursor-pointer rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 \${
          habit.completed
            ? habit.type === 'good'
              ? 'bg-green-500/20 border-2 border-green-400/50'
              : 'bg-red-500/20 border-2 border-red-400/50'
            : 'bg-white/10 border-2 border-white/20 hover:border-primary-400/50'
        }`}
      >
        {/* XP Badge */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={`absolute -top-2 -right-2 px-3 py-1 rounded-full text-xs font-bold text-white \${
            habit.type === 'good' 
              ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
              : 'bg-gradient-to-r from-red-500 to-pink-500'
          }`}
        >
          {habit.xp > 0 ? '+' : ''}{habit.xp} XP
        </motion.div>

        {/* Completion Indicator */}
        {habit.completed && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            className="absolute top-4 right-4 text-2xl"
          >
            {habit.type === 'good' ? '✅' : '❌'}
          </motion.div>
        )}

        {/* Habit Icon/Image */}
        <div className="mb-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center text-2xl">
            {habit.icon || (habit.type === 'good' ? '✨' : '⚠️')}
          </div>
        </div>

        {/* Habit Details */}
        <div className="text-center">
          <h3 className="text-white font-semibold text-lg mb-2">
            {habit.name}
          </h3>
          <p className="text-gray-300 text-sm mb-4">
            {habit.description}
          </p>

          {/* Life Area Tag */}
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium \${
            habit.lifeArea === 'Life' ? 'bg-blue-500/20 text-blue-300' :
            habit.lifeArea === 'Work' ? 'bg-orange-500/20 text-orange-300' :
            habit.lifeArea === 'Fitness' ? 'bg-green-500/20 text-green-300' :
            'bg-purple-500/20 text-purple-300'
          }`}>
            {habit.lifeArea}
          </div>

          {/* Streak Counter */}
          {habit.streak > 0 && (
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
              className="mt-3 flex items-center justify-center text-orange-400"
            >
              <span className="mr-1">🔥</span>
              <span className="font-bold">{habit.streak}</span>
            </motion.div>
          )}
        </div>

        {/* Progress Ring for Good Habits */}
        {habit.type === 'good' && habit.weeklyGoal && (
          <div className="absolute inset-0 rounded-2xl">
            <svg className="w-full h-full absolute inset-0">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke={habit.completed ? "#22c55e" : "#3b82f6"}
                strokeWidth="2"
                strokeDasharray={`\${2 * Math.PI * 45} \${2 * Math.PI * 45}`}
                strokeDashoffset={`\${2 * Math.PI * 45 * (1 - (habit.weeklyProgress || 0) / habit.weeklyGoal)}`}
                className="transition-all duration-1000"
                transform="rotate(-90)"
                style={{ transformOrigin: '50% 50%' }}
              />
            </svg>
          </div>
        )}
      </motion.div>
    </>
  );
};

export default HabitCard;