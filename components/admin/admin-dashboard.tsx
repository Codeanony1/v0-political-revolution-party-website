'use client'

import Link from 'next/link'
import { FileText, Users, MessageSquare, Mail, ArrowRight, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface AdminDashboardProps {
  stats: {
    agendas: number
    members: number
    pendingSubmissions: number
    messages: number
    pendingAdmins?: number
  }
  isMainAdmin?: boolean
}

export function AdminDashboard({ stats, isMainAdmin }: AdminDashboardProps) {
  const statCards = [
    {
      title: 'Total Agendas',
      value: stats.agendas,
      icon: FileText,
      href: '/admin/agendas',
      color: 'bg-blue-500',
      description: 'Published reform agendas',
    },
    {
      title: 'Total Members',
      value: stats.members,
      icon: Users,
      href: '/admin/members',
      color: 'bg-green-500',
      description: 'Registered party members',
    },
    {
      title: 'Pending Submissions',
      value: stats.pendingSubmissions,
      icon: MessageSquare,
      href: '/admin/submissions',
      color: 'bg-amber-500',
      description: 'Agenda proposals to review',
    },
    {
      title: 'Messages',
      value: stats.messages,
      icon: Mail,
      href: '/admin/messages',
      color: 'bg-purple-500',
      description: 'Contact form submissions',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-prp-navy">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome to the PRP Admin Dashboard. Manage your party&apos;s digital presence.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`w-8 h-8 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-4 h-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-prp-navy">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
              <Link href={stat.href}>
                <Button variant="link" className="p-0 h-auto mt-2 text-prp-red">
                  View all <ArrowRight className="ml-1 w-4 h-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-prp-navy">Quick Actions</CardTitle>
            <CardDescription>Common tasks you can perform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/admin/agendas/new">
              <Button className="w-full justify-start bg-prp-navy hover:bg-prp-navy/90">
                <FileText className="mr-2 w-4 h-4" />
                Add New Agenda
              </Button>
            </Link>
            <Link href="/admin/submissions">
              <Button variant="outline" className="w-full justify-start">
                <MessageSquare className="mr-2 w-4 h-4" />
                Review Pending Submissions ({stats.pendingSubmissions})
              </Button>
            </Link>
            {isMainAdmin && (
              <Link href="/admin/approvals">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 w-4 h-4" />
                  Approve Admins ({stats.pendingAdmins || 0})
                </Button>
              </Link>
            )}
            <Link href="/admin/settings">
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="mr-2 w-4 h-4" />
                Update Member Counter
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-prp-navy">Recent Activity</CardTitle>
            <CardDescription>Latest updates from your website</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span className="text-muted-foreground">
                  {stats.members} members have joined PRP
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 bg-amber-500 rounded-full" />
                <span className="text-muted-foreground">
                  {stats.pendingSubmissions} agenda proposals pending review
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <span className="text-muted-foreground">
                  {stats.agendas} agendas published on website
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 bg-purple-500 rounded-full" />
                <span className="text-muted-foreground">
                  {stats.messages} contact messages received
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
