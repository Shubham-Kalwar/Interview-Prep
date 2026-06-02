import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const submissionSchema = z.object({
  questionId: z.string(),
  code: z.string(),
  language: z.string(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { questionId, code, language } = submissionSchema.parse(body);

    // Simulate code execution (in production, integrate with a code execution service)
    const isAccepted = Math.random() > 0.3; // 70% acceptance rate for demo
    const runtime = Math.floor(Math.random() * 1000);
    const memory = Math.floor(Math.random() * 50000);

    // Create submission
    const submission = await prisma.submission.create({
      data: {
        userId: session.user.id,
        questionId,
        code,
        language,
        status: isAccepted ? 'ACCEPTED' : 'WRONG_ANSWER',
        runtime,
        memory,
      },
    });

    // Update user progress if accepted
    if (isAccepted) {
      await prisma.userProgress.upsert({
        where: {
          userId_questionId: {
            userId: session.user.id,
            questionId,
          },
        },
        update: {
          status: 'SOLVED',
          lastAttempt: new Date(),
          attempts: { increment: 1 },
        },
        create: {
          userId: session.user.id,
          questionId,
          status: 'SOLVED',
          lastAttempt: new Date(),
          attempts: 1,
        },
      });

      // Update streak
      const streak = await prisma.streak.findUnique({
        where: { userId: session.user.id },
      });

      const today = new Date();
      const lastActive = streak?.lastActiveDate;

      if (!lastActive || isNewDay(lastActive, today)) {
        const newStreak = calculateStreak(lastActive, today, streak?.currentStreak || 0);
        
        await prisma.streak.update({
          where: { userId: session.user.id },
          data: {
            currentStreak: newStreak,
            longestStreak: Math.max(newStreak, streak?.longestStreak || 0),
            lastActiveDate: today,
          },
        });
      }
    }

    return NextResponse.json({
      ...submission,
      message: isAccepted ? 'Solution accepted!' : 'Wrong answer',
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Submission error:', error);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const questionId = searchParams.get('questionId');

    const where: any = { userId: session.user.id };
    if (questionId) {
      where.questionId = questionId;
    }

    const submissions = await prisma.submission.findMany({
      where,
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
      take: 50,
    });

    return NextResponse.json(submissions);
  } catch (error) {
    console.error('Get submissions error:', error);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}

function isNewDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() !== date2.getFullYear() ||
    date1.getMonth() !== date2.getMonth() ||
    date1.getDate() !== date2.getDate()
  );
}

function calculateStreak(lastActive: Date | null, today: Date, currentStreak: number): number {
  if (!lastActive) return 1;

  const diffTime = Math.abs(today.getTime() - lastActive.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return currentStreak + 1;
  } else if (diffDays === 0) {
    return currentStreak;
  } else {
    return 1;
  }
}
