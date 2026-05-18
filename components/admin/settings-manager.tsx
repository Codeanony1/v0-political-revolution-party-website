'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Save, Users, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

interface SettingsManagerProps {
  displayedCount: number
  actualCount: number
}

export function SettingsManager({ displayedCount, actualCount }: SettingsManagerProps) {
  const router = useRouter()
  const [memberCount, setMemberCount] = useState(displayedCount.toString())
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('site_settings')
        .update({ value: memberCount, updated_at: new Date().toISOString() })
        .eq('key', 'member_count')

      if (error) throw error

      toast.success('Member count updated')
      router.refresh()
    } catch {
      toast.error('Failed to update member count')
    } finally {
      setIsSaving(false)
    }
  }

  const syncWithActual = async () => {
    setMemberCount(actualCount.toString())
    setIsSaving(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('site_settings')
        .update({ value: actualCount.toString(), updated_at: new Date().toISOString() })
        .eq('key', 'member_count')

      if (error) throw error

      toast.success('Member count synced with actual registrations')
      router.refresh()
    } catch {
      toast.error('Failed to sync member count')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-prp-navy">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage site settings and configurations</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Member Counter
            </CardTitle>
            <CardDescription>
              This number is displayed on the homepage hero section
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
              <div>
                <p className="text-sm text-muted-foreground">Displayed Count</p>
                <p className="text-2xl font-bold text-prp-navy">{displayedCount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Actual Registrations</p>
                <p className="text-2xl font-bold text-green-600">{actualCount.toLocaleString()}</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="memberCount">Set Member Count</Label>
              <Input
                id="memberCount"
                type="number"
                min={0}
                value={memberCount}
                onChange={(e) => setMemberCount(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                You can manually adjust this number if you have members who joined through other channels.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 bg-prp-navy hover:bg-prp-navy/90"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save
              </Button>
              <Button
                onClick={syncWithActual}
                variant="outline"
                disabled={isSaving}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Sync with Actual
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Site Information</CardTitle>
            <CardDescription>General information about the site</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-muted-foreground">Party Name</span>
                <span className="font-medium">Political Revolution Party</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-muted-foreground">Tagline</span>
                <span className="font-medium">People Before Power</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-muted-foreground">Email</span>
                <span className="font-medium">partyprp@zohomail.in</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-muted-foreground">Instagram</span>
                <span className="font-medium">@prp_party</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              To change these values, please update the website code directly.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
