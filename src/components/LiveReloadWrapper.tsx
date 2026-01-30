'use client';

import { useLiveReload } from '@/hooks/useLiveReload';
import { ReactNode } from 'react';

interface LiveReloadWrapperProps {
  children: ReactNode;
  enabled?: boolean;
  reconnectInterval?: number;
}

export function LiveReloadWrapper({
  children,
  enabled = true,
  reconnectInterval = 3000,
}: LiveReloadWrapperProps) {
  useLiveReload(enabled, reconnectInterval);

  return <>{children}</>;
}

