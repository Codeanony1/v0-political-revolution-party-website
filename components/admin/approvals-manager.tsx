'use client'

import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import { Loader2, Check, X, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

interface PendingAdmin {
  id: string
  email: string
  status: 'pending' | 'approved' | 'rejected'
  requested_at: string
  user_id: string
}

export function ApprovalsManager() {
  const [admins, setAdmins] = useState<PendingAdmin[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isApproving, setIsApproving] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    loadPendingAdmins()
  }, [])

  const loadPendingAdmins = async () => {
    try {
      const { data, error } = await supabase
        .from('admins')
        .select('*')
        .order('requested_at', { ascending: false })

      if (error) throw error

      setAdmins(data || [])
    } catch (error) {
      console.error('Error loading admins:', error)
      toast.error('Failed to load admin requests')
    } finally {
      setIsLoading(false)
    }
  }

  const handleApprove = async (adminId: string, email: string) => {
    setIsApproving(adminId)
    try {
      const { error } = await supabase
        .from('admins')
        .update({
          status: 'approved',
          approved_at: new Date().toISOString(),
        })
        .eq('id', adminId)

      if (error) throw error

      toast.success('Admin approved', {
        description: `${email} has been approved as an admin.`,
      })

      loadPendingAdmins()
    } catch (error) {
      toast.error('Failed to approve admin')
      console.error('Error:', error)
    } finally {
      setIsApproving(null)
    }
  }

  const handleReject = async (adminId: string, email: string) => {
    setIsApproving(adminId)
    try {
      const { error } = await supabase
        .from('admins')
        .update({
          status: 'rejected',
          approved_at: new Date().toISOString(),
        })
        .eq('id', adminId)

      if (error) throw error

      toast.success('Admin rejected', {
        description: `${email} has been rejected.`,
      })

      loadPendingAdmins()
    } catch (error) {
      toast.error('Failed to reject admin')
      console.error('Error:', error)
    } finally {
      setIsApproving(null)
    }
  }

  const pendingAdmins = admins.filter((a) => a.status === 'pending')
  const approvedAdmins = admins.filter((a) => a.status === 'approved')
  const rejectedAdmins = admins.filter((a) => a.status === 'rejected')

  const statusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-600">Approved</Badge>
      case 'rejected':
        return <Badge className="bg-red-600">Rejected</Badge>
      case 'pending':
        return <Badge className="bg-amber-600">Pending</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-prp-navy" />
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Pending Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-amber-600" />
            Pending Admin Requests
          </CardTitle>
          <CardDescription>
            Review and approve new admin registrations
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingAdmins.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No pending requests
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead>Requested</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingAdmins.map((admin) => (
                    <TableRow key={admin.id}>
                      <TableCell className="font-medium">{admin.email}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {format(new Date(admin.requested_at), 'PPp')}
                      </TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isApproving === admin.id}
                          onClick={() => handleApprove(admin.id, admin.email)}
                          className="text-green-600 hover:bg-green-50 border-green-200"
                        >
                          {isApproving === admin.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              <Check className="h-4 w-4 mr-1" />
                              Approve
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={isApproving === admin.id}
                          onClick={() => handleReject(admin.id, admin.email)}
                          className="text-red-600 hover:bg-red-50 border-red-200"
                        >
                          {isApproving === admin.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              <X className="h-4 w-4 mr-1" />
                              Reject
                            </>
                          )}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* All Admins Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Approved Admins</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-prp-navy">{approvedAdmins.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active administrators</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">{pendingAdmins.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{rejectedAdmins.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Rejected requests</p>
          </CardContent>
        </Card>
      </div>

      {/* All Admins Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Admins</CardTitle>
          <CardDescription>Complete list of registered administrators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Requested</TableHead>
                  <TableHead>Approved</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {admins.map((admin) => (
                  <TableRow key={admin.id}>
                    <TableCell className="font-medium">{admin.email}</TableCell>
                    <TableCell>{statusBadge(admin.status)}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {format(new Date(admin.requested_at), 'PPp')}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {admin.approved_at
                        ? format(new Date(admin.approved_at), 'PPp')
                        : '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
