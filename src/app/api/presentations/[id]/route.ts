import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { notifyPresentationsChanged } from '@/lib/websocket-client';
import {
  validateName,
  validateAndProcessSlides,
  parsePresentationId,
  checkPresentationExists,
  invalidIdResponse,
  notFoundResponse,
  validationErrorResponse,
} from '../utils';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const presentationId = parsePresentationId(id);

    if (presentationId === null) {
      return invalidIdResponse();
    }

    const presentation = await prisma.presentation.findUnique({
      where: {
        id: presentationId,
      },
      include: {
        slides: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });

    if (!presentation) {
      return notFoundResponse();
    }

    return NextResponse.json({
      success: true,
      data: presentation,
    });
  } catch (error) {
    console.error('Error fetching presentation:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch presentation',
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const presentationId = parsePresentationId(id);

    if (presentationId === null) {
      return invalidIdResponse();
    }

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

    const exists = await checkPresentationExists(presentationId);
    if (!exists) {
      return notFoundResponse();
    }

    await prisma.slide.deleteMany({
      where: {
        presentationId,
      },
    });

    const presentation = await prisma.presentation.update({
      where: {
        id: presentationId,
      },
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
    revalidatePath(`/edit/${id}`);

    await notifyPresentationsChanged();

    return NextResponse.json({
      success: true,
      data: presentation,
    });
  } catch (error) {
    console.error('Error updating presentation:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update presentation',
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const presentationId = parsePresentationId(id);

    if (presentationId === null) {
      return invalidIdResponse();
    }

    const exists = await checkPresentationExists(presentationId);
    if (!exists) {
      return notFoundResponse();
    }

    await prisma.slide.deleteMany({
      where: {
        presentationId,
      },
    });

    await prisma.presentation.delete({
      where: {
        id: presentationId,
      },
    });

    revalidatePath('/');

    await notifyPresentationsChanged();

    return NextResponse.json({
      success: true,
      message: 'Presentation deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting presentation:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete presentation',
      },
      { status: 500 }
    );
  }
}

