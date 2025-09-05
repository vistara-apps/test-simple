'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/app/providers';

export function InteractiveDemo() {
  const { addNotification } = useApp();
  const [activeTab, setActiveTab] = useState('counter');
  const [counter, setCounter] = useState(0);
  const [todoText, setTodoText] = useState('');
  const [todos, setTodos] = useState<Array<{ id: number; text: string; completed: boolean }>>([]);
  const [colorIndex, setColorIndex] = useState(0);

  const colors = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-teal-500',
  ];

  const tabs = [
    { id: 'counter', label: 'Counter', icon: '🔢' },
    { id: 'todos', label: 'Todo List', icon: '📝' },
    { id: 'colors', label: 'Color Picker', icon: '🎨' },
  ];

  // Auto-increment counter every 5 seconds when on counter tab
  useEffect(() => {
    if (activeTab === 'counter') {
      const interval = setInterval(() => {
        setCounter(prev => prev + 1);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  const addTodo = () => {
    if (todoText.trim()) {
      const newTodo = {
        id: Date.now(),
        text: todoText.trim(),
        completed: false,
      };
      setTodos(prev => [...prev, newTodo]);
      setTodoText('');
      addNotification({
        type: 'success',
        title: 'Todo Added!',
        message: `"${newTodo.text}" has been added to your list.`,
      });
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
    addNotification({
      type: 'info',
      title: 'Todo Removed',
      message: 'Todo item has been deleted.',
    });
  };

  const nextColor = () => {
    setColorIndex(prev => (prev + 1) % colors.length);
  };

  return (
    <div id="demo" className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold gradient-text mb-4">
          Interactive Demo
        </h2>
        <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
          Experience the power of React state management and user interactions with these live demos.
        </p>
      </div>

      <div className="card">
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-8 border-b border-secondary-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-6 py-3 font-medium transition-all duration-200 border-b-2 mx-2 mb-2
                ${activeTab === tab.id
                  ? 'border-primary-500 text-primary-600 bg-primary-50'
                  : 'border-transparent text-secondary-600 hover:text-primary-600 hover:border-primary-300'
                }
              `}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[300px]">
          {/* Counter Tab */}
          {activeTab === 'counter' && (
            <div className="text-center animate-fade-in">
              <div className="mb-8">
                <div className="text-6xl font-bold text-primary-600 mb-4">
                  {counter}
                </div>
                <p className="text-secondary-600 mb-6">
                  This counter auto-increments every 5 seconds and responds to your clicks!
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => setCounter(prev => prev + 1)}
                  className="btn-primary"
                >
                  Increment (+1)
                </button>
                <button
                  onClick={() => setCounter(prev => prev + 10)}
                  className="btn-secondary"
                >
                  Add 10 (+10)
                </button>
                <button
                  onClick={() => setCounter(prev => Math.max(0, prev - 1))}
                  className="btn-outline"
                >
                  Decrement (-1)
                </button>
                <button
                  onClick={() => setCounter(0)}
                  className="btn bg-red-500 text-white hover:bg-red-600"
                >
                  Reset (0)
                </button>
              </div>

              {counter > 50 && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg animate-slide-up">
                  <p className="text-yellow-800">
                    🎉 Wow! You've reached {counter}! That's impressive dedication!
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Todo List Tab */}
          {activeTab === 'todos' && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={todoText}
                    onChange={(e) => setTodoText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                    placeholder="Enter a new todo..."
                    className="input flex-1"
                  />
                  <button
                    onClick={addTodo}
                    className="btn-primary px-6"
                  >
                    Add Todo
                  </button>
                </div>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {todos.length === 0 ? (
                  <div className="text-center py-8 text-secondary-500">
                    <div className="text-4xl mb-2">📝</div>
                    <p>No todos yet. Add one above to get started!</p>
                  </div>
                ) : (
                  todos.map((todo) => (
                    <div
                      key={todo.id}
                      className={`
                        flex items-center gap-3 p-3 rounded-lg border transition-all duration-200
                        ${todo.completed 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-white border-secondary-200 hover:border-primary-300'
                        }
                      `}
                    >
                      <button
                        onClick={() => toggleTodo(todo.id)}
                        className={`
                          w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
                          ${todo.completed 
                            ? 'bg-green-500 border-green-500 text-white' 
                            : 'border-secondary-300 hover:border-primary-500'
                          }
                        `}
                      >
                        {todo.completed && '✓'}
                      </button>
                      <span className={`
                        flex-1 ${todo.completed ? 'line-through text-secondary-500' : 'text-secondary-900'}
                      `}>
                        {todo.text}
                      </span>
                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        🗑️
                      </button>
                    </div>
                  ))
                )}
              </div>

              {todos.length > 0 && (
                <div className="mt-4 pt-4 border-t border-secondary-200 text-sm text-secondary-600 text-center">
                  {todos.filter(t => !t.completed).length} of {todos.length} todos remaining
                </div>
              )}
            </div>
          )}

          {/* Color Picker Tab */}
          {activeTab === 'colors' && (
            <div className="text-center animate-fade-in">
              <div className="mb-8">
                <div className={`
                  w-32 h-32 ${colors[colorIndex]} rounded-full mx-auto mb-6 
                  transition-all duration-500 shadow-lg animate-pulse-slow
                `}></div>
                <p className="text-secondary-600 mb-6">
                  Click the button below to cycle through different colors!
                </p>
              </div>

              <button
                onClick={nextColor}
                className="btn-primary px-8 py-3 text-lg"
              >
                Next Color 🎨
              </button>

              <div className="mt-8 grid grid-cols-4 md:grid-cols-8 gap-2">
                {colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setColorIndex(index)}
                    className={`
                      w-12 h-12 ${color} rounded-lg transition-all duration-200 
                      ${index === colorIndex 
                        ? 'ring-4 ring-primary-300 scale-110' 
                        : 'hover:scale-105'
                      }
                    `}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
