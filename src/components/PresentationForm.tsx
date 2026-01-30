'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { Toast } from '@/components/Toast';
import { SlideForm } from '@/components/SlideForm';

interface Slide {
  title: string;
  content: string;
}

interface PresentationFormProps {
  initialName?: string;
  initialSlides?: Slide[];
  onSubmit: (formData: FormData, slides: Slide[]) => Promise<{ success: boolean; error?: string }>;
  submitLabel: string;
  title: string;
  cancelHref?: string;
}

export function PresentationForm({
  initialName = '',
  initialSlides = [{ title: '', content: '' }],
  onSubmit,
  submitLabel,
  title,
  cancelHref = '/',
}: PresentationFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState(initialName);
  const [slides, setSlides] = useState<Slide[]>(
    initialSlides.length > 0 ? initialSlides : [{ title: '', content: '' }]
  );
  const [expandedSlides, setExpandedSlides] = useState<Set<number>>(new Set());
  const [newSlideIndices, setNewSlideIndices] = useState<Set<number>>(new Set());

  const addSlide = () => {
    const newIndex = slides.length;
    setSlides([...slides, { title: '', content: '' }]);
    setExpandedSlides(new Set([...expandedSlides, newIndex]));
    setNewSlideIndices(new Set([...newSlideIndices, newIndex]));
  };

  const toggleSlide = (index: number) => {
    const newExpanded = new Set(expandedSlides);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSlides(newExpanded);
  };

  const removeSlide = (index: number) => {
    if (slides.length > 1) {
      setSlides(slides.filter((_, i) => i !== index));
      const newExpanded = new Set<number>();
      expandedSlides.forEach((expandedIndex) => {
        if (expandedIndex < index) {
          newExpanded.add(expandedIndex);
        } else if (expandedIndex > index) {
          newExpanded.add(expandedIndex - 1);
        }
      });
      setExpandedSlides(newExpanded);
      const newIndices = new Set<number>();
      newSlideIndices.forEach((newIndex) => {
        if (newIndex < index) {
          newIndices.add(newIndex);
        } else if (newIndex > index) {
          newIndices.add(newIndex - 1);
        }
      });
      setNewSlideIndices(newIndices);
    }
  };

  const updateSlide = (index: number, field: keyof Slide, value: string) => {
    const updatedSlides = [...slides];
    updatedSlides[index] = { ...updatedSlides[index], [field]: value };
    setSlides(updatedSlides);
  };


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const invalidSlides = slides.filter((slide) => !slide.title.trim());
    if (invalidSlides.length > 0) {
      setError('All slides must have a title');
      return;
    }

    const formData = new FormData(e.currentTarget);
    
    slides.forEach((slide, index) => {
      formData.append(`slides[${index}][title]`, slide.title.trim());
      formData.append(`slides[${index}][content]`, slide.content.trim());
    });

    startTransition(async () => {
      const result = await onSubmit(formData, slides);

      if (result.success) {
        router.push('/');
      } else {
        setError(result.error || 'Failed to save presentation');
      }
    });
  };

  return (
    <>
      <div className="rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800">
        <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
          {title}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Presentation Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter presentation name"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-500 dark:focus:border-blue-400"
              required
              disabled={isPending}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Slides <span className="text-gray-500 dark:text-gray-400">({slides.length})</span>
              </label>
              <button
                type="button"
                onClick={addSlide}
                disabled={isPending}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                Add Slide
              </button>
            </div>

            <div className="space-y-2">
              {slides.map((slide, index) => (
                <SlideForm
                  key={index}
                  slide={slide}
                  index={index}
                  isExpanded={expandedSlides.has(index)}
                  onToggle={toggleSlide}
                  onUpdate={updateSlide}
                  onRemove={removeSlide}
                  canRemove={slides.length > 1}
                  isPending={isPending}
                  startEditingOnMount={newSlideIndices.has(index)}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Link
              href={cancelHref}
              className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2.5 text-sm font-medium text-white transition-all hover:scale-[1.02] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {isPending ? 'Saving...' : submitLabel}
            </button>
          </div>
        </form>
      </div>

      {error && (
        <Toast
          message={error}
          type="error"
          onClose={() => setError(null)}
        />
      )}
    </>
  );
}

