'use client';

import { useState, ReactNode, cloneElement, isValidElement } from 'react';

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

interface TooltipProps {
  content: string;
  position?: TooltipPosition;
  children: ReactNode;
  className?: string;
}

const positionClasses = {
  top: {
    container: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
    arrow: 'left-1/2 top-full -translate-x-1/2 border-t-gray-900 dark:border-t-gray-700',
  },
  bottom: {
    container: 'top-full left-1/2 mt-2 -translate-x-1/2',
    arrow: 'left-1/2 bottom-full -translate-x-1/2 border-b-gray-900 dark:border-b-gray-700',
  },
  left: {
    container: 'right-full top-1/2 mr-3 -translate-y-1/2',
    arrow: 'left-full top-1/2 -translate-y-1/2 border-l-gray-900 dark:border-l-gray-700',
  },
  right: {
    container: 'left-full top-1/2 ml-3 -translate-y-1/2',
    arrow: 'right-full top-1/2 -translate-y-1/2 border-r-gray-900 dark:border-r-gray-700',
  },
};

export function Tooltip({ content, position = 'top', children, className = '' }: TooltipProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const styles = positionClasses[position];

  const tooltipElement = showTooltip && (
    <div className={`absolute z-50 whitespace-nowrap rounded-lg bg-gray-900 px-3 py-2 text-sm font-medium text-white shadow-lg dark:bg-gray-700 ${styles.container}`}>
      {content}
      <div className={`absolute h-0 w-0 border-4 border-transparent ${styles.arrow}`} />
    </div>
  );

  if (isValidElement(children)) {
    const childElement = children as React.ReactElement<{
      onMouseEnter?: (e: React.MouseEvent) => void;
      onMouseLeave?: (e: React.MouseEvent) => void;
      children?: ReactNode;
      className?: string;
    }>;
    
    const hasFixed = childElement.props.className?.includes('fixed') ?? false;
    const hasRelative = childElement.props.className?.includes('relative') ?? false;
    
    return cloneElement(childElement, {
      onMouseEnter: (e: React.MouseEvent) => {
        setShowTooltip(true);
        childElement.props.onMouseEnter?.(e);
      },
      onMouseLeave: (e: React.MouseEvent) => {
        setShowTooltip(false);
        childElement.props.onMouseLeave?.(e);
      },
      className: hasRelative || hasFixed
        ? childElement.props.className 
        : `relative ${childElement.props.className || ''}`,
      children: (
        <>
          {childElement.props.children}
          {tooltipElement}
        </>
      ),
    });
  }

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {children}
      {tooltipElement}
    </div>
  );
}
