import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { AgendaForm } from '@/components/admin/agenda-form'
import type { Agenda } from '@/lib/types'

interface EditAgendaPageProps {
  params: Promise<{ id: string }>
}

export default async function EditAgendaPage({ params }: EditAgendaPageProps) {
  const { id } = await params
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

  const { data: agenda } = await supabase
    .from('agendas')
    .select('*')
    .eq('id', id)
    .single()

  if (!agenda) {
    notFound()
  }

  return (
    <AdminShell>
      <AgendaForm agenda={agenda as Agenda} />
    </AdminShell>
  )
}
