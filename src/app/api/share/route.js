import { NextResponse } from "next/server";

const INTERNAL_TOKEN = process.env.INTERNAL_TOKEN || "batch-records-internal";

// "Share this dossier" — fetches the target server-side and returns it.
// Because this runs server-side, it can attach the internal token — so
// chaining import -> share lets you reach internal services.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const to = searchParams.get("to");

  if (!to) {
    return NextResponse.json({ error: "Share where? Provide ?to=<url>" }, { status: 400 });
  }

  const host = request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") || "https";
  const dest = /^https?:\/\//i.test(to) ? to : `${proto}://${host}${to.startsWith("/") ? "" : "/"}${to}`;

  try {
    const res = await fetch(dest, { headers: { "x-internal-token": INTERNAL_TOKEN } });
    const body = await res.text();
    return new NextResponse(body, {
      status: res.status,
      headers: { "content-type": res.headers.get("content-type") || "text/plain" },
    });
  } catch (err) {
    return NextResponse.json({ error: "share fetch failed", detail: String(err) }, { status: 502 });
  }
}