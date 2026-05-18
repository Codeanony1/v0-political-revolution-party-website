'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Instagram, Mail, Send, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('contact_messages')
        .insert([formData])

      if (error) throw error

      toast.success('Message sent successfully!', {
        description: 'We will get back to you soon.',
      })
      setFormData({ name: '', email: '', message: '' })
    } catch {
      toast.error('Failed to send message', {
        description: 'Please try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-prp-navy mb-4">
            Contact Us
          </h2>
          <div className="w-20 h-1 bg-prp-red mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Have questions or want to get involved? Reach out to us through any of these channels.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-xl font-semibold text-prp-navy mb-6">Get in Touch</h3>
              <div className="space-y-4">
                <a
                  href="https://instagram.com/prp_party"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-card rounded-lg border hover:border-prp-navy/30 transition-colors group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-prp-white" />
                  </div>
                  <div>
                    <p className="font-medium text-prp-navy group-hover:text-prp-red transition-colors">
                      @prp_party
                    </p>
                    <p className="text-sm text-muted-foreground">Follow us on Instagram</p>
                  </div>
                </a>
                <a
                  href="mailto:partyprp@zohomail.in"
                  className="flex items-center gap-4 p-4 bg-card rounded-lg border hover:border-prp-navy/30 transition-colors group"
                >
                  <div className="w-12 h-12 bg-prp-red rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-prp-white" />
                  </div>
                  <div>
                    <p className="font-medium text-prp-navy group-hover:text-prp-red transition-colors">
                      partyprp@zohomail.in
                    </p>
                    <p className="text-sm text-muted-foreground">Send us an email</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-prp-navy rounded-xl p-6 text-prp-white">
              <h4 className="font-semibold mb-2">Join the Movement</h4>
              <p className="text-prp-white/80 text-sm mb-4">
                Follow us on social media to stay updated with the latest news, events, and reform initiatives.
              </p>
              <p className="text-prp-gold font-medium">&quot;People Before Power&quot;</p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-card rounded-xl border p-6">
              <h3 className="text-xl font-semibold text-prp-navy mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <Input
                    id="contact-name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message</Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-prp-navy hover:bg-prp-navy/90 text-prp-white"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-prp-navy text-prp-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Tagline */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/images/prp-logo.png"
                alt="PRP Logo"
                width={48}
                height={48}
                className="w-12 h-12"
              />
              <div>
                <span className="font-bold text-xl">Political Revolution Party</span>
                <p className="text-prp-gold text-sm">&quot;People Before Power&quot;</p>
              </div>
            </Link>
            <p className="text-prp-white/70 text-sm max-w-md">
              A movement dedicated to political reform, transparent governance, and building a just, developed, and self-reliant India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#home" className="text-prp-white/70 hover:text-prp-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#agenda" className="text-prp-white/70 hover:text-prp-white transition-colors">
                  Our Agenda
                </Link>
              </li>
              <li>
                <Link href="#join" className="text-prp-white/70 hover:text-prp-white transition-colors">
                  Join PRP
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-prp-white/70 hover:text-prp-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/prp_party"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-prp-white/10 rounded-lg flex items-center justify-center hover:bg-prp-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:partyprp@zohomail.in"
                className="w-10 h-10 bg-prp-white/10 rounded-lg flex items-center justify-center hover:bg-prp-white/20 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-prp-white/10 mt-8 pt-8 text-center text-sm text-prp-white/60">
          <p>&copy; {currentYear} Political Revolution Party. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
