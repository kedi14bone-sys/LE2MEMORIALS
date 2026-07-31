import { NextRequest, NextResponse } from "next/server";
import { authService, AUTH_COOKIE_NAME } from "@/lib/auth/authService";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password, role = "customer" } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required." },
        { status: 400 }
      );
    }

    const result = await authService.login({ email, password }, role);

    if (!result.success || !result.user) {
      return NextResponse.json(
        { success: false, error: result.error || "Invalid email or password" },
        { status: 401 }
      );
    }

    // Create response with session cookie
    const sessionData = JSON.stringify(result.user);
    const response = NextResponse.json({
      success: true,
      user: result.user,
      message: result.message,
    });

    response.cookies.set(AUTH_COOKIE_NAME, sessionData, {
      httpOnly: false, // Accessible by client context for seamless state sync
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error) {
    console.error("Auth login API error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected authentication error occurred." },
      { status: 500 }
    );
  }
}
