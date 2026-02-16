import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const isOnDashboard = req.nextUrl.pathname.startsWith("/dashboard")
    const isOnMenu = req.nextUrl.pathname.startsWith("/menu")
    const isOnConfig = req.nextUrl.pathname.startsWith("/configuracion")

    // Proteger rutas del admin
    if ((isOnDashboard || isOnMenu || isOnConfig) && !isLoggedIn) {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    // Redirigir a dashboard si ya está logueado y va a login
    if (req.nextUrl.pathname === "/login" && isLoggedIn) {
        return NextResponse.redirect(new URL("/dashboard", req.url))
    }

    return NextResponse.next()
})

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|m/).*)"]
}
