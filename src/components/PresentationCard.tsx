'use client';

import { Eye, Pencil, Play, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { deletePresentation } from '@/app/actions/presentations';
import { PresentationWithSlides } from '@/types/presentation';
import { Tooltip } from './Tooltip';

interface PresentationCardProps {
  presentation: PresentationWithSlides;
}

interface TooltipButtonProps {
  href?: string;
  onClick?: () => void;
  icon: React.ReactNode;
  tooltip: string;
  variant?: 'default' | 'danger';
}

function TooltipButton({ href, onClick, icon, tooltip, variant = 'default' }: TooltipButtonProps) {
  const buttonClasses = `
    relative z-10 p-2 rounded-lg transition-all
    ${variant === 'danger' 
      ? 'hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400' 
      : 'hover:bg-gray-100 dark:hover:bg-gray-700'
    }
  `;

  const content = icon;

  if (href) {
    return (
      <Tooltip content={tooltip} position="bottom">
        <Link href={href} className={buttonClasses}>
          {content}
        </Link>
      </Tooltip>
    );
  }

  return (
    <Tooltip content={tooltip} position="bottom">
      <button onClick={onClick} className={buttonClasses}>
        {content}
      </button>
    </Tooltip>
  );
}

export function PresentationCard({ presentation }: PresentationCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this presentation?')) {
      return;
    }

    setIsDeleting(true);
    try {
      await deletePresentation(presentation.id);
    } catch (error) {
      console.error('Failed to delete presentation:', error);
      alert('Failed to delete presentation. Please try again.');
      setIsDeleting(false);
    }
  };

  return (
    <div className="group relative flex h-full flex-col rounded-xl bg-white pt-6 px-6 pb-3 shadow-md transition-all hover:shadow-xl dark:bg-gray-800">
      <div className="absolute right-4 top-4 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-900 dark:text-blue-200">
        {presentation.slides.length} {presentation.slides.length === 1 ? 'slide' : 'slides'}
      </div>

      <h2 className="pr-20 text-xl font-bold text-gray-900 dark:text-white line-clamp-2 min-h-[3rem]">
        {presentation.name}
      </h2>
      
      <div className="mt-3 flex-1 space-y-2 overflow-auto">
        {presentation.slides.length > 0 ? (
          <>
            {presentation.slides.slice(0, 2).map((slide, index) => (
              <div key={slide.id} className="border-l-2 border-blue-500 pl-3">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  Slide {index + 1}
                </p>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {slide.title}
                </p>
              </div>
            ))}
            {presentation.slides.length > 2 && (
              <p className="pl-3 text-xs text-gray-500 dark:text-gray-400">
                +{presentation.slides.length - 2} more {presentation.slides.length - 2 === 1 ? 'slide' : 'slides'}
              </p>
            )}
          </>
        ) : null}
      </div>

      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all group-hover:w-full" />

      <div className="relative mt-3 flex items-center justify-between gap-1">
        <TooltipButton
          href={`/present/${presentation.id}`}
          icon={<Play className="h-4 w-4" />}
          tooltip="Present"
        />
        <div className="flex items-center gap-1">
          <TooltipButton
            href={`/preview/${presentation.id}`}
            icon={<Eye className="h-4 w-4" />}
            tooltip="Preview"
          />
          <TooltipButton
            href={`/edit/${presentation.id}`}
            icon={<Pencil className="h-4 w-4" />}
            tooltip="Edit"
          />
          <TooltipButton
            onClick={handleDelete}
            icon={isDeleting ? <span className="h-4 w-4">...</span> : <Trash2 className="h-4 w-4" />}
            tooltip="Delete"
            variant="danger"
          />
        </div>
      </div>
    </div>
  );
}
