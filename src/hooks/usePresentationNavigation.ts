import { useState, useEffect, useRef } from 'react';
import { Slide } from '@prisma/client';

interface UsePresentationNavigationProps {
  slides: Slide[];
  onEscape?: () => void;
}

interface ViewTransition {
  updateCallbackDone: Promise<void>;
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition: () => void;
}

type StartViewTransition = (callback?: () => void | Promise<void>) => ViewTransition;

function withViewTransition(callback: () => void): void {
  if (typeof document !== 'undefined' && 'startViewTransition' in document) {
    const doc = document as Document & { startViewTransition?: StartViewTransition };
    if (doc.startViewTransition) {
      doc.startViewTransition(callback);
      return;
    }
  }
  callback();
}

export function usePresentationNavigation({ slides, onEscape }: UsePresentationNavigationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const currentSlide = slides[currentSlideIndex];
  const hasPrevious = currentSlideIndex > 0;
  const hasNext = currentSlideIndex < slides.length - 1;

  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  const handlePrevious = () => {
    if (hasPrevious) {
      withViewTransition(() => {
        setCurrentSlideIndex(currentSlideIndex - 1);
      });
    }
  };

  const handleNext = () => {
    if (hasNext) {
      withViewTransition(() => {
        setCurrentSlideIndex(currentSlideIndex + 1);
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && onEscape) {
      onEscape();
    } else if (e.key === 'ArrowLeft' && hasPrevious) {
      handlePrevious();
    } else if (e.key === 'ArrowRight' && hasNext) {
      handleNext();
    }
  };

  return {
    containerRef,
    currentSlideIndex,
    currentSlide,
    hasPrevious,
    hasNext,
    handlePrevious,
    handleNext,
    handleKeyDown,
  };
}

