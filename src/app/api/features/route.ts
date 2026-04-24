/**
 * Features API Route — Accredian Enterprise Clone
 * AI-assisted: Route handler pattern scaffolded with AI.
 * Manually refined: Response structure and error handling.
 */

import { NextResponse } from "next/server";
import { features } from "@/lib/data";

export async function GET() {
  // Simulate network delay for realistic loading behavior
  await new Promise((resolve) => setTimeout(resolve, 100));

  return NextResponse.json({
    success: true,
    data: features,
    count: features.length,
  });
}
