'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { DynamicIcon } from '@/components/dynamic-icon'
import type { Agenda } from '@/lib/types'

interface AgendaSectionProps {
  agendas: Agenda[]
}

export function AgendaSection({ agendas }: AgendaSectionProps) {
  const [selectedAgenda, setSelectedAgenda] = useState<Agenda | null>(null)

  return (
    <>
      <section id="agenda" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-prp-navy mb-4">
              Our Agenda
            </h2>
            <div className="w-20 h-1 bg-prp-red mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              We believe in comprehensive reforms across all sectors of governance. Here are the key areas where we are committed to bringing change.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {agendas.map((agenda, index) => (
              <motion.div
                key={agenda.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="h-full group hover:shadow-lg hover:border-prp-navy/30 transition-all duration-300 cursor-pointer bg-card">
                  <CardHeader className="pb-3">
                    <div className="w-12 h-12 bg-prp-navy/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-prp-navy group-hover:text-prp-white transition-colors">
                      <DynamicIcon name={agenda.icon_name} className="w-6 h-6 text-prp-navy group-hover:text-prp-white" />
                    </div>
                    <CardTitle className="text-lg text-prp-navy line-clamp-2">
                      {agenda.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-muted-foreground line-clamp-3 mb-4">
                      {agenda.short_description}
                    </CardDescription>
                    <Button
                      variant="link"
                      className="p-0 h-auto text-prp-red hover:text-prp-red/80"
                      onClick={() => setSelectedAgenda(agenda)}
                    >
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda Detail Modal */}
      <Dialog open={!!selectedAgenda} onOpenChange={() => setSelectedAgenda(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              {selectedAgenda && (
                <div className="w-10 h-10 bg-prp-navy rounded-lg flex items-center justify-center">
                  <DynamicIcon name={selectedAgenda.icon_name} className="w-5 h-5 text-prp-white" />
                </div>
              )}
              <DialogTitle className="text-xl text-prp-navy">
                {selectedAgenda?.title}
              </DialogTitle>
            </div>
            <DialogDescription>
              {selectedAgenda?.short_description}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="space-y-6">
              {selectedAgenda?.full_explanation && (
                <div>
                  <h4 className="font-semibold text-prp-navy mb-2">Full Explanation</h4>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {selectedAgenda.full_explanation}
                  </p>
                </div>
              )}
              {selectedAgenda?.benefits && (
                <div>
                  <h4 className="font-semibold text-prp-navy mb-2">Benefits</h4>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {selectedAgenda.benefits}
                  </p>
                </div>
              )}
              {selectedAgenda?.challenges && (
                <div>
                  <h4 className="font-semibold text-prp-navy mb-2">Expected Challenges</h4>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {selectedAgenda.challenges}
                  </p>
                </div>
              )}
              {selectedAgenda?.implementation_steps && (
                <div>
                  <h4 className="font-semibold text-prp-navy mb-2">Implementation Steps</h4>
                  <p className="text-muted-foreground whitespace-pre-line">
                    {selectedAgenda.implementation_steps}
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Agenda Explained Section */}
      <section id="agenda-explained" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-prp-navy mb-4">
              Agenda Explained
            </h2>
            <div className="w-20 h-1 bg-prp-red mx-auto mb-6" />
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              Click on any agenda card above to read detailed explanations including benefits, challenges, and implementation steps for each reform initiative.
            </p>
          </motion.div>

          <div className="bg-card rounded-xl border p-8 max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-prp-navy mb-4">Featured: Creation of IHS, IJS, and IES Services</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Like the Indian Administrative Service (IAS) and Indian Police Service (IPS), we propose the creation of three new all-India services:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Indian Health Service (IHS)</strong> - For healthcare administration</li>
                <li><strong>Indian Judicial Service (IJS)</strong> - For judicial administration</li>
                <li><strong>Indian Education Service (IES)</strong> - For education administration</li>
              </ul>
              <p>
                These dedicated services will bring professional expertise, accountability, and standardized practices to three of the most critical sectors affecting every citizen&apos;s life.
              </p>
              <p>
                By having specialized officers trained specifically for health, judiciary, and education, we can improve service delivery, reduce corruption, and bring world-class governance to these sectors.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
