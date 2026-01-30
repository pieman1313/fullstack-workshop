interface PresentationSlideIndicatorProps {
  currentIndex: number;
  totalSlides: number;
}

export function PresentationSlideIndicator({
  currentIndex,
  totalSlides,
}: PresentationSlideIndicatorProps) {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/80 px-4 py-2 text-sm text-gray-600 shadow-md dark:bg-gray-800/80 dark:text-gray-300">
      {currentIndex + 1} / {totalSlides}
    </div>
  );
}

