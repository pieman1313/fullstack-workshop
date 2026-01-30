'use client';

import { createPresentation } from '@/app/actions/presentations';
import { PresentationForm } from '@/components/PresentationForm';

export default function NewPresentationPage() {
  const handleSubmit = async (formData: FormData) => {
    return await createPresentation(formData);
  };

  return (
    <PresentationForm
      onSubmit={handleSubmit}
      submitLabel="Create Presentation"
      title="Create New Presentation"
    />
  );
}
