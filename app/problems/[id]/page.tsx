import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import ProblemDetail from './ProblemDetail';

export default async function ProblemPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await getServerSession(authOptions);
  
  const question = await prisma.question.findUnique({
    where: { id: params.id },
  });

  if (!question) {
    notFound();
  }

  let userProgress = null;
  let submissions = [];

  if (session?.user?.id) {
    userProgress = await prisma.userProgress.findUnique({
      where: {
        userId_questionId: {
          userId: session.user.id,
          questionId: params.id,
        },
      },
    });

    submissions = await prisma.submission.findMany({
      where: {
        userId: session.user.id,
        questionId: params.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 10,
    });
  }

  return (
    <ProblemDetail
      question={question}
      userProgress={userProgress}
      submissions={submissions}
      isAuthenticated={!!session}
      userId={session?.user?.id}
    />
  );
}
