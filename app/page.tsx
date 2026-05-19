import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { AgendaSection } from '@/components/agenda-section'
import { AddAgendaSection } from '@/components/add-agenda-section'
import { JoinSection } from '@/components/join-section'
import { ContactSection, Footer } from '@/components/contact-footer'
import type { Agenda } from '@/lib/types'

export const revalidate = 60 // Revalidate every 60 seconds

export default async function HomePage() {
  const supabase = await createClient()
  
  let agendas: Agenda[] = []
  
  if (supabase) {
    const { data, error } = await supabase
      .from('agendas')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true })
    
    if (!error && data) {
      agendas = data as Agenda[]
    }
  }

  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <AgendaSection agendas={agendas} />
      <AddAgendaSection />
      <JoinSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
