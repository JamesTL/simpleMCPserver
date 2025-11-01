/**
 * MCP tool definitions for weather functionality
 */

import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getWeatherAlerts, getWeatherForecast } from './weather-service.js';

/**
 * Register all weather tools with the MCP server
 * @param server - MCP server instance
 */
export function registerWeatherTools(server: McpServer) {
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
}