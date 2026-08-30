import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key") || "";

  const labIp = request.headers.get("x-lab-client") || "";
  if (!labIp.startsWith("10.10.")) {
    return NextResponse.json({ error: "Access denied: lab network only." }, { status: 403 });
  }

  const expected = Buffer.from("superlab".split("").reverse().join("")).toString("base64");
  if (key !== expected) {
    return NextResponse.json({ error: "Invalid vault key." }, { status: 403 });
  }

  const flag = process.env.FLAG || "CYS{ssrf_flag_not_set}";
  const b64 = Buffer.from(flag).toString("base64");
  const mid = Math.ceil(b64.length / 2);
  const a = b64.slice(0, mid).split("").reverse().join("");
  const b = b64.slice(mid).split("").reverse().join("");

  return NextResponse.json({
    note: "each half is reversed; un-reverse both, concatenate, base64-decode",
    material_a: a,
    material_b: b,
  });
}