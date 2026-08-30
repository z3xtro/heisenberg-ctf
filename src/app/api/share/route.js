import { NextResponse } from "next/server";

// "Share this dossier" — issues a redirect to wherever `to` points.
// No validation on the destination: this is an OPEN REDIRECT (the bug the
// player chains into the SSRF to bypass the import filter).
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const to = searchParams.get("to");

  if (!to) {
    return NextResponse.json({ error: "Share where? Provide ?to=<url>" }, { status: 400 });
  }

  let dest;
  try {
    // Resolve relative or absolute targets against this app's origin.
    dest = new URL(to, new URL(request.url).origin).toString();
  } catch {
    return NextResponse.json({ error: "Invalid redirect target." }, { status: 400 });
  }

  return NextResponse.redirect(dest, 302);
}