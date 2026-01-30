import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { notifyPresentationsChanged } from '@/lib/websocket-client';
import {
  validateName,
  validateAndProcessSlides,
  validationErrorResponse,
} from './utils';

export async function GET() {
  try {
    const presentations = await prisma.presentation.findMany({
      include: {
        slides: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({
      success: true,
      data: presentations,
    });
  } catch (error) {
    console.error('Error fetching presentations:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch presentations',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, slides } = body;

    if (!validateName(name)) {
      return validationErrorResponse('Presentation name is required');
    }

    const slidesResult = validateAndProcessSlides(slides);
    if (!slidesResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: slidesResult.error,
        },
        { status: slidesResult.status }
      );
    }
    const validSlides = slidesResult.data;

    const presentation = await prisma.presentation.create({
      data: {
        name: name.trim(),
        slides: {
          create: validSlides,
        },
      },
      include: {
        slides: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });

    revalidatePath('/');

    await notifyPresentationsChanged();

    return NextResponse.json(
      {
        success: true,
        data: presentation,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating presentation:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create presentation',
      },
      { status: 500 }
    );
  }
}

