import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  // Check if environment variables are available
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    // Skip Supabase auth if env vars are not available
    return supabaseResponse
  }

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          )
        },
      },
    },
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Protect admin routes
  if (request.nextUrl.pathname.startsWith('/admin') && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin/login'
    return NextResponse.redirect(url)
  }

  // If user is logged in and trying to access admin login, check their approval status
  if (request.nextUrl.pathname === '/admin/login' && user) {
    // Check if user is an admin and their approval status
    const { data: adminData } = await supabase
      .from('admins')
      .select('id, status')
      .eq('user_id', user.id)
      .single()
    
    if (adminData && adminData.status === 'approved') {
      const url = request.nextUrl.clone()
      url.pathname = '/admin'
      return NextResponse.redirect(url)
    }
    // If pending or rejected, allow them to stay on login page or redirect to pending page
    if (adminData && adminData.status === 'pending') {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/pending'
      return NextResponse.redirect(url)
    }
    // If not an admin at all, let them see the login page
  }

  return supabaseResponse
}
