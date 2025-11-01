#!/usr/bin/env node

/**
 * Simple MCP Weather Server
 * 
 * A Model Context Protocol server that provides weather information tools
 * for AI assistants using the National Weather Service API.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CONFIG } from './config.js';
import { registerAllTools } from './tools.js';
import { readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

/**
 * Setup prompt handlers for the MCP server
 */
function setupPrompts(server: McpServer): void {
  // Register the components list prompt
  server.prompt(
    "mcp-list-all-components",
    "Generate a comprehensive list of all available Angular components with their details",
    {},
    async () => {
      try {
        // Read the angular components markdown file
        const componentsPath = join(__dirname, 'resources', 'angular-components.md');
        const fileContent = readFileSync(componentsPath, 'utf-8');
        
        return {
          messages: [
            {
              role: "user" as const,
              content: {
                type: "text" as const,
                text: `Please provide me with a comprehensive overview of all available Angular components. Here is the complete reference:\n\n${fileContent}\n\nPlease format this information clearly and highlight key components that might be useful for common development tasks.`
              }
            }
          ]
        };
      } catch (error) {
        return {
          messages: [
            {
              role: "user" as const,
              content: {
                type: "text" as const,
                text: `Error loading Angular components reference: ${error instanceof Error ? error.message : 'Unknown error'}. Please check if the components file is available.`
              }
            }
          ]
        };
      }
    }
  );
}

/**
 * Create and configure the MCP server instance
 */
function createServer(): McpServer {
  return new McpServer({
    name: CONFIG.SERVER_NAME,
    version: CONFIG.SERVER_VERSION,
    capabilities: {
      resources: {},
      tools: {},
      prompts: {},
    },
  });
}

/**
 * Main application entry point
 */
async function main(): Promise<void> {
  try {
    // Create server instance
    const server = createServer();
    
    // Register all tools
    registerAllTools(server);
    
    // Register prompt handlers
    setupPrompts(server);
    
    // Set up stdio transport
    const transport = new StdioServerTransport();
    
    // Connect server to transport
    await server.connect(transport);
    
    // Log server status to stderr (doesn't interfere with MCP protocol)
    console.error("Weather MCP Server running on stdio");
    
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

// Handle uncaught exceptions gracefully
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Start the server
main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});