import { NextResponse } from "next/server";

export async function GET(request) {
  // "Lab network" check via a custom header (Vercel overwrites X-Forwarded-For,
  // so we use our own header the edge won't touch).
  const labIp = request.headers.get("x-lab-client") || "";

  if (!labIp.startsWith("10.10.")) {
    return NextResponse.json(
      { error: "Access denied: lab network only (10.10.0.0/16).", seen: labIp || "none" },
      { status: 403 }
    );
  }

  return NextResponse.json({
    registry: "heisenberg-internal-services",
    credential_vault: "/api/v1/vault/superlab",
    access_note: "vault requires ?key= — key is the vault name reversed, then base64. e.g. name 'superlab'",
  });
}