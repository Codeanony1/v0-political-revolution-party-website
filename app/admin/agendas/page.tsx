import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { AgendasManager } from '@/components/admin/agendas-manager'
import type { Agenda } from '@/lib/types'

export default async function AgendasPage() {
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

  const { data: agendas } = await supabase
    .from('agendas')
    .select('*')
    .order('display_order', { ascending: true })

  return (
    <AdminShell>
      <AgendasManager agendas={(agendas as Agenda[]) || []} />
    </AdminShell>
  )
}
