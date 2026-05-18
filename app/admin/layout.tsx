import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin Dashboard | PRP',
  description: 'Admin dashboard for Political Revolution Party',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
