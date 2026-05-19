import { requireAuth } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { AgendaForm } from '@/components/admin/agenda-form'

export default async function NewAgendaPage() {
  const { supabase } = await requireAuth()

  // Get the next display order
  const { data: lastAgenda } = await supabase
    .from('agendas')
    .select('display_order')
    .order('display_order', { ascending: false })
    .limit(1)
    .single()

  const nextOrder = (lastAgenda?.display_order || 0) + 1

  return (
    <AdminShell>
      <AgendaForm nextOrder={nextOrder} />
    </AdminShell>
  )
}
