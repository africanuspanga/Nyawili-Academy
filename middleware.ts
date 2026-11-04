import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value)
          })
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  // Check auth status
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname

  // Public paths that don't require authentication
  const publicPaths = [
    '/',
    '/login',
    '/register',
    '/academy',
    '/about',
    '/services',
    '/contact',
    '/privacy',
    '/terms',
    '/blog',
  ]
  const isPublicPath = publicPaths.some(pp => path === pp)
    || path.startsWith('/academy/')
    || path.startsWith('/blog/')

  // If no user and trying to access protected route, redirect to login
  if (!user && !isPublicPath) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // If user exists, check role-based access
  if (user) {
    // Get user roles
    const { data: roles } = await supabase
      .from('user_roles')
      .select('role, is_active')
      .eq('user_id', user.id)
      .eq('is_active', true)

    const userRoles = roles?.map((r) => r.role) || []
    const isAdmin = userRoles.includes('admin')
    const isTeacher = userRoles.includes('teacher')
    const isStudent = userRoles.includes('student')

    // Admin routes - only admins
    if (path.startsWith('/admin') && !isAdmin) {
      const url = request.nextUrl.clone()
      url.pathname = '/learn'
      return NextResponse.redirect(url)
    }

    // Teacher routes - teachers or admins
    if (path.startsWith('/teach') && !isTeacher && !isAdmin) {
      const url = request.nextUrl.clone()
      url.pathname = '/learn'
      return NextResponse.redirect(url)
    }

    // Student/learn routes - any authenticated user
    // (students, teachers, and admins can all access learning content)

    // Redirect authenticated users away from auth pages
    if (path === '/login' || path === '/register') {
      const url = request.nextUrl.clone()
      
      // Redirect based on primary role
      if (isAdmin) {
        url.pathname = '/admin'
      } else if (isTeacher) {
        url.pathname = '/teach'
      } else {
        url.pathname = '/learn'
      }
      
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}

// Only routes that depend on the session. Running this on every request (home,
// blog, bots, link prefetches) called Supabase auth each time and was the bulk
// of the site's function CPU while the public pages are static anyway.
export const config = {
  matcher: [
    '/admin/:path*',
    '/academy-interest/:path*',
    '/analytics/:path*',
    '/enrollments/:path*',
    '/leads/:path*',
    '/users/:path*',
    '/learn/:path*',
    '/courses/:path*',
    '/teach/:path*',
    '/academy/courses/:path*',
    '/login',
    '/register',
    '/api/:path*',
  ],
}
