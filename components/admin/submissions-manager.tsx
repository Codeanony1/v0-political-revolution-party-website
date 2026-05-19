'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Check, X, Eye, Clock, Edit, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { format } from 'date-fns'
import type { SubmittedAgenda } from '@/lib/types'

const ICON_OPTIONS = [
  'Vote', 'Monitor', 'Scale', 'Tv', 'CheckSquare', 'UserCheck', 'AlertTriangle',
  'Users', 'Award', 'Trash2', 'Car', 'Factory', 'ShieldAlert', 'Baby',
  'Smartphone', 'Building', 'MapPin', 'Shield', 'GraduationCap', 'Rocket',
  'Satellite', 'Ban', 'Heart', 'Stethoscope', 'Gavel', 'BookOpen', 'Video',
  'BookOpenCheck', 'Cigarette', 'FileText', 'Mic'
]

interface SubmissionsManagerProps {
  submissions: SubmittedAgenda[]
  currentAgendaCount: number
}

interface EditFormData {
  agenda_title: string
  detailed_description: string
  short_description: string
  full_explanation: string
  benefits: string
  challenges: string
  implementation_steps: string
  icon: string
}

export function SubmissionsManager({ submissions: initialSubmissions, currentAgendaCount }: SubmissionsManagerProps) {
  const router = useRouter()
  const [submissions, setSubmissions] = useState(initialSubmissions)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSubmission, setSelectedSubmission] = useState<SubmittedAgenda | null>(null)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [isEditing, setIsEditing] = useState(false)
  const [isApproving, setIsApproving] = useState(false)
  const [editFormData, setEditFormData] = useState<EditFormData>({
    agenda_title: '',
    detailed_description: '',
    short_description: '',
    full_explanation: '',
    benefits: '',
    challenges: '',
    implementation_steps: '',
    icon: 'FileText',
  })

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSearch =
      sub.agenda_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === 'all' || sub.status === filter
    return matchesSearch && matchesFilter
  })

  const openEditModal = (submission: SubmittedAgenda) => {
    setSelectedSubmission(submission)
    setEditFormData({
      agenda_title: submission.agenda_title,
      detailed_description: submission.detailed_description,
      short_description: submission.detailed_description.slice(0, 150) + (submission.detailed_description.length > 150 ? '...' : ''),
      full_explanation: submission.detailed_description,
      benefits: '',
      challenges: '',
      implementation_steps: '',
      icon: 'FileText',
    })
    setIsEditing(true)
  }

  const approveAndCreateAgenda = async () => {
    if (!selectedSubmission) return
    
    setIsApproving(true)
    const supabase = createClient()
    
    try {
      // Get the current max display_order
      const { data: maxOrderData } = await supabase
        .from('agendas')
        .select('display_order')
        .order('display_order', { ascending: false })
        .limit(1)
        .single()
      
      const nextDisplayOrder = (maxOrderData?.display_order || currentAgendaCount) + 1
      
      // Create the new agenda item
      const { error: agendaError } = await supabase
        .from('agendas')
        .insert([{
          title: editFormData.agenda_title,
          short_description: editFormData.short_description,
          full_explanation: editFormData.full_explanation,
          benefits: editFormData.benefits || null,
          challenges: editFormData.challenges || null,
          implementation_steps: editFormData.implementation_steps || null,
          icon: editFormData.icon,
          display_order: nextDisplayOrder,
          is_published: true,
        }])
      
      if (agendaError) {
        throw agendaError
      }
      
      // Update the submission status to approved
      const { error: updateError } = await supabase
        .from('submitted_agendas')
        .update({ 
          status: 'approved', 
          reviewed_at: new Date().toISOString() 
        })
        .eq('id', selectedSubmission.id)
      
      if (updateError) {
        throw updateError
      }
      
      // Update local state
      setSubmissions(submissions.map((s) => 
        s.id === selectedSubmission.id 
          ? { ...s, status: 'approved' as const, reviewed_at: new Date().toISOString() } 
          : s
      ))
      
      setSelectedSubmission(null)
      setIsEditing(false)
      toast.success(`Agenda #${nextDisplayOrder} created!`, {
        description: `"${editFormData.agenda_title}" is now live on the website.`,
      })
      router.refresh()
    } catch (error) {
      console.error('Error approving submission:', error)
      toast.error('Failed to approve submission')
    } finally {
      setIsApproving(false)
    }
  }

  const rejectSubmission = async (id: string) => {
    const supabase = createClient()
    const { error } = await supabase
      .from('submitted_agendas')
      .update({ status: 'rejected', reviewed_at: new Date().toISOString() })
      .eq('id', id)

    if (error) {
      toast.error('Failed to reject submission')
      return
    }

    setSubmissions(submissions.map((s) => (s.id === id ? { ...s, status: 'rejected' as const, reviewed_at: new Date().toISOString() } : s)))
    setSelectedSubmission(null)
    setIsEditing(false)
    toast.success('Submission rejected')
    router.refresh()
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>
      case 'approved':
        return <Badge className="bg-green-500"><Check className="w-3 h-3 mr-1" /> Approved</Badge>
      case 'rejected':
        return <Badge variant="destructive"><X className="w-3 h-3 mr-1" /> Rejected</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const pendingCount = submissions.filter((s) => s.status === 'pending').length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-prp-navy">Submissions</h1>
        <p className="text-muted-foreground mt-1">
          Review user-submitted agenda proposals. Approved submissions become new agenda items (#{currentAgendaCount + 1} and beyond).
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Agenda Submissions</CardTitle>
              <CardDescription>
                {pendingCount} pending review, {submissions.length} total
              </CardDescription>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search submissions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
            <TabsList className="mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending ({pendingCount})</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
            </TabsList>

            <TabsContent value={filter}>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Submitted By</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubmissions.map((submission) => (
                      <TableRow key={submission.id}>
                        <TableCell>
                          <p className="font-medium line-clamp-1 max-w-[200px]">
                            {submission.agenda_title}
                          </p>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{submission.name}</p>
                            <p className="text-sm text-muted-foreground">{submission.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(submission.status)}</TableCell>
                        <TableCell>{format(new Date(submission.created_at), 'PP')}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedSubmission(submission)
                                setIsEditing(false)
                              }}
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                            {submission.status === 'pending' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => openEditModal(submission)}
                              >
                                <Edit className="w-4 h-4 mr-1" />
                                Edit & Approve
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredSubmissions.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                          No submissions found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* View Submission Modal */}
      <Dialog open={!!selectedSubmission && !isEditing} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>{selectedSubmission?.agenda_title}</DialogTitle>
            <DialogDescription>
              Submitted by {selectedSubmission?.name} ({selectedSubmission?.email})
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[50vh]">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Detailed Description</h4>
                <p className="text-muted-foreground whitespace-pre-line">
                  {selectedSubmission?.detailed_description}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Status: {getStatusBadge(selectedSubmission?.status || 'pending')}</span>
                <span>|</span>
                <span>Submitted: {selectedSubmission && format(new Date(selectedSubmission.created_at), 'PPpp')}</span>
              </div>
            </div>
          </ScrollArea>
          {selectedSubmission?.status === 'pending' && (
            <div className="flex gap-3 mt-4">
              <Button
                onClick={() => openEditModal(selectedSubmission)}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit & Approve as Agenda #{currentAgendaCount + 1}
              </Button>
              <Button
                onClick={() => rejectSubmission(selectedSubmission.id)}
                variant="destructive"
                className="flex-1"
              >
                <X className="w-4 h-4 mr-2" />
                Reject
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit & Approve Modal */}
      <Dialog open={isEditing} onOpenChange={(open) => {
        if (!open) {
          setIsEditing(false)
          setSelectedSubmission(null)
        }
      }}>
        <DialogContent className="max-w-3xl max-h-[95vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-green-600" />
              Create Agenda #{currentAgendaCount + 1}
            </DialogTitle>
            <DialogDescription>
              Edit and approve this submission to add it as a new agenda item on the website.
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-6 pb-4">
              {/* Basic Info */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-title">Agenda Title</Label>
                  <Input
                    id="edit-title"
                    value={editFormData.agenda_title}
                    onChange={(e) => setEditFormData({ ...editFormData, agenda_title: e.target.value })}
                    placeholder="Enter agenda title"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit-icon">Icon</Label>
                  <Select
                    value={editFormData.icon}
                    onValueChange={(value) => setEditFormData({ ...editFormData, icon: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select an icon" />
                    </SelectTrigger>
                    <SelectContent>
                      {ICON_OPTIONS.map((icon) => (
                        <SelectItem key={icon} value={icon}>
                          {icon}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="edit-short">Short Description (for card)</Label>
                  <Textarea
                    id="edit-short"
                    value={editFormData.short_description}
                    onChange={(e) => setEditFormData({ ...editFormData, short_description: e.target.value })}
                    placeholder="Brief description shown on the agenda card (2-3 sentences)"
                    rows={2}
                  />
                </div>
              </div>
              
              {/* Full Explanation */}
              <div className="space-y-2">
                <Label htmlFor="edit-full">Full Explanation</Label>
                <Textarea
                  id="edit-full"
                  value={editFormData.full_explanation}
                  onChange={(e) => setEditFormData({ ...editFormData, full_explanation: e.target.value })}
                  placeholder="Complete explanation of the agenda item"
                  rows={4}
                />
              </div>
              
              {/* Benefits */}
              <div className="space-y-2">
                <Label htmlFor="edit-benefits">Benefits (one per line)</Label>
                <Textarea
                  id="edit-benefits"
                  value={editFormData.benefits}
                  onChange={(e) => setEditFormData({ ...editFormData, benefits: e.target.value })}
                  placeholder="List the benefits of this agenda item, one per line"
                  rows={3}
                />
              </div>
              
              {/* Challenges */}
              <div className="space-y-2">
                <Label htmlFor="edit-challenges">Challenges (one per line)</Label>
                <Textarea
                  id="edit-challenges"
                  value={editFormData.challenges}
                  onChange={(e) => setEditFormData({ ...editFormData, challenges: e.target.value })}
                  placeholder="List the challenges or obstacles, one per line"
                  rows={3}
                />
              </div>
              
              {/* Implementation Steps */}
              <div className="space-y-2">
                <Label htmlFor="edit-steps">Implementation Steps (one per line)</Label>
                <Textarea
                  id="edit-steps"
                  value={editFormData.implementation_steps}
                  onChange={(e) => setEditFormData({ ...editFormData, implementation_steps: e.target.value })}
                  placeholder="List the implementation steps, one per line"
                  rows={3}
                />
              </div>
              
              {/* Original Submission Info */}
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <h4 className="font-semibold text-sm">Original Submission</h4>
                <p className="text-sm text-muted-foreground">
                  Submitted by: {selectedSubmission?.name} ({selectedSubmission?.email})
                </p>
                <p className="text-sm text-muted-foreground whitespace-pre-line">
                  {selectedSubmission?.detailed_description}
                </p>
              </div>
            </div>
          </ScrollArea>
          
          <div className="flex gap-3 pt-4 border-t">
            <Button
              onClick={approveAndCreateAgenda}
              disabled={isApproving || !editFormData.agenda_title || !editFormData.short_description}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              {isApproving ? (
                <>Creating...</>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Approve & Create Agenda #{currentAgendaCount + 1}
                </>
              )}
            </Button>
            <Button
              onClick={() => selectedSubmission && rejectSubmission(selectedSubmission.id)}
              variant="destructive"
            >
              <X className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setIsEditing(false)
                setSelectedSubmission(null)
              }}
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
