import { Maximize } from 'lucide-react';

interface PresentationFullscreenButtonProps {
  isFullscreen: boolean;
  onToggle: () => void;
  className?: string;
}

export function PresentationFullscreenButton({
  isFullscreen,
  onToggle,
  className = '',
}: PresentationFullscreenButtonProps) {
  return (
    <button
      onClick={onToggle}
      className={`absolute right-4 top-16 z-10 rounded-lg bg-white p-2 shadow-md transition-all hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 pointer-events-auto ${className}`}
      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
    >
      <Maximize className="h-5 w-5 text-gray-600 dark:text-gray-300" />
    </button>
  );
}

