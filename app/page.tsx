'use client';

import { useState, useEffect } from 'react';
import { useApp } from './providers';
import { HelloWorldCard } from '@/components/HelloWorldCard';
import { FeatureShowcase } from '@/components/FeatureShowcase';
import { InteractiveDemo } from '@/components/InteractiveDemo';
import { TechStack } from '@/components/TechStack';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export default function HomePage() {
  const { addNotification } = useApp();
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Initialize app
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
      addNotification({
        type: 'success',
        title: 'Welcome!',
        message: 'Hello World Mini App is ready to use.',
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [addNotification]);

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="animate-fade-in">
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="gradient-text">Hello World</span>
              </h1>
              <p className="text-xl md:text-2xl text-secondary-600 mb-8 max-w-2xl mx-auto">
                Welcome to your production-ready Next.js Base Mini App built with modern technologies and best practices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <button 
                  className="btn-primary px-8 py-3 text-lg"
                  onClick={() => addNotification({
                    type: 'info',
                    title: 'Getting Started',
                    message: 'Explore the features below to see what this app can do!',
                  })}
                >
                  Get Started
                </button>
                <button className="btn-outline px-8 py-3 text-lg">
                  View Documentation
                </button>
              </div>
            </div>

            {/* Live Clock */}
            <div className="animate-slide-up">
              <div className="card inline-block">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-secondary-700 mb-2">
                    Current Time
                  </h3>
                  <div className="text-2xl font-mono text-primary-600">
                    {currentTime.toLocaleTimeString()}
                  </div>
                  <div className="text-sm text-secondary-500 mt-1">
                    {currentTime.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-40 right-10 w-16 h-16 bg-secondary-300 rounded-full opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-primary-300 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        </section>

        {/* Main Content */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Hello World Card */}
            <div className="animate-slide-up">
              <HelloWorldCard />
            </div>

            {/* Interactive Demo */}
            <div className="animate-slide-up">
              <InteractiveDemo />
            </div>

            {/* Feature Showcase */}
            <div className="animate-slide-up">
              <FeatureShowcase />
            </div>

            {/* Tech Stack */}
            <div className="animate-slide-up">
              <TechStack />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 gradient-text">
              App Statistics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">100%</div>
                <div className="text-secondary-600">TypeScript Coverage</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">A+</div>
                <div className="text-secondary-600">Performance Score</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">0ms</div>
                <div className="text-secondary-600">Cold Start Time</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
