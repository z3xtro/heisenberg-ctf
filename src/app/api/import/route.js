import { NextResponse } from "next/server";

// "Import a batch report from a URL."
// Bug: SSRF. There's a filter that blocks obvious loopback strings,
// but it's naive — alternate IP encodings (e.g. decimal 2130706433)
// resolve to 127.0.0.1 and slip past it.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const target = searchParams.get("url");

  if (!target) {
    return NextResponse.json(
      { error: "Provide a report URL, e.g. /api/import?url=https://example.com" },
      { status: 400 }
    );
  }

  // Naive blocklist — only catches the obvious spellings.
  const blocked = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]", "::1"];
  const lower = target.toLowerCase();
  if (blocked.some((b) => lower.includes(b))) {
    return NextResponse.json(
      { error: "Refusing to fetch internal/loopback addresses." },
      { status: 403 }
    );
  }

  try {
    const res = await fetch(target);
    const body = await res.text();
    return NextResponse.json({
      imported_from: target,
      status: res.status,
      content: body,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Could not fetch that URL", detail: String(err) },
      { status: 502 }
    );
  }
}