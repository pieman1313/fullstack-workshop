'use client';

import { useRouter } from 'next/navigation';
import { EmptyPresentationState } from '@/components/EmptyPresentationState';
import { PresentationCloseButton } from '@/components/PresentationCloseButton';
import { PresentationNavigationButtons } from '@/components/PresentationNavigationButtons';
import { PresentationSlideContent } from '@/components/PresentationSlideContent';
import { PresentationSlideIndicator } from '@/components/PresentationSlideIndicator';
import { usePresentationNavigation } from '@/hooks/usePresentationNavigation';
import { PresentationWithSlides } from '@/types/presentation';

interface PreviewPresentationProps {
  presentation: PresentationWithSlides;
}

export function PreviewPresentation({ presentation }: PreviewPresentationProps) {
  const router = useRouter();
  const slides = presentation.slides;
  const {
    containerRef,
    currentSlideIndex,
    currentSlide,
    hasPrevious,
    hasNext,
    handlePrevious,
    handleNext,
    handleKeyDown,
  } = usePresentationNavigation({
    slides,
    onEscape: () => router.push('/'),
  });

  if (slides.length === 0) {
    return <EmptyPresentationState presentationName={presentation.name} />;
  }

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 focus:outline-none"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <PresentationCloseButton ariaLabel="Close preview" />
      <PresentationNavigationButtons
        hasPrevious={hasPrevious}
        hasNext={hasNext}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
      <PresentationSlideContent slide={currentSlide} />
      <PresentationSlideIndicator
        currentIndex={currentSlideIndex}
        totalSlides={slides.length}
      />
    </div>
  );
}

