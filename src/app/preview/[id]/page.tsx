import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { PreviewPresentation } from './PreviewPresentation';

export const dynamic = 'force-dynamic';

interface PreviewPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PreviewPage({ params }: PreviewPageProps) {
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

  return <PreviewPresentation presentation={presentation} />;
}

