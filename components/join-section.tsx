'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { UserPlus, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { MemberIdentityCard } from '@/components/member-identity-card'
import type { Member } from '@/lib/types'

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
]

export function JoinSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [registeredMember, setRegisteredMember] = useState<Member | null>(null)
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    state: '',
    occupation: '',
    reason: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const supabase = createClient()
      
      // Insert member
      const { data: insertedData, error: memberError } = await supabase
        .from('members')
        .insert([formData])
        .select()
        .single()

      if (memberError) {
        if (memberError.code === '23505') {
          toast.error('Email already registered', {
            description: 'This email is already a member of PRP.',
          })
          setIsSubmitting(false)
          return
        }
        
        // Check if table doesn't exist (404 or PGRST116)
        if (memberError.code === 'PGRST116' || memberError.message?.includes('does not exist')) {
          toast.error('Database not configured', {
            description: 'The members table has not been set up yet. Please contact the administrator.',
          })
          setIsSubmitting(false)
          return
        }
        
        throw memberError
      }

      // Update member count
      const { data: currentCount } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'member_count')
        .single()

      if (currentCount) {
        const newCount = parseInt(currentCount.value, 10) + 1
        await supabase
          .from('site_settings')
          .update({ value: newCount.toString(), updated_at: new Date().toISOString() })
          .eq('key', 'member_count')
      }

      setRegisteredMember(insertedData)
      toast.success('Welcome to PRP!', {
        description: 'You have successfully joined the Political Revolution Party.',
      })
    } catch {
      toast.error('Registration failed', {
        description: 'Please try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (registeredMember) {
    return (
      <section id="join" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center"
          >
            <h2 className="text-3xl font-bold text-prp-navy mb-4">
              Welcome to the Revolution!
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Your membership has been confirmed. Here is your official PRP Member Identity Card.
            </p>
            <MemberIdentityCard
              member={registeredMember}
              onClose={() => {
                setRegisteredMember(null)
                setFormData({
                  full_name: '',
                  email: '',
                  phone: '',
                  state: '',
                  occupation: '',
                  reason: '',
                })
              }}
            />
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="join" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-prp-navy mb-4">
            Join PRP
          </h2>
          <div className="w-20 h-1 bg-prp-red mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Become a part of the movement for change. Join thousands of citizens who believe in a better, more just India.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-prp-navy">Member Registration</CardTitle>
              <CardDescription>
                Fill in your details to become a member of the Political Revolution Party.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="full_name">Full Name *</Label>
                    <Input
                      id="full_name"
                      placeholder="Enter your full name"
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select
                      value={formData.state}
                      onValueChange={(value) => setFormData({ ...formData, state: value })}
                    >
                      <SelectTrigger id="state">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {indianStates.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="occupation">Occupation</Label>
                  <Input
                    id="occupation"
                    placeholder="What do you do?"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Why do you want to join? *</Label>
                  <Textarea
                    id="reason"
                    placeholder="Tell us why you want to be part of this movement..."
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    required
                    rows={4}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-prp-red hover:bg-prp-red/90 text-prp-white font-semibold"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Registering...
                    </>
                  ) : (
                    <>
                      <UserPlus className="mr-2 h-4 w-4" />
                      Become a Member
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
