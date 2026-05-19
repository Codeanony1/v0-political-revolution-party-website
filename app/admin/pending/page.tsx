'use client'

import Link from 'next/link'
import { Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function AdminPendingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
              <Clock className="w-8 h-8 text-amber-600" />
            </div>
          </div>
          <CardTitle className="text-2xl text-prp-navy">Pending Approval</CardTitle>
          <CardDescription>
            Your admin account is awaiting approval
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">
            <p className="text-amber-900 font-medium mb-2">What happens next?</p>
            <ul className="text-amber-800 space-y-1 text-xs">
              <li>• Your registration request has been submitted</li>
              <li>• The main administrator will review your account</li>
              <li>• You&apos;ll receive an email once approved or rejected</li>
              <li>• Check back here after approval to login</li>
            </ul>
          </div>
          
          <Button
            asChild
            variant="outline"
            className="w-full border-prp-navy text-prp-navy hover:bg-prp-navy hover:text-prp-white"
          >
            <Link href="/admin/login">Back to Login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
