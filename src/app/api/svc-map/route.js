import { NextResponse } from "next/server";

const INTERNAL_TOKEN = process.env.INTERNAL_TOKEN || "batch-records-internal";

// Internal registry. Trusts only requests carrying the internal token,
// which only /api/import adds. A direct browser request has no token → 403.
export async function GET(request) {
  if (request.headers.get("x-internal-token") !== INTERNAL_TOKEN) {
    return NextResponse.json(
      { error: "internal registry — access via internal services only" },
      { status: 403 }
    );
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