import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { code } = (await request.json()) as { code?: string };
  const accessCode = process.env.ADMIN_ACCESS_CODE;
  const sessionToken = process.env.ADMIN_SESSION_TOKEN;
  if (!accessCode || !sessionToken) return NextResponse.json({ message: "Akses admin belum dikonfigurasi pada server." }, { status: 503 });
  if (!code || code !== accessCode) return NextResponse.json({ message: "Kode akses admin tidak benar." }, { status: 401 });
  const response = NextResponse.json({ success: true });
  response.cookies.set("validasi24_admin_session", sessionToken, { httpOnly: true, sameSite: "strict", secure: new URL(request.url).protocol === "https:", maxAge: 60 * 60 * 8, path: "/" });
  return response;
}
