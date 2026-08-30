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
    let currentUrl = target;
    let res;
    let body = "";
    const maxHops = 5;

    for (let i = 0; i < maxHops; i++) {
      res = await fetch(currentUrl, {
        headers: { "x-internal-token": INTERNAL_TOKEN },
        redirect: "manual",
      });

      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("location");
        if (!loc) break;
        currentUrl = new URL(loc, currentUrl).toString();
        continue;
      }

      body = await res.text();
      break;
    }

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