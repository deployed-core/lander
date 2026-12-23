import { NextResponse } from "next/server";
import { validateEnquiry } from "@/data/healthcare";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { enquiry, error } = validateEnquiry(body);
  if (!enquiry) return NextResponse.json({ error }, { status: 400 });

  const unavailable = () => NextResponse.json(
    { error: "We couldn’t confirm your enquiry. Please try again or email contact@deployed.md." },
    { status: 503 }
  );
  const url = process.env.HEALTHCARE_SHEETS_URL;
  const token = process.env.HEALTHCARE_SHEETS_TOKEN;
  if (!url || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url) || !token) {
    return unavailable();
  }

  const requestId = typeof body.requestId === "string" && /^[a-f0-9-]{36}$/.test(body.requestId)
    ? body.requestId : crypto.randomUUID();
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, requestId, enquiry }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok || (await response.json()).success !== true) return unavailable();
    return NextResponse.json({ success: true });
  } catch {
    return unavailable();
  }
}
