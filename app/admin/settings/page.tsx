import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { SettingsManager } from '@/components/admin/settings-manager'

export default async function SettingsPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/admin/login')
  }

  const { data: adminData } = await supabase
    .from('admins')
    .select('id')
    .eq('user_id', user.id)
    .single()

  if (!adminData) {
    redirect('/admin/login')
  }

  const { data: memberCountSetting } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'member_count')
    .single()

  const { count: actualMemberCount } = await supabase
    .from('members')
    .select('*', { count: 'exact', head: true })

  return (
    <AdminShell>
      <SettingsManager 
        displayedCount={parseInt(memberCountSetting?.value || '1247', 10)}
        actualCount={actualMemberCount || 0}
      />
    </AdminShell>
  )
}
