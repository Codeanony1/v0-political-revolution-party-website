import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { SubmissionsManager } from '@/components/admin/submissions-manager'
import type { SubmittedAgenda } from '@/lib/types'

export default async function SubmissionsPage() {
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

  const { data: submissions } = await supabase
    .from('submitted_agendas')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <AdminShell>
      <SubmissionsManager submissions={(submissions as SubmittedAgenda[]) || []} />
    </AdminShell>
  )
}
