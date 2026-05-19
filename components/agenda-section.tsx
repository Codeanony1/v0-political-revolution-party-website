'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, AlertTriangle, ListChecks, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { DynamicIcon } from '@/components/dynamic-icon'
import type { Agenda } from '@/lib/types'

interface AgendaSectionProps {
  agendas: Agenda[]
}

// Default agenda data with icons and colors for all 31 items
const defaultAgendaData: Array<{
  title: string
  short_description: string
  icon: string
  color: string
}> = [
  {
    title: "Political Reforms",
    short_description: "Comprehensive reforms to make politics more transparent, accountable, and citizen-centric. Includes measures for decentralization and participatory governance.",
    icon: "Landmark",
    color: "bg-blue-600"
  },
  {
    title: "Smart Governance",
    short_description: "Leveraging technology and AI to create efficient, paperless, and responsive government systems. Digital transformation of all government services.",
    icon: "Cpu",
    color: "bg-cyan-600"
  },
  {
    title: "Fast and Efficient Judiciary",
    short_description: "Judicial reforms to clear pending cases, reduce delays, and ensure speedy justice for all citizens. Modernization of court infrastructure.",
    icon: "Scale",
    color: "bg-purple-600"
  },
  {
    title: "Truthful and Neutral Media",
    short_description: "Establishing frameworks for responsible journalism, fact-checking mechanisms, and protection against fake news and propaganda.",
    icon: "Newspaper",
    color: "bg-pink-600"
  },
  {
    title: "Free and Fair Elections",
    short_description: "Electoral reforms including transparency in funding, prevention of vote buying, and ensuring every vote counts equally.",
    icon: "Vote",
    color: "bg-indigo-600"
  },
  {
    title: "Ethical and Accountable Leadership",
    short_description: "Strict ethical codes for public officials, asset disclosure requirements, and accountability mechanisms for elected representatives.",
    icon: "Award",
    color: "bg-amber-600"
  },
  {
    title: "Strict Laws Against Superstition and Fraud",
    short_description: "Legal framework to protect citizens from exploitation through superstition, black magic, and religious fraud.",
    icon: "ShieldAlert",
    color: "bg-red-600"
  },
  {
    title: "Youth Participation in Politics",
    short_description: "Encouraging young citizens to participate in democracy through education, internships, and youth councils at all levels of government.",
    icon: "Users",
    color: "bg-green-600"
  },
  {
    title: "Merit-Based Eligibility Standards",
    short_description: "Minimum educational and professional qualifications for public representatives to ensure competent governance.",
    icon: "GraduationCap",
    color: "bg-teal-600"
  },
  {
    title: "Clean Streets and Civic Education",
    short_description: "Nationwide cleanliness drives combined with civic education programs to foster responsible citizenship and pride in public spaces.",
    icon: "Leaf",
    color: "bg-emerald-600"
  },
  {
    title: "AI-Based Traffic Enforcement",
    short_description: "Smart traffic management using AI cameras, automated challan systems, and strict lane discipline enforcement.",
    icon: "Camera",
    color: "bg-orange-600"
  },
  {
    title: "Reduce Import Dependence",
    short_description: "Strategic initiatives to reduce dependence on imports for critical sectors and promote self-reliance in manufacturing.",
    icon: "Factory",
    color: "bg-slate-600"
  },
  {
    title: "Anti-Corruption Reforms",
    short_description: "Zero-tolerance policy against corruption with fast-track courts, whistleblower protection, and transparent procurement systems.",
    icon: "Ban",
    color: "bg-rose-600"
  },
  {
    title: "Child-Safe Digital Policy",
    short_description: "Comprehensive digital safety measures to protect children from online exploitation, inappropriate content, and cyber bullying.",
    icon: "Baby",
    color: "bg-sky-600"
  },
  {
    title: "Promotion of Indian Digital Platforms",
    short_description: "Supporting indigenous technology companies and digital platforms to reduce dependence on foreign tech giants.",
    icon: "Globe",
    color: "bg-violet-600"
  },
  {
    title: "Independent Institutions",
    short_description: "Ensuring complete independence of CBI, ED, CAG, Election Commission, and media from political interference.",
    icon: "Building2",
    color: "bg-blue-700"
  },
  {
    title: "World-Class Tourism Development",
    short_description: "Developing tourism infrastructure, preserving heritage sites, and promoting India as a premier global tourist destination.",
    icon: "Plane",
    color: "bg-cyan-500"
  },
  {
    title: "Territorial Integrity and National Security",
    short_description: "Strengthening border security, intelligence networks, and diplomatic efforts to protect national sovereignty.",
    icon: "Shield",
    color: "bg-red-700"
  },
  {
    title: "Education Governance Reform",
    short_description: "Overhauling education administration for quality teaching, updated curriculum, and equal access across regions.",
    icon: "BookOpen",
    color: "bg-indigo-500"
  },
  {
    title: "Increased Investment in Defence and Space",
    short_description: "Strategic allocation of resources to modernize defence capabilities and advance space exploration programs.",
    icon: "Rocket",
    color: "bg-purple-700"
  },
  {
    title: "State-Level Space Innovation Agencies",
    short_description: "Creating state-level agencies to promote space technology startups, research, and innovation across India.",
    icon: "Satellite",
    color: "bg-fuchsia-600"
  },
  {
    title: "Criminalize Hate-Based Discrimination",
    short_description: "Strict legal action against discrimination based on religion, caste, gender, or ethnicity to ensure equality for all.",
    icon: "Heart",
    color: "bg-pink-500"
  },
  {
    title: "Ban Religion and Caste-Based Politics",
    short_description: "Constitutional amendments to prevent exploitation of religious and caste identities for political gains.",
    icon: "Ban",
    color: "bg-amber-700"
  },
  {
    title: "Creation of Indian Health Service (IHS)",
    short_description: "Establishing a dedicated all-India service for healthcare administration, similar to IAS and IPS.",
    icon: "HeartPulse",
    color: "bg-red-500"
  },
  {
    title: "Creation of Indian Judicial Service (IJS)",
    short_description: "A unified judicial service to streamline court administration and improve delivery of justice nationwide.",
    icon: "Gavel",
    color: "bg-slate-700"
  },
  {
    title: "Creation of Indian Education Service (IES)",
    short_description: "Dedicated service for education administration to ensure quality standards and accountability in schools.",
    icon: "School",
    color: "bg-teal-500"
  },
  {
    title: "Police Accountability Through Body Cameras",
    short_description: "Mandatory body cameras for police personnel to ensure transparency, accountability, and protection of rights.",
    icon: "Video",
    color: "bg-gray-600"
  },
  {
    title: "Tax Relief on Educational Materials",
    short_description: "Reducing taxes on books, educational supplies, and learning materials to make education more affordable.",
    icon: "BookMarked",
    color: "bg-emerald-500"
  },
  {
    title: "Ban Harmful Addictive Products",
    short_description: "Strict regulations and eventual ban on tobacco, gutka, and other harmful addictive substances damaging public health.",
    icon: "CircleOff",
    color: "bg-orange-700"
  },
  {
    title: "Citizen Charter Education",
    short_description: "Educating citizens about their rights, duties, and available government services through comprehensive awareness programs.",
    icon: "ScrollText",
    color: "bg-blue-500"
  },
  {
    title: "Protection for Journalists",
    short_description: "Legal protections and safety measures for journalists to ensure free press and protect them from threats and violence.",
    icon: "Mic",
    color: "bg-violet-500"
  }
]

