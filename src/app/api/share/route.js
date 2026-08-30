import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const to = searchParams.get("to");

  if (!to) {
    return NextResponse.json({ error: "Share where? Provide ?to=<url>" }, { status: 400 });
  }

  let dest;
  if (/^https?:\/\//i.test(to)) {
    dest = to;
  } else {
    const host = request.headers.get("host");
    const proto = request.headers.get("x-forwarded-proto") || "https";
    const path = to.startsWith("/") ? to : "/" + to;
    dest = `${proto}://${host}${path}`;
  }

  return new NextResponse(null, {
    status: 302,
    headers: { Location: dest, "x-redirect-dest": dest },
  });
}