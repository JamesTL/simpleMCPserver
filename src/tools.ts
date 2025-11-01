/**
 * MCP tool definitions for weather functionality
 */

import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getWeatherAlerts, getWeatherForecast } from './weather-service.js';
import { readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Search for Angular components by name or functionality
 * @param query - Search query (component name or functionality description)
 * @returns Formatted component details
 */
async function searchAngularComponents(query: string) {
  try {
    // Read the angular components markdown file from build directory
    const componentsPath = join(__dirname, 'resources', 'angular-components.md');
    const fileContent = readFileSync(componentsPath, 'utf-8');
    
    // Split content into component sections
    const sections = fileContent.split('---').filter(section => 
      section.trim() && !section.includes('A searchable list')
    );
    
    const searchTerm = query.toLowerCase();
    const matchedComponents: string[] = [];
    
    for (const section of sections) {
      const trimmedSection = section.trim();
      if (!trimmedSection) continue;
      
      // Check if query matches component name, selector, or description
      const sectionLower = trimmedSection.toLowerCase();
      
      if (sectionLower.includes(searchTerm) || 
          sectionLower.includes(searchTerm.replace(/\s+/g, '')) ||
          // Match partial component names
          sectionLower.includes(searchTerm.replace(/component$/i, '')) ||
          sectionLower.includes(searchTerm.replace(/^app-/, ''))
      ) {
        matchedComponents.push(trimmedSection);
      }
    }
    
    if (matchedComponents.length === 0) {
      return {
        content: [{
          type: "text" as const,
          text: `No Angular components found matching "${query}". Try searching by component name (e.g., "UserProfileCard"), selector (e.g., "app-user-profile-card"), or functionality (e.g., "weather", "chat", "map").`
        }]
      };
    }
    
    const results = matchedComponents.join('\n\n---\n\n');
    return {
      content: [{
        type: "text" as const,
        text: `Found ${matchedComponents.length} Angular component(s) matching "${query}":\n\n---\n\n${results}`
      }]
    };
    
  } catch (error) {
    return {
      content: [{
        type: "text" as const,
        text: `Error searching components: ${error instanceof Error ? error.message : 'Unknown error'}`
      }]
    };
  }
}

/**
 * Register all tools with the MCP server
 * @param server - MCP server instance
 */
export function registerAllTools(server: McpServer) {
  // Register weather alerts tool
  server.tool(
    "get_alerts",
    "Get weather alerts for a state",
    {
      state: z.string().length(2).describe("Two-letter state code (e.g. CA, NY)"),
    },
    async ({ state }) => {
      return getWeatherAlerts(state);
    },
  );

  // Register weather forecast tool
  server.tool(
    "get_forecast",
    "Get weather forecast for a location",
    {
      latitude: z.number().min(-90).max(90).describe("Latitude of the location"),
      longitude: z
        .number()
        .min(-180)
        .max(180)
        .describe("Longitude of the location"),
    },
    async ({ latitude, longitude }) => {
      return getWeatherForecast(latitude, longitude);
    },
  );

  // Register component search tool
  server.tool(
    "search_angular_components",
    "Search for Angular components by name or functionality",
    {
      query: z.string().describe("Search query - component name (e.g., 'UserProfileCard'), selector (e.g., 'app-weather-widget'), or functionality (e.g., 'weather', 'chat', 'map')"),
    },
    async ({ query }) => {
      return searchAngularComponents(query);
    },
  );
}