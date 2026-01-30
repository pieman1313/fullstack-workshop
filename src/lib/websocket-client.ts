const WEBSOCKET_SERVER_URL = process.env.WEBSOCKET_SERVER_URL || 'http://localhost:3001';

export async function notifyPresentationsChanged() {
  try {
    const response = await fetch(`${WEBSOCKET_SERVER_URL}/notify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ type: 'presentations-changed' }),
    });

    if (!response.ok) {
      console.error('Failed to notify WebSocket server:', response.statusText);
    }
  } catch (error) {
    console.warn('WebSocket server not available:', error instanceof Error ? error.message : String(error));
  }
}

