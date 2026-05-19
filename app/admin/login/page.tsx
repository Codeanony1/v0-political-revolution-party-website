'use client'

import { useState } from 'react'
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
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const supabase = createClient()
      
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) throw authError

      // Check if user is an admin and their approval status
      const { data: adminData, error: adminError } = await supabase
        .from('admins')
        .select('id, status, email')
        .eq('user_id', authData.user.id)
        .single()

      if (adminError || !adminData) {
        await supabase.auth.signOut()
        toast.error('Access denied', {
          description: 'You are not authorized to access the admin dashboard.',
        })
        setIsLoading(false)
        return
      }

      // Check approval status
      if (adminData.status === 'pending') {
        await supabase.auth.signOut()
        toast.error('Account pending approval', {
          description: 'Your admin account is awaiting approval from the main administrator.',
        })
        setIsLoading(false)
        return
      }

      if (adminData.status === 'rejected') {
        await supabase.auth.signOut()
        toast.error('Account rejected', {
          description: 'Your admin account registration was rejected.',
        })
        setIsLoading(false)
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
  }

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
    </div>
  )
}
