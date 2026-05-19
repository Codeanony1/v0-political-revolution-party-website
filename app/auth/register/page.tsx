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
      // Call the API endpoint to create admin
      const response = await fetch('/api/admin/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed')
      }

      console.log('[v0] Admin created successfully:', data)

      // Show success and redirect
      if (data.isMainAdmin) {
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
      
      // Handle specific errors
      let displayMessage = errorMessage
      if (errorMessage.toLowerCase().includes('rate limit')) {
        displayMessage = 'Too many registration attempts. Please wait a few minutes and try again.'
      } else if (errorMessage.toLowerCase().includes('already')) {
        displayMessage = 'This email is already registered.'
      } else if (errorMessage.toLowerCase().includes('invalid')) {
        displayMessage = 'Please check your email format.'
      } else if (errorMessage.toLowerCase().includes('password')) {
        displayMessage = 'Password must be at least 6 characters.'
      }
      
      console.log('[v0] Registration error:', errorMessage)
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
