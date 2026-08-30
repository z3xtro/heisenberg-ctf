import { NextResponse } from "next/server";

const INTERNAL_TOKEN = process.env.INTERNAL_TOKEN || "batch-records-internal";

// Credential vault. Same internal-token gate. Returns flag as split base64.
export async function GET(request) {
  if (request.headers.get("x-internal-token") !== INTERNAL_TOKEN) {
    return NextResponse.json(
      { error: "vault — access via internal services only" },
      { status: 403 }
    );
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