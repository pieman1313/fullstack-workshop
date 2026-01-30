import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PresentationNavigationButtonsProps {
  hasPrevious: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  className?: string;
}

export function PresentationNavigationButtons({
  hasPrevious,
  hasNext,
  onPrevious,
  onNext,
  className = '',
}: PresentationNavigationButtonsProps) {
  const buttonClassName = `absolute top-1/2 -translate-y-1/2 z-10 rounded-lg bg-white p-3 shadow-md transition-all hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 pointer-events-auto ${className}`;

  return (
    <>
      {hasPrevious && (
        <button
          onClick={onPrevious}
          className={`left-4 ${buttonClassName}`}
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-gray-600 dark:text-gray-300" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={onNext}
          className={`right-4 ${buttonClassName}`}
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-gray-600 dark:text-gray-300" />
        </button>
      )}
    </>
  );
}

