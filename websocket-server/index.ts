#!/usr/bin/env node

import { WebSocketServer, WebSocket } from 'ws';
import http from 'http';

const PORT = process.env.WEBSOCKET_PORT ? parseInt(process.env.WEBSOCKET_PORT, 10) : 3001;

const clients: Set<WebSocket> = new Set();

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'POST' && req.url === '/notify') {
    let body = '';
    
    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        if (data.type === 'presentations-changed') {
          broadcast({
            type: 'presentations-changed',
            timestamp: Date.now(),
          });
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: 'Notification sent' }));
        } else {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'Unknown notification type' }));
        }
      } catch {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Failed to parse request' }));
      }
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

const wss = new WebSocketServer({ server });

wss.on('connection', (ws: WebSocket) => {
  clients.add(ws);
  console.log(`WebSocket client connected. Total clients: ${clients.size}`);

  ws.on('close', () => {
    clients.delete(ws);
    console.log(`WebSocket client disconnected. Total clients: ${clients.size}`);
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
    clients.delete(ws);
  });

  ws.send(JSON.stringify({ type: 'connected', message: 'Connected to live reload server' }));
});

interface BroadcastMessage {
  type: string;
  [key: string]: string | number | undefined;
}

function broadcast(message: BroadcastMessage) {
  if (clients.size === 0) {
    return;
  }

  const messageStr = JSON.stringify(message);
  const disconnectedClients: WebSocket[] = [];

  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(messageStr);
    } else {
      disconnectedClients.push(client);
    }
  });

  disconnectedClients.forEach((client) => {
    clients.delete(client);
  });

  console.log(`Broadcasted message to ${clients.size} clients:`, message.type);
}

server.listen(PORT, () => {
  console.log(`WebSocket server listening on ws://localhost:${PORT}`);
  console.log(`HTTP notify endpoint: http://localhost:${PORT}/notify`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received, closing WebSocket server...');
  clients.forEach((client) => {
    client.close();
  });
  clients.clear();
  wss.close();
  server.close();
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, closing WebSocket server...');
  clients.forEach((client) => {
    client.close();
  });
  clients.clear();
  wss.close();
  server.close();
  process.exit(0);
});

