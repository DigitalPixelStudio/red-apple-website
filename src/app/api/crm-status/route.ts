import { NextResponse } from "next/server";
import { z } from "zod";
import { apiMeta } from "@/config/apiMeta";
import { REPAIR_STATUS_FLOW, wa } from "@/lib/site";
import { rateLimit } from "@/lib/security/rateLimit";

export const runtime = "nodejs";
export const maxDuration = 15;

const Schema = z.object({
  ticket: z.string().trim().min(3).max(80),
  phone: z.string().trim().min(10).max(20),
});

type CustomerRow = { id: string; phone?: string | null };
type RepairRow = {
  id: string; token: string; customer_id?: string | null; device: string; issue: string;
  status: string; created_at?: string | null;
};
type InvoiceRow = { code?: string | null; repair_id?: string | null; phone?: string | null };

const stageKeyByStatus: Record<string, string> = {
  intake: "received",
  diagnosis: "inspection",
  "waiting-part": "repair",
  repair: "repair",
  repairing: "repair",
  "in-progress": "repair",
  qc: "quality",
  quality: "quality",
  ready: "ready",
  delivered: "completed",
};

function digitsOnly(value: string | null | undefined): string {
  return (value ?? "").replace(/\\D/g, "");
}

function maskPhone(value: string): string {
  const digits = digitsOnly(value);
  return digits.length > 4 ? `${"*".repeat(Math.max(0, digits.length - 4))}${digits.slice(-4)}` : "****";
}

function whatsappFallback(ticket: string, phone: string): string {
  return wa(`Hi Red Apple, please confirm the live status of repair ticket ${ticket} registered to phone ending ${digitsOnly(phone).slice(-4)}.`);
}

