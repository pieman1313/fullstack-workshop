import { Slide } from '@prisma/client';
import { MarkdownContent } from './MarkdownContent';

interface PresentationSlideContentProps {
  slide: Slide;
}

export function PresentationSlideContent({ slide }: PresentationSlideContentProps) {
  const hasContent = slide.content && slide.content.trim() !== '';

  return (
    <div 
      className="mx-auto max-w-4xl px-8 py-16 text-center"
      style={{ viewTransitionName: 'slide-content' }}
    >
      <h2
        className={`text-4xl font-bold text-gray-900 dark:text-white ${
          hasContent ? 'mb-6' : ''
        }`}
      >
        {slide.title}
      </h2>
      {hasContent && <MarkdownContent content={slide.content} />}
    </div>
  );
}

