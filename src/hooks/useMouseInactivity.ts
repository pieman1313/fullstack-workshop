import { useState, useCallback, useRef, useEffect } from 'react';

interface UseMouseInactivityOptions {
  inactivityDelay?: number;
  initialVisible?: boolean;
}

export function useMouseInactivity({
  inactivityDelay = 3000,
  initialVisible = false,
}: UseMouseInactivityOptions = {}) {
  const [isVisible, setIsVisible] = useState(initialVisible);
  const [enableTransition, setEnableTransition] = useState(false);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseMove = useCallback(() => {
    if (!enableTransition) {
      setEnableTransition(true);
    }
    
    setIsVisible(true);
    
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
    
    inactivityTimerRef.current = setTimeout(() => {
      setIsVisible(false);
    }, inactivityDelay);
  }, [enableTransition, inactivityDelay]);

  useEffect(() => {
    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, []);

  return {
    isVisible,
    enableTransition,
    handleMouseMove,
  };
}

