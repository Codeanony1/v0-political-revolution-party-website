import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { MembersManager } from '@/components/admin/members-manager'
import type { Member } from '@/lib/types'

export default async function MembersPage() {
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

  const { data: members } = await supabase
    .from('members')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <AdminShell>
      <MembersManager members={(members as Member[]) || []} />
    </AdminShell>
  )
}
