import { createClient } from "@/utils/supabase/middleware"
import { type NextRequest, NextResponse } from "next/server"

const BLOCKED_PATH_PREFIXES = ["/.env", "/.git", "/.next/server", "/wp-admin", "/wp-login"]
const PROTECTED_PATH_PREFIXES = ["/account"]

/**
 * Refreshes Supabase session cookies, enforces verified authentication on
 * protected client routes (`/account`), and rejects direct probes against
 * sensitive paths without blocking any public routes.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const normalizedPath = pathname.toLowerCase()

  if (BLOCKED_PATH_PREFIXES.some((prefix) => normalizedPath.startsWith(prefix))) {
    return new NextResponse("Not Found", { status: 404 })
  }

  const isProtectedRoute = PROTECTED_PATH_PREFIXES.some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  )
  const isResetPasswordRoute =
    normalizedPath === "/reset-password" || normalizedPath.startsWith("/reset-password/")

  try {
    const { supabase, response } = createClient(request)
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (isResetPasswordRoute && (!user || !user.email_confirmed_at)) {
      const expiredUrl = new URL("/forgot-password", request.url)
      expiredUrl.searchParams.set("error", "expired")
      return NextResponse.redirect(expiredUrl)
    }

    if (isProtectedRoute) {
      if (!user) {
        const loginUrl = new URL("/login", request.url)
        loginUrl.searchParams.set("next", pathname)
        return NextResponse.redirect(loginUrl)
      }

      if (!user.email_confirmed_at) {
        const unverifiedUrl = new URL("/login", request.url)
        unverifiedUrl.searchParams.set("error", "unverified")
        return NextResponse.redirect(unverifiedUrl)
      }
    }

    return response
  } catch (error) {
    console.error("Proxy Supabase session check failed:", error)
    if (isProtectedRoute) {
      return NextResponse.redirect(new URL("/login", request.url))
    }
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|favicon\\.svg|favicon-96x96\\.png|apple-touch-icon\\.png|web-app-manifest-.*\\.png|site\\.webmanifest|og_image\\.png|praveen_yadav\\.png|robots\\.txt|sitemap\\.xml).*)",
  ],
}
