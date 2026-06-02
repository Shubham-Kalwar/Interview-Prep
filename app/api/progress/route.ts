import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const progressSchema = z.object({
  questionId: z.string(),
  status: z.enum(['NOT_STARTED', 'IN_PROGRESS', 'SOLVED']).optional(),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { questionId, status, notes } = progressSchema.parse(body);

    const progress = await prisma.userProgress.upsert({
      where: {
        userId_questionId: {
          userId: session.user.id,
          questionId,
        },
      },
      update: {
        ...(status && { status }),
        ...(notes && { notes }),
        lastAttempt: new Date(),
        attempts: { increment: 1 },
      },
      create: {
        userId: session.user.id,
        questionId,
        status: status || 'IN_PROGRESS',
        notes: notes || '',
        lastAttempt: new Date(),
        attempts: 1,
      },
    });

    return NextResponse.json(progress);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Progress error:', error);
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

    const progress = await prisma.userProgress.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        question: {
          select: {
            title: true,
            difficulty: true,
            category: true,
          },
        },
      },
      orderBy: {
        lastAttempt: 'desc',
      },
    });

    return NextResponse.json(progress);
  } catch (error) {
    console.error('Get progress error:', error);
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    );
  }
}
