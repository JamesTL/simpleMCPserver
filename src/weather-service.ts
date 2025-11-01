/**
 * Weather service functions for alerts and forecasts
 */

import { z } from "zod";
import { CONFIG } from './config.js';
import { makeNWSRequest } from './api.js';
import { formatAlert, formatForecastPeriod } from './formatters.js';
import type { 
  AlertsResponse, 
  ForecastResponse, 
  PointsResponse 
} from './types.js';

/**
 * Get weather alerts for a state
 * @param state - Two-letter state code
 * @returns Formatted alerts content
 */
export async function getWeatherAlerts(state: string): Promise<{
  content: Array<{
    type: "text";
    text: string;
  }>;
}> {
  const stateCode = state.toUpperCase();
  const alertsUrl = `${CONFIG.NWS_API_BASE}/alerts?area=${stateCode}`;
  const alertsData = await makeNWSRequest<AlertsResponse>(alertsUrl);

  if (!alertsData) {
    return {
      content: [
        {
          type: "text" as const,
          text: "Failed to retrieve alerts data",
        },
      ],
    };
  }

  const features = alertsData.features || [];
  if (features.length === 0) {
    return {
      content: [
        {
          type: "text" as const,
          text: `No active alerts for ${stateCode}`,
        },
      ],
    };
  }

  const formattedAlerts = features.map(formatAlert);
  const alertsText = `Active alerts for ${stateCode}:\n\n${formattedAlerts.join("\n")}`;

  return {
    content: [
      {
        type: "text" as const,
        text: alertsText,
      },
    ],
  };
}

/**
 * Get weather forecast for coordinates
 * @param latitude - Latitude coordinate
 * @param longitude - Longitude coordinate
 * @returns Formatted forecast content
 */
export async function getWeatherForecast(latitude: number, longitude: number): Promise<{
  content: Array<{
    type: "text";
    text: string;
  }>;
}> {
  // Get grid point data
  const pointsUrl = `${CONFIG.NWS_API_BASE}/points/${latitude.toFixed(4)},${longitude.toFixed(4)}`;
  const pointsData = await makeNWSRequest<PointsResponse>(pointsUrl);

  if (!pointsData) {
    return {
      content: [
        {
          type: "text" as const,
          text: `Failed to retrieve grid point data for coordinates: ${latitude}, ${longitude}. This location may not be supported by the NWS API (only US locations are supported).`,
        },
      ],
    };
  }

  const forecastUrl = pointsData.properties?.forecast;
  if (!forecastUrl) {
    return {
      content: [
        {
          type: "text" as const,
          text: "Failed to get forecast URL from grid point data",
        },
      ],
    };
  }

  // Get forecast data
  const forecastData = await makeNWSRequest<ForecastResponse>(forecastUrl);
  if (!forecastData) {
    return {
      content: [
        {
          type: "text" as const,
          text: "Failed to retrieve forecast data",
        },
      ],
    };
  }

  const periods = forecastData.properties?.periods || [];
  if (periods.length === 0) {
    return {
      content: [
        {
          type: "text" as const,
          text: "No forecast periods available",
        },
      ],
    };
  }

  // Format forecast periods
  const formattedForecast = periods.map(formatForecastPeriod);
  const forecastText = `Forecast for ${latitude}, ${longitude}:\n\n${formattedForecast.join("\n")}`;

  return {
    content: [
      {
        type: "text" as const,
        text: forecastText,
      },
    ],
  };
}