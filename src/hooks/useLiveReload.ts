'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const WEBSOCKET_URL = process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'ws://localhost:3001';

interface WebSocketMessage {
  type: string;
  timestamp?: number;
  message?: string;
}

export function useLiveReload(enabled: boolean = true, reconnectInterval: number = 3000) {
  const router = useRouter();
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isConnectingRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const connect = () => {
      if (isConnectingRef.current || (wsRef.current && wsRef.current.readyState === WebSocket.OPEN)) {
        return;
      }

      isConnectingRef.current = true;

      try {
        const ws = new WebSocket(WEBSOCKET_URL);

        ws.onopen = () => {
          console.log('WebSocket connected for live reload');
          isConnectingRef.current = false;
          if (reconnectTimeoutRef.current) {
            clearTimeout(reconnectTimeoutRef.current);
            reconnectTimeoutRef.current = null;
          }
        };

        ws.onmessage = (event) => {
          try {
            const message: WebSocketMessage = JSON.parse(event.data);
            
            if (message.type === 'presentations-changed') {
              console.log('Presentations changed, refreshing page...');
              router.refresh();
            } else if (message.type === 'connected') {
              console.log('WebSocket:', message.message || 'Connected');
            }
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        ws.onerror = () => {
          isConnectingRef.current = false;
        };

        ws.onclose = () => {
          console.log('WebSocket disconnected');
          isConnectingRef.current = false;
          wsRef.current = null;

          if (enabled) {
            reconnectTimeoutRef.current = setTimeout(() => {
              console.log('Attempting to reconnect WebSocket...');
              connect();
            }, reconnectInterval);
          }
        };

        wsRef.current = ws;
      } catch (error) {
        console.error('Failed to create WebSocket connection:', error);
        isConnectingRef.current = false;
        
        if (enabled) {
          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, reconnectInterval);
        }
      }
    };

    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
      isConnectingRef.current = false;
    };
  }, [router, enabled, reconnectInterval]);
}

