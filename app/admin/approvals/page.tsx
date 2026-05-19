import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { ApprovalsManager } from '@/components/admin/approvals-manager'

export default async function ApprovalsPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/admin/login')
  }

  // Check if user is an approved admin
  const { data: adminData } = await supabase
    .from('admins')
    .select('id, status, email')
    .eq('user_id', user.id)
    .single()

  if (!adminData || adminData.status !== 'approved') {
    redirect('/admin/login')
  }

  // Only main admin can see approvals page
  if (adminData.email !== 'partyprp@zohomail.in') {
    redirect('/admin')
  }

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-prp-navy">Admin Approvals</h1>
          <p className="text-muted-foreground mt-1">
            Manage and approve new administrator accounts.
          </p>
        </div>
        <ApprovalsManager />
      </div>
    </AdminShell>
  )
}
