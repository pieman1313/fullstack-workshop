'use client';

import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Tooltip } from './Tooltip';

export function CreateButton() {
  return (
    <Tooltip content="Create New Presentation" position="left">
      <Link
        href="/new"
        className="group fixed bottom-8 right-8 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg transition-all hover:scale-110 hover:shadow-xl"
        aria-label="Create new presentation"
      >
        <Plus className="h-6 w-6 text-white transition-transform group-hover:rotate-90" />
      </Link>
    </Tooltip>
  );
}
