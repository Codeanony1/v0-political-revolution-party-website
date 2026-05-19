import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/admin/admin-shell'
import { AdminDashboard } from '@/components/admin/admin-dashboard'

export default async function AdminPage() {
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

  if (!adminData) {
    redirect('/admin/login')
  }

  if (adminData.status === 'pending') {
    redirect('/admin/pending')
  }

  if (adminData.status === 'rejected') {
    redirect('/admin/login')
  }

  // Check if user is the main admin
  const isMainAdmin = adminData.email === 'partyprp@zohomail.in'

  // Fetch dashboard stats
  const [
    { count: agendasCount },
    { count: membersCount },
    { count: pendingSubmissionsCount },
    { count: messagesCount },
    { count: pendingAdminsCount },
  ] = await Promise.all([
    supabase.from('agendas').select('*', { count: 'exact', head: true }),
    supabase.from('members').select('*', { count: 'exact', head: true }),
    supabase.from('submitted_agendas').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
    isMainAdmin
      ? supabase.from('admins').select('*', { count: 'exact', head: true }).eq('status', 'pending')
      : Promise.resolve({ count: 0 }),
  ])

  const stats = {
    agendas: agendasCount || 0,
    members: membersCount || 0,
    pendingSubmissions: pendingSubmissionsCount || 0,
    messages: messagesCount || 0,
    pendingAdmins: pendingAdminsCount || 0,
  }

  return (
    <AdminShell>
      <AdminDashboard stats={stats} isMainAdmin={isMainAdmin} />
    </AdminShell>
  )
}
