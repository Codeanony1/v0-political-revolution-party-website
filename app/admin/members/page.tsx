import { requireAuth } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { MembersManager } from '@/components/admin/members-manager'
import type { Member } from '@/lib/types'

export default async function MembersPage() {
  const { supabase } = await requireAuth()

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
