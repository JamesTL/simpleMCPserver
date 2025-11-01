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
import { registerWeatherTools } from './tools.js';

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
    
    // Register weather tools
    registerWeatherTools(server);
    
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