import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const response = NextResponse.json({ success: true });
  response.cookies.set("validasi24_admin_session", "", { httpOnly: true, sameSite: "strict", secure: new URL(request.url).protocol === "https:", expires: new Date(0), path: "/" });
  return response;
}
