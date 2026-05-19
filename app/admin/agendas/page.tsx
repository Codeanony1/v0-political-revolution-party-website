import { requireAuth } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { AgendasManager } from '@/components/admin/agendas-manager'
import type { Agenda } from '@/lib/types'

export default async function AgendasPage() {
  const { supabase } = await requireAuth()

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
