/**
 * Testimonials API Route — Accredian Enterprise Clone
 * AI-assisted: Route handler pattern scaffolded with AI.
 * Manually refined: Response structure and typing.
 */

import { NextResponse } from "next/server";
import { testimonials } from "@/lib/data";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 100));

  return NextResponse.json({
    success: true,
    data: testimonials,
    count: testimonials.length,
  });
}
