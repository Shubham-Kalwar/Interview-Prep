import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { TrendingUp, Code, CheckCircle2, Flame } from 'lucide-react';
import Link from 'next/link';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;

  // Fetch user statistics
  const [totalSolved, totalSubmissions, userProgress, streak] = await Promise.all([
    prisma.userProgress.count({
      where: { userId, status: 'SOLVED' },
    }),
    prisma.submission.count({
      where: { userId },
    }),
    prisma.userProgress.groupBy({
      by: ['status'],
      where: { userId },
      _count: true,
    }),
    prisma.streak.findUnique({
      where: { userId },
    }),
  ]);

  const stats = [
    {
      label: 'Problems Solved',
      value: totalSolved,
      icon: CheckCircle2,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Total Submissions',
      value: totalSubmissions,
      icon: Code,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Current Streak',
      value: streak?.currentStreak || 0,
      icon: Flame,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      label: 'Longest Streak',
      value: streak?.longestStreak || 0,
      icon: TrendingUp,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  // Recent activity
  const recentSubmissions = await prisma.submission.findMany({
    where: { userId },
    include: {
      question: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 5,
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back, {session?.user?.name}!
        </h1>
        <p className="text-gray-400">Track your progress and continue learning</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-slate-800 border border-slate-700 rounded-xl p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`${stat.color} h-6 w-6`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-2">
            Ready to Practice?
          </h3>
          <p className="text-primary-100 mb-4">
            Browse our collection of coding problems
          </p>
          <Link
            href="/problems"
            className="inline-block bg-white text-primary-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Browse Problems
          </Link>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-2">
            Continue Learning
          </h3>
          <p className="text-purple-100 mb-4">
            Pick up where you left off
          </p>
          <Link
            href="/problems?status=in-progress"
            className="inline-block bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Resume Practice
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
        {recentSubmissions.length > 0 ? (
          <div className="space-y-3">
            {recentSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="flex items-center justify-between p-4 bg-slate-900 rounded-lg"
              >
                <div>
                  <Link
                    href={`/problems/${submission.questionId}`}
                    className="text-white hover:text-primary-500 font-medium"
                  >
                    {submission.question.title}
                  </Link>
                  <p className="text-sm text-gray-400 mt-1">
                    {new Date(submission.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      submission.status === 'ACCEPTED'
                        ? 'bg-green-500/10 text-green-500'
                        : 'bg-red-500/10 text-red-500'
                    }`}
                  >
                    {submission.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">
            No submissions yet. Start practicing to see your activity here!
          </p>
        )}
      </div>
    </div>
  );
}
