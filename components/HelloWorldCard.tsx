'use client';

import { useState } from 'react';
import { useApp } from '@/app/providers';

export function HelloWorldCard() {
  const { addNotification } = useApp();
  const [clickCount, setClickCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setClickCount(prev => prev + 1);
    setIsAnimating(true);
    
    addNotification({
      type: 'success',
      title: 'Hello World!',
      message: `You've clicked the button ${clickCount + 1} time${clickCount + 1 === 1 ? '' : 's'}!`,
    });

    setTimeout(() => setIsAnimating(false), 300);
  };

  const messages = [
    "Hello, World! 👋",
    "Welcome to the future! 🚀",
    "Building amazing things! ✨",
    "Code with passion! 💻",
    "Innovation starts here! 💡",
  ];

  const currentMessage = messages[clickCount % messages.length];

  return (
    <div id="hello" className="max-w-2xl mx-auto">
      <div className="card text-center">
        <div className="mb-6">
          <div className={`text-6xl mb-4 transition-transform duration-300 ${isAnimating ? 'scale-110' : 'scale-100'}`}>
            🌟
          </div>
          <h2 className="text-3xl font-bold gradient-text mb-4">
            {currentMessage}
          </h2>
          <p className="text-secondary-600 mb-6">
            This is your production-ready Next.js Base Mini App. Click the button below to see some interactive magic!
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleClick}
            className={`btn-primary px-8 py-3 text-lg transition-all duration-200 ${
              isAnimating ? 'scale-105 shadow-2xl' : 'hover:scale-105'
            }`}
          >
            Say Hello! 
            {clickCount > 0 && (
              <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-sm">
                {clickCount}
              </span>
            )}
          </button>

          {clickCount > 0 && (
            <div className="animate-slide-up">
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mt-4">
                <p className="text-primary-800">
                  <strong>Awesome!</strong> You've interacted with the app {clickCount} time{clickCount === 1 ? '' : 's'}. 
                  This demonstrates real-time state management and user interaction handling.
                </p>
              </div>
            </div>
          )}

          {clickCount >= 5 && (
            <div className="animate-slide-up">
              <div className="bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-lg p-4 mt-4">
                <p className="font-semibold">
                  🎉 Congratulations! You're a clicking champion! 
                  You've discovered the power of interactive React components.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-secondary-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-secondary-600">Live Updates</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-secondary-600">Real-time State</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-secondary-600">Interactive UI</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
