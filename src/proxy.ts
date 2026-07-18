import { type NextRequest } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'

export async function proxy(request: NextRequest) {
  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - sw.js, workbox-*, serwist-* (service worker files)
     * - manifest.webmanifest (PWA manifest)
     * - ~offline (PWA offline fallback)
     * - public assets (images, fonts, icons)
     */
    '/((?!_next/static|_next/image|favicon.ico|sw\\.js|workbox-.*|serwist-.*|manifest\\.webmanifest|~offline|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot)$).*)',
  ],
}
