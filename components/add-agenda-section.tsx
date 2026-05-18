'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

export function AddAgendaSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    agenda_title: '',
    detailed_description: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('submitted_agendas')
        .insert([formData])

      if (error) throw error

      toast.success('Agenda proposal submitted successfully!', {
        description: 'We will review your proposal and get back to you.',
      })
      setFormData({
        name: '',
        email: '',
        agenda_title: '',
        detailed_description: '',
      })
    } catch {
      toast.error('Failed to submit proposal', {
        description: 'Please try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="add-agenda" className="py-20 bg-prp-navy">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-prp-white mb-4">
            Add Your Agenda
          </h2>
          <div className="w-20 h-1 bg-prp-gold mx-auto mb-6" />
          <p className="text-lg text-prp-white/80 max-w-2xl mx-auto text-pretty">
            Have an idea for reform? Share your agenda proposal with us. If your proposal is genuine, practical, and aligned with constitutional values, we may publish it on our website after review.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="bg-prp-white/5 backdrop-blur-sm border-prp-white/10">
            <CardHeader>
              <CardTitle className="text-prp-white">Submit Your Proposal</CardTitle>
              <CardDescription className="text-prp-white/70">
                Fill in the details below to submit your agenda proposal.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-prp-white">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-prp-white/10 border-prp-white/20 text-prp-white placeholder:text-prp-white/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-prp-white">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-prp-white/10 border-prp-white/20 text-prp-white placeholder:text-prp-white/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="agenda_title" className="text-prp-white">Agenda Title</Label>
                  <Input
                    id="agenda_title"
                    placeholder="Title of your proposed agenda"
                    value={formData.agenda_title}
                    onChange={(e) => setFormData({ ...formData, agenda_title: e.target.value })}
                    required
                    className="bg-prp-white/10 border-prp-white/20 text-prp-white placeholder:text-prp-white/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="detailed_description" className="text-prp-white">
                    Detailed Description
                  </Label>
                  <Textarea
                    id="detailed_description"
                    placeholder="Describe your agenda in detail, including the problem it addresses, proposed solution, and expected benefits..."
                    value={formData.detailed_description}
                    onChange={(e) => setFormData({ ...formData, detailed_description: e.target.value })}
                    required
                    rows={6}
                    className="bg-prp-white/10 border-prp-white/20 text-prp-white placeholder:text-prp-white/50"
                  />
                </div>
                <div className="text-sm text-prp-white/60 bg-prp-gold/10 p-4 rounded-lg">
                  <strong className="text-prp-gold">Disclaimer:</strong> If your proposal is genuine, practical, and aligned with constitutional values, we may publish it on our website after review and verification.
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-prp-gold text-prp-navy hover:bg-prp-gold/90 font-semibold"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Submit Proposal
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
