// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value || "";

  // Rutas públicas (no necesitan autenticación)
  const publicPaths = ["/login", "/"];

  if (publicPaths.includes(req.nextUrl.pathname)) {
    return NextResponse.next();
  }

  // Si no hay token, redirige al login
  if (!token) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Aplica el middleware solo a estas rutas
export const config = {
  matcher: ["/cursos/:path*", "/perfil/:path*"],
};
