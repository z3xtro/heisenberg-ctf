import { NextResponse } from "next/server";

// Internal service registry. Only reachable from loopback.
// Reveals WHERE the credential vault lives (but not the secret itself).
export async function GET(request) {
  const host = request.headers.get("host") || "";
  const isLoopback =
    host.startsWith("127.") ||
    host.startsWith("2130706433") ||
    host.includes("0x7f");

  if (!isLoopback) {
    return NextResponse.json({ error: "internal registry — loopback only" }, { status: 403 });
  }

  return NextResponse.json({
    registry: "heisenberg-internal-services",
    services: {
      "batch-records": "/api/import",
      "credential-vault": "/api/v1/vault/superlab",
    },
    hint: "vault returns encoded material — decode both halves.",
  });
}