import { NextResponse } from "next/server";

// "Share this dossier" — open redirect. Returns a 302 to `to` as-is,
// so relative targets (e.g. /api/v1/vault/superlab) resolve correctly.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const to = searchParams.get("to");

  if (!to) {
    return NextResponse.json({ error: "Share where? Provide ?to=<url>" }, { status: 400 });
  }

  // 302 with Location: <to> exactly as given. The client (or the SSRF
  // proxy) resolves it. No origin rewriting — avoids serverless URL quirks.
  return new NextResponse(null, {
    status: 302,
    headers: { Location: to },
  });
}