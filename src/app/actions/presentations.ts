'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';

export async function createPresentation(formData: FormData) {
  const name = formData.get('name') as string;

  if (!name || name.trim() === '') {
    return { success: false, error: 'Presentation name is required' };
  }

  const slides: Array<{ title: string; content: string }> = [];
  let slideIndex = 0;
  
  while (formData.has(`slides[${slideIndex}][title]`)) {
    const title = formData.get(`slides[${slideIndex}][title]`) as string;
    const content = formData.get(`slides[${slideIndex}][content]`) as string;
    
    if (title && title.trim() !== '') {
      slides.push({
        title: title.trim(),
        content: (content || '').trim(),
      });
    }
    
    slideIndex++;
  }

  try {
    await prisma.presentation.create({
      data: {
        name: name.trim(),
        slides: {
          create: slides,
        },
      },
    });

    revalidatePath('/');

    return { success: true };
  } catch (error) {
    console.error('Error creating presentation:', error);
    return { success: false, error: 'Failed to create presentation' };
  }
}

export async function updatePresentation(id: string, formData: FormData) {
  const name = formData.get('name') as string;

  if (!name || name.trim() === '') {
    return { success: false, error: 'Presentation name is required' };
  }

  const slides: Array<{ title: string; content: string }> = [];
  let slideIndex = 0;
  
  while (formData.has(`slides[${slideIndex}][title]`)) {
    const title = formData.get(`slides[${slideIndex}][title]`) as string;
    const content = formData.get(`slides[${slideIndex}][content]`) as string;
    
    if (title && title.trim() !== '') {
      slides.push({
        title: title.trim(),
        content: (content || '').trim(),
      });
    }
    
    slideIndex++;
  }

  try {
    await prisma.slide.deleteMany({
      where: {
        presentationId: parseInt(id),
      },
    });

    await prisma.presentation.update({
      where: {
        id: parseInt(id),
      },
      data: {
        name: name.trim(),
        slides: {
          create: slides,
        },
      },
    });

    revalidatePath('/');
    revalidatePath(`/edit/${id}`);

    return { success: true };
  } catch (error) {
    console.error('Error updating presentation:', error);
    return { success: false, error: 'Failed to update presentation' };
  }
}

export async function deletePresentation(id: number | string) {
  try {
    const presentationId = typeof id === 'string' ? parseInt(id) : id;
    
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

    return { success: true };
  } catch (error) {
    console.error('Error deleting presentation:', error);
    throw new Error('Failed to delete presentation');
  }
}
