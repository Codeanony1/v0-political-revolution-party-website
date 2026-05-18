'use client'

import { motion } from 'framer-motion'
import { Target, Users, Scale, Flag } from 'lucide-react'

const features = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To challenge all political parties that prioritize power over public welfare and to advocate for structural reforms that strengthen democracy.',
  },
  {
    icon: Scale,
    title: 'Constitutional Values',
    description: 'We stand firm on the principles enshrined in our Constitution - justice, liberty, equality, and fraternity for all citizens.',
  },
  {
    icon: Users,
    title: 'People-Centric',
    description: 'Every policy we advocate puts citizens first. We believe in governance that serves the people, not political interests.',
  },
  {
    icon: Flag,
    title: 'Reform-Driven',
    description: 'We push for bold reforms in politics, judiciary, media, and institutions to create a transparent and accountable system.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-prp-navy">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-prp-white mb-4">
            About PRP
          </h2>
          <div className="w-20 h-1 bg-prp-gold mx-auto mb-6" />
          <p className="text-lg text-prp-white/80 max-w-3xl mx-auto text-pretty">
            The Political Revolution Party (PRP) is a movement born from the collective aspiration of citizens who believe that India deserves better governance. We are not just another political party — we are a revolution against the status quo.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-prp-white/5 backdrop-blur-sm border border-prp-white/10 rounded-xl p-6 hover:bg-prp-white/10 transition-colors"
            >
              <div className="w-12 h-12 bg-prp-gold/20 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-prp-gold" />
              </div>
              <h3 className="text-xl font-semibold text-prp-white mb-2">
                {feature.title}
              </h3>
              <p className="text-prp-white/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <blockquote className="text-xl md:text-2xl italic text-prp-gold font-medium">
            &quot;A nation&apos;s greatness is measured by how it treats its weakest and most helpless citizens.&quot;
          </blockquote>
          <p className="mt-2 text-prp-white/60">- Mahatma Gandhi</p>
        </motion.div>
      </div>
    </section>
  )
}
