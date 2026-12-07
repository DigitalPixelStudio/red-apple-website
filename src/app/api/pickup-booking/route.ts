import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { apiMeta } from "@/config/apiMeta";
import { SITE, wa } from "@/lib/site";
import { rateLimit } from "@/lib/security/rateLimit";
import { captureWebsiteLead } from "@/lib/crm/leadCapture";
import { digitsOnly } from "@/lib/phone";

export const runtime = "nodejs";
export const maxDuration = 15;

const Schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(10).max(24).refine((value) => {
    const digits = digitsOnly(value);
    return digits.length >= 10 && digits.length <= 15;
  }),
  model: z.string().trim().min(1).max(80),
  issue: z.string().trim().max(300).optional(),
  address: z.string().trim().min(5).max(300),
  area: z.string().trim().max(80).optional(),
  pincode: z.string().trim().regex(/^\d{6}$/),
  slot: z.string().trim().max(40).optional(),
});

const mask = (v: string) => v.replace(/\d(?=\d{4})/g, "X");

/** POST /api/pickup-booking — validated 24/7 pickup request, desk webhook + WhatsApp. */
export async function POST(req: Request) {
  const limited = rateLimit(req, "pickup-booking", 12, 60_000);
  if (limited) return limited;
  const meta = apiMeta(); // one correlation id for this whole response
  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400, headers: meta.headers });
  }
  const b = parsed.data;
  const reference = `PU-${randomUUID().slice(0, 8).toUpperCase()}`;
  console.log("[pickup] received", {
    reference,
    phone: mask(b.phone),
    model: b.model,
    pincode: b.pincode ?? null,
  });

  const endpoint = process.env.PICKUP_WEBHOOK_URL || process.env.LEAD_WEBHOOK_URL;
  const url = new URL(req.url);
  const utm = new URLSearchParams();
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const value = url.searchParams.get(key);
    if (value) utm.set(key, value);
  }
  const clickId = url.searchParams.get("gclid") || url.searchParams.get("fbclid") ||
    url.searchParams.get("msclkid") || url.searchParams.get("ttclid") || undefined;

  const [lead, webhookDelivered] = await Promise.all([
    captureWebsiteLead({
      name: b.name,
      phone: b.phone,
      device: b.model,
      issue: [b.issue || "Doorstep pickup request", b.area ? `Area: ${b.area}` : "", `Address: ${b.address}`, `Pincode: ${b.pincode}`]
        .filter(Boolean).join(" · "),
      source: "pickup",
      campaign: "doorstep-pickup",
      page: "/#pickup",
      eventId: reference,
      utm: utm.toString() || undefined,
      clickId,
    }, req.url, req.headers),
    endpoint ? fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...b, reference, ts: new Date().toISOString() }),
      signal: AbortSignal.timeout(5000),
    }).then((response) => response.ok).catch(() => false) : Promise.resolve(false),
  ]);

  const whatsapp = wa(
    `Hi Red Apple, I want to request doorstep pickup. Please confirm whether my repair qualifies for free pickup (free for eligible repairs above ₹2,999) and share the arrival window.\nReference: ${reference}\nName: ${b.name}\nPhone: ${b.phone}\nDevice: ${b.model}\nIssue: ${b.issue ?? "Not specified"}\nPickup area: ${b.area ?? "To be confirmed"}\nAddress: ${b.address}\nPincode: ${b.pincode}\nPreferred: ${b.slot ?? "ASAP"}`
  );
  return NextResponse.json(
    {
      ok: true,
      received: true,
      reference,
      whatsapp,
      storeHours: SITE.hours,
      crmAccepted: lead.accepted,
      crmPersisted: lead.persisted,
      crmDeduplicated: lead.deduplicated,
      crmLeadId: lead.crmLeadId,
      note: lead.persisted
        ? "Your request is saved to our CRM. The team confirms your pickup slot on WhatsApp — no slot is auto-booked."
        : "Your request is prepared. Please send the WhatsApp message so the team can confirm and log it manually if needed. No slot is auto-booked.",
      webhookConfigured: Boolean(endpoint),
      webhookDelivered,
    },
    { headers: meta.headers }
  );
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "method_not_allowed" }, { status: 405, headers: apiMeta().headers });
}