async function getRows<T>(
  baseUrl: string,
  key: string,
  table: string,
  filters: Record<string, string>
): Promise<T[]> {
  const url = new URL(`${baseUrl}/rest/v1/${table}`);
  for (const [name, value] of Object.entries(filters)) url.searchParams.set(name, value);
  const response = await fetch(url, {
    method: "GET",
    headers: { apikey: key, Authorization: `Bearer ${key}`, Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error(`crm_read_${table}_${response.status}`);
  return (await response.json()) as T[];
}

/**
 * Public repair lookup. Resolve the ticket first, then verify the supplied phone
 * against the CRM's registered phone on the server. Normalising both values
 * locally handles +91 prefixes, spaces, brackets and hyphens consistently.
 * No full phone number or customer profile is returned to the browser.
 */
export async function POST(request: Request) {
  const limited = rateLimit(request, "crm-status", 12, 60_000);
  if (limited) return limited;
  const meta = apiMeta();
  const parsed = Schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400, headers: meta.headers });
  }

  const ticket = parsed.data.ticket.toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 80);
  const phone = digitsOnly(parsed.data.phone);
  const last10 = phone.slice(-10);
  const phoneMasked = maskPhone(phone);
  const whatsapp = whatsappFallback(ticket, phone);
  const baseUrl = (process.env.CRM_SUPABASE_URL || process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\\/$/, "");
  const key = process.env.CRM_SUPABASE_READONLY_KEY ||
    process.env.CRM_SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY || "";

  const empty = {
    ok: true, configured: Boolean(baseUrl && key), ticket, phoneMasked,
    ticketFound: false, phoneMismatch: false,
    jobNumber: null as string | null, invoiceNumber: null as string | null,
    deviceModel: null as string | null, serviceType: null as string | null,
    stageStep: null as number | null, stageLabel: null as string | null,
    warrantyMonths: null as number | null, updatedAt: null as string | null,
    stages: REPAIR_STATUS_FLOW, currentStage: null,
    message: "No matching live repair record was found. Please confirm with our team on WhatsApp.",
    whatsapp,
  };

  if (!baseUrl || !key) {
    return NextResponse.json({ ...empty, configured: false, message: "Live tracking is temporarily unavailable. Please confirm your status on WhatsApp." }, {
      headers: { ...meta.headers, "Cache-Control": "no-store" },
    });
  }

  try {
    // Resolve the repair by its unique ticket token before checking the phone.
    let repairs = await getRows<RepairRow>(baseUrl, key, "repairs", {
      select: "id,token,customer_id,device,issue,status,created_at",
      token: `eq.${ticket}`, is_test: "eq.false", limit: "1",
    });

    let invoice: InvoiceRow | undefined;
    if (!repairs[0]) {
      // Some customers use the invoice code rather than the repair token.
      const invoices = await getRows<InvoiceRow>(baseUrl, key, "invoices", {
        select: "code,repair_id,phone", code: `eq.${ticket}`,
        is_test: "eq.false", limit: "1",
      });
      invoice = invoices[0];
      if (invoice?.repair_id) {
        repairs = await getRows<RepairRow>(baseUrl, key, "repairs", {
          select: "id,token,customer_id,device,issue,status,created_at",
          id: `eq.${invoice.repair_id}`, is_test: "eq.false", limit: "1",
        });
      }
    }

    const repair = repairs[0];
    if (!repair) {
      return NextResponse.json(empty, { headers: { ...meta.headers, "Cache-Control": "no-store" } });
    }

    const customers = await getRows<CustomerRow>(baseUrl, key, "customers", {
      select: "id,phone", id: `eq.${repair.customer_id}`, is_test: "eq.false", limit: "1",
    });
    const customer = customers[0];
    if (!invoice) {
      const invoices = await getRows<InvoiceRow>(baseUrl, key, "invoices", {
        select: "code,repair_id,phone", repair_id: `eq.${repair.id}`,
        is_test: "eq.false", limit: "1",
      });
      invoice = invoices[0];
    }

    const registeredDigits = digitsOnly(customer?.phone || invoice?.phone);
    const phoneMatches = registeredDigits.length >= 10 && registeredDigits.slice(-10) === last10;
    if (!phoneMatches) {
      return NextResponse.json({
        ...empty,
        ticketFound: true,
        phoneMismatch: true,
        message: "We found this repair ticket, but the phone number entered does not match the number registered with the repair. Please check the registered number or ask our team on WhatsApp.",
      }, { headers: { ...meta.headers, "Cache-Control": "no-store" } });
    }

    const stageKey = stageKeyByStatus[repair.status.toLowerCase()] ?? null;
    const stageIndex = stageKey ? REPAIR_STATUS_FLOW.findIndex((stage) => stage.key === stageKey) : -1;
    const currentStage = stageIndex >= 0 ? REPAIR_STATUS_FLOW[stageIndex] : null;
    return NextResponse.json({
      ...empty,
      ticketFound: true,
      ticket: repair.token,
      jobNumber: repair.token,
      invoiceNumber: invoice?.code ?? null,
      deviceModel: repair.device,
      serviceType: repair.issue,
      stageStep: stageIndex >= 0 ? stageIndex + 1 : null,
      stageLabel: currentStage?.label ?? null,
      currentStage,
      warrantyMonths: null,
      updatedAt: repair.created_at ?? null,
      message: currentStage ? `Live repair record found: ${currentStage.label}.` : "Live repair record found. Please confirm the exact stage with our team.",
      whatsapp,
    }, { headers: { ...meta.headers, "Cache-Control": "no-store" } });
  } catch (error) {
    console.warn("[crm-status] read-only lookup failed", {
      reason: error instanceof Error ? error.message : "unknown",
    });
    return NextResponse.json({
      ...empty,
      configured: true,
      message: "We couldn't retrieve the live status right now. Please confirm it on WhatsApp.",
    }, { headers: { ...meta.headers, "Cache-Control": "no-store" } });
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "method_not_allowed" }, { status: 405, headers: apiMeta().headers });
}
