import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  if (body.action === "login") {
    if (body.email === "admin@gmail.com" && body.password === "admin123") {
      const response = NextResponse.json({ success: true });
      response.cookies.set("admin_token", "secure_admin_session", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24, // 1 day
      });
      return response;
    }
    return NextResponse.json(
      { success: false, message: "Invalid credentials" },
      { status: 401 },
    );
  }

  if (body.action === "logout") {
    const response = NextResponse.json({ success: true });
    response.cookies.delete("admin_token");
    return response;
  }

  return NextResponse.json({ success: false }, { status: 400 });
}
