/**
 * Formatting utilities for weather data
 */

import type { AlertFeature, ForecastPeriod } from './types.js';

/**
 * Format alert data for display
 * @param feature - Alert feature from NWS API
 * @returns Formatted alert string
 */
export function formatAlert(feature: AlertFeature): string {
  const props = feature.properties;
  return [
    `Event: ${props.event || "Unknown"}`,
    `Area: ${props.areaDesc || "Unknown"}`,
    `Severity: ${props.severity || "Unknown"}`,
    `Status: ${props.status || "Unknown"}`,
    `Headline: ${props.headline || "No headline"}`,
    "---",
  ].join("\n");
}

/**
 * Format forecast period for display
 * @param period - Forecast period from NWS API
 * @returns Formatted forecast string
 */
export function formatForecastPeriod(period: ForecastPeriod): string {
  return [
    `${period.name || "Unknown"}:`,
    `Temperature: ${period.temperature || "Unknown"}°${period.temperatureUnit || "F"}`,
    `Wind: ${period.windSpeed || "Unknown"} ${period.windDirection || ""}`,
    `${period.shortForecast || "No forecast available"}`,
    "---",
  ].join("\n");
}