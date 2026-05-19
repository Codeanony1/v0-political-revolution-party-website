import { requireAuth } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { MessagesManager } from '@/components/admin/messages-manager'
import type { ContactMessage } from '@/lib/types'

export default async function MessagesPage() {
  const { supabase } = await requireAuth()

  const { data: messages } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <AdminShell>
      <MessagesManager messages={(messages as ContactMessage[]) || []} />
    </AdminShell>
  )
}
