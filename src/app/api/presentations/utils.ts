import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export interface SlideInput {
  title?: unknown;
  content?: unknown;
}

export interface ValidSlide {
  title: string;
  content: string;
}

export interface CreatePresentationBody {
  name: unknown;
  slides: unknown;
}

export function validateName(name: unknown): name is string {
  return typeof name === 'string' && name.trim() !== '';
}

export function validateAndProcessSlides(slides: unknown): {
  success: true;
  data: ValidSlide[];
} | {
  success: false;
  error: string;
  status: number;
} {
  if (!Array.isArray(slides)) {
    return {
      success: false,
      error: 'Slides must be an array',
      status: 400,
    };
  }

  const validSlides: ValidSlide[] = (slides as SlideInput[])
    .filter((slide): slide is SlideInput & { title: string } => {
      if (!slide || typeof slide !== 'object') return false;
      const title = slide.title;
      return typeof title === 'string' && title.trim() !== '';
    })
    .map((slide) => ({
      title: slide.title.trim(),
      content: (typeof slide.content === 'string' ? slide.content : '').trim(),
    }));

  if (validSlides.length === 0) {
    return {
      success: false,
      error: 'At least one slide with a title is required',
      status: 400,
    };
  }

  return {
    success: true,
    data: validSlides,
  };
}

export function parsePresentationId(id: string): number | null {
  const parsed = parseInt(id);
  return isNaN(parsed) ? null : parsed;
}

export async function checkPresentationExists(id: number) {
  const presentation = await prisma.presentation.findUnique({
    where: { id },
  });
  return presentation !== null;
}

export function invalidIdResponse() {
  return NextResponse.json(
    {
      success: false,
      error: 'Invalid presentation ID',
    },
    { status: 400 }
  );
}

export function notFoundResponse() {
  return NextResponse.json(
    {
      success: false,
      error: 'Presentation not found',
    },
    { status: 404 }
  );
}

export function validationErrorResponse(error: string) {
  return NextResponse.json(
    {
      success: false,
      error,
    },
    { status: 400 }
  );
}

