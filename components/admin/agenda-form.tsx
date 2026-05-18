'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Loader2, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DynamicIcon } from '@/components/dynamic-icon'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import type { Agenda } from '@/lib/types'

const iconOptions = [
  'Landmark', 'Cpu', 'Scale', 'Newspaper', 'Vote', 'Award', 'ShieldAlert', 'Users',
  'GraduationCap', 'Leaf', 'Camera', 'Factory', 'Ban', 'Baby', 'Globe', 'Building2',
  'Plane', 'Shield', 'BookOpen', 'Rocket', 'Satellite', 'Heart', 'Briefcase', 'Video',
  'BookMarked', 'CircleOff', 'ScrollText', 'Mic', 'FileText'
]

interface AgendaFormProps {
  agenda?: Agenda
  nextOrder?: number
}

export function AgendaForm({ agenda, nextOrder = 1 }: AgendaFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: agenda?.title || '',
    short_description: agenda?.short_description || '',
    full_explanation: agenda?.full_explanation || '',
    benefits: agenda?.benefits || '',
    challenges: agenda?.challenges || '',
    implementation_steps: agenda?.implementation_steps || '',
    icon_name: agenda?.icon_name || 'FileText',
    display_order: agenda?.display_order || nextOrder,
    is_published: agenda?.is_published ?? true,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const supabase = createClient()

      if (agenda) {
        // Update existing agenda
        const { error } = await supabase
          .from('agendas')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', agenda.id)

        if (error) throw error
        toast.success('Agenda updated successfully')
      } else {
        // Create new agenda
        const { error } = await supabase
          .from('agendas')
          .insert([formData])

        if (error) throw error
        toast.success('Agenda created successfully')
      }

      router.push('/admin/agendas')
      router.refresh()
    } catch {
      toast.error('Failed to save agenda')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/agendas">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-prp-navy">
            {agenda ? 'Edit Agenda' : 'New Agenda'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {agenda ? 'Update the agenda details below' : 'Fill in the details for the new agenda'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Title and short description for the agenda card</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Political Reforms"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="short_description">Short Description *</Label>
                  <Textarea
                    id="short_description"
                    placeholder="Brief description shown on the agenda card..."
                    value={formData.short_description}
                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                    required
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Detailed Content</CardTitle>
                <CardDescription>Full explanation shown in the agenda modal</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="full_explanation">Full Explanation</Label>
                  <Textarea
                    id="full_explanation"
                    placeholder="Detailed explanation of the agenda..."
                    value={formData.full_explanation}
                    onChange={(e) => setFormData({ ...formData, full_explanation: e.target.value })}
                    rows={5}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="benefits">Benefits</Label>
                  <Textarea
                    id="benefits"
                    placeholder="List the benefits of this reform..."
                    value={formData.benefits}
                    onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="challenges">Expected Challenges</Label>
                  <Textarea
                    id="challenges"
                    placeholder="Potential challenges in implementation..."
                    value={formData.challenges}
                    onChange={(e) => setFormData({ ...formData, challenges: e.target.value })}
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="implementation_steps">Implementation Steps</Label>
                  <Textarea
                    id="implementation_steps"
                    placeholder="Step by step implementation plan..."
                    value={formData.implementation_steps}
                    onChange={(e) => setFormData({ ...formData, implementation_steps: e.target.value })}
                    rows={5}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Published</Label>
                    <p className="text-sm text-muted-foreground">
                      Show this agenda on the website
                    </p>
                  </div>
                  <Switch
                    checked={formData.is_published}
                    onCheckedChange={(checked) => setFormData({ ...formData, is_published: checked })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="display_order">Display Order</Label>
                  <Input
                    id="display_order"
                    type="number"
                    min={1}
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 1 })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Icon</CardTitle>
                <CardDescription>Select an icon for this agenda</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-prp-navy rounded-lg flex items-center justify-center">
                    <DynamicIcon name={formData.icon_name} className="w-8 h-8 text-prp-white" />
                  </div>
                  <div className="flex-1">
                    <Select
                      value={formData.icon_name}
                      onValueChange={(value) => setFormData({ ...formData, icon_name: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select icon" />
                      </SelectTrigger>
                      <SelectContent>
                        {iconOptions.map((icon) => (
                          <SelectItem key={icon} value={icon}>
                            <div className="flex items-center gap-2">
                              <DynamicIcon name={icon} className="w-4 h-4" />
                              {icon}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-prp-navy hover:bg-prp-navy/90"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 w-4 h-4" />
                  {agenda ? 'Update Agenda' : 'Create Agenda'}
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
