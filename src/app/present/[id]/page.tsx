import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { PresentPresentation } from './PresentPresentation';

export const dynamic = 'force-dynamic';

interface PresentPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PresentPage({ params }: PresentPageProps) {
  const { id } = await params;
  const presentationId = parseInt(id);

  if (isNaN(presentationId)) {
    notFound();
  }

  const presentation = await prisma.presentation.findUnique({
    where: {
      id: presentationId,
    },
    include: {
      slides: {
        orderBy: {
          createdAt: 'asc',
        },
      },
    },
  });

  if (!presentation) {
    notFound();
  }

  return <PresentPresentation presentation={presentation} />;
}

