import { NextResponse } from "next/server";

export async function GET(request) {
  // Only "lab network" IPs allowed. Player must spoof X-Forwarded-For.
  const xff = request.headers.get("x-forwarded-for") || "";
  const clientIp = xff.split(",")[0].trim();

  if (!clientIp.startsWith("10.10.")) {
    return NextResponse.json(
      { error: "Access denied: lab network only (10.10.0.0/16).", your_ip: clientIp || "unknown" },
      { status: 403 }
    );
  }

  // Grant: reveal the vault path + the token scheme (encoded hint).
  return NextResponse.json({
    registry: "heisenberg-internal-services",
    credential_vault: "/api/v1/vault/superlab",
    access_note: "vault requires ?key= — key is the vault name reversed, then base64. e.g. name 'superlab'",
  });
}