import { Presentation, Slide } from '@prisma/client';

export type PresentationWithSlides = Presentation & {
  slides: Slide[];
};

