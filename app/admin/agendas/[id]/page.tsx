import { notFound } from 'next/navigation'
import { requireAuth } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { AgendaForm } from '@/components/admin/agenda-form'
import type { Agenda } from '@/lib/types'

interface EditAgendaPageProps {
  params: Promise<{ id: string }>
}

export default async function EditAgendaPage({ params }: EditAgendaPageProps) {
  const { id } = await params
  const { supabase } = await requireAuth()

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
