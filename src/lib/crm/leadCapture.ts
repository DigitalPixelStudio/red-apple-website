export type WebsiteLeadPayload = {
  name: string;
  phone: string;
  device?: string;
  issue?: string;
  source?: string;
  campaign?: string;
  page?: string;
  eventId: string;
  email?: string;
  utm?: string;
  clickId?: string;
};

export type WebsiteLeadCaptureResult = {
  accepted: boolean;
  persisted: boolean;
  deduplicated: boolean;
  crmLeadId: string | null;
};

/**
 * Reuse the existing validated lead endpoint from a same-origin server route.
 * Forward Vercel's original visitor IP so the existing rate limiter remains
 * per visitor rather than collapsing all pickup requests into one server IP.
 */
export async function captureWebsiteLead(
  payload: WebsiteLeadPayload,
  requestUrl: string,
  requestHeaders: Headers,
  fetcher: typeof fetch = fetch,
): Promise<WebsiteLeadCaptureResult> {
  const endpoint = new URL("/api/lead", requestUrl);
  const headers = new Headers({ "Content-Type": "application/json" });
  for (const key of ["x-forwarded-for", "x-real-ip"]) {
    const value = requestHeaders.get(key);
    if (value) headers.set(key, value);
  }

  try {
    const response = await fetcher(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    const result = await response.json().catch(() => null) as {
      accepted?: boolean; persisted?: boolean; deduplicated?: boolean; crmLeadId?: string | null;
    } | null;
    return {
      accepted: response.ok && result?.accepted === true,
      persisted: response.ok && result?.persisted === true,
      deduplicated: result?.deduplicated === true,
      crmLeadId: typeof result?.crmLeadId === "string" ? result.crmLeadId : null,
    };
  } catch {
    return { accepted: false, persisted: false, deduplicated: false, crmLeadId: null };
  }
}
