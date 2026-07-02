import { NextResponse } from "next/server";

export async function GET() {
  const configured = Boolean(
    process.env.ZOHO_CLIENT_ID &&
      process.env.ZOHO_CLIENT_SECRET &&
      process.env.ZOHO_REFRESH_TOKEN &&
      process.env.ZOHO_ORG_ID
  );

  return NextResponse.json({
    mode: configured ? "live" : "stub",
    message: configured
      ? "Zoho CRM credentials detected — leads will sync live."
      : "Zoho CRM credentials missing — leads are logged only. Add ZOHO_* env vars to enable.",
  });
}
