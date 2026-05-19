'use client'

import { useState } from 'react'
import { Search, Download, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { format } from 'date-fns'
import type { Member } from '@/lib/types'

interface MembersManagerProps {
  members: Member[]
}

export function MembersManager({ members }: MembersManagerProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredMembers = members.filter(
    (member) =>
      member.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (member.state && member.state.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const exportToCSV = () => {
    const headers = ['Member ID', 'Name', 'Email', 'Phone', 'State', 'Occupation', 'Reason', 'Joined Date']
    const rows = members.map((m) => [
      m.member_id,
      m.full_name,
      m.email,
      m.phone || '',
      m.state || '',
      m.occupation || '',
      m.reason || '',
      format(new Date(m.created_at), 'PPP'),
    ])

    const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `prp-members-${format(new Date(), 'yyyy-MM-dd')}.csv`
    a.click()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-prp-navy">Members</h1>
          <p className="text-muted-foreground mt-1">View all registered party members</p>
        </div>
        <Button onClick={exportToCSV} variant="outline">
          <Download className="mr-2 w-4 h-4" />
          Export CSV
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>All Members</CardTitle>
              <CardDescription>{members.length} total members</CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="hidden md:table-cell">State</TableHead>
                  <TableHead className="hidden lg:table-cell">Occupation</TableHead>
                  <TableHead>Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <span className="font-mono text-sm text-prp-navy font-medium">
                        {member.member_id}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{member.full_name}</p>
                        <p className="text-sm text-muted-foreground md:hidden">{member.state}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center gap-1 text-prp-navy hover:underline"
                      >
                        <Mail className="w-3 h-3" />
                        <span className="truncate max-w-[150px]">{member.email}</span>
                      </a>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{member.state || '-'}</TableCell>
                    <TableCell className="hidden lg:table-cell">{member.occupation || '-'}</TableCell>
                    <TableCell>{format(new Date(member.created_at), 'PP')}</TableCell>
                  </TableRow>
                ))}
                {filteredMembers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No members found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
