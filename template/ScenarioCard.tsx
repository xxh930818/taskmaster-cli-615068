'use client';

import { Scenario } from '@/types';
import Link from 'next/link';

interface ScenarioCardProps {
  scenario: Scenario;
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800 border-green-200',
  intermediate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  advanced: 'bg-red-100 text-red-800 border-red-200',
};

const difficultyLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export default function ScenarioCard({ scenario }: ScenarioCardProps) {
  return (
    <Link href={`/practice/${scenario.id}`}>
      <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden cursor-pointer h-full flex flex-col">
        {/* Header with gradient background */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary-50 transition-colors">
                {scenario.title}
              </h3>
              <span className="text-primary-100 text-sm">{scenario.category}</span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium border ${difficultyColors[scenario.difficulty]}`}
            >
              {difficultyLabels[scenario.difficulty]}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 flex-1 flex flex-col">
          <p className="text-gray-600 mb-4 flex-1">{scenario.description}</p>

          {/* Dialogue preview */}
          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <div className="text-xs text-gray-500 mb-1">Dialogue lines: {scenario.dialogues.length}</div>
            <div className="flex gap-1">
              {scenario.dialogues.slice(0, 3).map((_, index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-primary-300" />
              ))}
              {scenario.dialogues.length > 3 && (
                <div className="text-xs text-gray-400">+{scenario.dialogues.length - 3}</div>
              )}
            </div>
          </div>

          {/* Tips preview */}
          <div className="text-xs text-gray-500">
            💡 {scenario.tips.length} tip{scenario.tips.length !== 1 ? 's' : ''} available
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Start practicing</span>
            <span className="text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
              →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
