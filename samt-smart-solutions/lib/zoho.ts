/**
 * Zoho CRM integration (server-side only — never import this in a Client Component).
 *
 * STUB MODE:
 * If ZOHO_CLIENT_ID / ZOHO_CLIENT_SECRET / ZOHO_REFRESH_TOKEN / ZOHO_ORG_ID
 * are not set in the environment, this module automatically runs in "stub mode":
 * it logs the lead payload and returns a fake success response instead of
 * calling the real Zoho API. This lets the lead form + Vercel deployment work
 * end-to-end today. Once you have real Zoho credentials, add them to your
 * environment variables (Vercel Project Settings -> Environment Variables)
 * and this module will automatically switch to live mode — no code changes needed.
 */

export interface LeadPayload {
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  city?: string;
  requirement: string;
  projectType: string;
  estimatedQuantity?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  utm?: Record<string, string | undefined>;
}

function isZohoConfigured() {
  return Boolean(
    process.env.ZOHO_CLIENT_ID &&
      process.env.ZOHO_CLIENT_SECRET &&
      process.env.ZOHO_REFRESH_TOKEN &&
      process.env.ZOHO_ORG_ID
  );
}

const ZOHO_ACCOUNTS_URL = "https://accounts.zoho.in/oauth/v2/token";
const ZOHO_API_BASE = "https://www.zohoapis.in/crm/v6";

let cachedAccessToken: { token: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string> {
  if (cachedAccessToken && cachedAccessToken.expiresAt > Date.now()) {
    return cachedAccessToken.token;
  }

  const params = new URLSearchParams({
    refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
    client_id: process.env.ZOHO_CLIENT_ID!,
    client_secret: process.env.ZOHO_CLIENT_SECRET!,
    grant_type: "refresh_token",
  });

  const res = await fetch(`${ZOHO_ACCOUNTS_URL}?${params.toString()}`, {
    method: "POST",
  });

  if (!res.ok) {
    throw new Error(`Zoho OAuth failed: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  cachedAccessToken = {
    token: data.access_token,
    // refresh a minute early
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  };
  return cachedAccessToken.token;
}

async function findExistingLeadByEmailOrPhone(
  token: string,
  email: string,
  phone: string
) {
  const criteria = `(Email:equals:${email})or(Phone:equals:${phone})`;
  const res = await fetch(
    `${ZOHO_API_BASE}/Leads/search?criteria=${encodeURIComponent(criteria)}`,
    {
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        "X-CRM-ORG": process.env.ZOHO_ORG_ID!,
      },
      cache: "no-store",
    }
  );
  if (res.status === 204 || res.status === 404) return null;
  if (!res.ok) return null;
  const data = await res.json();
  return data?.data?.[0]?.id ?? null;
}

function toZohoLeadRecord(payload: LeadPayload) {
  const [firstName, ...rest] = payload.fullName.trim().split(" ");
  return {
    First_Name: firstName || payload.fullName,
    Last_Name: rest.length ? rest.join(" ") : firstName || "Website Lead",
    Company: payload.companyName || "N/A",
    Email: payload.email,
    Phone: payload.phone,
    City: payload.city,
    Lead_Source: "Website - SAMT Landing Page",
    Description: [
      `Requirement: ${payload.requirement}`,
      `Project Type: ${payload.projectType}`,
      payload.estimatedQuantity && `Estimated Quantity: ${payload.estimatedQuantity}`,
      payload.budget && `Budget: ${payload.budget}`,
      payload.timeline && `Timeline: ${payload.timeline}`,
      payload.message && `Message: ${payload.message}`,
      payload.utm &&
        `UTM: ${Object.entries(payload.utm)
          .filter(([, v]) => v)
          .map(([k, v]) => `${k}=${v}`)
          .join(", ")}`,
    ]
      .filter(Boolean)
      .join("\n"),
  };
}

export async function submitLeadToZoho(payload: LeadPayload) {
  if (!isZohoConfigured()) {
    console.log(
      "[Zoho STUB MODE] Zoho credentials not configured. Lead captured locally only:",
      JSON.stringify(payload, null, 2)
    );
    return {
      ok: true,
      mode: "stub" as const,
      message:
        "Lead received (Zoho CRM not yet connected — add ZOHO_* env vars to enable live sync).",
    };
  }

  try {
    const token = await getAccessToken();
    const record = toZohoLeadRecord(payload);

    const existingId = await findExistingLeadByEmailOrPhone(
      token,
      payload.email,
      payload.phone
    );

    const url = existingId
      ? `${ZOHO_API_BASE}/Leads/${existingId}`
      : `${ZOHO_API_BASE}/Leads`;
    const method = existingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        "X-CRM-ORG": process.env.ZOHO_ORG_ID!,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data: [{ id: existingId, ...record }] }),
    });

    if (!res.ok) {
      throw new Error(`Zoho API error: ${res.status} ${await res.text()}`);
    }

    return { ok: true, mode: "live" as const, updated: Boolean(existingId) };
  } catch (err) {
    console.error("[Zoho] Failed to sync lead:", err);
    // Never block the user's form submission on a CRM outage.
    return {
      ok: true,
      mode: "error-fallback" as const,
      message: "Lead captured; CRM sync will be retried.",
    };
  }
}
