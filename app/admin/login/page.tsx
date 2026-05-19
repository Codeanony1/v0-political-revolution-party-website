'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Loader2, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

export default function AdminLoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isChecking, setIsChecking] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Check if user is already logged in on page load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        
        if (user) {
          // User is already authenticated, check admin status
          const { data: adminData } = await supabase
            .from('admins')
            .select('id, status')
            .eq('user_id', user.id)
            .single()

          if (adminData && adminData.status === 'approved') {
            // Already logged in and approved, redirect to dashboard
            router.push('/admin')
            return
          } else if (adminData && adminData.status === 'pending') {
            // Already logged in but pending, redirect to pending page
            router.push('/admin/pending')
            return
          }
        }
      } catch (error) {
        console.error('[v0] Auth check error:', error)
      } finally {
        setIsChecking(false)
      }
    }

    checkAuth()
  }, [router])

  const handleLogin = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Early validation
    if (!email || !password) {
      toast.error('Missing fields', {
        description: 'Please enter both email and password.',
      })
      return
    }

    setIsLoading(true)

    try {
      const supabase = createClient()
      
      // Parallel check: Fetch auth and admin status simultaneously
      const [authResponse, adminResponse] = await Promise.all([
        supabase.auth.signInWithPassword({
          email,
          password,
        }),
        supabase
          .from('admins')
          .select('id, status, email, user_id')
          .eq('email', email)
          .single()
          .then(result => result)
          .catch(err => ({ data: null, error: err }))
      ])

      const { data: authData, error: authError } = authResponse
      const { data: adminData, error: adminError } = adminResponse

      if (authError) throw authError
      if (adminError || !adminData) {
        if (authData?.user) {
          await supabase.auth.signOut()
        }
        toast.error('Access denied', {
          description: 'You are not authorized to access the admin dashboard.',
        })
        return
      }

      // Check approval status
      if (adminData.status === 'pending') {
        await supabase.auth.signOut()
        toast.error('Account pending approval', {
          description: 'Your admin account is awaiting approval from the main administrator.',
        })
        return
      }

      if (adminData.status === 'rejected') {
        await supabase.auth.signOut()
        toast.error('Account rejected', {
          description: 'Your admin account registration was rejected.',
        })
        return
      }

      toast.success('Welcome back!', {
        description: 'Redirecting to dashboard...',
      })
      
      router.push('/admin')
      router.refresh()
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Please check your credentials.'
      toast.error('Login failed', {
        description: errorMessage,
      })
    } finally {
      setIsLoading(false)
    }
  }, [email, password, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      {isChecking ? (
        <Card className="w-full max-w-md">
          <CardContent className="pt-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-prp-navy" />
            <p className="mt-4 text-muted-foreground">Checking authentication...</p>
          </CardContent>
        </Card>
      ) : (
        <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <img
              src="/prp-logo.jpg"
              alt="PRP Logo"
              className="w-16 h-16 rounded-full object-cover"
            />
          </div>
          <CardTitle className="text-2xl text-prp-navy">Admin Login</CardTitle>
          <CardDescription>
            Sign in to access the PRP admin dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@prp.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-prp-navy hover:bg-prp-navy/90"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 text-center text-sm text-muted-foreground">
          <p>
            Don&apos;t have an admin account?{' '}
            <Link href="/admin/register" className="text-prp-navy hover:underline font-medium">
              Register here
            </Link>
          </p>
        </CardFooter>
      </Card>
      )}
    </div>
  )
}
