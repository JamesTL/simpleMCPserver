/**
 * API client for National Weather Service
 */

import { CONFIG } from './config.js';

/**
 * Makes authenticated requests to the NWS API
 * @param url - The API endpoint URL
 * @returns Parsed JSON response or null on error
 */
export async function makeNWSRequest<T>(url: string): Promise<T | null> {
  const headers = {
    "User-Agent": CONFIG.USER_AGENT,
    Accept: "application/geo+json",
  };

  try {
    const response = await fetch(url, { headers });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return (await response.json()) as T;
  } catch (error) {
    console.error("Error making NWS request:", error);
    return null;
  }
}