/**
 * Leads API Route — Accredian Enterprise Clone (Bonus: Lead Capture)
 * AI-assisted: Route handler and validation pattern scaffolded with AI.
 * Manually refined: Validation logic, error messages, and response structure.
 */

import { NextRequest, NextResponse } from "next/server";

interface LeadData {
  name: string;
  email: string;
  company?: string;
  submittedAt: string;
}

// In-memory store (resets on server restart — production would use a database)
const leads: LeadData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company } = body;

    // Basic validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "A valid name is required (min 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    const lead: LeadData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company?.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    leads.push(lead);

    return NextResponse.json({
      success: true,
      message: "Thank you! We'll be in touch shortly.",
      data: { name: lead.name, email: lead.email },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    count: leads.length,
    data: leads,
  });
}
