'use client';

import { updatePresentation } from '@/app/actions/presentations';
import { PresentationForm } from '@/components/PresentationForm';
import { PresentationWithSlides } from '@/types/presentation';

interface EditPresentationPageProps {
  presentation: PresentationWithSlides;
}

export function EditPresentation({ presentation }: EditPresentationPageProps) {
  const handleSubmit = async (formData: FormData) => {
    return await updatePresentation(presentation.id.toString(), formData);
  };

  const initialSlides = presentation.slides.map((slide) => ({
    title: slide.title,
    content: slide.content,
  }));

  return (
    <PresentationForm
      initialName={presentation.name}
      initialSlides={initialSlides}
      onSubmit={handleSubmit}
      submitLabel="Update Presentation"
      title="Edit Presentation"
    />
  );
}

