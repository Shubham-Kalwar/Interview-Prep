'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter } from 'lucide-react';
import { getDifficultyColor, getCategoryColor } from '@/lib/utils';

interface Question {
  id: string;
  title: string;
  difficulty: string;
  category: string;
  tags: string[];
  companies: string[];
}

interface ProblemsClientProps {
  questions: Question[];
  userProgress: Record<string, string>;
  isAuthenticated: boolean;
}

export default function ProblemsClient({
  questions,
  userProgress,
  isAuthenticated,
}: ProblemsClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = !selectedDifficulty || q.difficulty === selectedDifficulty;
    const matchesCategory = !selectedCategory || q.category === selectedCategory;
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Practice Problems</h1>
        <p className="text-gray-400">
          {filteredQuestions.length} problems available
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search problems..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">All Difficulties</option>
          <option value="EASY">Easy</option>
          <option value="MEDIUM">Medium</option>
          <option value="HARD">Hard</option>
        </select>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">All Categories</option>
          <option value="DATA_STRUCTURES">Data Structures</option>
          <option value="ALGORITHMS">Algorithms</option>
          <option value="SYSTEM_DESIGN">System Design</option>
          <option value="BEHAVIORAL">Behavioral</option>
          <option value="DATABASE">Database</option>
          <option value="FRONTEND">Frontend</option>
          <option value="BACKEND">Backend</option>
        </select>
      </div>

      {/* Problems List */}
      <div className="space-y-3">
        {filteredQuestions.map((question) => {
          const status = userProgress[question.id];
          return (
            <Link
              key={question.id}
              href={`/problems/${question.id}`}
              className="block bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-primary-500 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {status && (
                      <span
                        className={`w-3 h-3 rounded-full ${
                          status === 'SOLVED'
                            ? 'bg-green-500'
                            : 'bg-yellow-500'
                        }`}
                      />
                    )}
                    <h3 className="text-lg font-semibold text-white hover:text-primary-500">
                      {question.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                        question.difficulty
                      )}`}
                    >
                      {question.difficulty}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                        question.category
                      )}`}
                    >
                      {question.category.replace(/_/g, ' ')}
                    </span>
                    {question.companies.slice(0, 3).map((company) => (
                      <span
                        key={company}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-gray-500/10 text-gray-400"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}

        {filteredQuestions.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Filter className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No problems found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
