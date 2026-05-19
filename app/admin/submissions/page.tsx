import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { SubmissionsManager } from '@/components/admin/submissions-manager'
import type { SubmittedAgenda } from '@/lib/types'

export default async function SubmissionsPage() {
  const supabase = await createClient()
  
  if (!supabase) {
    redirect('/admin/login')
  }
  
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

  // Fetch submissions
  const { data: submissions } = await supabase
    .from('submitted_agendas')
    .select('*')
    .order('created_at', { ascending: false })

  // Get current agenda count
  const { count: agendaCount } = await supabase
    .from('agendas')
    .select('*', { count: 'exact', head: true })

  return (
    <AdminShell>
      <SubmissionsManager 
        submissions={(submissions as SubmittedAgenda[]) || []} 
        currentAgendaCount={agendaCount || 31}
      />
    </AdminShell>
  )
}
