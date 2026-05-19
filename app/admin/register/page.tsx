'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Loader2, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

export default function AdminRegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isChecking, setIsChecking] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  })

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

  const handleRegister = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Early validation
    if (!formData.email || !formData.password) {
      toast.error('Missing fields', {
        description: 'Please enter all required fields.',
      })
      return
    }
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match', {
        description: 'Please make sure your passwords match.',
      })
      return
    }

    if (formData.password.length < 6) {
      toast.error('Password too short', {
        description: 'Password must be at least 6 characters long.',
      })
      return
    }

    setIsLoading(true)

    try {
      const supabase = createClient()
      
      // Sign up with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (authError) {
        throw authError
      }

      if (!authData.user) {
        throw new Error('Registration failed. Please try again.')
      }

      // Add to admins table with approval status (no delay needed)
      const isMainAdmin = formData.email === 'partyprp@zohomail.in'
      const { error: adminError } = await supabase
        .from('admins')
        .insert([{
          user_id: authData.user.id,
          email: formData.email,
          status: isMainAdmin ? 'approved' : 'pending',
          approved_at: isMainAdmin ? new Date().toISOString() : null,
          requested_at: new Date().toISOString(),
        }])

      if (adminError) {
        // If admin insert fails, clean up by signing out
        await supabase.auth.signOut()
        throw adminError
      }

      if (isMainAdmin) {
        toast.success('Main Admin Account Created!', {
          description: 'Please check your email to verify your account, then login to the dashboard.',
        })
        // Use a timeout to ensure the toast is visible before redirect
        setTimeout(() => router.push('/admin/login'), 500)
      } else {
        toast.success('Registration Submitted for Approval', {
          description: 'Your admin account is pending approval from the main administrator.',
        })
        setTimeout(() => router.push('/admin/pending'), 500)
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed. Please try again.'
      toast.error('Registration failed', {
        description: errorMessage,
      })
    } finally {
      setIsLoading(false)
    }
  }, [formData, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      {isChecking ? (
        <Card className="w-full max-w-md">
          <CardContent className="pt-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-prp-red" />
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
          <CardTitle className="text-2xl text-prp-navy">Admin Registration</CardTitle>
          <CardDescription>
            Create an admin account. New admins require approval from the main administrator.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@prp.in"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength={6}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-prp-red hover:bg-prp-red/90 text-white"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-4 w-4" />
                  Create Admin Account
                </>
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 text-center text-sm text-muted-foreground">
          <p>
            Already have an admin account?{' '}
            <Link href="/admin/login" className="text-prp-navy hover:underline font-medium">
              Sign in here
            </Link>
          </p>
        </CardFooter>
      </Card>
      )}
    </div>
  )
}