const placeholderText = "Detailed explanation for this reform initiative will be published soon as part of the Political Revolution Party manifesto."

export function AgendaSection({ agendas }: AgendaSectionProps) {
  const [selectedAgenda, setSelectedAgenda] = useState<(Agenda & { color?: string }) | null>(null)

  // Merge database agendas with default data, ensuring all 31 items are shown
  const displayAgendas = defaultAgendaData.map((defaultItem, index) => {
    const dbAgenda = agendas.find(
      a => a.title.toLowerCase() === defaultItem.title.toLowerCase() ||
           a.display_order === index + 1
    )
    
    if (dbAgenda) {
      return {
        ...dbAgenda,
        color: defaultItem.color,
        icon_name: dbAgenda.icon_name || defaultItem.icon
      }
    }
    
    // Create a placeholder agenda item
    return {
      id: `placeholder-${index + 1}`,
      title: defaultItem.title,
      short_description: defaultItem.short_description,
      full_explanation: placeholderText,
      benefits: null,
      challenges: null,
      implementation_steps: null,
      icon_name: defaultItem.icon,
      display_order: index + 1,
      is_published: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      color: defaultItem.color
    }
  })

  return (
    <>
      <section id="agenda" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-prp-navy mb-4 text-balance">
              Our Agenda: 31 Structural Reforms for a New India
            </h2>
            <div className="w-24 h-1.5 bg-prp-red mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto text-pretty leading-relaxed">
              From political reform to education, judiciary, national security, and smart governance, 
              PRP presents a comprehensive roadmap to build a just, transparent, and self-reliant India.
            </p>
          </motion.div>

          {/* Agenda Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayAgendas.map((agenda, index) => (
              <motion.div
                key={agenda.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
              >
                <div
                  onClick={() => setSelectedAgenda(agenda)}
                  className="group h-full bg-card border border-border rounded-2xl p-6 cursor-pointer
                             shadow-sm hover:shadow-xl hover:scale-[1.02] hover:border-prp-navy/30
                             transition-all duration-300 flex flex-col"
                >
                  {/* Number Badge */}
                  <div className={`w-10 h-10 ${agenda.color || 'bg-prp-navy'} rounded-lg flex items-center justify-center
                                  text-white font-bold text-lg mb-4 shadow-md`}>
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`w-20 h-20 mx-auto mb-5 ${agenda.color || 'bg-prp-navy'} bg-opacity-10 rounded-2xl
                                  flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <DynamicIcon 
                      name={agenda.icon_name} 
                      className={`w-10 h-10 ${agenda.color?.replace('bg-', 'text-') || 'text-prp-navy'}`}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-prp-navy uppercase text-center mb-3 line-clamp-2 leading-tight">
                    {agenda.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground text-center line-clamp-3 mb-5 flex-grow leading-relaxed">
                    {agenda.short_description}
                  </p>

                  {/* Read More Button */}
                  <Button
                    variant="default"
                    size="sm"
                    className="w-full bg-prp-red hover:bg-prp-red/90 text-white font-semibold
                               group-hover:shadow-lg transition-all duration-300"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedAgenda(agenda)
                    }}
                  >
                    Read Full Details
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Modal */}
      <AnimatePresence>
        {selectedAgenda && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedAgenda(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, type: "spring", damping: 25 }}
              className="bg-card w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className={`${selectedAgenda.color || 'bg-prp-navy'} p-6 relative`}>
                <button
                  onClick={() => setSelectedAgenda(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 
                             rounded-full flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
                
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                    <DynamicIcon name={selectedAgenda.icon_name} className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center 
                                    text-white font-bold text-sm mb-2">
                      {displayAgendas.findIndex(a => a.id === selectedAgenda.id) + 1}
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-white uppercase">
                      {selectedAgenda.title}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <ScrollArea className="h-[calc(90vh-140px)]">
                <div className="p-6 space-y-6">
                  {/* Short Description */}
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {selectedAgenda.short_description}
                  </p>

                  {/* Full Explanation */}
                  <div className="bg-muted/50 rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-5 h-5 text-prp-navy" />
                      <h4 className="font-bold text-prp-navy">Full Explanation</h4>
                    </div>
                    <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                      {selectedAgenda.full_explanation || placeholderText}
                    </p>
                  </div>

                  {/* Benefits */}
                  {selectedAgenda.benefits && (
                    <div className="bg-green-50 dark:bg-green-950/30 rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <h4 className="font-bold text-green-700 dark:text-green-400">Benefits</h4>
                      </div>
                      <p className="text-green-800 dark:text-green-200 whitespace-pre-line leading-relaxed">
                        {selectedAgenda.benefits}
                      </p>
                    </div>
                  )}

                  {/* Challenges */}
                  {selectedAgenda.challenges && (
                    <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                        <h4 className="font-bold text-amber-700 dark:text-amber-400">Expected Challenges</h4>
                      </div>
                      <p className="text-amber-800 dark:text-amber-200 whitespace-pre-line leading-relaxed">
                        {selectedAgenda.challenges}
                      </p>
                    </div>
                  )}

                  {/* Implementation Steps */}
                  {selectedAgenda.implementation_steps && (
                    <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <ListChecks className="w-5 h-5 text-blue-600" />
                        <h4 className="font-bold text-blue-700 dark:text-blue-400">Implementation Steps</h4>
                      </div>
                      <p className="text-blue-800 dark:text-blue-200 whitespace-pre-line leading-relaxed">
                        {selectedAgenda.implementation_steps}
                      </p>
                    </div>
                  )}

                  {/* Placeholder message for incomplete items */}
                  {!selectedAgenda.benefits && !selectedAgenda.challenges && !selectedAgenda.implementation_steps && (
                    <div className="bg-muted rounded-xl p-5 text-center">
                      <p className="text-muted-foreground italic">
                        Additional details including benefits, challenges, and implementation steps 
                        will be published soon as part of the Political Revolution Party manifesto.
                      </p>
                    </div>
                  )}
                </div>
              </ScrollArea>

              {/* Modal Footer */}
              <div className="border-t p-4 flex justify-end">
                <Button
                  onClick={() => setSelectedAgenda(null)}
                  className="bg-prp-navy hover:bg-prp-navy/90"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
