'use server';
/**
 * @fileOverview A Genkit flow for fetching live gold and silver prices.
 *
 * - getMetalPrices - A function that handles fetching metal prices.
 * - MetalPricesOutput - The return type for the getMetalPrices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MetalPricesOutputSchema = z.object({
  goldPricePerGramUsd: z
    .number()
    .describe('The price of gold per gram in USD.'),
  silverPricePerGramUsd: z
    .number()
    .describe('The price of silver per gram in USD.'),
  timestamp: z
    .number()
    .describe('The unix timestamp (ms) when the prices were fetched.'),
});
export type MetalPricesOutput = z.infer<typeof MetalPricesOutputSchema>;

export async function getMetalPrices(): Promise<MetalPricesOutput> {
  return getMetalPricesFlow();
}

// Simple in-memory cache to respect API rate limits.
// In a real production scenario, a more robust distributed cache like Redis would be better.
let cachedPrices: MetalPricesOutput | null = null;
let lastFetchTimestamp: number | null = null;
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

const getMetalPricesFlow = ai.defineFlow(
  {
    name: 'getMetalPricesFlow',
    inputSchema: z.void(),
    outputSchema: MetalPricesOutputSchema,
  },
  async () => {
    const now = Date.now();
    if (
      cachedPrices &&
      lastFetchTimestamp &&
      now - lastFetchTimestamp < CACHE_DURATION
    ) {
      return cachedPrices;
    }

    const apiKey = process.env.GOLD_API_KEY;
    if (!apiKey) {
      throw new Error('GOLD_API_KEY environment variable not set.');
    }

    const headers = {
      'x-access-token': apiKey,
      'Content-Type': 'application/json',
    };

    try {
      const [goldResponse, silverResponse] = await Promise.all([
        fetch('https://www.goldapi.io/api/XAU/USD', {headers}),
        fetch('https://www.goldapi.io/api/XAG/USD', {headers}),
      ]);

      if (!goldResponse.ok) {
        throw new Error(
          `Failed to fetch gold price: ${goldResponse.statusText}`
        );
      }
      if (!silverResponse.ok) {
        throw new Error(
          `Failed to fetch silver price: ${silverResponse.statusText}`
        );
      }

      const goldData = await goldResponse.json();
      const silverData = await silverResponse.json();

      const goldPricePerOunce = goldData.price;
      const silverPricePerOunce = silverData.price;

      // 1 Troy Ounce = 31.1035 grams
      const goldPricePerGramUsd = goldPricePerOunce / 31.1035;
      const silverPricePerGramUsd = silverPricePerOunce / 31.1035;

      const prices = {
        goldPricePerGramUsd,
        silverPricePerGramUsd,
        timestamp: now,
      };

      cachedPrices = prices;
      lastFetchTimestamp = now;

      return prices;
    } catch (error) {
      console.error('Error fetching from GoldAPI.io', error);
      // In case of API failure, we can return stale data if we have it, or throw.
      if (cachedPrices) return cachedPrices;
      throw new Error('Could not fetch metal prices from GoldAPI.io.');
    }
  }
);
