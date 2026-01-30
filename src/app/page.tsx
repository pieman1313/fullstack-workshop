import { prisma } from '@/lib/prisma';
import { PresentationCard } from '@/components/PresentationCard';
import { CreateButton } from '@/components/CreateButton';
import { LiveReloadWrapper } from '@/components/LiveReloadWrapper';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const presentations = await prisma.presentation.findMany({
    include: {
      slides: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <LiveReloadWrapper>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              🎯 Presentation Decks
            </h1>
          </div>

          {presentations.length === 0 ? (
            <div className="rounded-lg bg-white p-12 text-center shadow dark:bg-gray-800">
              <p className="text-lg text-gray-600 dark:text-gray-300">
                No presentations found. Start adding some!
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {presentations.map((presentation) => (
                <PresentationCard key={presentation.id} presentation={presentation} />
              ))}
            </div>
          )}
        </div>

        <CreateButton />
      </div>
    </LiveReloadWrapper>
  );
}
