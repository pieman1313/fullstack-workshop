import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { EditPresentation } from './EditPresentation';

export const dynamic = 'force-dynamic';

interface EditPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditPage({ params }: EditPageProps) {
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

  return <EditPresentation presentation={presentation} />;
}
