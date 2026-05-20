'use client'

import { useState, useCallback } from 'react'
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
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleRegister = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Early validation
    if (!formData.email || !formData.password) {
      toast.error('Missing fields', {
        description: 'Please enter all required fields.',
      })
      return
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error('Invalid email', {
        description: 'Please enter a valid email address.',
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
      console.log('[v0] Starting registration...')
      const supabase = createClient()
      
      // Sign up with Supabase Auth
      console.log('[v0] Calling signUp for:', formData.email)
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`,
        },
      })

      console.log('[v0] SignUp result - user:', authData?.user?.id, 'error:', authError?.message)

      if (authError) throw authError
      if (!authData.user) throw new Error('Registration failed. Please try again.')

      // Check if main admin
      const isMainAdmin = formData.email === 'partyprp@zohomail.in'

      // Insert admin record 
      console.log('[v0] Inserting admin record for user:', authData.user.id)
      const { error: adminError } = await supabase
        .from('admins')
        .insert({
          user_id: authData.user.id,
          email: formData.email,
          status: isMainAdmin ? 'approved' : 'pending',
          approved_at: isMainAdmin ? new Date().toISOString() : null,
          requested_at: new Date().toISOString(),
        })

      console.log('[v0] Admin insert result - error:', adminError?.message)

      if (adminError) {
        // If duplicate, that's okay - user already exists
        if (!adminError.message?.includes('duplicate')) {
          await supabase.auth.signOut()
          throw adminError
        }
      }

      // Show success and redirect
      if (isMainAdmin) {
        toast.success('Main Admin Account Created!', {
          description: 'You can now login with your credentials.',
        })
        router.replace('/auth/login')
      } else {
        toast.success('Registration Submitted for Approval', {
          description: 'Your admin account is pending approval from the main administrator.',
        })
        router.replace('/auth/pending')
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed. Please try again.'
      
      // Handle specific Supabase errors with user-friendly messages
      let displayMessage = errorMessage
      if (errorMessage.toLowerCase().includes('rate limit')) {
        displayMessage = 'Too many attempts. Please wait a few minutes and try again.'
      } else if (errorMessage.toLowerCase().includes('already registered') || errorMessage.toLowerCase().includes('user already registered')) {
        displayMessage = 'This email is already registered. Try logging in instead.'
      } else if (errorMessage.toLowerCase().includes('invalid email')) {
        displayMessage = 'Please enter a valid email address.'
      } else if (errorMessage.toLowerCase().includes('weak password')) {
        displayMessage = 'Password is too weak. Please use a stronger password.'
      }
      
      toast.error('Registration failed', {
        description: displayMessage,
      })
    } finally {
      setIsLoading(false)
    }
  }, [formData, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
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
            <Link href="/auth/login" className="text-prp-navy hover:underline font-medium">
              Sign in here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
