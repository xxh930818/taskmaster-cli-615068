'use client';

import { useState, useMemo } from 'react';
import ScenarioCard from '@/components/ScenarioCard';
import { scenarios } from '@/lib/scenarios';
import { Scenario } from '@/types';
import { BookOpen, Globe, Briefcase, Heart } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Scenarios', icon: Globe },
  { id: 'Daily Life', name: 'Daily Life', icon: BookOpen },
  { id: 'Travel', name: 'Travel', icon: Globe },
  { id: 'Business', name: 'Business', icon: Briefcase },
  { id: 'Health', name: 'Health', icon: Heart },
];

const difficulties = [
  { id: 'all', name: 'All Levels' },
  { id: 'beginner', name: 'Beginner' },
  { id: 'intermediate', name: 'Intermediate' },
  { id: 'advanced', name: 'Advanced' },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | Scenario['difficulty']>('all');

  const filteredScenarios = useMemo(() => {
    return scenarios.filter((scenario) => {
      const categoryMatch = selectedCategory === 'all' || scenario.category === selectedCategory;
      const difficultyMatch = selectedDifficulty === 'all' || scenario.difficulty === selectedDifficulty;
      return categoryMatch && difficultyMatch;
    });
  }, [selectedCategory, selectedDifficulty]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">💬</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Taskmaster</h1>
              <p className="text-sm text-gray-600">English Speaking Practice</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Practice English Through Real Conversations
          </h2>
          <p className="text-lg text-primary-100 max-w-2xl mx-auto">
            Improve your speaking skills with interactive scenario-based conversations. Get instant
            feedback and learn at your own pace.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Category filter */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Category</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all flex items-center gap-2 ${
                      selectedCategory === category.id
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="text-sm font-medium">{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty filter */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Difficulty Level</h3>
            <div className="flex flex-wrap gap-2">
              {difficulties.map((difficulty) => (
                <button
                  key={difficulty.id}
                  onClick={() => setSelectedDifficulty(difficulty.id as 'all' | Scenario['difficulty'])}
                  className={`px-4 py-2 rounded-lg border-2 transition-all ${
                    selectedDifficulty === difficulty.id
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <span className="text-sm font-medium">{difficulty.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredScenarios.length} scenario{filteredScenarios.length !== 1 ? 's' : ''}
          </div>
        </div>
      </section>

      {/* Scenario grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredScenarios.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No scenarios found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more scenarios.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScenarios.map((scenario) => (
              <ScenarioCard key={scenario.id} scenario={scenario} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 text-sm">
            <p>Taskmaster - Practice English speaking with interactive scenarios</p>
            <p className="mt-1">Works best in Chrome or Edge browsers</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
