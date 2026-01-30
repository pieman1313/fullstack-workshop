'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { Tooltip } from '@/components/Tooltip';

interface Slide {
  title: string;
  content: string;
}

interface SlideFormProps {
  slide: Slide;
  index: number;
  isExpanded: boolean;
  onToggle: (index: number) => void;
  onUpdate: (index: number, field: keyof Slide, value: string) => void;
  onRemove: (index: number) => void;
  canRemove: boolean;
  isPending: boolean;
  startEditingOnMount?: boolean;
}

export function SlideForm({
  slide,
  index,
  isExpanded,
  onToggle,
  onUpdate,
  onRemove,
  canRemove,
  isPending,
  startEditingOnMount = false,
}: SlideFormProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(startEditingOnMount);
  const [editingTitleValue, setEditingTitleValue] = useState(slide.title);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);

  const startEditingTitle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditingTitle(true);
    setEditingTitleValue(slide.title);
  };

  const saveTitle = () => {
    const trimmedValue = editingTitleValue.trim();
    if (trimmedValue) {
      onUpdate(index, 'title', trimmedValue);
    }
    setIsEditingTitle(false);
  };

  const cancelEditingTitle = () => {
    setIsEditingTitle(false);
    setEditingTitleValue(slide.title);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent the parent "collapse/expand" key handler from firing while typing.
    e.stopPropagation();
    if (e.key === 'Enter') {
      e.preventDefault();
      saveTitle();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      cancelEditingTitle();
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(index);
  };

  const slideTitle = slide.title.trim() || `Slide ${index + 1}`;

  return (
    <div className="rounded-lg border border-gray-200 bg-white transition-all dark:border-gray-700 dark:bg-gray-800">
      <div
        onClick={() => onToggle(index)}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          // Only toggle when the header itself has focus. Key events from
          // children (like the title <input> or remove button) bubble up.
          if (e.target !== e.currentTarget) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle(index);
          }
        }}
        aria-expanded={isExpanded}
        aria-controls={`slide-content-${index}`}
      >
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex items-center justify-center rounded-lg p-1.5 text-gray-600 dark:text-gray-400">
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </div>

          {isEditingTitle ? (
            <input
              ref={titleInputRef}
              type="text"
              value={editingTitleValue}
              onChange={(e) => setEditingTitleValue(e.target.value)}
              onBlur={saveTitle}
              onKeyDown={handleTitleKeyDown}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              placeholder="Enter slide title"
              className="flex-1 rounded border border-blue-500 bg-white px-2 py-1 text-sm font-medium text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-gray-800 dark:text-gray-300"
              disabled={isPending}
            />
          ) : (
            <span
              onClick={startEditingTitle}
              onMouseDown={(e) => e.stopPropagation()}
              className="cursor-text text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
            >
              {slideTitle}
              {!slide.title.trim() && (
                <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">
                  (Click to edit)
                </span>
              )}
            </span>
          )}
        </div>
        {canRemove && (
          <Tooltip content={`Remove slide ${index + 1}`} position="top">
            <button
              type="button"
              onClick={handleRemove}
              onMouseDown={(e) => e.stopPropagation()}
              disabled={isPending}
              className="relative ml-2 flex items-center justify-center rounded-lg p-1.5 text-red-600 transition-colors hover:bg-red-100 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-900/30 dark:hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label={`Remove ${slideTitle}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </Tooltip>
        )}
      </div>

      {isExpanded && (
        <div
          id={`slide-content-${index}`}
          className="border-t border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-700/30"
        >
          <textarea
            id={`slide-${index}-content`}
            value={slide.content}
            onChange={(e) => onUpdate(index, 'content', e.target.value)}
            placeholder="Enter slide content (supports markdown)"
            rows={4}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 dark:focus:border-blue-400"
            disabled={isPending}
          />
        </div>
      )}
    </div>
  );
}
