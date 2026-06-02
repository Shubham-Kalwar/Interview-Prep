'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import { Play, Save, ChevronLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import axios from 'axios';
import { getDifficultyColor, getCategoryColor } from '@/lib/utils';

interface ProblemDetailProps {
  question: any;
  userProgress: any;
  submissions: any[];
  isAuthenticated: boolean;
  userId?: string;
}

export default function ProblemDetail({
  question,
  userProgress,
  submissions,
  isAuthenticated,
  userId,
}: ProblemDetailProps) {
  const router = useRouter();
  const [code, setCode] = useState(question.starterCode || '// Write your code here');
  const [language, setLanguage] = useState('javascript');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'submissions'>('description');

  const handleRunCode = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to run code');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post('/api/submissions', {
        questionId: question.id,
        code,
        language,
      });

      if (response.data.status === 'ACCEPTED') {
        toast.success('Code executed successfully!');
      } else {
        toast.error('Tests failed. Try again!');
      }

      router.refresh();
    } catch (error) {
      toast.error('Failed to submit code');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveProgress = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to save progress');
      return;
    }

    try {
      await axios.post('/api/progress', {
        questionId: question.id,
        notes: code,
      });
      toast.success('Progress saved!');
    } catch (error) {
      toast.error('Failed to save progress');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="border-b border-slate-700 bg-slate-800">
        <div className="container mx-auto px-6 py-4">
          <Link
            href="/problems"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back to Problems
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 container mx-auto px-6 py-8">
        {/* Left Panel - Problem Description */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-2xl font-bold text-white">{question.title}</h1>
            {userProgress?.status === 'SOLVED' && (
              <CheckCircle2 className="h-6 w-6 text-green-500" />
            )}
          </div>

          <div className="flex gap-2 mb-6">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(question.difficulty)}`}>
              {question.difficulty}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(question.category)}`}>
              {question.category.replace(/_/g, ' ')}
            </span>
          </div>

          <div className="border-b border-slate-700 mb-4">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('description')}
                className={`pb-2 px-1 ${
                  activeTab === 'description'
                    ? 'border-b-2 border-primary-500 text-white'
                    : 'text-gray-400'
                }`}
              >
                Description
              </button>
              <button
                onClick={() => setActiveTab('submissions')}
                className={`pb-2 px-1 ${
                  activeTab === 'submissions'
                    ? 'border-b-2 border-primary-500 text-white'
                    : 'text-gray-400'
                }`}
              >
                Submissions ({submissions.length})
              </button>
            </div>
          </div>

          {activeTab === 'description' ? (
            <div className="prose prose-invert max-w-none">
              <div className="text-gray-300 whitespace-pre-wrap mb-6">
                {question.description}
              </div>

              {question.companies.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-white font-semibold mb-2">Asked by:</h3>
                  <div className="flex flex-wrap gap-2">
                    {question.companies.map((company: string) => (
                      <span
                        key={company}
                        className="px-3 py-1 bg-slate-700 text-gray-300 rounded-lg text-sm"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {question.tags.length > 0 && (
                <div>
                  <h3 className="text-white font-semibold mb-2">Topics:</h3>
                  <div className="flex flex-wrap gap-2">
                    {question.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-primary-500/10 text-primary-400 rounded-lg text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {submissions.map((submission) => (
                <div
                  key={submission.id}
                  className="p-4 bg-slate-900 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        submission.status === 'ACCEPTED'
                          ? 'bg-green-500/10 text-green-500'
                          : 'bg-red-500/10 text-red-500'
                      }`}
                    >
                      {submission.status}
                    </span>
                    <span className="text-sm text-gray-400">
                      {new Date(submission.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {submission.runtime && (
                    <p className="text-sm text-gray-400">
                      Runtime: {submission.runtime}ms
                    </p>
                  )}
                </div>
              ))}
              {submissions.length === 0 && (
                <p className="text-gray-400 text-center py-8">
                  No submissions yet
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right Panel - Code Editor */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 flex flex-col" style={{ height: 'calc(100vh - 200px)' }}>
          <div className="p-4 border-b border-slate-700 flex items-center justify-between">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="go">Go</option>
            </select>

            <div className="flex gap-2">
              <button
                onClick={handleSaveProgress}
                className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
              >
                <Save className="h-4 w-4" />
                Save
              </button>
              <button
                onClick={handleRunCode}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors disabled:opacity-50"
              >
                <Play className="h-4 w-4" />
                {isSubmitting ? 'Running...' : 'Run Code'}
              </button>
            </div>
          </div>

          <div className="flex-1">
            <Editor
              height="100%"
              defaultLanguage={language}
              language={language}
              value={code}
              onChange={(value) => setCode(value || '')}
              theme="vs-dark"
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
