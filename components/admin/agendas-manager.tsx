'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Plus, Edit, Trash2, Eye, EyeOff, MoreHorizontal, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { DynamicIcon } from '@/components/dynamic-icon'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import type { Agenda } from '@/lib/types'

interface AgendasManagerProps {
  agendas: Agenda[]
}

export function AgendasManager({ agendas: initialAgendas }: AgendasManagerProps) {
  const router = useRouter()
  const [agendas, setAgendas] = useState(initialAgendas)
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filteredAgendas = agendas.filter(
    (agenda) =>
      agenda.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agenda.short_description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const togglePublish = async (id: string, currentStatus: boolean) => {
    const supabase = createClient()
    const { error } = await supabase
      .from('agendas')
      .update({ is_published: !currentStatus, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (error) {
      toast.error('Failed to update agenda')
      return
    }

    setAgendas(agendas.map((a) => (a.id === id ? { ...a, is_published: !currentStatus } : a)))
    toast.success(currentStatus ? 'Agenda unpublished' : 'Agenda published')
    router.refresh()
  }

  const deleteAgenda = async () => {
    if (!deleteId) return

    const supabase = createClient()
    const { error } = await supabase.from('agendas').delete().eq('id', deleteId)

    if (error) {
      toast.error('Failed to delete agenda')
      return
    }

    setAgendas(agendas.filter((a) => a.id !== deleteId))
    setDeleteId(null)
    toast.success('Agenda deleted')
    router.refresh()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-prp-navy">Agendas</h1>
          <p className="text-muted-foreground mt-1">Manage your party&apos;s reform agendas</p>
        </div>
        <Link href="/admin/agendas/new">
          <Button className="bg-prp-navy hover:bg-prp-navy/90">
            <Plus className="mr-2 w-4 h-4" />
            Add Agenda
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>All Agendas</CardTitle>
              <CardDescription>{agendas.length} total agendas</CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search agendas..."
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
                  <TableHead className="w-12">#</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead className="hidden md:table-cell">Icon</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAgendas.map((agenda) => (
                  <TableRow key={agenda.id}>
                    <TableCell className="font-medium">{agenda.display_order}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-prp-navy">{agenda.title}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1 max-w-xs">
                          {agenda.short_description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="w-8 h-8 bg-prp-navy/10 rounded flex items-center justify-center">
                        <DynamicIcon name={agenda.icon_name} className="w-4 h-4 text-prp-navy" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={agenda.is_published ? 'default' : 'secondary'}>
                        {agenda.is_published ? 'Published' : 'Draft'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/agendas/${agenda.id}`}>
                              <Edit className="mr-2 w-4 h-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => togglePublish(agenda.id, agenda.is_published)}>
                            {agenda.is_published ? (
                              <>
                                <EyeOff className="mr-2 w-4 h-4" />
                                Unpublish
                              </>
                            ) : (
                              <>
                                <Eye className="mr-2 w-4 h-4" />
                                Publish
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => setDeleteId(agenda.id)}
                          >
                            <Trash2 className="mr-2 w-4 h-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredAgendas.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No agendas found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Agenda</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this agenda? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={deleteAgenda} className="bg-destructive hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
