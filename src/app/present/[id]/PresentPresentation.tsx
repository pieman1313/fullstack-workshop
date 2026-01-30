'use client';

import { useRouter } from 'next/navigation';
import { EmptyPresentationState } from '@/components/EmptyPresentationState';
import { PresentationCloseButton } from '@/components/PresentationCloseButton';
import { PresentationFullscreenButton } from '@/components/PresentationFullscreenButton';
import { PresentationNavigationButtons } from '@/components/PresentationNavigationButtons';
import { PresentationSlideContent } from '@/components/PresentationSlideContent';
import { useFullscreen } from '@/hooks/useFullscreen';
import { useMouseInactivity } from '@/hooks/useMouseInactivity';
import { usePresentationNavigation } from '@/hooks/usePresentationNavigation';
import { PresentationWithSlides } from '@/types/presentation';

interface PresentPresentationProps {
  presentation: PresentationWithSlides;
}

export function PresentPresentation({ presentation }: PresentPresentationProps) {
  const router = useRouter();

  const slides = presentation.slides;
  const {
    containerRef,
    currentSlide,
    hasPrevious,
    hasNext,
    handlePrevious,
    handleNext,
    handleKeyDown,
  } = usePresentationNavigation({
    slides,
    onEscape: () => {
      if (document.fullscreenElement) {
        exitFullscreen();
      } else {
        router.push('/');
      }
    },
  });

  const { isFullscreen, exitFullscreen, toggleFullscreen } = useFullscreen({
    elementRef: containerRef,
    autoEnter: true,
    autoEnterDelay: 100,
  });

  const { isVisible: showControls, enableTransition, handleMouseMove } = useMouseInactivity({
    inactivityDelay: 3000,
    initialVisible: false,
  });

  if (slides.length === 0) {
    return <EmptyPresentationState presentationName={presentation.name} />;
  }

  return (
    <div
      ref={containerRef}
      className={`relative flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 focus:outline-none transition-all ${
        showControls ? 'cursor-auto' : 'cursor-none'
      }`}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      tabIndex={0}
    >
      <div
        className={`absolute inset-0 pointer-events-none ${
          enableTransition ? 'transition-opacity duration-300' : ''
        } ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <PresentationCloseButton ariaLabel="Close presentation" />
        
        <PresentationFullscreenButton
          isFullscreen={isFullscreen}
          onToggle={toggleFullscreen}
        />

        <PresentationNavigationButtons
          hasPrevious={hasPrevious}
          hasNext={hasNext}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      </div>

      <PresentationSlideContent slide={currentSlide} />
    </div>
  );
}

