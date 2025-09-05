'use client';

import { useState } from 'react';

export function TechStack() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const technologies = [
    {
      name: 'Next.js 15',
      description: 'The React framework for production with App Router, Server Components, and optimized performance.',
      icon: '⚛️',
      color: 'from-black to-gray-800',
      category: 'Framework',
      features: ['App Router', 'Server Components', 'Static Generation', 'API Routes']
    },
    {
      name: 'TypeScript',
      description: 'Strongly typed programming language that builds on JavaScript, giving you better tooling at any scale.',
      icon: '🔷',
      color: 'from-blue-600 to-blue-800',
      category: 'Language',
      features: ['Type Safety', 'IntelliSense', 'Refactoring', 'Error Prevention']
    },
    {
      name: 'Tailwind CSS',
      description: 'A utility-first CSS framework packed with classes to build any design, directly in your markup.',
      icon: '🎨',
      color: 'from-cyan-500 to-blue-500',
      category: 'Styling',
      features: ['Utility Classes', 'Responsive Design', 'Dark Mode', 'Custom Themes']
    },
    {
      name: 'React 18',
      description: 'A JavaScript library for building user interfaces with concurrent features and automatic batching.',
      icon: '⚛️',
      color: 'from-blue-400 to-cyan-400',
      category: 'Library',
      features: ['Hooks', 'Concurrent Mode', 'Suspense', 'Server Components']
    },
    {
      name: 'ESLint',
      description: 'Find and fix problems in your JavaScript code with customizable linting rules.',
      icon: '🔍',
      color: 'from-purple-500 to-purple-700',
      category: 'Tooling',
      features: ['Code Quality', 'Error Detection', 'Style Enforcement', 'Auto-fixing']
    },
    {
      name: 'Vercel',
      description: 'The platform for frontend developers, providing the speed and reliability innovators need.',
      icon: '▲',
      color: 'from-black to-gray-700',
      category: 'Deployment',
      features: ['Edge Network', 'Serverless Functions', 'Analytics', 'Preview Deployments']
    }
  ];

  const categories = ['All', 'Framework', 'Language', 'Styling', 'Library', 'Tooling', 'Deployment'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTechnologies = selectedCategory === 'All' 
    ? technologies 
    : technologies.filter(tech => tech.category === selectedCategory);

  return (
    <div id="tech" className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold gradient-text mb-4">
          Technology Stack
        </h2>
        <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
          Built with modern, industry-standard technologies for optimal performance, 
          developer experience, and maintainability.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
              ${selectedCategory === category
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Technology Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTechnologies.map((tech, index) => (
          <div
            key={tech.name}
            className={`
              card cursor-pointer transition-all duration-300 hover:scale-105
              ${hoveredTech === tech.name ? 'shadow-2xl' : ''}
            `}
            onMouseEnter={() => setHoveredTech(tech.name)}
            onMouseLeave={() => setHoveredTech(null)}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Header */}
            <div className="flex items-center space-x-3 mb-4">
              <div className={`
                w-12 h-12 rounded-lg bg-gradient-to-r ${tech.color} 
                flex items-center justify-center text-white text-xl
              `}>
                {tech.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-secondary-900">
                  {tech.name}
                </h3>
                <span className="text-sm text-secondary-500 bg-secondary-100 px-2 py-1 rounded-full">
                  {tech.category}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-secondary-600 mb-4 text-sm leading-relaxed">
              {tech.description}
            </p>

            {/* Features */}
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-secondary-800">Key Features:</h4>
              <div className="flex flex-wrap gap-1">
                {tech.features.map((feature, featureIndex) => (
                  <span
                    key={featureIndex}
                    className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full border border-primary-200"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Hover Effect */}
            {hoveredTech === tech.name && (
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-primary-700/10 rounded-xl pointer-events-none animate-fade-in" />
            )}
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
            ⚡
          </div>
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            Lightning Fast
          </h3>
          <p className="text-secondary-600">
            Optimized for performance with server-side rendering, static generation, and edge computing.
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
            🛡️
          </div>
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            Type Safe
          </h3>
          <p className="text-secondary-600">
            Built with TypeScript for better code quality, fewer bugs, and enhanced developer experience.
          </p>
        </div>

        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
            🎯
          </div>
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            Production Ready
          </h3>
          <p className="text-secondary-600">
            Configured with best practices, security headers, SEO optimization, and deployment automation.
          </p>
        </div>
      </div>

      {/* Version Info */}
      <div className="mt-12 p-6 bg-secondary-50 rounded-xl border border-secondary-200">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-secondary-900 mb-4">
            Current Versions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
            <div className="text-center">
              <div className="font-mono text-primary-600">15.1.0</div>
              <div className="text-secondary-500">Next.js</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-primary-600">18.2.0</div>
              <div className="text-secondary-500">React</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-primary-600">^5</div>
              <div className="text-secondary-500">TypeScript</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-primary-600">^3.4.1</div>
              <div className="text-secondary-500">Tailwind</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-primary-600">^8</div>
              <div className="text-secondary-500">ESLint</div>
            </div>
            <div className="text-center">
              <div className="font-mono text-primary-600">Latest</div>
              <div className="text-secondary-500">Vercel</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
