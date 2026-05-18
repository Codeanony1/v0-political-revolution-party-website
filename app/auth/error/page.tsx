import Link from 'next/link'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-8 h-8 text-destructive" />
        </div>
        <h1 className="text-2xl font-bold text-prp-navy mb-2">Authentication Error</h1>
        <p className="text-muted-foreground mb-6">
          Sorry, we could not authenticate you. Please try again.
        </p>
        <div className="flex gap-3 justify-center">
          <Button asChild variant="outline">
            <Link href="/">Go Home</Link>
          </Button>
          <Button asChild className="bg-prp-navy hover:bg-prp-navy/90">
            <Link href="/admin/login">Try Again</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
