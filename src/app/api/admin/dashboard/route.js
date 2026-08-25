import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

// Admin-only dashboard. Verifies the JWT and checks role === "admin".
// The bug isn't here — it's that the signing secret leaked in Stage 1,
// so an attacker can forge a token with role: "admin".
export async function GET(request) {
  const secret = process.env.JWT_SECRET || "dev-secret-change-me";

  // Read the token from the Authorization header: "Bearer <token>"
  const auth = request.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

  if (!token) {
    return NextResponse.json(
      { error: "Missing token. Send 'Authorization: Bearer <token>'." },
      { status: 401 }
    );
  }

  try {
    // Verify the signature with the secret. If someone forged a token
    // WITHOUT the real secret, this throws and they're rejected.
    const decoded = jwt.verify(token, secret);

    if (decoded.role !== "admin") {
      return NextResponse.json(
        { error: `Access denied. Your role is '${decoded.role}', admin required.` },
        { status: 403 }
      );
    }

    // Admin confirmed — reveal Stage 2 flag + a pointer to Stage 3.
    return NextResponse.json({
      message: `Welcome, admin ${decoded.user}.`,
      flag: process.env.FLAG_2 || "CYS{jwt_flag_not_set}",
      next: "Batch release control at /api/lab/release-batch (admin token required).",
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid or tampered token.", detail: String(err) },
      { status: 401 }
    );
  }
}