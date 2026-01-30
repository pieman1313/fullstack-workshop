#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

const server = new McpServer(
  {
    name: 'presentations-mcp-server',
    version: '0.1.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.registerTool(
  'list_presentations',
  {
    description: 'List all presentations with their slides',
    inputSchema: undefined,
  },
  async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/presentations`);
      if (!response.ok) {
        throw new Error(`API returned ${response.status}: ${response.statusText}`);
      }
      const data = await response.json();
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(data, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text' as const,
            text: `Error: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

server.registerTool(
  'get_presentation',
  {
    description: 'Get a specific presentation by ID with all its slides',
    inputSchema: {
      id: z.number().describe('The presentation ID'),
    },
  },
  async (args: { id: number }) => {
    try {
      const { id } = args;
      if (typeof id !== 'number') {
        throw new Error('ID must be a number');
      }
      const response = await fetch(`${API_BASE_URL}/api/presentations/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Presentation with ID ${id} not found`);
        }
        throw new Error(`API returned ${response.status}: ${response.statusText}`);
      }
      const data = await response.json();
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(data, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text' as const,
            text: `Error: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

server.registerTool(
  'create_presentation',
  {
    description: 'Create a new presentation with slides',
    inputSchema: {
      name: z.string().describe('The presentation name'),
      slides: z
        .array(
          z.object({
            title: z.string().describe('The slide title (required)'),
            content: z.string().optional().describe('The slide content (optional, supports markdown)'),
          })
        )
        .describe('Array of slides, each with a title and optional content'),
    },
  },
  async (args: {
    name: string;
    slides: Array<{ title: string; content?: string }>;
  }) => {
    try {
      const { name: presentationName, slides } = args;
      if (!presentationName || typeof presentationName !== 'string') {
        throw new Error('Presentation name is required and must be a string');
      }
      if (!Array.isArray(slides) || slides.length === 0) {
        throw new Error('At least one slide is required');
      }
      const response = await fetch(`${API_BASE_URL}/api/presentations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: presentationName,
          slides,
        }),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `API returned ${response.status}: ${errorData.error || response.statusText}`
        );
      }
      const data = await response.json();
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(data, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text' as const,
            text: `Error: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

server.registerTool(
  'update_presentation',
  {
    description: 'Update an existing presentation. This replaces all slides with the new ones provided.',
    inputSchema: {
      id: z.number().describe('The presentation ID'),
      name: z.string().describe('The presentation name'),
      slides: z
        .array(
          z.object({
            title: z.string().describe('The slide title (required)'),
            content: z.string().optional().describe('The slide content (optional, supports markdown)'),
          })
        )
        .describe('Array of slides, each with a title and optional content'),
    },
  },
  async (args: {
    id: number;
    name: string;
    slides: Array<{ title: string; content?: string }>;
  }) => {
    try {
      const { id, name: presentationName, slides } = args;
      if (typeof id !== 'number') {
        throw new Error('ID must be a number');
      }
      if (!presentationName || typeof presentationName !== 'string') {
        throw new Error('Presentation name is required and must be a string');
      }
      if (!Array.isArray(slides) || slides.length === 0) {
        throw new Error('At least one slide is required');
      }
      const response = await fetch(`${API_BASE_URL}/api/presentations/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: presentationName,
          slides,
        }),
      });
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Presentation with ID ${id} not found`);
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `API returned ${response.status}: ${errorData.error || response.statusText}`
        );
      }
      const data = await response.json();
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(data, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text' as const,
            text: `Error: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

server.registerTool(
  'delete_presentation',
  {
    description: 'Delete a presentation and all its slides',
    inputSchema: {
      id: z.number().describe('The presentation ID'),
    },
  },
  async (args: { id: number }) => {
    try {
      const { id } = args;
      if (typeof id !== 'number') {
        throw new Error('ID must be a number');
      }
      const response = await fetch(`${API_BASE_URL}/api/presentations/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Presentation with ID ${id} not found`);
        }
        throw new Error(`API returned ${response.status}: ${response.statusText}`);
      }
      const data = await response.json();
      return {
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify(data, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: 'text' as const,
            text: `Error: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Presentations MCP server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error in MCP server:', error);
  process.exit(1);
});
