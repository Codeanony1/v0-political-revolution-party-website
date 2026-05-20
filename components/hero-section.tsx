'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'

export function HeroSection() {
  const [memberCount, setMemberCount] = useState(1247)
  const [displayCount, setDisplayCount] = useState(0)

  useEffect(() => {
    // Fetch the actual member count
    const fetchMemberCount = async () => {
      try {
        const supabase = createClient()
        const { data } = await supabase
          .from('site_settings')
          .select('value')
          .eq('key', 'member_count')
          .single()
        
        if (data) {
          setMemberCount(parseInt(data.value, 10))
        }
      } catch {
        // Silently fail - use default count
      }
    }
    fetchMemberCount()
  }, [])

  // Animate the counter
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = memberCount / steps
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= memberCount) {
        setDisplayCount(memberCount)
        clearInterval(timer)
      } else {
        setDisplayCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [memberCount])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-prp-navy/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-prp-red/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 pt-20 pb-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Image
              src="/images/prp-logo.png"
              alt="Political Revolution Party Logo"
              width={150}
              height={150}
              className="mx-auto w-28 h-28 md:w-36 md:h-36"
              priority
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-prp-navy mb-4 text-balance"
          >
            Political Revolution Party
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl font-semibold text-prp-red mb-4"
          >
            Justice. Equality. Freedom.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty"
          >
            A movement dedicated to political reform, transparent governance, and building a just, developed, and self-reliant India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button
              asChild
              size="lg"
              className="bg-prp-red hover:bg-prp-red/90 text-prp-white font-semibold text-lg px-8"
            >
              <Link href="#join">
                Join PRP
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-prp-navy text-prp-navy hover:bg-prp-navy hover:text-prp-white font-semibold text-lg px-8"
            >
              <Link href="#agenda">Explore Our Agenda</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="inline-flex items-center gap-3 bg-prp-navy/10 rounded-full px-6 py-3"
          >
            <div className="flex items-center justify-center w-10 h-10 bg-prp-gold rounded-full">
              <Users className="w-5 h-5 text-prp-navy" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold text-prp-navy">
                {displayCount.toLocaleString()}+
              </p>
              <p className="text-sm text-muted-foreground">
                Citizens Have Already Joined
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 text-sm text-prp-gold font-semibold"
          >
            &quot;People Before Power&quot; — A New Political Revolution for a New India
          </motion.p>
        </div>
      </div>

      {/* Crowd silhouette at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-prp-navy/10 to-transparent" />
    </section>
  )
}
