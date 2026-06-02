import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import ProblemsClient from './ProblemsClient';

export default async function ProblemsPage({
  searchParams,
}: {
  searchParams: { difficulty?: string; category?: string; search?: string };
}) {
  const session = await getServerSession(authOptions);

  const where: any = {};

  if (searchParams.difficulty) {
    where.difficulty = searchParams.difficulty.toUpperCase();
  }

  if (searchParams.category) {
    where.category = searchParams.category.toUpperCase().replace(/-/g, '_');
  }

  if (searchParams.search) {
    where.OR = [
      { title: { contains: searchParams.search, mode: 'insensitive' } },
      { description: { contains: searchParams.search, mode: 'insensitive' } },
    ];
  }

  const questions = await prisma.question.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  // Get user progress if authenticated
  let userProgress: any = {};
  if (session?.user?.id) {
    const progress = await prisma.userProgress.findMany({
      where: { userId: session.user.id },
    });
    userProgress = Object.fromEntries(
      progress.map((p) => [p.questionId, p.status])
    );
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="container mx-auto px-6 py-8">
        <ProblemsClient
          questions={questions}
          userProgress={userProgress}
          isAuthenticated={!!session}
        />
      </div>
    </div>
  );
}
