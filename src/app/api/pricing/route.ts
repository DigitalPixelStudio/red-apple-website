import { NextResponse } from "next/server";
import { PRICES, TURNAROUND } from "@/lib/pricing";
import { GLASS_PRICE_ROWS, GLASS_PRICE_MIN, GLASS_PRICE_MAX } from "@/lib/glass-pricing";

// Public, non-personal catalogue data. Keep the estimate UI and AI assistant
// on the same approved source of truth without duplicating generic prices.
export const revalidate = 3600;

export function GET() {
  return NextResponse.json(
    {
      prices: PRICES,
      turnaround: TURNAROUND,
      glassPrices: GLASS_PRICE_ROWS,
      glassPriceRange: { min: GLASS_PRICE_MIN, max: GLASS_PRICE_MAX },
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}
