import { createClient } from "@/utils/supabase/middleware"
import { type NextRequest, NextResponse } from "next/server"

const BLOCKED_PATH_PREFIXES = ["/.env", "/.git", "/.next/server", "/wp-admin", "/wp-login"]

/**
 * Refreshes Supabase session cookies on page requests and rejects direct probes
 * against sensitive or internal paths without blocking public routes.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const normalizedPath = pathname.toLowerCase()

  if (BLOCKED_PATH_PREFIXES.some((prefix) => normalizedPath.startsWith(prefix))) {
    return new NextResponse("Not Found", { status: 404 })
  }

  try {
    const { supabase, response } = createClient(request)
    await supabase.auth.getUser()
    return response
  } catch (error) {
    console.error("Proxy Supabase session check failed:", error)
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|favicon\\.svg|favicon-96x96\\.png|apple-touch-icon\\.png|web-app-manifest-.*\\.png|site\\.webmanifest|og_image\\.png|praveen_yadav\\.png|robots\\.txt|sitemap\\.xml).*)",
  ],
}
