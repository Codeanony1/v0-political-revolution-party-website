import { requireAuth } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { SubmissionsManager } from '@/components/admin/submissions-manager'
import type { SubmittedAgenda } from '@/lib/types'

export default async function SubmissionsPage() {
  const { supabase } = await requireAuth()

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
