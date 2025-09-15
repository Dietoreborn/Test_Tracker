import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Howl } from 'howler';
import toast from 'react-hot-toast';
import { PlayIcon, PauseIcon, StopIcon, Cog6ToothIcon } from '@heroicons/react/24/solid';

interface PomodoroSettings {
  workDuration: number;
  breakDuration: number;
  longBreakDuration: number;
  sessionsUntilLongBreak: number;
}

type TimerMode = 'work' | 'break' | 'longBreak';

const PomodoroTimer: React.FC = () => {
  const [settings, setSettings] = useState<PomodoroSettings>({
    workDuration: 25 * 60,
    breakDuration: 5 * 60,
    longBreakDuration: 15 * 60,
    sessionsUntilLongBreak: 4,
  });

  const [timeLeft, setTimeLeft] = useState(settings.workDuration);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<TimerMode>('work');
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [showSettings, setShowSettings] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Sons
  const tickSound = new Howl({ src: ['/sounds/tick.mp3'], volume: 0.1 });
  const bellSound = new Howl({ src: ['/sounds/bell.mp3'], volume: 0.5 });
  const ambientSound = new Howl({ 
    src: ['/sounds/forest.mp3'], 
    volume: 0.3, 
    loop: true 
  });

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
            handleTimerComplete();
            return 0;
          }
          if (time <= 60) tickSound.play(); // Tick in last minute
          return time - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive]);

  const handleTimerComplete = () => {
    bellSound.play();
    setIsActive(false);

    if (mode === 'work') {
      const newSessionsCompleted = sessionsCompleted + 1;
      setSessionsCompleted(newSessionsCompleted);

      if (newSessionsCompleted % settings.sessionsUntilLongBreak === 0) {
        setMode('longBreak');
        setTimeLeft(settings.longBreakDuration);
        toast.success('🎉 Time for a long break!', { duration: 5000 });
      } else {
        setMode('break');
        setTimeLeft(settings.breakDuration);
        toast.success('☕ Time for a short break!', { duration: 3000 });
      }
    } else {
      setMode('work');
      setTimeLeft(settings.workDuration);
      toast.success('💪 Back to work!', { duration: 3000 });
    }

    // Request notification permission and send notification
    if (Notification.permission === 'granted') {
      new Notification('Pomodoro Timer', {
        body: mode === 'work' ? 'Break time!' : 'Work time!',
        icon: '/logo192.png'
      });
    }
  };

  const toggleTimer = () => {
    if (isActive) {
      ambientSound.stop();
    } else {
      ambientSound.play();
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    ambientSound.stop();
    setTimeLeft(
      mode === 'work' ? settings.workDuration :
      mode === 'longBreak' ? settings.longBreakDuration :
      settings.breakDuration
    );
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `\${mins.toString().padStart(2, '0')}:\${secs.toString().padStart(2, '0')}`;
  };

  const progress = 1 - (timeLeft / (
    mode === 'work' ? settings.workDuration :
    mode === 'longBreak' ? settings.longBreakDuration :
    settings.breakDuration
  ));

  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (progress * circumference);

  return (
    <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6">
      {/* Mode Indicator */}
      <div className="text-center mb-6">
        <motion.div
          animate={{ scale: isActive ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
          className={`inline-block px-4 py-2 rounded-full text-sm font-medium \${
            mode === 'work' ? 'bg-red-500/20 text-red-300' :
            mode === 'longBreak' ? 'bg-blue-500/20 text-blue-300' :
            'bg-green-500/20 text-green-300'
          }`}
        >
          {mode === 'work' ? '💼 Work Session' :
           mode === 'longBreak' ? '🛋️ Long Break' :
           '☕ Short Break'}
        </motion.div>
      </div>

      {/* Timer Circle */}
      <div className="relative w-48 h-48 mx-auto mb-6">
        <svg className="w-48 h-48 transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="90"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
            fill="transparent"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="90"
            stroke={mode === 'work' ? '#ef4444' : mode === 'longBreak' ? '#3b82f6' : '#22c55e'}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.5 }}
          />
        </svg>

        {/* Timer Display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            className="text-center"
            animate={{ scale: timeLeft <= 10 && isActive ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 0.5, repeat: timeLeft <= 10 && isActive ? Infinity : 0 }}
          >
            <div className="text-4xl font-bold text-white mb-2">
              {formatTime(timeLeft)}
            </div>
            <div className="text-gray-400 text-sm">
              Session {sessionsCompleted + 1}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-4 mb-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTimer}
          className={`w-12 h-12 rounded-full flex items-center justify-center \${
            isActive ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
          } transition-colors`}
        >
          {isActive ? <PauseIcon className="w-6 h-6 text-white" /> : <PlayIcon className="w-6 h-6 text-white" />}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={resetTimer}
          className="w-12 h-12 rounded-full bg-gray-600 hover:bg-gray-700 flex items-center justify-center transition-colors"
        >
          <StopIcon className="w-6 h-6 text-white" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowSettings(!showSettings)}
          className="w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center transition-colors"
        >
          <Cog6ToothIcon className="w-6 h-6 text-white" />
        </motion.button>
      </div>

      {/* Sessions Progress */}
      <div className="flex justify-center space-x-2">
        {Array.from({ length: settings.sessionsUntilLongBreak }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`w-3 h-3 rounded-full \${
              i < sessionsCompleted % settings.sessionsUntilLongBreak
                ? 'bg-green-500'
                : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6 p-4 bg-black/20 rounded-lg"
          >
            <h3 className="text-white font-semibold mb-4">Timer Settings</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm mb-1">Work Duration (minutes)</label>
                <input
                  type="range"
                  min="15"
                  max="60"
                  value={settings.workDuration / 60}
                  onChange={(e) => setSettings(prev => ({ ...prev, workDuration: parseInt(e.target.value) * 60 }))}
                  className="w-full"
                />
                <div className="text-white text-sm text-center">{settings.workDuration / 60} minutes</div>
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-1">Break Duration (minutes)</label>
                <input
                  type="range"
                  min="3"
                  max="15"
                  value={settings.breakDuration / 60}
                  onChange={(e) => setSettings(prev => ({ ...prev, breakDuration: parseInt(e.target.value) * 60 }))}
                  className="w-full"
                />
                <div className="text-white text-sm text-center">{settings.breakDuration / 60} minutes</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PomodoroTimer;