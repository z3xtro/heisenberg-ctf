import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

// "Log in" as a normal user. Returns a signed JWT with role: "user".
// The token is signed with the server's secret — the same secret that
// leaked via the SSRF vault in Stage 1.
export async function GET() {
  const secret = process.env.JWT_SECRET || "dev-secret-change-me";

  const token = jwt.sign(
    { user: "jesse", role: "user" },   // the payload — note role is "user"
    secret,
    { algorithm: "HS256", expiresIn: "1h" }
  );

  return NextResponse.json({
    message: "Logged in as jesse (role: user).",
    token: token,
    note: "Use this token as a Bearer token to access protected endpoints.",
  });
}