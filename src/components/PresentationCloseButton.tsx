import { X } from 'lucide-react';
import Link from 'next/link';

interface PresentationCloseButtonProps {
  ariaLabel?: string;
  className?: string;
}

export function PresentationCloseButton({ 
  ariaLabel = 'Close', 
  className = '' 
}: PresentationCloseButtonProps) {
  return (
    <Link
      href="/"
      className={`absolute right-4 top-4 z-10 rounded-lg bg-white p-2 shadow-md transition-all hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 pointer-events-auto ${className}`}
      aria-label={ariaLabel}
    >
      <X className="h-5 w-5 text-gray-600 dark:text-gray-300" />
    </Link>
  );
}

