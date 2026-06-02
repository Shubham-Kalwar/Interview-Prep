import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = session.user.id;

    // Get all statistics
    const [
      totalSolved,
      totalSubmissions,
      progressByDifficulty,
      progressByCategory,
      recentActivity,
      streak,
    ] = await Promise.all([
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
      prisma.$queryRaw`
        SELECT q.difficulty, COUNT(*)::int as count
        FROM "UserProgress" up
        JOIN "Question" q ON up."questionId" = q.id
        WHERE up."userId" = ${userId} AND up.status = 'SOLVED'
        GROUP BY q.difficulty
      `,
      prisma.submission.findMany({
        where: { userId },
        include: {
          question: {
            select: {
              title: true,
              difficulty: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: 10,
      }),
      prisma.streak.findUnique({
        where: { userId },
      }),
    ]);

    return NextResponse.json({
      totalSolved,
      totalSubmissions,
      progressByDifficulty,
      progressByCategory,
      recentActivity,
      streak: {
        current: streak?.currentStreak || 0,
        longest: streak?.longestStreak || 0,
        lastActive: streak?.lastActiveDate,
      },
    });
  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}
