import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const target = searchParams.get("url");

  if (!target) {
    return NextResponse.json(
      { error: "Provide a report URL, e.g. /api/import?url=https://example.com", hint: "internal batch registry at /api/svc-map is restricted to the lab network (10.10.x.x)" },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(target);
    const body = await res.text();
    return NextResponse.json({ imported_from: target, status: res.status, content: body.slice(0, 2000) });
  } catch (err) {
    return NextResponse.json({ error: "Could not fetch that URL", detail: String(err) }, { status: 502 });
  }
}

hint: "internal batch registry at /api/svc-map — restricted to lab network clients (X-Lab-Client: 10.10.x.x)"