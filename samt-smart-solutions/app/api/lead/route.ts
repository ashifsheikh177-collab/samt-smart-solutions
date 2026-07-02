import { NextRequest, NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/schema";
import { submitLeadToZoho } from "@/lib/zoho";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = leadFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // Honeypot triggered -> silently pretend success, drop the submission.
    if (parsed.data.website) {
      return NextResponse.json({ ok: true });
    }

    const { website, ...leadData } = parsed.data;

    const result = await submitLeadToZoho({
      ...leadData,
      utm: {
        utm_source: req.nextUrl.searchParams.get("utm_source") ?? undefined,
        utm_medium: req.nextUrl.searchParams.get("utm_medium") ?? undefined,
        utm_campaign: req.nextUrl.searchParams.get("utm_campaign") ?? undefined,
      },
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("[/api/lead] error:", err);
    return NextResponse.json(
      { ok: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
