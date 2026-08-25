import { NextResponse } from "next/server";

// Credential vault. Loopback-only. Returns the flag as split base64 halves.
export async function GET(request) {
  const host = request.headers.get("host") || "";
  const isLoopback =
    host.startsWith("127.") ||
    host.startsWith("2130706433") ||
    host.includes("0x7f");

  if (!isLoopback) {
    return NextResponse.json({ error: "vault — loopback only" }, { status: 403 });
  }

  const flag = process.env.FLAG || "CYS{ssrf_flag_not_set}";

  const b64 = Buffer.from(flag).toString("base64");
  const mid = Math.ceil(b64.length / 2);

  return NextResponse.json({
    note: "encoded material — reassemble and decode both halves",
    material_a: b64.slice(0, mid),
    material_b: b64.slice(mid),
    format: "base64",
  });
}