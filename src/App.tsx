import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Dashboard from './components/Dashboard/Dashboard';
import { AuthProvider } from './contexts/AuthContext';
import { HabitsProvider } from './contexts/HabitsContext';
import { ThemeProvider } from './contexts/ThemeContext';
import './styles/globals.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HabitsProvider>
          <Router>
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
              <Routes>
                <Route path="/" element={<Dashboard />} />
              </Routes>
              <Toaster 
                position="top-right"
                toastOptions={{
                  duration: 3000,
                  style: {
                    background: '#1f2937',
                    color: '#f9fafb',
                  },
                }}
              />
            </div>
          </Router>
        </HabitsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;