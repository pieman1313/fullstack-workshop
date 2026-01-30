import { X } from 'lucide-react';
import Link from 'next/link';

interface EmptyPresentationStateProps {
  presentationName: string;
}

export function EmptyPresentationState({ presentationName }: EmptyPresentationStateProps) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {presentationName}
        </h2>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          No slides available
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
        >
          <X className="h-4 w-4" />
          Close
        </Link>
      </div>
    </div>
  );
}

