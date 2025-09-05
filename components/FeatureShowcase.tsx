'use client';

import { useState } from 'react';

export function FeatureShowcase() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 0,
      title: "⚡ Lightning Fast",
      description: "Built with Next.js 15 and optimized for maximum performance with server-side rendering and static generation.",
      details: [
        "Server-side rendering (SSR)",
        "Static site generation (SSG)",
        "Automatic code splitting",
        "Image optimization",
        "Font optimization"
      ],
      color: "from-yellow-400 to-orange-500"
    },
    {
      id: 1,
      title: "🎨 Beautiful Design",
      description: "Crafted with Tailwind CSS and custom animations for a modern, responsive user experience.",
      details: [
        "Responsive design",
        "Custom animations",
        "Dark mode support",
        "Accessibility features",
        "Mobile-first approach"
      ],
      color: "from-pink-400 to-purple-500"
    },
    {
      id: 2,
      title: "🔧 Developer Experience",
      description: "TypeScript, ESLint, and modern tooling for the best development experience possible.",
      details: [
        "Full TypeScript support",
        "ESLint configuration",
        "Hot module replacement",
        "Error boundaries",
        "Development tools"
      ],
      color: "from-blue-400 to-cyan-500"
    },
    {
      id: 3,
      title: "🚀 Production Ready",
      description: "Optimized for deployment with security headers, SEO optimization, and performance monitoring.",
      details: [
        "Security headers",
        "SEO optimization",
        "Performance monitoring",
        "Error tracking",
        "Analytics ready"
      ],
      color: "from-green-400 to-emerald-500"
    }
  ];

  return (
    <div id="features" className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold gradient-text mb-4">
          Powerful Features
        </h2>
        <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
          Everything you need to build modern, scalable web applications with confidence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Feature Tabs */}
        <div className="space-y-4">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`
                card cursor-pointer transition-all duration-300 border-2
                ${activeFeature === index 
                  ? 'border-primary-300 shadow-xl scale-105' 
                  : 'border-transparent hover:border-primary-200 hover:shadow-lg'
                }
              `}
              onClick={() => setActiveFeature(index)}
            >
              <div className="flex items-start space-x-4">
                <div className={`
                  w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} 
                  flex items-center justify-center text-white text-xl font-bold
                `}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Details */}
        <div className="lg:sticky lg:top-24">
          <div className="card">
            <div className={`
              w-16 h-16 rounded-xl bg-gradient-to-r ${features[activeFeature].color} 
              flex items-center justify-center text-white text-2xl font-bold mb-6
            `}>
              {activeFeature + 1}
            </div>
            
            <h3 className="text-2xl font-bold text-secondary-900 mb-4">
              {features[activeFeature].title}
            </h3>
            
            <p className="text-secondary-600 mb-6">
              {features[activeFeature].description}
            </p>

            <div className="space-y-3">
              <h4 className="font-semibold text-secondary-800">Key Features:</h4>
              <ul className="space-y-2">
                {features[activeFeature].details.map((detail, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span className="text-secondary-700">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-6 border-t border-secondary-200">
              <div className="flex items-center justify-between text-sm text-secondary-500">
                <span>Feature {activeFeature + 1} of {features.length}</span>
                <div className="flex space-x-1">
                  {features.map((_, index) => (
                    <div
                      key={index}
                      className={`
                        w-2 h-2 rounded-full transition-colors duration-200
                        ${index === activeFeature ? 'bg-primary-500' : 'bg-secondary-300'}
                      `}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
