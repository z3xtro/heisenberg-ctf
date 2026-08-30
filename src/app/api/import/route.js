import { NextResponse } from "next/server";

const INTERNAL_TOKEN = process.env.INTERNAL_TOKEN || "batch-records-internal";
const BLOCKED_PATHS = ["/api/svc-map", "/api/v1/vault"];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const target = searchParams.get("url");

  if (!target) {
    return NextResponse.json(
      { error: "Provide a report URL, e.g. /api/import?url=https://example.com" },
      { status: 400 }
    );
  }

  let parsed;
  try {
    parsed = new URL(target);
  } catch {
    return NextResponse.json({ error: "Invalid URL." }, { status: 400 });
  }

  if (BLOCKED_PATHS.some((p) => parsed.pathname.startsWith(p))) {
    return NextResponse.json(
      { error: "Refusing to fetch internal service paths." },
      { status: 403 }
    );
  }

  try {
    const res = await fetch(target, { headers: { "x-internal-token": INTERNAL_TOKEN } });
    const body = await res.text();
    return NextResponse.json({ imported_from: target, status: res.status, content: body });
  } catch (err) {
    return NextResponse.json({ error: "Could not fetch that URL", detail: String(err) }, { status: 502 });
  }
}